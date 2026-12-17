import {
  Rocket,
  Activity,
  TrendingUp,
  Workflow,
  ListChecks,
  Sparkles,
  LayoutGrid,
  Link2,
} from "lucide-react";

import pulse1 from "../assets/tour/pulse-1.png";
import pulse2 from "../assets/tour/pulse-2.png";
import pulse3 from "../assets/tour/pulse-3.png";

export const businessPulse = {
  title: "Business Pulse",
  icon: Activity,
  tour: {
    screens: [
      {
        label: "Dashboard",
        image: pulse1,
        spots: [
          {
            x: 82.5,
            y: 6.5,
            w: 9,
            h: 5.8,
            dot: [80.2, 9.4],
            title: "New command",
            desc: "Tell Arazen what to do in plain words, right from Pulse.",
            tips: ["Results appear in Live Activity."],
          },
          {
            x: 71.4,
            y: 16.6,
            w: 26.6,
            h: 5.4,
            dot: [69.6, 16.2],
            title: "Time range",
            desc: "Switch between Live, Today, This Week, This Month or pick a date.",
            tips: ["Every card on the page updates together."],
          },
          {
            x: 1.2,
            y: 17.8,
            w: 35,
            h: 18.6,
            dot: [35.3, 22.5],
            title: "Daily summary",
            desc: "A greeting and a one-line headline of how your business is moving today.",
          },
          {
            x: 1.3,
            y: 40.6,
            w: 45.2,
            h: 22,
            dot: [0.5, 41.5],
            title: "KPI cards",
            desc: "Revenue, new leads, active workflows, actions completed and messages handled.",
            tips: [
              "A green arrow means the number improved.",
              "Revenue shows a dash until you connect billing.",
            ],
          },
          {
            x: 47.2,
            y: 23.8,
            w: 51,
            h: 38.8,
            dot: [47.8, 27.6],
            title: "Business Momentum",
            desc: "A live chart of the last 24 hours: actions, workflow runs, AI calls and AI tokens.",
            tips: [
              "Hover the chart to compare an hour with your average.",
              "Peaks show your busiest hours.",
            ],
          },
          {
            x: 1.2,
            y: 64.3,
            w: 97,
            h: 34.3,
            dot: [0.5, 63.2],
            title: "Signals to Outcomes",
            desc: "How work flows through five stages: Signals, AI Processing, Human in Loop, Execution and Outcomes.",
            tips: [
              "Zero or clear means nothing is waiting.",
              "Click View all activity for the full history.",
            ],
          },
          {
            x: 22.5,
            y: 89,
            w: 55.4,
            h: 10,
            dot: [22.2, 89.8],
            title: "App dock",
            desc: "Jump between Pulse, Tasks, Inbox, WhatsApp, Files, Command, Workspaces, Campaigns, Automations and Control.",
            tips: ["Red and orange badges show items waiting for you."],
          },
        ],
      },
      {
        label: "Activity & insights",
        image: pulse2,
        spots: [
          {
            x: 1.3,
            y: 2.3,
            w: 32.3,
            h: 94,
            title: "Live Activity",
            desc: "Real-time updates from your agents, like Email Agent and Task Manager.",
            tips: [
              "Click the info icon for details.",
              "Use All Activity to filter the list.",
            ],
          },
          {
            x: 34.5,
            y: 2.3,
            w: 32.6,
            h: 94,
            title: "Focus for Today",
            desc: "Items that need you right now, with a red badge for the count.",
            tips: [
              "Filter by All, Approvals, Tasks or Follow Ups.",
              "Click Pop out to open it in its own window.",
            ],
          },
          {
            x: 68,
            y: 2.3,
            w: 30.4,
            h: 94,
            title: "AI Insights",
            desc: "Recommendations from Arazen, like overdue tasks, big open deals and routines to automate.",
            tips: ["Click an insight to jump to what it refers to."],
          },
          {
            x: 68.9,
            y: 71.1,
            w: 28.6,
            h: 23.2,
            title: "Key Metrics Trend",
            desc: "Mini charts for Actions, Workflow runs, AI calls and AI tokens.",
            tips: ["Change the period with the Last 7 days button."],
          },
        ],
      },
      {
        label: "Status & snapshot",
        image: pulse3,
        spots: [
          {
            x: 1.4,
            y: 1.8,
            w: 82.8,
            h: 23.4,
            title: "Status cards",
            desc: "Pending approvals, overdue tasks, AI agent runs, WhatsApp, Email and human effort avoided.",
            tips: [
              "Click Overdue tasks to open them.",
              "Link WhatsApp through Open connectors.",
            ],
          },
          {
            x: 1.5,
            y: 34.5,
            w: 96.6,
            h: 60.2,
            title: "Business snapshot",
            desc: "Sales, revenue, your team and your customers over the last 24 hours.",
          },
          {
            x: 2.3,
            y: 45.6,
            w: 23.1,
            h: 49,
            title: "Sales",
            desc: "Open pipeline, new leads and follow-ups due.",
            tips: ["Click Open CRM to go deeper."],
          },
          {
            x: 26.2,
            y: 45.6,
            w: 23.1,
            h: 49,
            title: "Revenue",
            desc: "Payments received, overdue invoices and today's transactions.",
            tips: [
              "Click Connect billing to link Razorpay, Stripe or Zoho Books.",
            ],
          },
          {
            x: 50.2,
            y: 45.6,
            w: 23.1,
            h: 49,
            title: "Team & tasks",
            desc: "Tasks completed today, plus open, overdue and due-soon counts.",
          },
          {
            x: 74.1,
            y: 45.6,
            w: 23.1,
            h: 49,
            title: "Customers",
            desc: "Emails waiting on you and overdue replies.",
            tips: ["Click Open Inbox to reply."],
          },
        ],
      },
    ],
  },
  sections: [
    {
      id: "getting-started",
      title: "Getting started",
      icon: Rocket,
      desc: "Learn what Business Pulse is and how to read your daily operating view.",
      articles: [
        {
          id: "what-is-business-pulse",
          title: "What is Business Pulse?",
          intro:
            "Business Pulse is your daily operating view. It shows what changed, what needs you, and what Arazen should do next.",
          steps: [
            "Click Pulse in the bottom dock to open Business Pulse.",
            "Read the greeting and the five KPI cards below it.",
            "Scroll down for Signals to Outcomes, Live Activity, Focus for Today and AI Insights.",
          ],
          tip: "The Live badge means the numbers are updating in real time.",
        },
        {
          id: "time-range",
          title: "Switch between Live, Today, This Week and This Month",
          intro: "Change the time range to see how your business is moving.",
          steps: [
            "Use the buttons at the top right of the page: Live, Today, This Week, This Month.",
            "Click the date button to pick a specific day.",
            "All cards and charts update to the selected period.",
          ],
        },
        {
          id: "new-command",
          title: "Create a New command",
          intro: "Ask Arazen to do something straight from Pulse.",
          steps: [
            "Click New command at the top right.",
            "Type what you want Arazen to do.",
            "Confirm and follow the result in Live Activity.",
          ],
        },
        {
          id: "refresh-customise",
          title: "Refresh and customise the page",
          intro: "Reload the latest data or adjust what you see.",
          steps: [
            "Click the refresh icon next to New command to reload the data.",
            "Click the sliders icon to adjust your view.",
          ],
        },
      ],
    },
    {
      id: "business-momentum",
      title: "Business Momentum",
      icon: TrendingUp,
      desc: "Track activity across the last 24 hours with a live chart.",
      articles: [
        {
          id: "read-momentum-chart",
          title: "Read the Business Momentum chart",
          intro:
            "The chart shows the last 24 hours by hour: Actions, Workflow runs, AI calls and AI tokens.",
          steps: [
            "Look at the legend at the top right to see each line's colour.",
            "Hover over the chart to see a tooltip, for example High activity and +172% vs avg.",
            "Use the time labels along the bottom, from earlier to Now, to find busy hours.",
          ],
          tip: "Peaks show when your team and AI agents were most active.",
        },
        {
          id: "kpi-cards",
          title: "Understand the KPI cards",
          intro:
            "Five cards under the greeting summarise your day at a glance.",
          steps: [
            "Revenue shows your billing total. Click Connect billing if it shows a dash.",
            "New Leads, Active Workflows and Actions Completed show today's counts.",
            "Messages Handled shows how many messages Arazen dealt with today.",
            "A green arrow with a percentage means the number improved.",
          ],
        },
      ],
    },
    {
      id: "signals-outcomes",
      title: "Signals to Outcomes",
      icon: Workflow,
      desc: "See how work flows from incoming signals to results.",
      articles: [
        {
          id: "five-stages",
          title: "The five stages of work",
          intro:
            "From Signals to Outcomes shows the live flow of work across your business in five stages.",
          steps: [
            "Signals: leads, emails, messages and data coming in.",
            "AI Processing: agents analyse, enrich and draft.",
            "Human in Loop: approvals and collaboration.",
            "Execution: tasks, campaigns and follow-ups running.",
            "Outcomes: revenue, growth and efficiency.",
          ],
          tip: "Each stage shows a count. Zero or clear means nothing is waiting.",
        },
        {
          id: "view-all-activity",
          title: "Open all activity",
          intro: "See the full history behind the flow.",
          steps: [
            "Click View all activity at the top right of the section.",
            "Browse the full list of events.",
          ],
        },
      ],
    },
    {
      id: "live-focus",
      title: "Live Activity & Focus",
      icon: ListChecks,
      desc: "Follow agent activity and handle the items that need you.",
      articles: [
        {
          id: "live-activity",
          title: "Use Live Activity",
          intro:
            "Live Activity lists real-time updates from agents such as Email Agent and Task Manager.",
          steps: [
            "Find an update with its time and the agent that ran it.",
            "Click the info icon to see more details.",
            "Click the arrow to open the item.",
            "Use the All Activity filter to narrow the list.",
          ],
        },
        {
          id: "focus-for-today",
          title: "Work through Focus for Today",
          intro:
            "Focus for Today shows the items that need your attention right now.",
          steps: [
            "Check the red badge, for example 2 items need attention.",
            "Filter with the tabs: All, Approvals, Tasks and Follow Ups.",
            "Tick an item when done, or click Follow up, Review, Task or Open.",
            "Click Pop out to open the list in its own window.",
          ],
        },
      ],
    },
    {
      id: "ai-insights",
      title: "AI Insights",
      icon: Sparkles,
      desc: "Get recommendations and trends from Arazen.",
      articles: [
        {
          id: "use-ai-insights",
          title: "Use AI Insights",
          intro:
            "AI Insights gives you key recommendations, like overdue tasks, big open deals and routines to automate.",
          steps: [
            "Read the list of insights and their short descriptions.",
            "Click an insight to jump to the task, deal or template behind it.",
          ],
          tip: "If no workflow is switched on, an insight will suggest starting from a template.",
        },
        {
          id: "key-metrics-trend",
          title: "Read Key Metrics Trend",
          intro:
            "Mini charts show how Actions, Workflow runs, AI calls and AI tokens are trending.",
          steps: [
            "Find the Key Metrics Trend section under AI Insights.",
            "Click the date button, for example Last 7 days, to change the period.",
            "Compare the percentage and line for each metric.",
          ],
        },
      ],
    },
    {
      id: "status-snapshot",
      title: "Status cards & snapshot",
      icon: LayoutGrid,
      desc: "Check approvals, tasks, agent runs and your business snapshot.",
      articles: [
        {
          id: "status-cards",
          title: "Read the status cards",
          intro: "A row of cards gives a quick status of key areas.",
          steps: [
            "Pending approvals shows what is waiting for you.",
            "Overdue tasks shows tasks past their due date. Click to open them.",
            "AI agent runs shows runs in the last 7 days and the success rate.",
            "WhatsApp and Email show linked channels and drafts waiting.",
            "Human effort avoided shows the time saved by completed runs today.",
          ],
        },
        {
          id: "business-snapshot",
          title: "Use the Business snapshot",
          intro:
            "The snapshot covers Sales, Revenue, Team & tasks and Customers for the last 24 hours unless noted.",
          steps: [
            "Sales: open pipeline, new leads and follow-ups due. Click Open CRM to go deeper.",
            "Revenue: click Connect billing to see payments and invoices.",
            "Team & tasks: tasks completed today, plus open, overdue and due soon.",
            "Customers: emails waiting on you and overdue replies. Click Open Inbox to reply.",
          ],
        },
      ],
    },
    {
      id: "connect-data",
      title: "Connect your data",
      icon: Link2,
      desc: "Link billing and messaging so Pulse shows complete numbers.",
      articles: [
        {
          id: "connect-billing",
          title: "Connect billing",
          intro:
            "Connect a billing tool to see payments received, overdue invoices and today's transactions.",
          steps: [
            "Click Connect billing on the Revenue card.",
            "Choose Razorpay, Stripe or Zoho Books.",
            "Follow the prompts to authorise.",
          ],
        },
        {
          id: "connect-whatsapp",
          title: "Link WhatsApp",
          intro:
            "Link WhatsApp to see key customer and team messages in Pulse.",
          steps: [
            "Click Open connectors below the status cards.",
            "Select WhatsApp.",
            "Follow the prompts to link your number.",
          ],
        },
      ],
    },
  ],
};
