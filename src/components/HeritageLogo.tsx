export const HeritageLogo = ({ size = 60 }: { size?: number }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 100 100" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    className="drop-shadow-sm"
  >
    <rect x="5" y="5" width="90" height="90" rx="10" stroke="var(--color-heritage-ink, #1A1A1A)" strokeWidth="2"/>
    <rect x="10" y="10" width="80" height="80" rx="5" fill="#C8102E"/>
    <text 
      x="50%" 
      y="45%" 
      dominantBaseline="middle" 
      textAnchor="middle" 
      fill="white" 
      fontSize="12" 
      fontFamily="serif" 
      fontWeight="bold"
      letterSpacing="1"
    >
      PAVILLON
    </text>
    <text 
      x="50%" 
      y="65%" 
      dominantBaseline="middle" 
      textAnchor="middle" 
      fill="white" 
      fontSize="18" 
      fontFamily="serif" 
      fontWeight="900"
    >
      HOT DOG
    </text>
    <text 
      x="50%" 
      y="85%" 
      dominantBaseline="middle" 
      textAnchor="middle" 
      fill="white" 
      fontSize="8" 
      fontFamily="serif" 
      fontStyle="italic"
    >
      Depuis 1966
    </text>
  </svg>
);
