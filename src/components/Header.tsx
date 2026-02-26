import { Author } from '@/types/blog'
import { Logo } from '@/components/Logo'
import { Button } from '@/components/ui/button'
import { GithubLogo, TwitterLogo } from '@phosphor-icons/react'

interface HeaderProps {
  author: Author
}

export function Header({ author }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/60 backdrop-blur-xl">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5 pointer-events-none" />
      
      <div className="relative max-w-7xl mx-auto px-6 md:px-8 py-5 md:py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 md:gap-5">
            <div className="transition-all duration-300 hover:scale-110 hover:rotate-3">
              <Logo size={44} />
            </div>
            <div className="flex flex-col">
              <h1 className="text-lg md:text-xl font-bold text-foreground tracking-tight">
                {author.name}
              </h1>
              <p className="text-xs md:text-sm text-muted-foreground font-mono tracking-wide">{author.handle}</p>
            </div>
          </div>

          <div className="flex items-center gap-1 md:gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="relative text-muted-foreground hover:text-primary transition-all duration-200 hover:scale-110 group"
              onClick={() => window.open(author.github, '_blank')}
            >
              <GithubLogo size={22} weight="regular" className="group-hover:drop-shadow-[0_0_8px_oklch(0.75_0.21_340)]" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="relative text-muted-foreground hover:text-accent transition-all duration-200 hover:scale-110 group"
              onClick={() => window.open(author.twitter, '_blank')}
            >
              <TwitterLogo size={22} weight="regular" className="group-hover:drop-shadow-[0_0_8px_oklch(0.70_0.24_160)]" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
