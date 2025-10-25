import { AreaChart, type LucideProps } from "lucide-react"

export const Icons = {
  logo: (props: LucideProps) => (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      {...props}
    >
      <path d="M14.5 3.5c-1.2 1.2-1.8 2.7-1.8 4.2 0 1.5.6 3 1.8 4.2"/>
      <path d="M18.3 2.7c2.4 2.4 3.7 5.6 3.7 9s-1.3 6.6-3.7 9"/>
      <path d="M6 12H2"/>
      <path d="M9.7 4.7c-1.3-1.4-2.2-3.1-2.2-4.7"/>
      <path d="M9.7 19.3c-1.3 1.4-2.2 3.1-2.2 4.7"/>
      <path d="M6.2 9.2c.4 1.2.6 2.5.6 3.8 0 1.3-.2 2.6-.6 3.8"/>
    </svg>
  ),
};
