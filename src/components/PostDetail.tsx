import { BlogPost } from '@/types/blog'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { ArrowLeft, Clock, CalendarBlank } from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import { ScrollArea } from '@/components/ui/scroll-area'

interface PostDetailProps {
  post: BlogPost
  onBack: () => void
}

export function PostDetail({ post, onBack }: PostDetailProps) {
  const renderContent = (content: string) => {
    const sections = content.split('\n\n')
    
    return sections.map((section, index) => {
      if (section.startsWith('## ')) {
        return (
          <h2 key={index} className="text-2xl md:text-3xl font-semibold text-foreground mt-8 mb-4">
            {section.replace('## ', '')}
          </h2>
        )
      }
      
      if (section.startsWith('### ')) {
        return (
          <h3 key={index} className="text-xl md:text-2xl font-medium text-foreground mt-6 mb-3">
            {section.replace('### ', '')}
          </h3>
        )
      }
      
      if (section.startsWith('```')) {
        const code = section.replace(/```\w*\n?/, '').replace(/```$/, '')
        return (
          <div key={index} className="code-block my-6">
            <pre><code>{code}</code></pre>
          </div>
        )
      }
      
      if (section.match(/^\d+\./)) {
        const items = section.split('\n').filter(line => line.trim())
        return (
          <ol key={index} className="list-decimal list-inside space-y-2 my-4 text-foreground">
            {items.map((item, i) => (
              <li key={i}>{item.replace(/^\d+\.\s*/, '')}</li>
            ))}
          </ol>
        )
      }
      
      if (section.startsWith('- ')) {
        const items = section.split('\n').filter(line => line.trim())
        return (
          <ul key={index} className="list-disc list-inside space-y-2 my-4 text-foreground">
            {items.map((item, i) => (
              <li key={i}>{item.replace(/^-\s*/, '')}</li>
            ))}
          </ul>
        )
      }
      
      if (section.includes('`') && !section.startsWith('```')) {
        const parts = section.split(/(`[^`]+`)/)
        return (
          <p key={index} className="text-foreground mb-4 leading-relaxed">
            {parts.map((part, i) => 
              part.startsWith('`') && part.endsWith('`') ? (
                <code key={i} className="bg-secondary/50 px-2 py-0.5 rounded text-primary font-mono text-sm">
                  {part.slice(1, -1)}
                </code>
              ) : (
                <span key={i}>{part}</span>
              )
            )}
          </p>
        )
      }
      
      if (section.startsWith('**') || section.includes('**')) {
        const parts = section.split(/(\*\*[^*]+\*\*)/)
        return (
          <p key={index} className="text-foreground mb-4 leading-relaxed">
            {parts.map((part, i) => 
              part.startsWith('**') && part.endsWith('**') ? (
                <strong key={i} className="font-semibold text-primary">
                  {part.slice(2, -2)}
                </strong>
              ) : (
                <span key={i}>{part}</span>
              )
            )}
          </p>
        )
      }
      
      if (section.trim()) {
        return (
          <p key={index} className="text-foreground mb-4 leading-relaxed">
            {section}
          </p>
        )
      }
      
      return null
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen"
    >
      <div className="max-w-4xl mx-auto px-6 md:px-8 py-8 md:py-12">
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-8 text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to posts
        </Button>

        <article className="prose">
          <div className="mb-8">
            <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
              <div className="flex items-center gap-2">
                <CalendarBlank size={18} weight="regular" />
                <span>{new Date(post.date).toLocaleDateString('en-US', { 
                  month: 'long', 
                  day: 'numeric', 
                  year: 'numeric' 
                })}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={18} weight="regular" />
                <span>{post.readingTime} minute read</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              {post.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="text-xs uppercase tracking-wider bg-secondary/50 text-primary"
                >
                  {tag}
                </Badge>
              ))}
            </div>

            <Separator className="bg-border" />
          </div>

          <div className="prose-content">
            {renderContent(post.content)}
          </div>
        </article>
      </div>
    </motion.div>
  )
}
