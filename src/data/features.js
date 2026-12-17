import {
  Activity,
  FolderKanban,
  Inbox,
  Files,
  Command,
  LayoutGrid,
  Megaphone,
  Workflow,
  Settings2,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export const features = [
  {
    slug: "business-pulse",
    title: "Business Pulse",
    icon: Activity,
    desc: "Track key metrics and the health of your business at a glance.",
    articles: [
      {
        title: "What is Business Pulse?",
        body: "Business Pulse gives you a live overview of your key numbers in one dashboard.",
      },
      {
        title: "Customize your dashboard",
        body: "Add, remove and rearrange widgets to show the metrics that matter to you.",
      },
      {
        title: "Understanding reports",
        body: "Learn how each metric is calculated and how to export reports.",
      },
    ],
  },
  {
    slug: "projects-and-tasks",
    title: "Projects & Tasks",
    icon: FolderKanban,
    desc: "Plan projects, assign tasks and track progress with your team.",
    articles: [
      {
        title: "Create a project",
        body: "Click New Project, add a name, members and a deadline.",
      },
      {
        title: "Assign and manage tasks",
        body: "Open a project, add tasks, set owners, priority and due dates.",
      },
      {
        title: "Track progress",
        body: "Use board and list views to see what is pending, in progress and done.",
      },
    ],
  },
  {
    slug: "inbox",
    title: "Inbox",
    icon: Inbox,
    desc: "Manage all your conversations and notifications in one place.",
    articles: [
      {
        title: "Getting started with Inbox",
        body: "All messages and notifications arrive in a single unified inbox.",
      },
      {
        title: "Filter and search messages",
        body: "Use filters and search to quickly find any conversation.",
      },
      {
        title: "Notification settings",
        body: "Choose what you get notified about and how.",
      },
    ],
  },
  {
    slug: "whatsapp",
    title: "WhatsApp",
    icon: FaWhatsapp,
    desc: "Connect WhatsApp and work with Arazen from your phone.",
    articles: [
      {
        title: "Choose a connection",
        body: "Use the Arazen AI Assistant, the Business Meta API or your personal WhatsApp.",
      },
      {
        title: "Link your number",
        body: "Send the one-time code to the assistant number or scan the QR code.",
      },
      {
        title: "Work from WhatsApp",
        body: "Ask business questions, receive alerts, create tasks and approve actions.",
      },
    ],
  },
  {
    slug: "files",
    title: "Files",
    icon: Files,
    desc: "Upload, organize and share files securely.",
    articles: [
      {
        title: "Upload files",
        body: "Drag and drop files or use the Upload button.",
      },
      {
        title: "Organize with folders",
        body: "Create folders and move files to keep everything tidy.",
      },
      {
        title: "Share and permissions",
        body: "Share files with teammates and control who can view or edit.",
      },
    ],
  },
  {
    slug: "command-center",
    title: "Command Center",
    icon: Command,
    desc: "Run quick actions and navigate faster from one place.",
    articles: [
      {
        title: "Open the Command Center",
        body: "Use the shortcut or the search icon to open it from anywhere.",
      },
      {
        title: "Quick actions",
        body: "Create tasks, open projects or jump to any page by typing.",
      },
      {
        title: "Keyboard shortcuts",
        body: "See the full list of shortcuts to work faster.",
      },
    ],
  },
  {
    slug: "workspaces",
    title: "Workspaces",
    icon: LayoutGrid,
    desc: "Separate teams, clients or departments into their own spaces.",
    articles: [
      {
        title: "Create a workspace",
        body: "Go to Workspaces and click Create Workspace.",
      },
      {
        title: "Invite members",
        body: "Invite people by email and assign roles.",
      },
      {
        title: "Switch between workspaces",
        body: "Use the workspace switcher in the top left.",
      },
    ],
  },
  {
    slug: "campaigns",
    title: "Campaigns",
    icon: Megaphone,
    desc: "Create, schedule and measure your marketing campaigns.",
    articles: [
      {
        title: "Create a campaign",
        body: "Choose a goal, audience and content, then schedule it.",
      },
      {
        title: "Manage audiences",
        body: "Build and segment audiences for targeted campaigns.",
      },
      {
        title: "Campaign analytics",
        body: "Track opens, clicks and conversions for every campaign.",
      },
    ],
  },
  {
    slug: "automations",
    title: "Automations",
    icon: Workflow,
    desc: "Automate repetitive work with triggers and actions.",
    articles: [
      {
        title: "How automations work",
        body: "An automation runs actions whenever a trigger happens.",
      },
      {
        title: "Build your first automation",
        body: "Pick a trigger, add actions, then turn it on.",
      },
      {
        title: "Monitor runs",
        body: "See the status and history of every automation run.",
      },
    ],
  },
  {
    slug: "control-center",
    title: "Control Center",
    icon: Settings2,
    desc: "Manage users, roles, security and account settings.",
    articles: [
      {
        title: "Manage users and roles",
        body: "Add users and control what each role can access.",
      },
      {
        title: "Security settings",
        body: "Set password rules and manage active sessions.",
      },
      {
        title: "Account and billing",
        body: "Update your account details and view billing.",
      },
    ],
  },
];
