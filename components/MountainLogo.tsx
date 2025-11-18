import Image from 'next/image'

interface MountainLogoProps {
  size?: number
  className?: string
}

export default function MountainLogo({ size = 40, className = '' }: MountainLogoProps) {
  // Try different common formats - update this to match your actual file
  const logoSrc = '/logo.png' // Change to /logo.svg, /logo.jpg, etc. based on your file
  
  return (
    <Image
      src={logoSrc}
      alt="Peak Designs Logo"
      width={size}
      height={size}
      className={className}
      style={{ width: size, height: size }}
      priority
    />
  )
}

