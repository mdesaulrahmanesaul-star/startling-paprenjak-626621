import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: BiharJobPortal,
})

const jobs = [
  {
    id: 1,
    title: 'Data Entry Operator',
    qualification: '10th/12th',
    salary: '₹15,000 - ₹25,000',
    type: 'Government',
    lastDate: '30 June 2026',
    applyUrl: 'https://www.naukri.com/job-listings-data-entry-operator-jetline-couriers-pvt-ltd-patna-0-to-4-years-200126505036?src=seo_srp&xp=1&sid=17795008653118507&px=1',
  },
  {
    id: 2,
    title: 'Office Assistant',
    qualification: 'Graduate',
    salary: '₹20,000 - ₹35,000',
    type: 'Government',
    lastDate: '15 July 2026',
    applyUrl: 'https://www.naukri.com/office-assistant-jobs',
  },
  {
    id: 3,
    title: 'Junior Engineer',
    qualification: 'Diploma/B.Tech',
    salary: '₹30,000 - ₹50,000',
    type: 'Government',
    lastDate: '25 July 2026',
    applyUrl: '#',
  },
  {
    id: 4,
    title: 'Teacher (Primary)',
    qualification: 'B.Ed / D.El.Ed',
    salary: '₹25,000 - ₹40,000',
    type: 'Government',
    lastDate: '10 August 2026',
    applyUrl: '#',
  },
]

const scholarships = [
  {
    id: 1,
    title: 'Bihar Post Matric Scholarship',
    description: 'SC/ST/OBC छात्रों के लिए सरकारी छात्रवृत्ति योजना',
    amount: '₹5,000 - ₹20,000',
    deadline: '31 July 2026',
    applyUrl: 'https://scholarships.gov.in/',
  },
  {
    id: 2,
    title: 'Mukhyamantri Kanya Utthan Yojana',
    description: 'बिहार की बेटियों के लिए विशेष छात्रवृत्ति',
    amount: '₹10,000',
    deadline: '15 August 2026',
    applyUrl: 'https://scholarships.gov.in/',
  },
  {
    id: 3,
    title: 'Bihar Merit Scholarship',
    description: 'मेधावी छात्रों के लिए उच्च शिक्षा छात्रवृत्ति',
    amount: '₹15,000 - ₹25,000',
    deadline: '30 August 2026',
    applyUrl: 'https://scholarships.gov.in/',
  },
]

const admissions = [
  {
    id: 1,
    title: 'BSEB Inter Admission 2026',
    description: 'Bihar School Examination Board — 11th कक्षा में नामांकन',
    lastDate: '30 June 2026',
  },
  {
    id: 2,
    title: 'College Admission 2026',
    description: 'Bihar के सभी सरकारी महाविद्यालयों में स्नातक नामांकन',
    lastDate: '15 July 2026',
  },
  {
    id: 3,
    title: 'LNMU UG Admission 2026',
    description: 'Lalit Narayan Mithila University — UG प्रवेश',
    lastDate: '20 July 2026',
  },
]

const admitCards = [
  {
    id: 1,
    title: 'BPSC 70th CCE Admit Card',
    description: 'Bihar Public Service Commission — Combined Competitive Exam',
    examDate: '10 July 2026',
    downloadUrl: '#',
  },
  {
    id: 2,
    title: 'Bihar Police Constable Admit Card',
    description: 'Bihar Police Constable Bharti — Hall Ticket Download',
    examDate: '25 July 2026',
    downloadUrl: '#',
  },
  {
    id: 3,
    title: 'BSSC Inter Level Admit Card',
    description: 'Bihar Staff Selection Commission — Inter Level Exam',
    examDate: '5 August 2026',
    downloadUrl: 'https://ssc.nic.in/',
  },
]

function Badge({ label }: { label: string }) {
  return (
    <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-0.5 rounded-full">
      {label}
    </span>
  )
}

function SectionTitle({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="text-2xl font-bold text-blue-900 mt-10 mb-5 flex items-center gap-2 scroll-mt-20">
      {children}
    </h2>
  )
}

