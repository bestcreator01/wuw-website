import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 gradient-sunrise opacity-10" />
        <div className="container relative z-10 mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h1 className="text-4xl font-bold mb-6" style={{ fontFamily: "var(--font-display)" }}>
              About WakeUpWars
            </h1>
            <p className="text-xl text-muted-foreground">
              Revolutionizing the way the world wakes up, one challenge at a time.
            </p>
          </div>

          <div className="grid gap-12 md:grid-cols-2 items-center mb-20">
            <div>
              <h2 className="text-2xl font-bold mb-4">Project Overview</h2>
              <p className="text-lg text-muted-foreground mb-6">
                WakeUpWars is a social alarm clock application designed to solve the chronic issue of oversleeping and
                morning grogginess. Unlike traditional alarms that are easily snoozed or ignored, WakeUpWars requires
                users to complete interactive challenges to turn off the alarm.
              </p>
              <p className="text-lg text-muted-foreground">
                By integrating social features, competitive leaderboards, and a betting system, we transform the mundane
                task of waking up into an engaging game. Users can challenge friends, join groups, and earn rewards for
                consistent wake-up habits.
              </p>
            </div>
            <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
              <Image src="/app-screenshot-1.png" alt="WakeUpWars Interface" fill className="object-cover object-top" />
            </div>
          </div>

          <div className="grid gap-12 md:grid-cols-2 items-center mb-20">
            <div className="order-2 md:order-1 relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
              <Image src="/app-screenshot-2.png" alt="WakeUpWars Features" fill className="object-cover object-top" />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-2xl font-bold mb-4">The Problem We Solve</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Traditional alarm clocks fail because they don't engage the brain. The "snooze" button is too easy to
                hit, leading to fragmented sleep and "sleep inertia."
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Badge variant="secondary" className="mt-1">
                    1
                  </Badge>
                  <span>Eliminates unconscious snoozing through active engagement</span>
                </li>
                <li className="flex items-start gap-3">
                  <Badge variant="secondary" className="mt-1">
                    2
                  </Badge>
                  <span>Reduces sleep inertia by stimulating cognitive function immediately</span>
                </li>
                <li className="flex items-start gap-3">
                  <Badge variant="secondary" className="mt-1">
                    3
                  </Badge>
                  <span>Provides social accountability to ensure you actually get out of bed</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold mb-8 text-center">Technologies Used</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {["React Native", "Firebase", "Node.js", "Google Cloud", "TypeScript", "Redux", "Socket.io", "Jest"].map(
                (tech) => (
                  <Card key={tech} className="text-center hover:shadow-md transition-shadow">
                    <CardContent className="pt-6">
                      <div className="font-semibold">{tech}</div>
                    </CardContent>
                  </Card>
                ),
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
