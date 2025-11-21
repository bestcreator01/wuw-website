import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Download, Smartphone, CheckCircle2 } from "lucide-react"

export default function DownloadPage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 gradient-sunrise opacity-10" />
        <div className="container relative z-10 mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h1 className="text-4xl font-bold mb-6" style={{ fontFamily: "var(--font-display)" }}>
              Download WakeUpWars
            </h1>
            <p className="text-xl text-muted-foreground">
              Start your journey to better mornings today. Available for Android and iOS.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
            <Card className="border-2 border-primary/20">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Smartphone className="h-6 w-6" />
                </div>
                <CardTitle>Android APK</CardTitle>
                <CardDescription>Direct download for Android devices</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    Latest Version (v2.1.0)
                  </li>
                  <li className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    Requires Android 8.0+
                  </li>
                  <li className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    Size: 45 MB
                  </li>
                </ul>
                <Button className="w-full gap-2" size="lg">
                  <Download className="h-4 w-4" />
                  Download APK
                </Button>
              </CardContent>
            </Card>

            <Card className="border-2 border-secondary/20">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                  <Smartphone className="h-6 w-6" />
                </div>
                <CardTitle>iOS TestFlight</CardTitle>
                <CardDescription>Join our beta program for iPhone</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    Latest Beta Build
                  </li>
                  <li className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    Requires iOS 14.0+
                  </li>
                  <li className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    Limited Spots Available
                  </li>
                </ul>
                <Button variant="outline" className="w-full gap-2 bg-transparent" size="lg">
                  <Download className="h-4 w-4" />
                  Join TestFlight
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="mt-16 max-w-2xl mx-auto text-center">
            <h3 className="text-xl font-bold mb-4">Installation Instructions</h3>
            <div className="text-left bg-muted p-6 rounded-xl">
              <ol className="list-decimal list-inside space-y-3 text-muted-foreground">
                <li>Download the APK file to your Android device.</li>
                <li>Open the file from your notifications or file manager.</li>
                <li>If prompted, allow installation from "Unknown Sources" in your settings.</li>
                <li>Follow the on-screen prompts to complete the installation.</li>
                <li>Launch WakeUpWars and create your account!</li>
              </ol>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
