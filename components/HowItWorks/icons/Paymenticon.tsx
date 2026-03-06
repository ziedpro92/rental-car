interface IconProps { color?: string; size?: number }

export default function PaymentIcon({ color = '#E8C46A', size = 52 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Card body / back area */}
      <path fill={color} fillOpacity="0.55" d="M18.5,17c-0.827,0-1.5-0.673-1.5-1.5v-3c0-0.827,0.673-1.5,1.5-1.5H27V8.5C27,8.224,26.776,8,26.5,8
        h-21C5.224,8,5,8.224,5,8.5V21h22v-4H18.5z"/>
      {/* Card front details */}
      <path fill={color} d="M27,22v3.5c0,0.276-0.224,0.5-0.5,0.5h-21C5.224,26,5,25.776,5,25.5V22H27z M28,12.5v3
        c0,0.276-0.224,0.5-0.5,0.5h-9c-0.276,0-0.5-0.224-0.5-0.5v-3c0-0.276,0.224-0.5,0.5-0.5h9C27.776,12,28,12.224,28,12.5z M21,14
        c0-0.552-0.448-1-1-1s-1,0.448-1,1c0,0.552,0.448,1,1,1S21,14.552,21,14z"/>
    </svg>
  );
}