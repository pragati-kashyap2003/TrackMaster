import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Icons } from "@/components/icons";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <Icons.logo className="h-7 w-7 text-primary" />
          TrackMaster
        </Link>
        <nav className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Sign Up</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-grow">
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 text-center">
          <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tighter mb-6">
            Master Your Money, Master Your Life.
          </h1>
          <p className="max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground mb-10">
            TrackMaster is the smart, simple way to manage your expenses, plan your budget, and achieve your financial goals. Get started for free today.
          </p>
          <Button size="lg" asChild>
            <Link href="/dashboard">Go to Dashboard</Link>
          </Button>
        </section>

        <section className="bg-muted/50 py-20 md:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-headline font-bold">All-in-One Financial Control</h2>
              <p className="max-w-2xl mx-auto text-muted-foreground mt-4">
                From tracking every penny to getting AI-powered insights, TrackMaster has you covered.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <FeatureCard
                icon={<Icons.dashboard className="h-8 w-8" />}
                title="Intuitive Dashboard"
                description="Get a crystal-clear overview of your financial health with interactive charts and graphs."
              />
              <FeatureCard
                icon={<Icons.transactions className="h-8 w-8" />}
                title="Effortless Tracking"
                description="Add, edit, and categorize expenses in seconds. Automate recurring payments with ease."
              />
              <FeatureCard
                icon={<Icons.aiTips className="h-8 w-8" />}
                title="AI-Powered Tips"
                description="Receive personalized, AI-driven advice to optimize your budget and save more money."
              />
            </div>
          </div>
        </section>
      </main>
      <footer className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} TrackMaster. All rights reserved.</p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <Card className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
      <CardHeader className="items-center">
        <div className="bg-primary/10 text-primary p-4 rounded-full mb-4">
          {icon}
        </div>
        <CardTitle className="font-headline">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
