import { FeatureSection } from "@/components/sections/features/feature-section"
import { CTASection } from "@/components/sections/cta/cta-section"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlarmClock, Users, Trophy, Gamepad2, Target, Sparkles, Clock, Zap, Star } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen">
      <section className="relative min-h-[600px] overflow-hidden">
        {/* Gradient background */}
        <div className="absolute inset-0 gradient-sunrise" />
        <div className="absolute inset-0 gradient-waves" />

        {/* Decorative stars */}
        <div className="absolute left-[10%] top-[15%] text-4xl animate-twinkle">✨</div>
        <div className="absolute right-[15%] top-[25%] text-3xl animate-twinkle" style={{ animationDelay: "0.5s" }}>
          ⭐
        </div>
        <div className="absolute left-[20%] top-[60%] text-2xl animate-twinkle" style={{ animationDelay: "1s" }}>
          ✨
        </div>
        <div className="absolute right-[25%] top-[70%] text-3xl animate-twinkle" style={{ animationDelay: "1.5s" }}>
          ⭐
        </div>
        <div className="absolute left-[70%] top-[40%] text-2xl animate-twinkle" style={{ animationDelay: "0.8s" }}>
          ✨
        </div>

        {/* Hero content */}
        <div className="container relative z-10 mx-auto px-4 py-24 md:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-8 flex justify-center animate-float">
              <Image
                src="/wakeupwars-logo.png"
                alt="WakeUpWars Logo"
                width={400}
                height={120}
                className="w-full max-w-md"
                priority
              />
            </div>

            <h1
              className="mb-6 text-balance text-3xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {"Turn Your Alarm Into An Epic Battle"}
            </h1>
            <p className="mb-8 text-pretty text-lg text-white/90 md:text-xl">
              {
                "Complete challenges, compete with friends, and never hit snooze again. Make waking up the most engaging part of your day."
              }
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/download">
                <Button size="lg" className="bg-chart-5 text-foreground hover:bg-chart-5/90 font-semibold text-lg px-8">
                  {"Download Now"}
                </Button>
              </Link>
              <Link href="/about">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white/20 backdrop-blur-sm text-white border-white/30 hover:bg-white/30"
                >
                  {"About"}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FeatureSection
        title="Wake Up. Play. Win."
        description="Transform your morning routine into an interactive, competitive experience"
        variant="cards"
        columns={3}
        padding="xl"
        background="default"
        features={[
          {
            icon: <Gamepad2 className="h-6 w-6" />,
            title: "Interactive Challenges",
            description:
              "Complete Sudoku, word games, typing races, and more to turn off your alarm. Stay engaged and fully awake.",
          },
          {
            icon: <Users className="h-6 w-6" />,
            title: "Compete With Friends",
            description:
              "Form groups, create challenges, and compete on leaderboards. Social accountability keeps you motivated.",
          },
          {
            icon: <Trophy className="h-6 w-6" />,
            title: "Betting & Rewards",
            description: "Place bets on performances, earn points, and win real rewards. Make every morning count.",
          },
          {
            icon: <Target className="h-6 w-6" />,
            title: "Personal Challenges",
            description: "Customize your wake-up times, choose your games, and build consistent morning habits.",
          },
          {
            icon: <Star className="h-6 w-6" />,
            title: "Skill Levels & Badges",
            description: "Track your progress, level up your skills, and unlock achievement badges as you improve.",
          },
          {
            icon: <Zap className="h-6 w-6" />,
            title: "Multiplayer Games",
            description:
              "Race against friends in real-time multiplayer games. Turn waking up into a competitive sport.",
          },
        ]}
      />

      <section className="container mx-auto px-4 py-24 bg-muted/30">
        <div className="mb-12 text-center">
          <Badge className="mb-4 bg-primary text-primary-foreground" variant="secondary">
            <Clock className="mr-2 h-4 w-4" />
            {"How It Works"}
          </Badge>
          <h2
            className="mb-4 text-balance text-3xl font-bold tracking-tight md:text-4xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {"Three Steps to Better Mornings"}
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground">
            {"Getting started with WakeUpWars is simple. Set your challenge, wake up, and compete."}
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
          <Card className="border-2 border-primary/20 bg-gradient-to-br from-chart-1/5 to-transparent">
            <CardHeader>
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground text-3xl font-bold">
                {"1"}
              </div>
              <CardTitle className="text-2xl">{"Set Your Challenge"}</CardTitle>
              <CardDescription className="text-base">
                {"Choose your wake-up times, select games, and invite friends to join your group challenge."}
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 border-secondary/20 bg-gradient-to-br from-chart-2/5 to-transparent">
            <CardHeader>
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground text-3xl font-bold">
                {"2"}
              </div>
              <CardTitle className="text-2xl">{"Complete Games"}</CardTitle>
              <CardDescription className="text-base">
                {"When your alarm goes off, complete the challenge to turn it off. No snoozing allowed!"}
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-2 border-accent/20 bg-gradient-to-br from-chart-3/5 to-transparent">
            <CardHeader>
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent text-accent-foreground text-3xl font-bold">
                {"3"}
              </div>
              <CardTitle className="text-2xl">{"Win Rewards"}</CardTitle>
              <CardDescription className="text-base">
                {"Earn points, climb leaderboards, and win real rewards. The best performer takes it all!"}
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      <section className="container mx-auto px-4 py-24">
        <div className="mb-12 text-center">
          <h2
            className="mb-4 text-balance text-3xl font-bold tracking-tight md:text-4xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {"Endless Variety of Games"}
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground">
            {"From brain teasers to physical challenges, we have something for everyone"}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { title: "Word Games", games: ["Wordle", "Crossword", "Word Search", "Boggle"], emoji: "📝" },
            { title: "Logic Games", games: ["Sudoku", "2048", "Pattern Memory", "Solitaire"], emoji: "🧩" },
            { title: "Speed Games", games: ["Typing Race", "Quick Math", "Reaction Time", "Flash Cards"], emoji: "⚡" },
            {
              title: "Physical Tasks",
              games: ["Take a Photo", "Facial Expressions", "Shake Phone", "Movement"],
              emoji: "🏃",
            },
          ].map((category) => (
            <Card key={category.title} className="hover:shadow-lg transition-all">
              <CardHeader>
                <div className="text-5xl mb-2">{category.emoji}</div>
                <CardTitle>{category.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.games.map((game) => (
                    <Badge key={game} variant="secondary">
                      {game}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/10 to-secondary/10" />
        <div className="container relative z-10 mx-auto px-4">
          <div className="mb-12 text-center">
            <Badge className="mb-4 bg-primary text-primary-foreground">
              <Users className="mr-2 h-4 w-4" />
              {"Social Features"}
            </Badge>
            <h2
              className="mb-4 text-balance text-3xl font-bold tracking-tight md:text-4xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {"Better Together"}
            </h2>
            <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground">
              {"Connect with friends, form groups, and make waking up a team sport"}
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
            {[
              {
                icon: <Users className="h-8 w-8" />,
                title: "Friend System",
                description: "Add friends, view profiles, and challenge each other to wake-up battles",
              },
              {
                icon: <Trophy className="h-8 w-8" />,
                title: "Group Challenges",
                description: "Create custom group challenges with shared goals and competitive leaderboards",
              },
              {
                icon: <Target className="h-8 w-8" />,
                title: "Betting System",
                description: "Place bets on performances and final rankings. Winner takes all!",
              },
              {
                icon: <Star className="h-8 w-8" />,
                title: "Leaderboards",
                description: "Track your ranking and compete for the top spot in your group",
              },
              {
                icon: <Sparkles className="h-8 w-8" />,
                title: "Achievements",
                description: "Unlock badges and rewards for consistency and performance",
              },
              {
                icon: <AlarmClock className="h-8 w-8" />,
                title: "Public Challenges",
                description: "Join public challenges and compete with players worldwide",
              },
            ].map((feature) => (
              <Card key={feature.title} className="bg-card/80 backdrop-blur-sm border-2">
                <CardHeader>
                  <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        variant="centered"
        background="gradient"
        content={{
          heading: "Ready to Transform Your Mornings?",
          description:
            "Join thousands of users who have turned their alarm into an engaging, competitive experience. Download WakeUpWars today and never oversleep again.",
          primaryCTA: {
            label: "Download Now",
            href: "/download",
          },
          secondaryCTA: {
            label: "Learn More",
            href: "/about",
          },
        }}
      />
    </main>
  )
}
