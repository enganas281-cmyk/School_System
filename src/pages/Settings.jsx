// ================= pages/Settings.jsx =================

import {
  User,
  Lock,
  Bell,
  Palette,
  Globe,
  Save,
} from "lucide-react";

export default function Settings() {
  return (
    <div className="min-h-screen bg-[#f4f5f9] p-8">

      {/* HEADER */}
      <div className="mb-10">

        <h1 className="text-[40px] font-bold text-[#111827]">
          Settings
        </h1>

        <p className="text-gray-400 text-[17px] mt-2">
          Manage your school system settings
        </p>
      </div>

      {/* SETTINGS GRID */}
      <div className="grid grid-cols-2 gap-7">

        {/* ================= PROFILE SETTINGS ================= */}

        <div className="bg-white rounded-[30px] p-8 border border-gray-100 shadow-sm">

          <div className="flex items-center gap-4 mb-8">

            <div className="w-14 h-14 rounded-2xl bg-[#eef2ff] flex items-center justify-center">

              <User size={28} className="text-[#4338ca]" />
            </div>

            <div>

              <h2 className="text-[28px] font-bold text-[#111827]">
                Profile Settings
              </h2>

              <p className="text-gray-400">
                Update your profile information
              </p>
            </div>
          </div>

          {/* FORM */}
          <div className="flex flex-col gap-5">

            <input
              type="text"
              placeholder="School Name"
              className="w-full h-[60px] rounded-2xl border border-gray-200 px-5 outline-none focus:border-[#4338ca]"
            />

            <input
              type="email"
              placeholder="Admin Email"
              className="w-full h-[60px] rounded-2xl border border-gray-200 px-5 outline-none focus:border-[#4338ca]"
            />

            <input
              type="text"
              placeholder="Phone Number"
              className="w-full h-[60px] rounded-2xl border border-gray-200 px-5 outline-none focus:border-[#4338ca]"
            />

            <button className="mt-3 h-[58px] rounded-2xl bg-[#111827] text-white font-semibold hover:opacity-90 transition-all">
              Save Changes
            </button>
          </div>
        </div>

        {/* ================= PASSWORD SETTINGS ================= */}

        <div className="bg-white rounded-[30px] p-8 border border-gray-100 shadow-sm">

          <div className="flex items-center gap-4 mb-8">

            <div className="w-14 h-14 rounded-2xl bg-[#fff4eb] flex items-center justify-center">

              <Lock size={28} className="text-orange-500" />
            </div>

            <div>

              <h2 className="text-[28px] font-bold text-[#111827]">
                Security
              </h2>

              <p className="text-gray-400">
                Update your password and security
              </p>
            </div>
          </div>

          {/* FORM */}
          <div className="flex flex-col gap-5">

            <input
              type="password"
              placeholder="Current Password"
              className="w-full h-[60px] rounded-2xl border border-gray-200 px-5 outline-none focus:border-orange-500"
            />

            <input
              type="password"
              placeholder="New Password"
              className="w-full h-[60px] rounded-2xl border border-gray-200 px-5 outline-none focus:border-orange-500"
            />

            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full h-[60px] rounded-2xl border border-gray-200 px-5 outline-none focus:border-orange-500"
            />

            <button className="mt-3 h-[58px] rounded-2xl bg-orange-500 text-white font-semibold hover:bg-orange-600 transition-all">
              Update Password
            </button>
          </div>
        </div>

        {/* ================= NOTIFICATIONS ================= */}

        <div className="bg-white rounded-[30px] p-8 border border-gray-100 shadow-sm">

          <div className="flex items-center gap-4 mb-8">

            <div className="w-14 h-14 rounded-2xl bg-[#effff1] flex items-center justify-center">

              <Bell size={28} className="text-green-500" />
            </div>

            <div>

              <h2 className="text-[28px] font-bold text-[#111827]">
                Notifications
              </h2>

              <p className="text-gray-400">
                Manage notification preferences
              </p>
            </div>
          </div>

          {/* OPTIONS */}
          <div className="flex flex-col gap-5">

            <div className="flex items-center justify-between bg-[#f8fafc] rounded-2xl p-5">

              <span className="font-medium">
                Email Notifications
              </span>

              <input type="checkbox" className="w-5 h-5" />
            </div>

            <div className="flex items-center justify-between bg-[#f8fafc] rounded-2xl p-5">

              <span className="font-medium">
                SMS Notifications
              </span>

              <input type="checkbox" className="w-5 h-5" />
            </div>

            <div className="flex items-center justify-between bg-[#f8fafc] rounded-2xl p-5">

              <span className="font-medium">
                Student Alerts
              </span>

              <input type="checkbox" className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* ================= SYSTEM SETTINGS ================= */}

        <div className="bg-white rounded-[30px] p-8 border border-gray-100 shadow-sm">

          <div className="flex items-center gap-4 mb-8">

            <div className="w-14 h-14 rounded-2xl bg-[#f4f0ff] flex items-center justify-center">

              <Globe size={28} className="text-purple-500" />
            </div>

            <div>

              <h2 className="text-[28px] font-bold text-[#111827]">
                System Settings
              </h2>

              <p className="text-gray-400">
                Configure school system options
              </p>
            </div>
          </div>

          {/* SETTINGS */}
          <div className="flex flex-col gap-5">

            <select className="w-full h-[60px] rounded-2xl border border-gray-200 px-5 outline-none">

              <option>English</option>

              <option>Somali</option>

              <option>Arabic</option>
            </select>

            <select className="w-full h-[60px] rounded-2xl border border-gray-200 px-5 outline-none">

              <option>Light Mode</option>

              <option>Dark Mode</option>
            </select>

            <button className="mt-3 h-[58px] rounded-2xl bg-[#4338ca] text-white font-semibold hover:opacity-90 transition-all flex items-center justify-center gap-3">

              <Save size={20} />

              Save System Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}