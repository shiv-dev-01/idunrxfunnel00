const BenalignLogo = ({ className = "" }: { className?: string }) => {
  return (
    <svg
      viewBox="0 0 180 40"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Graphic element - bar chart/H shape with better proportions */}
      <g fill="#2f8185">
        {/* Vertical bars - thicker and better spaced */}
        <rect x="2" y="12" width="10" height="18" rx="1" />
        <rect x="16" y="4" width="10" height="26" rx="1" />
        <rect x="30" y="12" width="10" height="18" rx="1" />
        <rect x="44" y="20" width="10" height="10" rx="1" />
        {/* Horizontal bar - thicker */}
        <rect x="2" y="18" width="38" height="8" rx="1" />
      </g>
      {/* Text "benalign" - larger and bolder */}
      <text
        x="58"
        y="28"
        fontSize="22"
        fontWeight="700"
        fill="#2f8185"
        fontFamily="Arial, Helvetica, sans-serif"
        letterSpacing="0.5"
      >
        benalign
      </text>
      {/* Dot above 'i' - larger */}
      <circle cx="88" cy="10" r="3.5" fill="#2f8185" />
    </svg>
  );
};

export default BenalignLogo;

