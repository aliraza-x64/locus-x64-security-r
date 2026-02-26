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
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
    >
      <Card
        className="p-6 cursor-pointer border-border hover:border-primary/50 transition-all duration-200 bg-card/50 backdrop-blur-sm hover:shadow-lg hover:shadow-primary/10 group"
        onClick={onClick}
      >
        <div className="flex flex-col gap-4">
          <div>
            <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
              {post.title}
            </h2>
            <p className="text-muted-foreground text-sm md:text-base line-clamp-3">
              {post.excerpt}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="text-xs uppercase tracking-wider bg-secondary/50 hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                {tag}
              </Badge>
            ))}
          </div>

          <div className="flex items-center gap-4 text-xs md:text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <CalendarBlank size={16} weight="regular" />
              <span>{new Date(post.date).toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric', 
                year: 'numeric' 
              })}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock size={16} weight="regular" />
              <span>{post.readingTime} min read</span>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