function BiharJobPortal() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-900 to-blue-600 text-white text-center py-8 px-4 shadow-lg">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight drop-shadow">
          Bihar Job Portal Plus
        </h1>
        <p className="mt-2 text-blue-200 text-base md:text-lg tracking-wide">
          Jobs • Scholarship • Admission • Admit Card
        </p>
        <p className="mt-1 text-blue-300 text-sm">बिहार सरकारी नौकरी, छात्रवृत्ति एवं प्रवेश की जानकारी</p>
      </header>

      {/* Nav */}
      <nav className="bg-blue-950 text-white sticky top-0 z-50 shadow-md">
        <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-1 px-4 py-2">
          {[
            { href: '#jobs', label: '💼 Jobs' },
            { href: '#scholarship', label: '🎓 Scholarship' },
            { href: '#admission', label: '🏫 Admission' },
            { href: '#admitcard', label: '📋 Admit Card' },
          ].map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="px-4 py-2 rounded-md text-sm font-semibold hover:bg-blue-700 transition-colors duration-150"
            >
              {label}
            </a>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 pb-16">
        {/* Jobs Section */}
        <SectionTitle id="jobs">💼 Latest Government Jobs</SectionTitle>
        <div className="grid sm:grid-cols-2 gap-4">
          {jobs.map((job) => (
            <div key={job.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold text-gray-800">{job.title}</h3>
                <Badge label={job.type} />
              </div>
              <p className="text-sm text-gray-600 mb-1">📚 Qualification: <span className="font-medium">{job.qualification}</span></p>
              <p className="text-sm text-gray-600 mb-1">💰 Salary: <span className="font-medium text-green-700">{job.salary}</span></p>
              <p className="text-sm text-gray-600 mb-4">📅 Last Date: <span className="font-medium text-red-600">{job.lastDate}</span></p>
              <a
                href={job.applyUrl}
                target={job.applyUrl !== '#' ? '_blank' : undefined}
                rel={job.applyUrl !== '#' ? 'noopener noreferrer' : undefined}
                className="inline-block bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
              >
                Apply Now →
              </a>
            </div>
          ))}
        </div>

        {/* Scholarship Section */}
        <SectionTitle id="scholarship">🎓 Scholarship</SectionTitle>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {scholarships.map((s) => (
            <div key={s.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow">
              <h3 className="text-base font-bold text-gray-800 mb-2">{s.title}</h3>
              <p className="text-sm text-gray-600 mb-2">{s.description}</p>
              <p className="text-sm text-gray-600 mb-1">💰 Amount: <span className="font-medium text-green-700">{s.amount}</span></p>
              <p className="text-sm text-gray-600 mb-4">📅 Deadline: <span className="font-medium text-red-600">{s.deadline}</span></p>
              <a
                href={s.applyUrl}
                target={s.applyUrl !== '#' ? '_blank' : undefined}
                rel={s.applyUrl !== '#' ? 'noopener noreferrer' : undefined}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
              >
                Apply Now →
              </a>
            </div>
          ))}
        </div>

        {/* Admission Section */}
        <SectionTitle id="admission">🏫 Admission</SectionTitle>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {admissions.map((a) => (
            <div key={a.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow">
              <h3 className="text-base font-bold text-gray-800 mb-2">{a.title}</h3>
              <p className="text-sm text-gray-600 mb-3">{a.description}</p>
              <p className="text-sm text-gray-600 mb-4">📅 Last Date: <span className="font-medium text-red-600">{a.lastDate}</span></p>
              <a
                href="#"
                className="inline-block bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
              >
                View Details →
              </a>
            </div>
          ))}
        </div>

        {/* Admit Card Section */}
        <SectionTitle id="admitcard">📋 Admit Card</SectionTitle>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {admitCards.map((ac) => (
            <div key={ac.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow">
              <h3 className="text-base font-bold text-gray-800 mb-2">{ac.title}</h3>
              <p className="text-sm text-gray-600 mb-2">{ac.description}</p>
              <p className="text-sm text-gray-600 mb-4">📅 Exam Date: <span className="font-medium text-blue-700">{ac.examDate}</span></p>
              <a
                href={ac.downloadUrl}
                target={ac.downloadUrl !== '#' ? '_blank' : undefined}
                rel={ac.downloadUrl !== '#' ? 'noopener noreferrer' : undefined}
                className="inline-block bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
              >
                Download →
              </a>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-blue-900 text-white text-center py-6 px-4">
        <p className="font-semibold text-lg">Bihar Job Portal Plus</p>
        <p className="text-blue-300 text-sm mt-1">© 2026 | Jobs • Scholarship • Admission • Admit Card</p>
        <p className="text-blue-400 text-xs mt-1">सरकारी नौकरी की जानकारी के लिए बिहार का सबसे विश्वसनीय पोर्टल</p>
      </footer>
    </div>
  )
}
