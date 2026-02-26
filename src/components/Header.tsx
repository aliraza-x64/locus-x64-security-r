import { Author } from '@/types/blog'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { GithubLogo, TwitterLogo, Shield } from '@phosphor-icons/react'

interface HeaderProps {
  author: Author
}

export function Header({ author }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-4 md:py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="h-12 w-12 border-2 border-primary/30">
              <AvatarFallback className="bg-primary/10 text-primary font-mono text-lg">
                {author.name.substring(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-foreground flex items-center gap-2">
                {author.name}
                <Shield size={20} weight="fill" className="text-primary" />
              </h1>
              <p className="text-sm text-muted-foreground">{author.handle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-primary transition-colors"
              onClick={() => window.open(author.github, '_blank')}
            >
              <GithubLogo size={24} weight="regular" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-primary transition-colors"
              onClick={() => window.open(author.twitter, '_blank')}
            >
              <TwitterLogo size={24} weight="regular" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
