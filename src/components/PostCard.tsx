import { BlogPost } from '@/types/blog'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Clock, CalendarBlank } from '@phosphor-icons/react'
import { motion } from 'framer-motion'

interface PostCardProps {
  post: BlogPost
  onClick: () => void
}

export function PostCard({ post, onClick }: PostCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
      className="h-full"
    >
      <Card
        className="relative h-full p-7 cursor-pointer border-border/60 hover:border-primary/70 transition-all duration-300 bg-card/70 backdrop-blur-sm hover:shadow-2xl hover:shadow-primary/10 group overflow-hidden"
        onClick={onClick}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl" />
        
        <div className="relative flex flex-col gap-5 h-full">
          <div className="flex-1">
            <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300 line-clamp-2 leading-tight">
              {post.title}
            </h2>
            <p className="text-muted-foreground text-sm md:text-base line-clamp-3 leading-relaxed">
              {post.excerpt}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="text-xs uppercase tracking-wider bg-secondary/60 border border-border/50 hover:bg-primary/20 hover:text-primary hover:border-primary/50 transition-all duration-200 font-medium backdrop-blur-sm"
              >
                {tag}
              </Badge>
            ))}
          </div>

          <div className="flex items-center gap-5 text-xs text-muted-foreground font-mono">
            <div className="flex items-center gap-2">
              <CalendarBlank size={16} weight="regular" className="text-primary/70" />
              <span>{new Date(post.date).toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric', 
                year: 'numeric' 
              })}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} weight="regular" className="text-accent/70" />
              <span>{post.readingTime} min</span>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
