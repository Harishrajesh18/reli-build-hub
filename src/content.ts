export interface Metric {
  value: string;
  label: string;
}

export interface ControlPlaneNode {
  id: 'edge' | 'eks' | 'auto' | 'obs';
  index: string;
  layer: string;
  title: string;
  summary: string;
  tools: string[];
}

export interface ControlPlaneScenario {
  id: 'eks-upgrade' | 'eks-debug' | 'quick-auto';
  label: string;
  targetNode: ControlPlaneNode['id'];
  badge: string;
  context: string;
  steps: string[];
  outcome: string;
}

export interface Workstream {
  index: string;
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  problem: string;
  approach: string;
  stack: string[];
}

export type CapabilityGroup = 'all' | 'aws' | 'eks' | 'ai' | 'ops';

export interface CapabilityCategory {
  id: string;
  group: Exclude<CapabilityGroup, 'all'>;
  index: string;
  title: string;
  badge?: string;
  summary: string;
  items: string[];
}

export interface EducationEntry {
  degree: string;
  field: string;
  institution: string;
  location: string;
  year: string;
  gpa: string;
}

export interface CertificationEntry {
  title: string;
  issuer: string;
  description: string;
  credentialUrl?: string;
  primary?: boolean;
}

export const PROFILE = {
  name: 'Harish R',
  handle: 'Harishrajesh18',
  role: 'AWS Cloud & DevOps Engineer',
  currentRole: 'Cloud Support Engineer @ Shellkode',
  location: 'Coimbatore, India',
  availability: 'Available for AWS Cloud & DevOps roles',
  email: 'harishrajesh18@gmail.com',
  phone: '+91 9047428131',
  phoneHref: 'tel:+919047428131',
  github: 'https://github.com/Harishrajesh18',
  linkedin: 'https://www.linkedin.com/in/harish-r-999062bb',
  resume: '/Harish.R_resume.pdf',
  heroLede:
    'I operate AWS production infrastructure, manage Amazon EKS clusters, and build AWS Quick Automations that turn repetitive cloud tasks into reliable team workflows.',
  statement:
    'Working as a Cloud Support Engineer at Shellkode since January 2024, my primary focus is AWS Cloud. I handle day-to-day production stability across EC2, IAM, VPC, and CloudWatch, manage AWS EKS provisioning, upgradation, and troubleshooting, and create convenient AWS Quick Automations so engineering teams resolve routine operations faster.',
  hrDossierText:
    'Harish R | AWS Cloud & DevOps Engineer (Cloud Support Engineer @ Shellkode, Jan 2024–Present) | Certs: AWS Solutions Architect – Associate (Credly), Oracle Certified Architect – Associate | Core Stack: AWS (EC2, EKS, IAM, VPC, S3, RDS, Lambda, CloudWatch), AWS EKS (Provisioning, Cluster Upgradation, Troubleshooting), AWS Quick Automations (AI Ops), Linux (RHEL/Ubuntu), Docker, CI/CD | Education: MCA Computer Science (2026, GPA 8.18), BCA (2024, GPA 7.5) | Contact: harishrajesh18@gmail.com | +91 9047428131',
};

export const STATS: Metric[] = [
  { value: 'Jan 2024', label: 'Cloud Support @ Shellkode' },
  { value: '4', label: 'Verified & Academy Certs' },
  { value: '8.18', label: 'MCA GPA (2026)' },
  { value: 'AWS', label: 'Primary Cloud Focus' },
];

export const CONTROL_PLANE_NODES: ControlPlaneNode[] = [
  {
    id: 'edge',
    index: '01',
    layer: 'Network & Access',
    title: 'AWS VPC & IAM',
    summary:
      'Subnet isolation, security group rules, least-privilege IAM roles, and encrypted service access.',
    tools: ['VPC', 'IAM Policies', 'Security Groups', 'Encryption'],
  },
  {
    id: 'eks',
    index: '02',
    layer: 'Container Orchestration',
    title: 'AWS EKS Clusters',
    summary:
      'Cluster provisioning, planned Kubernetes version upgradation, and live pod, node, and networking troubleshooting.',
    tools: ['AWS EKS', 'Cluster Upgradation', 'EKS Provisioning', 'EKS Troubleshooting'],
  },
  {
    id: 'auto',
    index: '03',
    layer: 'AI Automation',
    title: 'AWS Quick Automations',
    summary:
      'Practical AWS Quick Automations designed for team convenience across daily cloud checks and runbooks.',
    tools: ['AWS Quick Automations', 'Team Workflows', 'Self-Service Ops'],
  },
  {
    id: 'obs',
    index: '04',
    layer: 'Observability & DR',
    title: 'CloudWatch & Recovery',
    summary:
      'Metrics alerting, log analysis with Prometheus and Grafana, automated snapshots, and documented SOPs.',
    tools: ['CloudWatch', 'Prometheus', 'Grafana', 'Snapshots & DR'],
  },
];

