import { LinkedinIcon, GithubIcon, XIcon } from '@/components/icons';
import { contact } from '@/content/contact';

export default function Footer() {
  return (
    <footer className="py-12 px-6 lg:px-12 border-t border-neutral-100">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-6">
        <div className="text-center lg:text-left">
          <p className="text-neutral-900 font-semibold">Raymond Negron</p>
          <p className="text-sm text-neutral-400">Software Engineer</p>
        </div>

        <div className="flex gap-4">
          <a
            href={contact.linkedin}
            target="_blank"
            className="p-2 text-neutral-400 hover:text-neutral-900 transition-colors duration-200"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="text-3xl" />
          </a>
          <a
            href={contact.github}
            target="_blank"
            className="p-2 text-neutral-400 hover:text-neutral-900 transition-colors duration-200"
            aria-label="GitHub"
          >
            <GithubIcon className="text-3xl" />
          </a>
          <a
            href={contact.x}
            target="_blank"
            className="p-2 text-neutral-400 hover:text-neutral-900 transition-colors duration-200"
            aria-label="Twitter"
          >
            <XIcon className="text-3xl" />
          </a>
        </div>

        <p className="text-sm text-neutral-400">
          &copy; {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  );
}
