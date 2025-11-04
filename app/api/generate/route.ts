import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

interface GenerateRequest {
  type: 'image' | 'video';
  theme?: string;
}

const themes = [
  'fitness and wellness',
  'travel and adventure',
  'fashion and style',
  'food and recipes',
  'technology and gadgets',
  'motivational quotes',
  'lifestyle and daily routines',
  'art and creativity',
  'nature and landscapes',
  'business and entrepreneurship'
];

export async function POST(request: NextRequest) {
  try {
    const body: GenerateRequest = await request.json();
    const { type, theme } = body;

    const selectedTheme = theme || themes[Math.floor(Math.random() * themes.length)];

    // Generate caption using GPT-4 or fallback
    let caption = '';
    let hashtags: string[] = [];

    if (openai) {
      try {
        const completion = await openai.chat.completions.create({
          model: 'gpt-4',
          messages: [
            {
              role: 'system',
              content: 'You are a social media expert creating engaging Instagram posts. Generate captivating captions that would get high engagement.'
            },
            {
              role: 'user',
              content: `Create an engaging Instagram caption about ${selectedTheme}. Make it authentic, relatable, and inspiring. Include 2-3 sentences maximum.`
            }
          ],
          max_tokens: 150,
        });

        caption = completion.choices[0].message.content || '';

        // Generate hashtags
        const hashtagCompletion = await openai.chat.completions.create({
          model: 'gpt-4',
          messages: [
            {
              role: 'user',
              content: `Generate 8-12 relevant Instagram hashtags for a post about ${selectedTheme}. Return only the hashtags with # symbol, separated by spaces.`
            }
          ],
          max_tokens: 100,
        });

        const hashtagText = hashtagCompletion.choices[0].message.content || '';
        hashtags = hashtagText.split(' ').filter(tag => tag.startsWith('#')).slice(0, 12);
      } catch (error) {
        console.error('OpenAI API error:', error);
        // Fallback to generated content
      }
    }

    // Fallback captions if API fails
    if (!caption) {
      const fallbackCaptions = [
        `Embracing the journey of ${selectedTheme} 🌟\n\nEvery day is a new opportunity to grow and shine. What's inspiring you today?`,
        `Living my best life through ${selectedTheme} ✨\n\nRemember: progress over perfection. Keep moving forward!`,
        `Today's vibe: ${selectedTheme} 💫\n\nFinding beauty in the everyday moments. What are you grateful for?`,
        `Passionate about ${selectedTheme} 🚀\n\nChasing dreams and making them reality. Who's with me?`,
        `Daily inspiration: ${selectedTheme} 💖\n\nYour only limit is you. Believe in yourself!`
      ];
      caption = fallbackCaptions[Math.floor(Math.random() * fallbackCaptions.length)];
    }

    // Fallback hashtags if API fails
    if (hashtags.length === 0) {
      hashtags = [
        '#instagood', '#photooftheday', '#love', '#instagram', '#follow',
        '#like', '#fashion', '#art', '#photography', '#beautiful', '#lifestyle', '#daily'
      ].slice(0, 10);
    }

    // Generate image URL (placeholder or using Replicate)
    let imageUrl = '';
    let videoUrl = '';

    if (type === 'image') {
      // Try to use DALL-E 3 if available
      if (openai) {
        try {
          const imagePrompt = `A stunning, professional ${selectedTheme} photograph, high quality, vibrant colors, Instagram-worthy aesthetic, modern and trendy`;

          const imageResponse = await openai.images.generate({
            model: "dall-e-3",
            prompt: imagePrompt,
            n: 1,
            size: "1024x1024",
            quality: "standard",
          });

          imageUrl = imageResponse.data?.[0]?.url || '';
        } catch (error) {
          console.error('DALL-E error:', error);
        }
      }

      // Fallback to placeholder
      if (!imageUrl) {
        const unsplashQuery = encodeURIComponent(selectedTheme);
        imageUrl = `https://source.unsplash.com/1080x1080/?${unsplashQuery}`;
      }
    } else {
      // For video, use placeholder
      videoUrl = `https://player.vimeo.com/external/370467553.sd.mp4?s=e90dcaba73c19e0e36f03406b47bbd6992dd6c1c&profile_id=139&oauth2_token_id=57447761`;
      // In production, you'd use Replicate or other video generation API
    }

    return NextResponse.json({
      caption,
      hashtags,
      imageUrl,
      videoUrl: type === 'video' ? videoUrl : undefined,
      timestamp: new Date().toISOString(),
      theme: selectedTheme,
    });
  } catch (error) {
    console.error('Error generating content:', error);
    return NextResponse.json(
      { error: 'Failed to generate content' },
      { status: 500 }
    );
  }
}
