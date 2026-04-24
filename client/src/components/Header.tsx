import { motion } from 'framer-motion';
import { Menu, X, LogOut } from 'lucide-react';
import { useState } from 'react';
import ThemeToggle from './ThemeToggle';
import { useAuth } from '@/contexts/AuthContext';
import { useLocation } from 'wouter';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { isLoggedIn, logout } = useAuth();
  const [, setLocation] = useLocation();

  const handleLogout = () => {
    logout();
    setLocation('/');
  };

  const handleNavClick = (href: string) => {
    if (href.startsWith('#')) {
      // If we're on the internship page, navigate to home first
      const currentPath = window.location.pathname;
      if (currentPath === '/internship') {
        setLocation('/');
        // Wait for navigation to complete, then scroll
        setTimeout(() => {
          const element = document.querySelector(href);
          element?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        // We're already on home page, just scroll
        const element = document.querySelector(href);
        element?.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (href.startsWith('/')) {
      setLocation(href);
    }
  };

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'About', href: '#about' },
    { label: 'Internship', href: '/internship' },
    { label: 'Contact', href: '#contact' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <nav className="container flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <motion.div
          className="text-2xl md:text-3xl font-display font-bold text-foreground"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <span className="text-accent">Portfolio</span>
        </motion.div>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-3">
          {!isLoggedIn ? (
            <motion.a
              href="/login"
              className="px-4 py-2 bg-accent text-accent-foreground rounded-lg font-semibold hover:shadow-lg transition-shadow text-sm"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Login
            </motion.a>
          ) : (
            <motion.button
              onClick={handleLogout}
              className="px-4 py-2 text-foreground/70 hover:text-accent transition-colors flex items-center gap-2 text-sm"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              title="Logout"
            >
              <LogOut size={18} />
              Logout
            </motion.button>
          )}
          <ThemeToggle />
        </div>

        {/* Desktop Navigation */}
        <motion.div
          className="hidden md:flex items-center gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {navItems.map((item) => (
            <motion.a
              key={item.label}
              href={item.href}
              variants={itemVariants}
              className="text-foreground hover:text-accent transition-colors duration-300 relative group"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
            >
              {item.label}
              <motion.div
                className="absolute bottom-0 left-0 h-0.5 bg-accent"
                initial={{ width: 0 }}
                whileHover={{ width: '100%' }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
          ))}
        </motion.div>

        {/* Actions Mobile */}
        <div className="md:hidden flex items-center gap-2">
          {!isLoggedIn ? (
            <motion.a
              href="/login"
              className="p-2 bg-accent text-accent-foreground rounded-lg font-semibold hover:shadow-lg transition-shadow text-sm"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              Login
            </motion.a>
          ) : (
            <motion.button
              onClick={handleLogout}
              className="p-2 text-foreground/70 hover:text-accent transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              title="Logout"
            >
              <LogOut size={20} />
            </motion.button>
          )}
          <ThemeToggle />
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          className="md:hidden p-2 text-foreground hover:text-accent transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          whileTap={{ scale: 0.95 }}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </motion.button>
      </nav>

      {/* Mobile Navigation */}
      <motion.div
        className="md:hidden overflow-hidden"
        initial={{ height: 0 }}
        animate={{ height: isOpen ? 'auto' : 0 }}
        transition={{ duration: 0.3 }}
      >
        <motion.div
          className="bg-background border-t border-border"
          initial={{ opacity: 0 }}
          animate={{ opacity: isOpen ? 1 : 0 }}
          transition={{ duration: 0.2 }}
        >
              {navItems.map((item) => (
            <motion.a
              key={item.label}
              href={item.href}
              className="block px-4 py-3 text-foreground hover:bg-accent/10 hover:text-accent transition-colors"
              onClick={(e) => {
                e.preventDefault();
                setIsOpen(false);
                handleNavClick(item.href);
              }}
              whileHover={{ x: 4 }}
            >
              {item.label}
            </motion.a>
          ))}
        </motion.div>
      </motion.div>
    </motion.header>
  );
}
