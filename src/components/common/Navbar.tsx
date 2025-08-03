'use client';

import { useAuthStore } from '@/store/authStore';
import { useLogout } from '@/hooks/useAuth';

export default function Navbar() {
  const { user, isAuthenticated } = useAuthStore();
  const logoutMutation = useLogout();

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    // <div className="navbar bg-base-100">
    //   <div className="flex-1">
    //     <a className="btn btn-ghost text-xl">POS Kita</a>
    //   </div>
    //   <div className="flex-none">
    //     <div className="dropdown dropdown-end">
    //       <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
    //         <div className="w-10 rounded-full bg-primary flex items-center justify-center">
    //           <span className="text-primary-content font-bold">
    //             {user?.name?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || 'U'}
    //           </span>
    //         </div>
    //       </div>
    //       <ul
    //         tabIndex={0}
    //         className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
    //       >
    //         <li>
    //           <a className="justify-between">
    //             Profile
    //             <span className="badge">New</span>
    //           </a>
    //         </li>
    //         <li><a>Settings</a></li>
    //         <li>
    //           <button 
    //             onClick={handleLogout}
    //             disabled={logoutMutation.isPending}
    //             className="text-error"
    //           >
    //             {logoutMutation.isPending ? 'Logging out...' : 'Logout'}
    //           </button>
    //         </li>
    //       </ul>
    //     </div>
    //     <div className="ml-2">
    //       <span className="text-sm">
    //         {user?.name || user?.email}
    //       </span>
    //     </div>
    //   </div>
    // </div>
    <div>
      tes
    </div>
  );
}
