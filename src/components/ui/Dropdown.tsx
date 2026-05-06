import { Icon } from '@iconify/react';
import Link from 'next/link';
import React from 'react';

type DropdownItem = {
  label: string;
  href: string;
};

type DropdownProps = {
  items: DropdownItem[];
  width?: "w-full" | "w-fit" |string;
  align?: 'left' | 'right';
  variant?: 'filled' | 'transparent';
  children?: React.ReactNode;
};

const alignmentClasses: Record<NonNullable<DropdownProps['align']>, string> = {
  right: 'origin-top-right right-0',
  left: 'origin-top-left left-0',
};

const variantClasses: Record<NonNullable<DropdownProps['variant']>, string> = {
  filled: 'bg-secondary',
  transparent: 'bg-background',
};

export default function Dropdown({
  items,
  width = 'w-full',
  align = 'left',
  variant = 'filled',
  children,
}: DropdownProps) {
  return (
    <div
      className={`absolute mt-2 rounded-xl shadow-xl border border-background overflow-hidden backdrop-blur-sm ${width} ${alignmentClasses[align]} ${variantClasses[variant]}`}
    >
      <ul className="divide-y divide-background">
        {items.map((item, index) => (
          <li
            key={index}
            className="group px-4 py-3 hover:bg-pop/20 cursor-pointer transition-all duration-200"
          >
            <Link href={item.href} className="flex items-center gap-4 justify-between">
              <span className="text-foreground text-nowrap group-hover:text-pop font-medium transition-colors">
                {item.label}
              </span>
             <Icon icon="iconamoon:arrow-right-2" className="w-6 h-6 group-hover:text-pop text-foreground transform -translate-x-2 group-hover:translate-x-0 transition-all duration-200" />
            </Link>
          </li>
        ))}

        {children}
      </ul>
    </div>
  );
}