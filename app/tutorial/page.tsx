import { Card, CardContent, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlarmClock, Gamepad2, Trophy, Users } from "lucide-react"

export default function TutorialPage() {
  const steps = [
    {
      title: "Set Your Alarm",
      description:
        "Open the app and tap the '+' button to create a new alarm. Choose your time, repeat days, and select the challenge type you want to face in the morning.",
      icon: <AlarmClock className="h-8 w-8" />,
    },
    {
      title: "Join a Group (Optional)",
      description:
        "Navigate to the 'Groups' tab to create or join a group. Invite friends to compete with you. This adds social accountability to your wake-up routine.",
      icon: <Users className="h-8 w-8" />,
    },
    {
      title: "Wake Up & Play",
      description:
        "When your alarm goes off, the selected game will launch immediately. You must complete the game (e.g., solve the puzzle, win the match) to turn off the alarm.",
      icon: <Gamepad2 className="h-8 w-8" />,
    },
    {
      title: "Check Your Stats",
      description:
        "After waking up, check the dashboard to see your wake-up time, points earned, and current ranking on the leaderboard. Consistency is key!",
      icon: <Trophy className="h-8 w-8" />,
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 gradient-sunrise opacity-10" />
        <div className="container relative z-10 mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h1 className="text-4xl font-bold mb-6" style={{ fontFamily: "var(--font-display)" }}>
              User Tutorial
            </h1>
            <p className="text-xl text-muted-foreground">
              Master your mornings with this quick guide to using WakeUpWars.
            </p>
          </div>

          <div className="grid gap-8 max-w-4xl mx-auto">
            {steps.map((step, index) => (
              <Card key={index} className="overflow-hidden border-none shadow-lg">
                <div className="flex flex-col md:flex-row">
                  <div className="bg-primary/10 p-8 flex items-center justify-center md:w-48 shrink-0">
                    <div className="h-16 w-16 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center">
                      {step.icon}
                    </div>
                  </div>
                  <CardContent className="p-8 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-3">
                      <Badge variant="outline" className="text-lg py-1 px-3">
                        Step {index + 1}
                      </Badge>
                    </div>
                    <CardTitle className="text-2xl mb-3">{step.title}</CardTitle>
                    <p className="text-lg text-muted-foreground">{step.description}</p>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
