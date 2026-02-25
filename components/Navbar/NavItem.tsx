// 'use client';

// interface NavItemProps {
//   icon: React.ReactNode;
//   name: string;
//   isActive: boolean;
//   onHover: () => void;
// }

// const NavItem = ({ icon, name, isActive, onHover }: NavItemProps) => {
//   return (
//     <li
//       className={`relative group`}
//       onMouseEnter={onHover}
//     >
//       <a
//         href="#"
//         className={`flex items-center px-5 py-5 text-[15px] transition-all duration-600 ease-[cubic-bezier(0.68,-0.55,0.265,1.55)] ${
//           isActive ? 'text-[#5161ce]' : 'text-white/50 hover:text-white'
//         }`}
//       >
//         <span className="mr-2">{icon}</span>
//         {name}
//       </a>
//     </li>
//   );
// };

// export default NavItem;