import { useState } from 'react'
import { CheckCircle, ArrowRight } from 'lucide-react'

const WaitlistForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    role: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    console.log('Form submitted:', formData)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <div className="bg-light-green border border-primary-green rounded-lg p-8 text-center" style={{backgroundColor: 'var(--light-green)', borderColor: 'var(--primary-green)'}}>
        <CheckCircle className="w-12 h-12 text-primary-green mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-primary-green-dark mb-2 font-headline">You're in!</h3>
        <p className="text-primary-green font-paragraph">Welcome to truth-first AI. We'll be in touch soon.</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-md mx-auto">
      <h3 className="text-2xl font-bold text-primary-green-dark mb-4 font-headline">Join the Waitlist</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input
            type="text"
            placeholder="Full Name"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-green focus:border-transparent"
            required
          />
        </div>
        <div>
          <input
            type="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-green focus:border-transparent"
            required
          />
        </div>
        <div>
          <input
            type="text"
            placeholder="Organization (Optional)"
            value={formData.organization}
            onChange={(e) => setFormData({...formData, organization: e.target.value})}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-green focus:border-transparent"
          />
        </div>
        <div>
          <select
            value={formData.role}
            onChange={(e) => setFormData({...formData, role: e.target.value})}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-green focus:border-transparent"
            required
          >
            <option value="">Select Role</option>
            <option value="municipal">Municipal</option>
            <option value="smb">SMB</option>
            <option value="enterprise">Enterprise</option>
            <option value="compliance">Compliance</option>
          </select>
        </div>
        <button
          type="submit"
          className="w-full bg-primary-green text-white py-3 px-6 rounded-lg font-semibold hover:bg-primary-green-dark transition-colors duration-200 flex items-center justify-center gap-2"
        >
          Get Started
          <ArrowRight className="w-5 h-5" />
        </button>
      </form>
    </div>
  )
}

export default WaitlistForm
