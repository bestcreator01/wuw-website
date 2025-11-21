import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Mail, Linkedin, Github } from "lucide-react"

export default function TeamPage() {
  const team = [
    {
      name: "Alex Johnson",
      role: "Lead Developer",
      bio: "Alex is a senior computer science student with a passion for mobile development and user experience design. With a background in cognitive psychology, he focuses on creating interfaces that are not just functional but habit-forming. His capstone research explored the relationship between gamification and morning routine consistency.",
      image: "/diverse-person-portrait.png",
    },
    {
      name: "Sarah Chen",
      role: "UI/UX Designer",
      bio: "Sarah brings 4 years of design experience to the team. She specializes in creating accessible, delightful interactions that make complex tasks feel simple. Her work on WakeUpWars focuses on the 'joy of use' - ensuring that even a wake-up alarm can be a pleasant visual experience.",
      image: "/diverse-person-portrait.png",
    },
    {
      name: "Michael Ross",
      role: "Backend Engineer",
      bio: "Michael is the architect behind our scalable server infrastructure. He ensures that thousands of users can compete in real-time without latency. His interests include distributed systems, cloud architecture, and competitive gaming.",
      image: "/diverse-person-portrait.png",
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 gradient-sunrise opacity-10" />
        <div className="container relative z-10 mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h1 className="text-4xl font-bold mb-6" style={{ fontFamily: "var(--font-display)" }}>
              Meet The Team
            </h1>
            <p className="text-xl text-muted-foreground">
              The passionate individuals behind WakeUpWars working to make your mornings better.
            </p>
          </div>

          <div className="space-y-24 max-w-5xl mx-auto">
            {team.map((member, index) => (
              <div
                key={member.name}
                className={`flex flex-col gap-12 items-center ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                <div className="w-full md:w-1/2 flex justify-center">
                  <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white shadow-xl">
                    <Image src={member.image || "/placeholder.svg"} alt={member.name} fill className="object-cover" />
                  </div>
                </div>
                <div className="w-full md:w-1/2 text-center md:text-left">
                  <h2 className="text-3xl font-bold mb-2">{member.name}</h2>
                  <p className="text-primary font-semibold mb-6">{member.role}</p>
                  <p className="text-lg text-muted-foreground mb-8 leading-relaxed">{member.bio}</p>
                  <div
                    className={`flex gap-4 ${index % 2 === 0 ? "justify-center md:justify-start" : "justify-center md:justify-end"}`}
                  >
                    <Button variant="outline" size="icon" className="rounded-full bg-transparent">
                      <Mail className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" className="rounded-full bg-transparent">
                      <Linkedin className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" className="rounded-full bg-transparent">
                      <Github className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
