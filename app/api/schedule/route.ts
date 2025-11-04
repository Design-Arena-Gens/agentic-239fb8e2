import { NextRequest, NextResponse } from 'next/server';

// This would be connected to a database or Vercel Cron in production
// For now, it's a simple endpoint to demonstrate scheduling capability

interface ScheduledPost {
  id: string;
  caption: string;
  hashtags: string[];
  imageUrl: string;
  videoUrl?: string;
  scheduledFor: string;
  posted: boolean;
}

// In-memory storage (would be a database in production)
let scheduledPosts: ScheduledPost[] = [];

export async function GET(request: NextRequest) {
  return NextResponse.json({ posts: scheduledPosts });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { caption, hashtags, imageUrl, videoUrl, scheduledFor } = body;

    const newPost: ScheduledPost = {
      id: Date.now().toString(),
      caption,
      hashtags,
      imageUrl,
      videoUrl,
      scheduledFor: scheduledFor || new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      posted: false,
    };

    scheduledPosts.push(newPost);

    return NextResponse.json({
      success: true,
      message: 'Post scheduled successfully',
      post: newPost,
    });
  } catch (error) {
    console.error('Error scheduling post:', error);
    return NextResponse.json(
      { error: 'Failed to schedule post' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Post ID required' }, { status: 400 });
    }

    scheduledPosts = scheduledPosts.filter(post => post.id !== id);

    return NextResponse.json({
      success: true,
      message: 'Post deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting post:', error);
    return NextResponse.json(
      { error: 'Failed to delete post' },
      { status: 500 }
    );
  }
}
