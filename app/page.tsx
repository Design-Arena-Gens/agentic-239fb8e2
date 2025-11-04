'use client';

import { useState } from 'react';
import Image from 'next/image';

interface GeneratedContent {
  caption: string;
  hashtags: string[];
  imageUrl: string;
  videoUrl?: string;
  timestamp: string;
}

export default function Home() {
  const [content, setContent] = useState<GeneratedContent | null>(null);
  const [loading, setLoading] = useState(false);
  const [schedule, setSchedule] = useState<GeneratedContent[]>([]);
  const [postType, setPostType] = useState<'image' | 'video'>('image');
  const [theme, setTheme] = useState('');

  const generateContent = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: postType, theme }),
      });
      const data = await response.json();
      setContent(data);
    } catch (error) {
      console.error('Error generating content:', error);
      alert('Failed to generate content. Please check your API keys.');
    }
    setLoading(false);
  };

  const schedulePost = async () => {
    if (!content) return;
    setSchedule([...schedule, content]);
    alert('Content scheduled for daily posting!');
  };

  const publishNow = async () => {
    if (!content) return;
    try {
      const response = await fetch('/api/publish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(content),
      });
      const data = await response.json();
      if (data.success) {
        alert('Posted to Instagram successfully!');
      } else {
        alert('Simulated post - Configure Instagram credentials to post for real');
      }
    } catch (error) {
      console.error('Error publishing:', error);
      alert('Failed to publish content');
    }
  };

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            AI Instagram Influencer
          </h1>
          <p className="text-xl text-gray-600">
            Generate daily posts and videos automatically with AI
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Control Panel */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Content Generator</h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Content Type
                </label>
                <div className="flex gap-4">
                  <button
                    onClick={() => setPostType('image')}
                    className={`flex-1 py-3 px-4 rounded-lg font-medium transition ${
                      postType === 'image'
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    📸 Image Post
                  </button>
                  <button
                    onClick={() => setPostType('video')}
                    className={`flex-1 py-3 px-4 rounded-lg font-medium transition ${
                      postType === 'video'
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    🎥 Video Post
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Theme/Topic (Optional)
                </label>
                <input
                  type="text"
                  value={theme}
                  onChange={(e) => setTheme(e.target.value)}
                  placeholder="e.g., fitness, travel, fashion, tech..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              <button
                onClick={generateContent}
                disabled={loading}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-lg font-semibold text-lg hover:from-purple-700 hover:to-pink-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? '✨ Generating Magic...' : '🚀 Generate Content'}
              </button>

              {content && (
                <div className="flex gap-3">
                  <button
                    onClick={schedulePost}
                    className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition"
                  >
                    📅 Schedule Daily
                  </button>
                  <button
                    onClick={publishNow}
                    className="flex-1 bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 transition"
                  >
                    📤 Publish Now
                  </button>
                </div>
              )}
            </div>

            {/* Scheduled Posts */}
            {schedule.length > 0 && (
              <div className="mt-8 pt-8 border-t border-gray-200">
                <h3 className="text-lg font-semibold mb-4 text-gray-800">
                  Scheduled Posts ({schedule.length})
                </h3>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {schedule.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-gray-50 rounded-lg text-sm text-gray-600"
                    >
                      {item.caption.substring(0, 50)}...
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Preview Panel */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Preview</h2>

            {loading ? (
              <div className="flex flex-col items-center justify-center h-96">
                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mb-4"></div>
                <p className="text-gray-500">Creating amazing content...</p>
              </div>
            ) : content ? (
              <div className="space-y-6">
                {/* Image/Video Preview */}
                <div className="relative w-full aspect-square bg-gray-100 rounded-xl overflow-hidden">
                  {postType === 'image' && content.imageUrl ? (
                    <Image
                      src={content.imageUrl}
                      alt="Generated content"
                      fill
                      className="object-cover"
                    />
                  ) : content.videoUrl ? (
                    <video
                      src={content.videoUrl}
                      controls
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      No media generated
                    </div>
                  )}
                </div>

                {/* Caption */}
                <div className="space-y-3">
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Caption</h3>
                    <p className="text-gray-700 whitespace-pre-wrap">{content.caption}</p>
                  </div>

                  {/* Hashtags */}
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Hashtags</h3>
                    <div className="flex flex-wrap gap-2">
                      {content.hashtags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="text-xs text-gray-400">
                    Generated: {new Date(content.timestamp).toLocaleString()}
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-96 text-gray-400">
                <svg
                  className="w-24 h-24 mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <p>Generate content to see preview</p>
              </div>
            )}
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-12 bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-3">🤖</div>
              <h3 className="font-semibold mb-2">AI Generation</h3>
              <p className="text-sm text-gray-600">
                Uses GPT-4 for captions and Stable Diffusion for images/videos
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">📅</div>
              <h3 className="font-semibold mb-2">Auto Scheduling</h3>
              <p className="text-sm text-gray-600">
                Schedule posts to publish automatically every day
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">📱</div>
              <h3 className="font-semibold mb-2">Instagram Ready</h3>
              <p className="text-sm text-gray-600">
                Optimized content ready for Instagram posting
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
