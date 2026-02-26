import { Author } from '@/types/blog'
import { Logo } from '@/components/Logo'
import { Button } from '@/components/ui/button'
import { GithubLogo, TwitterLogo } from '@phosphor-icons/react'

interface HeaderProps {
  author: Author
}

export function Header({ author }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-4 md:py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="transition-transform hover:scale-105">
              <Logo size={48} />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-foreground">
                {author.name}
              </h1>
              <p className="text-sm text-muted-foreground font-mono">{author.handle}</p>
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