export const CONTROL_PLANE_SCENARIOS: ControlPlaneScenario[] = [
  {
    id: 'eks-upgrade',
    label: '01. EKS Cluster Upgradation',
    targetNode: 'eks',
    badge: 'Cluster Upgradation',
    context:
      'Illustrative playbook showing how I plan and execute an Amazon EKS control-plane and node-group version upgrade safely.',
    steps: [
      'Audit deprecated Kubernetes APIs, EKS add-on compatibility (VPC CNI, CoreDNS, kube-proxy), and PodDisruptionBudgets.',
      'Upgrade the EKS control plane to the target minor release and verify API server health.',
      'Roll managed node groups sequentially with readiness checks and workload scheduling validation.',
      'Update runbooks and SOP documentation with post-upgrade verification status.',
    ],
    outcome: 'Predictable cluster upgrades with verified add-on compatibility and documented rollback readiness.',
  },
  {
    id: 'eks-debug',
    label: '02. Troubleshoot EKS Workload',
    targetNode: 'obs',
    badge: 'EKS Troubleshooting',
    context:
      'Illustrative diagnostic path for resolving failing pods, IAM permissions, or node-level issues in production.',
    steps: [
      'Inspect CloudWatch alarms, container logs, and Kubernetes pod events to isolate CrashLoopBackOff or scheduling blocks.',
      'Check IAM role bindings (IRSA), security group rules, and VPC subnet IP availability.',
      'Apply targeted configuration or resource-limit fixes and verify healthy replica rollout.',
      'Record root cause and recovery steps in the team knowledge base.',
    ],
    outcome: 'Faster root-cause isolation across Kubernetes control layers and underlying AWS networking/IAM.',
  },
  {
    id: 'quick-auto',
    label: '03. Run AWS Quick Automation',
    targetNode: 'auto',
    badge: 'Team Productivity',
    context:
      'Illustrative example of building convenient AWS Quick Automations so teammates handle repetitive cloud tasks without manual overhead.',
    steps: [
      'Identify high-frequency team requests (health summaries, security checks, routine operational validations).',
      'Package the workflow into an AWS Quick Automation with clear inputs and safe guardrails.',
      'Share the self-service workflow with teammates for convenient day-to-day execution.',
      'Maintain clean output formatting so engineers and support leads can act immediately.',
    ],
    outcome: 'Convenient, repeatable team workflows that reduce manual checklist toil across daily AWS operations.',
  },
];

export const WORKSTREAMS: Workstream[] = [
  {
    index: '01',
    slug: 'aws-eks-lifecycle',
    title: 'AWS EKS Provisioning, Upgradation & Troubleshooting',
    kicker: 'Container Orchestration • Primary AWS Focus',
    summary:
      'Managing the full operational lifecycle of Amazon EKS clusters alongside Docker and Docker Compose workloads.',
    problem:
      'Production Kubernetes clusters require disciplined provisioning, regular version upgrades, and rapid debugging when workloads or add-ons misbehave.',
    approach:
      'Provisioned structured EKS environments, executed planned control-plane and node-group upgrades with pre-flight add-on checks, and isolated pod, IAM, and VPC networking issues using CloudWatch and container logs.',
    stack: ['AWS EKS', 'Cluster Upgradation', 'EKS Provisioning', 'EKS Troubleshooting', 'Docker', 'VPC & IAM'],
  },
  {
    index: '02',
    slug: 'aws-quick-automations',
    title: 'AWS Quick Automations for Engineering Teams',
    kicker: 'AI Automation • Team Convenience',
    summary:
      'Practical AWS Quick Automations designed to simplify everyday operational tasks for cloud and support teams.',
    problem:
      'Support and DevOps teams repeatedly spend time on multi-step AWS diagnostics, routine checks, and standard operational procedures.',
    approach:
      'Built convenient AWS Quick Automations tailored to real team use cases, turning repetitive manual checks into accessible, repeatable workflows backed by clear SOPs.',
    stack: ['AWS Quick Automations', 'AI-Assisted Ops', 'Team Workflows', 'Runbook Automation', 'AWS Cloud'],
  },
  {
    index: '03',
    slug: 'aws-reliability-cicd',
    title: 'Production AWS Operations, CI/CD & Linux Hardening',
    kicker: 'Cloud Support @ Shellkode • Jan 2024 – Present',
    summary:
      'Day-to-day AWS infrastructure support, automated deployment pipelines, observability, and disaster recovery.',
    problem:
      'Production environments depend on consistent monitoring, secure access control, hardened Linux servers, and verified backup recovery paths.',
    approach:
      'Maintained EC2, IAM, VPC, RDS, and S3 infrastructure, supported GitHub Actions / Jenkins / GitLab CI pipelines, configured Prometheus, Grafana, and CloudWatch alerts, and documented SOPs and DR snapshots.',
    stack: ['EC2 / RDS / S3 / Lambda', 'Linux (RHEL & Ubuntu)', 'GitHub Actions / Jenkins', 'Prometheus & Grafana', 'Backup & DR'],
  },
];

