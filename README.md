# Inspiration
I’ve always felt a little annoyed that learning a genuinely useful skill usually starts with a paywall. At the same time, almost everyone I know is quietly good at something—whether it's editing, coding, design, or just explaining a tough concept without making it boring. The talent is already there; it’s just scattered.

I built SkillSwap around a simple question: what if we traded skills the way we used to trade notes, instead of pulling out a card every time we wanted to learn?

# What it does
SkillSwap is a skill-bartering web platform built for students, hobbyists, and freelancers who’d rather swap knowledge than pay for another course:

### Start with real people: 
A clean landing page with an About Us section, email/phone/Google sign-in with simulated 6-digit OTP verification, and onboarding where you list your real skills and learning goals.
### Fair matching, not guesswork: 
It looks for direct 2-way swaps first. When no direct pair exists, it runs a bounded 3-way cycle search (A teaches B, B teaches C, C teaches A) and spells out who teaches what to whom.
### A space to actually learn: 
Once matched, your Current Barter Partner workspace gives you five practical tools—Meet (meeting link sharing), Homework (assigning and checking off tasks), Test (quick quizzes/challenges), Accountability (shared check-ins), and Chat (for anyone who prefers texting over video calls).
### Clear flow & safety: 
Separate tabs for Recommendations, Requests, Exchanges (Lined Up & History), My Skills, Learning Goals, and Safety & Limits (request caps, duplicate suppression, reporting, and blocking).

# How I built it
Frontend: React + Vite
Styling: Tailwind CSS
Icons: Lucide React
State & Storage: Client-side state with browser localStorage so everything persists cleanly during the prototype demo.
Matching Logic: Safety/duplicate filtering first, then direct pair matching, followed by a bounded depth-first search (DFS) for 3-way swap cycles.

# Challenges I faced
Making the platform feel warm and easy to navigate—not like a cluttered spreadsheet—took a lot of rethinking. On the logic side, suppressing duplicate requests and respecting blocks while hunting for valid 3-way cycles was a fun puzzle. And, honestly, wiring up React/Vite locally on Windows at 4 AM while running on pure caffeine and burning eyes was its own boss battle.

# What I learned
I got a much better feel for structuring multi-screen flows in React (landing → OTP verification → onboarding → dashboard), thinking about fairness and safety right inside a matching algorithm, and designing small accountability features that help two strangers actually follow through.

# What's next for SkillSwap
### Real authentication: 
Swapping the simulated OTP flow for real authentication (Firebase Auth or Supabase Auth).
### Live cloud database: 
Moving from localStorage to a live cloud database so real users can match and chat in real time.
### Automated video calls: 
Connecting the Google Calendar API so the Meet button generates real Google Meet links automatically.
### AI study buddy: 
Adding an AI agent that helps barter partners learn faster by generating custom homework assignments and quick tests on the fly.
### Leaderboards & points: 
Ranking people who are learning the same skill and adding a points system to spark healthy competition and keep everyone motivated.
### Gamified UI: 
Turning the interface into a game-like experience (streaks, levels, badges, and progress bars) so learners actually want to open the app every day.
### Skill-to-action LLM: 
Integrating an LLM that suggests real-world ideas, mini-projects, and places where users can actually put their newly learned skills to use.
