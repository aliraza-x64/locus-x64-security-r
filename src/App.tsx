import { useState } from 'react'
import { Header } from '@/components/Header'
import { BlogListing } from '@/components/BlogListing'
import { PostDetail } from '@/components/PostDetail'
import { blogPosts, author } from '@/lib/blogData'
import { BlogPost } from '@/types/blog'
import { Toaster } from '@/components/ui/sonner'

function App() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null)

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header author={author} />
      
      {selectedPost ? (
        <PostDetail 
          post={selectedPost} 
          onBack={() => setSelectedPost(null)} 
        />
      ) : (
        <BlogListing 
          posts={blogPosts} 
          onPostClick={setSelectedPost} 
        />
      )}

      <Toaster />
    </div>
  )
}

export default App