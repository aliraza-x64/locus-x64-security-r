import { useEffect } from 'react'
import { BlogPost } from '@/types/blog'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { ArrowLeft, Clock, CalendarBlank } from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import { CodeBlock } from '@/components/CodeBlock'

interface PostDetailProps {
  post: BlogPost
  onBack: () => void
}

export function PostDetail({ post, onBack }: PostDetailProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [post.id])
  const renderContent = (content: string) => {
    const sections = content.split('\n\n')
    
    return sections.map((section, index) => {
      if (section.startsWith('## ')) {
        return (
          <h2 key={index} className="text-2xl md:text-3xl font-semibold text-foreground mt-10 mb-5 bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text">
            {section.replace('## ', '')}
          </h2>
        )
      }
      
      if (section.startsWith('### ')) {
        return (
          <h3 key={index} className="text-xl md:text-2xl font-medium text-foreground mt-8 mb-4">
            {section.replace('### ', '')}
          </h3>
        )
      }
      
      if (section.startsWith('```')) {
        const match = section.match(/```(\w*)\n?([\s\S]*?)```/)
        if (match) {
          const language = match[1] || 'plaintext'
          const code = match[2].trim()
          return <CodeBlock key={index} code={code} language={language} />
        }
        return null
      }
      
      if (section.match(/^\d+\./)) {
        const items = section.split('\n').filter(line => line.trim())
        return (
          <ol key={index} className="list-decimal list-inside space-y-3 my-5 text-foreground/90 leading-relaxed">
            {items.map((item, i) => (
              <li key={i} className="pl-2">{item.replace(/^\d+\.\s*/, '')}</li>
            ))}
          </ol>
        )
      }
      
      if (section.startsWith('- ')) {
        const items = section.split('\n').filter(line => line.trim())
        return (
          <ul key={index} className="space-y-3 my-5 text-foreground/90 leading-relaxed">
            {items.map((item, i) => (
              <li key={i} className="flex items-start gap-3 pl-2">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                <span>{item.replace(/^-\s*/, '')}</span>
              </li>
            ))}
          </ul>
        )
      }
      
      if (section.includes('`') && !section.startsWith('```')) {
        const parts = section.split(/(`[^`]+`)/)
        return (
          <p key={index} className="text-foreground/90 mb-5 leading-relaxed text-base">
            {parts.map((part, i) => 
              part.startsWith('`') && part.endsWith('`') ? (
                <code key={i} className="bg-secondary/70 px-2.5 py-1 rounded-md text-primary font-mono text-sm border border-border/50">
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
          <p key={index} className="text-foreground/90 mb-5 leading-relaxed text-base">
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
          <p key={index} className="text-foreground/90 mb-5 leading-relaxed text-base">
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
      transition={{ duration: 0.4 }}
      className="min-h-screen"
    >
      <div className="max-w-4xl mx-auto px-6 md:px-8 py-10 md:py-16">
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-10 text-muted-foreground hover:text-primary transition-all duration-200 hover:translate-x-[-4px] group"
        >
          <ArrowLeft size={20} className="mr-2 group-hover:animate-pulse" />
          Back to posts
        </Button>

        <article className="prose">
          <motion.div 
            className="mb-12"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.4 }}
          >
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-foreground mb-8 leading-tight tracking-tight bg-gradient-to-br from-foreground via-primary to-accent bg-clip-text">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-5 text-sm text-muted-foreground mb-7 font-mono">
              <div className="flex items-center gap-2.5">
                <CalendarBlank size={18} weight="regular" className="text-primary/70" />
                <span>{new Date(post.date).toLocaleDateString('en-US', { 
                  month: 'long', 
                  day: 'numeric', 
                  year: 'numeric' 
                })}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock size={18} weight="regular" className="text-accent/70" />
                <span>{post.readingTime} minute read</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 mb-10">
              {post.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="text-xs uppercase tracking-wider bg-secondary/60 text-primary border border-border/50 font-medium px-3 py-1.5"
                >
                  {tag}
                </Badge>
              ))}
            </div>

            <Separator className="bg-gradient-to-r from-transparent via-border to-transparent" />
          </motion.div>

          <motion.div 
            className="prose-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            {renderContent(post.content)}
          </motion.div>
        </article>
      </div>
    </motion.div>
  )
}
