import React from 'react';
import { navigateTo } from '../lib/routing';

interface AppLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

export const AppLink: React.FC<AppLinkProps> = ({ href, onClick, children, ...rest }) => {
  return (
    <a
      href={href}
      {...rest}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
          return;
        }
        event.preventDefault();
        navigateTo(href);
      }}
    >
      {children}
    </a>
  );
};
