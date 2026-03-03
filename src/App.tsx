import { useState } from 'react'
import { LandingPage } from '@/components/LandingPage'
import { Header } from '@/components/Header'
import { BlogListing } from '@/components/BlogListing'
import { PostDetail } from '@/components/PostDetail'
import { blogPosts, author } from '@/lib/blogData'
import { BlogPost } from '@/types/blog'
import { Toaster } from '@/components/ui/sonner'

type View = 'landing' | 'blog' | 'post'

function App() {
  const [currentView, setCurrentView] = useState<View>('landing')
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null)

  const handleEnterBlog = () => {
    setCurrentView('blog')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handlePostClick = (post: BlogPost) => {
    setSelectedPost(post)
    setCurrentView('post')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleBack = () => {
    setSelectedPost(null)
    setCurrentView('blog')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleLogoClick = () => {
    setCurrentView('landing')
    setSelectedPost(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {currentView === 'landing' ? (
        <LandingPage author={author} onEnterBlog={handleEnterBlog} />
      ) : (
        <>
          <Header author={author} onLogoClick={handleLogoClick} />
          
          {currentView === 'post' && selectedPost ? (
            <PostDetail 
              post={selectedPost} 
              onBack={handleBack} 
            />
          ) : (
            <BlogListing 
              posts={blogPosts} 
              onPostClick={handlePostClick} 
            />
          )}
        </>
      )}

      <Toaster />
    </div>
  )
}

export default App