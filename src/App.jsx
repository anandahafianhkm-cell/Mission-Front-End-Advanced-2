import { useState } from "react";
import Navbar from "./components/organisms/Navbar";
import Login from "./components/pages/Login";
import Register from "./components/pages/Register";
import Dashboard from "./components/pages/Dashboard";
import AllProducts from "./components/pages/AllProducts";
import DetailProduk from "./components/pages/DetailProduk";

function App() {
  const [page, setPage] = useState("login");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleSeeDetail = (product) => {
    setSelectedProduct(product);
    setPage("detail");
  }

  // Flow: Navbar hanya muncul jika sudah masuk ke Dashboard atau AllProducts
  const isLoggedIn = page === "dashboard" || page === "allproducts" || page === "detail";

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navbar menerima state 'page' untuk menandai menu mana yang aktif */}
      <Navbar
        isLoggedIn={isLoggedIn}
        currentPage={page}
        onNavigate={(target) => setPage(target)}
      />

      <main className="flex-grow">
        {/* FLOW 1: AUTHENTICATION (LOGIN & REGISTER) */}
        {page === "login" && (
          <div className="flex justify-center items-center min-h-[80vh]">
            <Login onSwitch={() => setPage("register")} onLogin={() => setPage("dashboard")} />
          </div>
        )}

        {page === "register" && (
          <div className="flex justify-center items-center min-h-[80vh]">
            <Register onSwitch={() => setPage("login")} />
          </div>
        )}

        {/* FLOW 2: MAIN CONTENT (DASHBOARD & ALL PRODUCTS) */}
        <div className="max-w-7xl mx-auto w-full p-6">
          {page === "dashboard" && <Dashboard onExplore={() => setPage("allproducts")} onSeeDetail={handleSeeDetail} />}
          {page === "allproducts" && <AllProducts onSeeDetail={handleSeeDetail} />}
          {page === "detail" && <DetailProduk product={selectedProduct} />}
        </div>
      </main>
    </div>


  );
}

export default App;