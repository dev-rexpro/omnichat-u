import { cva, VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { cn } from '../utils';

const inputVariants = cva(
  'flex w-full rounded-md border border-input bg-background text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'h-10 px-3 py-2',
        text: 'h-10 px-3 py-2',
        file: 'h-10 px-3 py-2',
        input: 'h-10 px-3 py-2',
        bordered: 'h-10 px-3 py-2 border-2',
        toggle: 'h-6 w-11 rounded-full bg-input relative transition-colors duration-200',
        range: 'h-2 bg-secondary rounded-full appearance-none cursor-pointer',
      },
      size: {
        default: 'h-10',
        sm: 'h-9 px-3',
        lg: 'h-11 px-4',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export type InputProps = React.InputHTMLAttributes<HTMLInputElement> &
  VariantProps<typeof inputVariants>;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant, size, ...props }, ref) => {
    let type = props.type;
    if (!type) {
      switch (variant) {
        case 'file':
          type = 'file';
          break;
        case 'toggle':
          type = 'checkbox';
          break;
        case 'range':
          type = 'range';
          break;
        default:
          type = 'text';
      }
    }

    return (
      <input
        className={cn(inputVariants({ variant, size, className }))}
        ref={ref}
        type={type}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';

export { Input };
