interface ProfileInitialsProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

export default function ProfileInitials({ size = 'md', className = '' }: ProfileInitialsProps) {
  const sizeClasses = {
    sm: 'w-12 h-12 text-base',
    md: 'w-16 h-16 text-lg',
    lg: 'w-24 h-24 text-2xl',
    xl: 'w-32 h-32 text-4xl',
  }

  return (
    <div
      className={`${sizeClasses[size]} rounded-full bg-gradient-to-br from-terracotta-400 to-terracotta-600 flex items-center justify-center shadow-cozy-md ${className}`}
    >
      <span className="text-white font-semibold">RK</span>
    </div>
  )
}

