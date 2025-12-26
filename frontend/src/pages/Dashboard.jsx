import Header from '../components/shared/Header';
import { useNavigate } from 'react-router-dom';
import { HiOutlineUser, HiOutlineShieldCheck, HiOutlineMap, HiOutlineDocumentText, HiOutlineBell } from "react-icons/hi";

const Dashboard = () => {
  const navigate = useNavigate();

  const features = [
    { title: "Safe Places", icon: <HiOutlineShieldCheck />, url: "/safeplaces" },
    { title: "Add Guardian", icon: <HiOutlineUser />, url: "/addcontact" },
    { title: "View Guardian", icon: <HiOutlineUser />, url: "/getcontact" },
    { title: "Create Complaint", icon: <HiOutlineDocumentText />, url: "/register-complaint" },
    { title: "Anonymous Complaint", icon: <HiOutlineDocumentText />, url: "/anonymous-complaint" },
    { title: "My Complaint", icon: <HiOutlineShieldCheck />, url: "/show-complaints" },
    { title: "Crime Location Map", icon: <HiOutlineMap />, url: "/crimemap" },
    { title: "Safe Route", icon: <HiOutlineMap />, url: "/saferoute" },
    { title: "Self-Defense Tutorials", icon: <HiOutlineUser />, url: "/tutorials" },
    { title: "Recent News", icon: <HiOutlineBell />, url: "/getnews" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-r from-teal-50 to-teal-100">
      <Header />

      <div className="py-10 px-4 sm:px-8">
        <h1 className="text-4xl font-bold text-center text-teal-900 mb-10">Welcome to Your Dashboard</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              onClick={() => navigate(feature.url)}
              className="cursor-pointer group bg-white border-2 border-teal-600 hover:bg-teal-600 hover:text-white transition-all duration-300 rounded-2xl shadow-md hover:shadow-xl p-6 flex flex-col items-center justify-center text-center transform hover:-translate-y-1"
            >
              <div className="text-5xl mb-4 text-teal-700 group-hover:text-white">
                {feature.icon}
              </div>
              <h2 className="text-xl font-semibold group-hover:text-white">{feature.title}</h2>
              <p className="mt-2 text-sm text-gray-500 group-hover:text-teal-100">
                Click to explore {feature.title.toLowerCase()}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
