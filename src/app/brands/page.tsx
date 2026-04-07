  'use clint'
  
  export default function Brands() {
  const brands = [
    { name: "Canon", logo: "https://1000logos.net/wp-content/uploads/2016/10/Canon-Logo.png" },
    { name: "Dell", logo: "https://1000logos.net/wp-content/uploads/2017/06/Dell-Logo.png" },
    { name: "Lenovo", logo: "https://1000logos.net/wp-content/uploads/2017/03/Lenovo-Logo.png" },
    { name: "Sony", logo: "https://1000logos.net/wp-content/uploads/2017/05/Sony-logo.png" },
    { name: "Infinix", logo: "https://logowik.com/content/uploads/images/infinix-new9047.jpg" },
    { name: "Realme", logo: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Realme-realme-logo.png" },
    { name: "Honor", logo: "https://logowik.com/content/uploads/images/honor-smartphones8479.jpg" },
    { name: "Nokia", logo: "https://1000logos.net/wp-content/uploads/2017/03/Nokia-Logo.png" },
    { name: "Oppo", logo: "https://1000logos.net/wp-content/uploads/2021/05/OPPO-logo.png" },
    { name: "Huawei", logo: "https://1000logos.net/wp-content/uploads/2017/03/Huawei-Logo.png" },
    { name: "Apple", logo: "https://1000logos.net/wp-content/uploads/2016/10/Apple-Logo.png" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* Title */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-blue-600">Our Brands</h2>
        <p className="text-gray-500 mt-2">
          You can see our brands and each brand includes the products in it.
        </p>
      </div>

      {/* Grid of brands */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-10 items-center text-center">
        {brands.map((brand) => (
          <div
            key={brand.name}
            className="flex flex-col items-center space-y-2 group transition"
          >
            {/* Logo */}
            <img
              src={brand.logo}
              alt={brand.name}
              className="h-12 object-contain grayscale group-hover:grayscale-0 transform group-hover:scale-110 transition duration-300"
            />
            Brand name
            <a
              
              className="text-blue-600 group-hover:underline group-hover:font-semibold transition"
            >
              {brand.name}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
