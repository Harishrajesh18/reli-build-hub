import { GraduationCap, Award, Calendar, ExternalLink } from 'lucide-react';

interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  location: string;
  year?: string;
  gpa?: string;
}

const educationList: EducationItem[] = [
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

const certifications = [
  {
    title: 'AWS Solution Architect - Associate',
    issuer: 'Amazon Web Services (AWS)',
    description: 'Validated expertise in designing resilient, high-performing, secure, and cost-optimized architectures on AWS — my primary cloud platform.',
    credentialUrl: 'https://www.credly.com/badges/fe86914f-754b-4233-96af-9c6a21def551/public_url',
    primary: true,
  },
  {
    title: 'Oracle Certified Architect - Associate',
    issuer: 'Oracle',
    description: 'Certified proficiency in designing and implementing cloud infrastructure solutions, networking, and security architecture.',
    credentialUrl: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=4983F30CCA12C1599443ED391DB76F8781EC96BC16D3E4C58C78CBDB13CDF139',
  },
  {
    title: 'AWS Academy – Cloud Architecting',
    issuer: 'Amazon Web Services',
    description: 'Comprehensive training on AWS cloud architecture, best practices, and designing scalable solutions.',
  },
  {
    title: 'Red Hat Academy – RHEL Program Learner',
    issuer: 'Red Hat',
    description: 'Training on Red Hat Enterprise Linux system administration and management.',
  },
];

const EducationSection = () => {
  return (
    <section id="education" className="py-20 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-navy-light to-background" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-heading">
            Education & <span className="gradient-text">Certifications</span>
          </h2>
          <p className="section-subheading mx-auto">
            Academic background and professional certifications
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Education */}
          <div className="space-y-6">
            <div className="flex items-center gap-4 mb-2">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                <GraduationCap className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold text-foreground">Education</h3>
            </div>

            {educationList.map((edu) => (
              <div
                key={edu.degree}
                className="glass-card p-6 hover:border-primary/50 transition-all duration-300"
              >
                <div className="space-y-3">
                  <div>
                    <h4 className="text-xl font-semibold text-foreground">{edu.degree}</h4>
                    <p className="text-primary font-medium">{edu.field}</p>
                  </div>

                  <p className="text-muted-foreground">
                    {edu.institution}, {edu.location}
                  </p>

                  {(edu.year || edu.gpa) && (
                    <div className="flex flex-wrap gap-4 text-sm pt-1">
                      {edu.year && (
                        <span className="flex items-center gap-2 text-muted-foreground">
                          <Calendar size={14} />
                          Graduated: {edu.year}
                        </span>
                      )}
                      {edu.gpa && (
                        <span className="px-3 py-1 bg-primary/20 text-primary rounded-full font-medium">
                          GPA: {edu.gpa}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="space-y-6">
            <div className="flex items-center gap-4 mb-2">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                <Award className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold text-foreground">Certifications</h3>
            </div>

            {certifications.map((cert) => (
              <div
                key={cert.title}
                className={`glass-card p-6 hover:border-primary/50 transition-all duration-300 ${
                  cert.primary ? 'border-primary/40' : ''
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                  <h4 className="text-lg font-semibold text-foreground">{cert.title}</h4>
                  {cert.primary && (
                    <span className="px-2.5 py-0.5 text-xs font-medium bg-primary/20 text-primary rounded-full">
                      Primary Cloud
                    </span>
                  )}
                </div>
                <p className="text-primary text-sm font-medium mb-2">{cert.issuer}</p>
                <p className="text-sm text-muted-foreground">{cert.description}</p>
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline mt-3"
                  >
                    Verify Credential
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