export const CAPABILITY_FILTERS: { id: CapabilityGroup; label: string }[] = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'aws', label: 'AWS Core' },
  { id: 'eks', label: 'EKS & Containers' },
  { id: 'ai', label: 'AI Automation' },
  { id: 'ops', label: 'Linux, CI/CD & Security' },
];

export const CAPABILITIES: CapabilityCategory[] = [
  {
    id: 'aws-services',
    group: 'aws',
    index: '01',
    title: 'AWS Cloud Services',
    badge: 'Primary Cloud',
    summary: 'Core compute, networking, identity, serverless, and storage operations on AWS.',
    items: ['EC2', 'EKS', 'IAM', 'VPC', 'S3', 'CloudWatch', 'RDS', 'Lambda'],
  },
  {
    id: 'container-orchestration',
    group: 'eks',
    index: '02',
    title: 'Container Orchestration',
    badge: 'AWS EKS',
    summary: 'Amazon EKS lifecycle management alongside Docker container builds and composition.',
    items: [
      'AWS EKS',
      'Cluster Upgradation',
      'EKS Troubleshooting',
      'EKS Provisioning',
      'Docker',
      'Docker Compose',
      'Image Management',
    ],
  },
  {
    id: 'ai-automation',
    group: 'ai',
    index: '03',
    title: 'AI Automation',
    badge: 'AWS Quick Automations',
    summary: 'Convenient AWS Quick Automations built to benefit teams across everyday cloud workflows.',
    items: [
      'AWS Quick Automations',
      'AI-Assisted Workflows',
      'Team Productivity Tools',
      'Self-Service Ops',
      'Convenient Use Cases',
    ],
  },
  {
    id: 'linux-admin',
    group: 'ops',
    index: '04',
    title: 'Linux Administration',
    summary: 'System setup, shell scripting, hardening, and performance tuning across Linux distributions.',
    items: ['Ubuntu', 'RHEL', 'CentOS', 'Shell Scripting', 'System Tuning'],
  },
  {
    id: 'cicd',
    group: 'ops',
    index: '05',
    title: 'CI/CD Pipelines',
    summary: 'Automated build, validation, and release pipelines for consistent deployments.',
    items: ['GitHub Actions', 'Jenkins', 'GitLab CI', 'Automated Deployments'],
  },
  {
    id: 'monitoring-security',
    group: 'ops',
    index: '06',
    title: 'Monitoring, Security & DR',
    summary: 'Observability alerts, IAM least-privilege policies, snapshots, replication, and runbooks.',
    items: [
      'CloudWatch',
      'Prometheus',
      'Grafana',
      'IAM Policies',
      'Security Groups',
      'Snapshots & DR',
      'Runbooks & SOPs',
    ],
  },
];

export const EXPERIENCE = [
  {
    title: 'Cloud Support Engineer',
    company: 'Shellkode',
    location: 'Coimbatore, India',
    period: 'Jan 2024 – Present',
    current: true,
    highlights: [
      'Managed AWS cloud infrastructure to maintain high availability and reliable performance for production environments.',
      'Operated EC2 instances, IAM roles, VPC networking, and CloudWatch monitoring and alerting.',
      'Managed AWS EKS container orchestration workflows alongside Docker-based deployments.',
      'Built AWS Quick Automations and supported CI/CD pipelines to streamline team operations.',
      'Performed Linux server administration, troubleshooting, and system performance optimization.',
      'Maintained runbooks, SOPs, and technical documentation for engineering team knowledge sharing.',
    ],
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    degree: 'Master of Computer Applications (MCA)',
    field: 'Computer Science',
    institution: 'RVS College of Engineering and Technology',
    location: 'Coimbatore',
    year: '2026',
    gpa: '8.18',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    field: 'Computer Science',
    institution: 'Hindusthan College of Arts and Science',
    location: 'Coimbatore',
    year: '2024',
    gpa: '7.5',
  },
];

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    title: 'AWS Solution Architect - Associate',
    issuer: 'Amazon Web Services (AWS)',
    description:
      'Validated expertise in designing resilient, high-performing, secure, and cost-optimized architectures on AWS — my primary cloud platform.',
    credentialUrl: 'https://www.credly.com/badges/fe86914f-754b-4233-96af-9c6a21def551/public_url',
    primary: true,
  },
  {
    title: 'Oracle Certified Architect - Associate',
    issuer: 'Oracle',
    description:
      'Certified proficiency in designing and implementing cloud infrastructure solutions, networking, and security architecture.',
    credentialUrl:
      'https://catalog-education.oracle.com/pls/certview/sharebadge?id=4983F30CCA12C1599443ED391DB76F8781EC96BC16D3E4C58C78CBDB13CDF139',
  },
  {
    title: 'AWS Academy – Cloud Architecting',
    issuer: 'Amazon Web Services',
    description:
      'Training on AWS cloud architecture, best practices, and designing scalable cloud workloads.',
  },
  {
    title: 'Red Hat Academy – RHEL Program Learner',
    issuer: 'Red Hat',
    description:
      'Hands-on training on Red Hat Enterprise Linux system administration and operational management.',
  },
];
