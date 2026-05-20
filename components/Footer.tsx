export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-10">
      <div className="max-w-7xl mx-auto px-4 py-6">

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">

          <div>
            <h2 className="text-lg font-bold">
              Smart Trash AI System
            </h2>

            <p className="text-sm text-gray-400">
              ระบบจัดการข้อมูลถังขยะด้วย AI + ROS2
            </p>
          </div>

          <div className="text-sm text-gray-400">
            © 2026 Smart Trash Project
          </div>
        </div>
      </div>
    </footer>
  );
}
