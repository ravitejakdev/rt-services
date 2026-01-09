export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">RT Services</h3>
            <p className="opacity-90">Professional electronic repair and installation services at your doorstep.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 opacity-90">
              <li>
                <a href="#home" className="hover:opacity-75 transition-opacity">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="hover:opacity-75 transition-opacity">
                  Services
                </a>
              </li>
              <li>
                <a href="#appointment" className="hover:opacity-75 transition-opacity">
                  Book Appointment
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:opacity-75 transition-opacity">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 opacity-90">
              <li>Email: demouserpratice@gmail.com</li>
              <li>Available: 24/7 Support</li>
              <li>Service Area: All over India</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center opacity-90">
          <p>&copy; {currentYear} RT Services. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
