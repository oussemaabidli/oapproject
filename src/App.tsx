import { Component, ReactNode, useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { getProjectBySlug } from './data/projects';
import { AboutPage } from './pages/AboutPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProcessPage } from './pages/ProcessPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ServicesPage } from './pages/ServicesPage';
import { AppRoute } from './types/studio';
import { parseRoute } from './utils/studioLogic';

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends Component<
  { children: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#07080A] text-[#F4F5F7] flex items-center justify-center p-8">
          <div className="max-w-md space-y-4 text-center">
            <h1 className="font-display text-2xl font-semibold">
              Something went wrong.
            </h1>
            <p className="text-sm text-[#9BA1AE]">
              An unexpected display error occurred. Reload the page to return to
              OAP Project.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 text-sm font-medium bg-[#F4F5F7] text-[#07080A] rounded-sm cursor-pointer"
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function getPageMeta(route: AppRoute): { title: string; description: string } {
  switch (route.page) {
    case 'home':
      return {
        title: 'OAP Project — Digital Technology & Software Studio',
        description:
          'From ambitious ideas to powerful digital products. We design, engineer, and build technology that moves businesses forward.',
      };
    case 'projects':
      return {
        title: 'Projects — OAP Project',
        description:
          'Explore OAP Project work across web applications, SaaS platforms, business software, AI concepts, and experimental product design.',
      };
    case 'project-detail': {
      const project = getProjectBySlug(route.slug);
      return {
        title: project
          ? `${project.name} — OAP Project`
          : 'Project Not Found — OAP Project',
        description: project
          ? project.shortDescription
          : 'Requested project case study could not be found.',
      };
    }
    case 'services':
      return {
        title: 'Services — OAP Project',
        description:
          'Web development, custom software, SaaS platforms, UI/UX design, backend engineering, AI & automation, and digital product development.',
      };
    case 'about':
      return {
        title: 'About — OAP Project',
        description:
          'More than code. We build digital experiences. Learn about the philosophy and technologies guiding OAP Project.',
      };
    case 'process':
      return {
        title: 'Process — OAP Project',
        description:
          'Discover, Strategize, Design, Engineer, Validate, and Launch — how OAP Project transforms ideas into working software.',
      };
    case 'contact':
      return {
        title: 'Contact — OAP Project',
        description:
          'Have an idea? Let’s build it. Start a conversation with OAP Project about your next digital product.',
      };
    default:
      return {
        title: 'Page Not Found — OAP Project',
        description: 'The requested page could not be found.',
      };
  }
}

function NotFoundView({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <div className="bg-[#07080A] text-[#F4F5F7] pt-36 pb-32">
      <div className="max-w-[1360px] mx-auto px-6 md:px-10 space-y-6">
        <p className="text-xs font-mono text-[#60A5FA]">404</p>
        <h1 className="font-display text-4xl md:text-5xl font-semibold">
          Page not found.
        </h1>
        <p className="text-base text-[#9BA1AE] max-w-md">
          The page you are looking for does not exist or may have been moved.
        </p>
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex items-center px-6 py-3 text-sm font-medium bg-[#F4F5F7] text-[#07080A] rounded-sm"
        >
          Return home
        </a>
      </div>
    </div>
  );
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/',
  );
  const [transitionKey, setTransitionKey] = useState(0);

  const route = parseRoute(pathname);

  const navigate = useCallback((path: string) => {
    const target = path || '/';
    if (window.location.pathname !== target) {
      window.history.pushState({}, '', target);
    }
    setPathname(target);
    setTransitionKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname);
      setTransitionKey((k) => k + 1);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const meta = getPageMeta(route);
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute('content', meta.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);
  }, [route]);

  const renderPage = () => {
    switch (route.page) {
      case 'home':
        return <HomePage onNavigate={navigate} />;
      case 'projects':
        return <ProjectsPage onNavigate={navigate} />;
      case 'project-detail':
        return <CaseStudyPage slug={route.slug} onNavigate={navigate} />;
      case 'services':
        return <ServicesPage onNavigate={navigate} />;
      case 'about':
        return <AboutPage onNavigate={navigate} />;
      case 'process':
        return <ProcessPage onNavigate={navigate} />;
      case 'contact':
        return <ContactPage />;
      default:
        return <NotFoundView onNavigate={navigate} />;
    }
  };

  return (
    <AppErrorBoundary>
      <div className="min-h-screen flex flex-col bg-[#07080A] text-[#F4F5F7]">
        {/* Skip link for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#F4F5F7] focus:text-[#07080A] focus:text-sm focus:font-medium focus:rounded-sm"
        >
          Skip to main content
        </a>

        {/* Subtle route progress sweep bar */}
        <div
          key={`bar-${transitionKey}`}
          aria-hidden="true"
          className="fixed top-0 inset-x-0 h-[2px] z-[60] pointer-events-none"
        >
          <div className="h-full bg-[#3B82F6] animate-load-sweep opacity-80" />
        </div>

        <Header route={route} onNavigate={navigate} />

        <main
          id="main-content"
          key={`page-${transitionKey}`}
          className="flex-1 animate-page-enter"
        >
          {renderPage()}
        </main>

        <Footer onNavigate={navigate} />
      </div>
    </AppErrorBoundary>
  );
}
