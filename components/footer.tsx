import Link from "next/link"
import { Coffee } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
   
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Coffee className="h-6 w-6 text-accent" />
              <span className="font-serif text-xl font-bold">BeanBox</span>
            </div>
            <p className="text-sm text-primary-foreground/70 leading-relaxed">
              Premium coffee beans delivered fresh to your door. Start your morning right with BeanBox.
            </p>
          </div>

 
          <div>
            <h3 className="font-semibold mb-4">Products</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li>
                <Link href="/subscription" className="hover:text-accent transition-colors">
                  Subscription Plans
                </Link>
              </li>
              <li>
                <Link href="/coffee" className="hover:text-accent transition-colors">
                  Coffee Selection
                </Link>
              </li>
              <li>
                <Link href="/gift" className="hover:text-accent transition-colors">
                  Gift Cards
                </Link>
              </li>
              <li>
                <Link href="/equipment" className="hover:text-accent transition-colors">
                  Brewing Equipment
                </Link>
              </li>
            </ul>
          </div>

        
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li>
                <Link href="/about" className="hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-accent transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-accent transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-accent transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

   
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li>
                <Link href="/faq" className="hover:text-accent transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="hover:text-accent transition-colors">
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link href="/returns" className="hover:text-accent transition-colors">
                  Returns
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-accent transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

      
        <div className="pt-8 border-t border-primary-foreground/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-primary-foreground/60">
            © {new Date().getFullYear()} BeanBox. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/terms" className="text-sm text-primary-foreground/60 hover:text-accent transition-colors">
              Terms of Service
            </Link>
            <Link href="/privacy" className="text-sm text-primary-foreground/60 hover:text-accent transition-colors">
              Privacy
            </Link>
            <Link href="/cookies" className="text-sm text-primary-foreground/60 hover:text-accent transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
