import { 
  Cloud, 
  Server, 
  Container, 
  GitBranch, 
  Activity, 
  Shield, 
  Database, 
  FileText,
  Sparkles
} from 'lucide-react';

const skillCategories = [
  {
    title: 'AWS Services',
    icon: Cloud,
    badge: 'Primary Focus',
    summary: 'Core AWS infrastructure design, operations, and cost-efficient scaling.',
    skills: ['EC2', 'EKS', 'IAM', 'VPC', 'S3', 'CloudWatch', 'RDS', 'Lambda'],
    color: 'from-orange-500 to-yellow-500',
  },
  {
    title: 'Container Orchestration',
    icon: Container,
    badge: 'AWS EKS',
    summary: 'Managed Kubernetes on AWS EKS alongside Docker container workflows.',
    skills: [
      'AWS EKS',
      'Cluster Upgradation',
      'EKS Troubleshooting',
      'EKS Provisioning',
      'Docker',
      'Docker Compose',
      'Image Management',
    ],
    color: 'from-blue-500 to-blue-400',
  },
  {
    title: 'AI Automation',
    icon: Sparkles,
    badge: 'AWS Quick Automations',
    summary: 'AWS Quick Automations built to benefit teams with practical, convenient use cases.',
    skills: [
      'AWS Quick Automations',
      'AI-Assisted Workflows',
      'Team Productivity Tools',
      'Self-Service Ops',
      'Convenient Use Cases',
    ],
    color: 'from-cyan-500 to-teal-400',
  },
  {
    title: 'Linux Administration',
    icon: Server,
    summary: 'Server setup, OS hardening, and performance tuning across enterprise Linux.',
    skills: ['Ubuntu', 'RHEL', 'CentOS', 'Shell Scripting', 'System Tuning'],
    color: 'from-primary to-cyan-glow',
  },
  {
    title: 'CI/CD Pipelines',
    icon: GitBranch,
    summary: 'Automated build, test, and deployment workflows for faster releases.',
    skills: ['GitHub Actions', 'Jenkins', 'GitLab CI', 'Automated Deployments'],
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Monitoring & Logging',
    icon: Activity,
    summary: 'Proactive observability, metrics dashboards, and alerting for uptime.',
    skills: ['CloudWatch', 'Prometheus', 'Grafana', 'Log Analysis', 'Alerting'],
    color: 'from-green-500 to-emerald-500',
  },
  {
    title: 'Security',
    icon: Shield,
    summary: 'Least-privilege access control, network isolation, and data encryption.',
    skills: ['IAM Policies', 'Security Groups', 'Encryption', 'Access Control'],
    color: 'from-red-500 to-orange-500',
  },
  {
    title: 'Backup & Recovery',
    icon: Database,
    summary: 'Snapshot automation, replication, and resilient disaster recovery plans.',
    skills: ['Snapshots', 'Disaster Recovery', 'Data Backup', 'Replication'],
    color: 'from-indigo-500 to-purple-500',
  },
  {
    title: 'Documentation',
    icon: FileText,
    summary: 'Clear operational runbooks and SOPs that keep engineering teams aligned.',
    skills: ['Runbooks', 'SOPs', 'Technical Docs', 'Knowledge Base'],
    color: 'from-teal-500 to-cyan-500',
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-heading">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="section-subheading mx-auto">
            Specialized in AWS Cloud infrastructure, container orchestration, and practical team automation
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className={`glass-card p-6 hover:translate-y-[-4px] hover:border-primary/50 transition-all duration-300 group ${
                category.badge ? 'border-primary/30' : ''
              }`}
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              {/* Icon Header */}
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                {category.badge && (
                  <span className="px-2.5 py-1 text-xs font-medium bg-primary/15 text-primary rounded-full">
                    {category.badge}
                  </span>
                )}
              </div>
              
              {/* Title & Summary */}
              <h3 className="text-lg font-semibold text-foreground mb-2">{category.title}</h3>
              <p className="text-xs text-muted-foreground mb-4 leading-relaxed">{category.summary}</p>
              
              {/* Skills Tags */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span key={skill} className="skill-badge text-xs">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
