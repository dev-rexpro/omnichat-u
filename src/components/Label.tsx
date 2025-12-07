import { cva, VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { cn } from '../utils';

const LabelVariants = cva(
  'text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
  {
    variants: {
      variant: {
        default: '',
        'group-title': 'block font-bold text-foreground text-start',
        'fake-btn': 'text-center cursor-pointer',
        btn: 'inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors',
        'btn-ghost': 'hover:bg-accent hover:text-accent-foreground',
        'form-control': 'flex flex-col justify-center',
        'input-bordered':
          'flex h-10 w-full items-center gap-2 rounded-md border border-input bg-background px-3 py-2 text-sm focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2',
      },
      size: {
        default: '',
        xs: 'text-xs',
        icon: 'h-8 w-8 p-0',
        'icon-xl': 'h-10 w-10 p-0 rounded-md',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export type LabelProps = React.LabelHTMLAttributes<HTMLLabelElement> &
  VariantProps<typeof LabelVariants>;

const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, variant, size, ...props }, ref) => (
    <label
      className={cn(LabelVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    />
  )
);
Label.displayName = 'Label';

export { Label };
