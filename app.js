import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  const [selected, setSelected] = useState(null);

  const services = [
    { id: 1, name: "PUBG UC", price: "5 USD", desc: "شحن شدات PUBG" },
    { id: 2, name: "Netflix", price: "10 USD", desc: "اشتراك Netflix شهر" },
    { id: 3, name: "Amazon Prime", price: "12 USD", desc: "اشتراك Amazon Prime" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <header className="flex items-center justify-between mb-10">
        <h1 className="text-3xl font-bold text-blue-600">Sudan Digital Pay</h1>
        <nav className="space-x-4">
          <Button variant="outline">تسجيل دخول</Button>
          <Button>إنشاء حساب</Button>
        </nav>
      </header>

      <section className="text-center mb-10">
        <h2 className="text-2xl font-semibold mb-2">اشحن ألعابك واشترك في خدماتك بسهولة</h2>
        <p className="text-gray-600">
          منصة محلية للدفع الرقمي في السودان — دعم كامل بالعربية وطرق دفع محلية.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((s) => (
          <Card
            key={s.id}
            className={`cursor-pointer transition-transform hover:scale-105 ${
              selected === s.id ? "ring-2 ring-blue-500" : ""
            }`}
            onClick={() => setSelected(s.id)}
          >
            <CardContent className="p-6 text-center">
              <h3 className="text-xl font-bold mb-2">{s.name}</h3>
              <p className="text-gray-500 mb-2">{s.desc}</p>
              <p className="text-lg font-semibold text-green-600">{s.price}</p>
              <Button className="mt-4 w-full">شراء</Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <footer className="mt-16 text-center text-gray-500">
        <p>© 2025 Sudan Digital Pay — جميع الحقوق محفوظة</p>
      </footer>
    </div>
  );
}
