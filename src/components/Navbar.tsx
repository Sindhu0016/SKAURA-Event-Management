import { useState } from "react"
import { Menu, X, ChevronDown } from "lucide-react"
import { images, navItems } from "@/data/site"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { LoginDialog, RegisterDialog } from "@/components/AuthDialogs"

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [loginOpen, setLoginOpen] = useState(false)
  const [registerOpen, setRegisterOpen] = useState(false)

  return (
    <>
      <nav className="fixed inset-x-0 top-0 z-50 w-full border-b border-white/10 bg-[#050615]/95 backdrop-blur-xl">
        <div className="flex w-full items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8 xl:px-10">
          <a href="#home" className="flex shrink-0 items-center gap-3" aria-label="SKAURA Event Management">
            <img
              src={images.logo}
              alt="SKAURA Event Management"
              className="h-12 w-auto object-contain"
            />
            <span className="hidden sm:flex flex-col leading-tight">
              <span className="text-sm font-semibold tracking-[0.18em] text-white">
                SKAURA
              </span>
              <span className="text-[10px] font-medium tracking-[0.22em] text-[#e8c547]">
                EVENT MANAGEMENT
              </span>
            </span>
          </a>

          <div className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 xl:gap-1 lg:flex">
            {navItems.map((item) =>
              "children" in item && item.children ? (
                <DropdownMenu key={item.label}>
                  <DropdownMenuTrigger asChild>
                    <button className="flex items-center gap-1 rounded-lg px-2.5 py-2 text-xs font-semibold uppercase tracking-wider text-white/90 transition hover:text-secondary xl:px-3">
                      {item.label}
                      <ChevronDown className="h-3.5 w-3.5" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="center">
                    {item.children.map((child) => (
                      <DropdownMenuItem key={child.label} asChild>
                        <a href={child.href}>{child.label}</a>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="rounded-lg px-2.5 py-2 text-xs font-semibold uppercase tracking-wider text-white/90 transition hover:text-secondary xl:px-3"
                >
                  {item.label}
                </a>
              )
            )}
          </div>

          <div className="hidden shrink-0 items-center gap-2 lg:flex">
            <Button variant="outline" size="sm" onClick={() => setLoginOpen(true)}>
              Login
            </Button>
            <Button size="sm" onClick={() => setRegisterOpen(true)}>
              Register
            </Button>
            <Button variant="outline" size="sm" asChild>
              <a href="#contact">Contact Us</a>
            </Button>
          </div>

          <button
            className="shrink-0 text-white lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>

        {mobileOpen && (
          <div className="w-full border-t border-white/10 bg-[#050615] px-4 py-4 sm:px-6 lg:hidden">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <div key={item.label}>
                  <a
                    href={item.href}
                    className="block py-2 text-sm font-medium text-white"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </a>
                  {("children" in item && item.children) ? (
                    <div className="ml-3 flex flex-col gap-1 border-l border-white/10 pl-3">
                      {item.children.map((child) => (
                        <a
                          key={child.label}
                          href={child.href}
                          className="py-1 text-xs text-white/70"
                          onClick={() => setMobileOpen(false)}
                        >
                          {child.label}
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
              <div className="mt-3 flex flex-wrap gap-2">
                <Button size="sm" variant="outline" onClick={() => setLoginOpen(true)}>
                  Login
                </Button>
                <Button size="sm" onClick={() => setRegisterOpen(true)}>
                  Register
                </Button>
                <Button size="sm" variant="outline" asChild>
                  <a href="#contact">Contact Us</a>
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>

      <LoginDialog
        open={loginOpen}
        onOpenChange={setLoginOpen}
        onSwitchToRegister={() => {
          setLoginOpen(false)
          setRegisterOpen(true)
        }}
      />
      <RegisterDialog open={registerOpen} onOpenChange={setRegisterOpen} />
    </>
  )
}
