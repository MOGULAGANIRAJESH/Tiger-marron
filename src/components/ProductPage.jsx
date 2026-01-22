import React from 'react';

const products = [
  { id: 1, hoverImage: "https://www.tigermarron.com/cdn/shop/files/Magnolia_beige_1.jpg?v=1758800286&width=600", discount: 40, title: "MAGNOLIA ", 
    img: "https://www.tigermarron.com/cdn/shop/files/FINAL_FESTIVE_WEBSITE_IMAGE_8.png?v=1758800775&width=1000", images:["https://www.tigermarron.com/cdn/shop/files/Magnolia_beige_2.jpg?v=1758800286&width=112","https://www.tigermarron.com/cdn/shop/files/Magnolia_beige_6.jpg?v=1758800286&width=112","https://www.tigermarron.com/cdn/shop/files/personalisationtagimage_6f2f6ce7-c4cb-4298-9ce8-b1f1e105fcbb.jpg?v=1761053200&width=600"],
    price: "₹ 5,400", mrp: "₹ 9,000" },
  { id: 2, hoverImage: "https://www.tigermarron.com/cdn/shop/files/1a_94c7f8c2-054f-45b5-b41e-a09a92abe8d1.png?v=1754133344&width=600", discount: 20, title: "CAVALIER BACKPACK", 
    img: "https://www.tigermarron.com/cdn/shop/files/1_d58370a7-bb26-448e-bf86-62349ef14ad1.jpg?v=1754133344&width=1000", images:["https://www.tigermarron.com/cdn/shop/files/2_38478fde-a0cc-4677-a586-3c93fd710da3.png?v=1754133344&width=112","https://www.tigermarron.com/cdn/shop/files/WhatsApp_Image_2025-05-20_at_15.57.06_90c3e506.jpg?v=1754133345&width=1000"]
    ,price: "₹ 9,600", mrp: "₹ 12,000" },
  { id: 3, hoverImage: "https://www.tigermarron.com/cdn/shop/files/11_fabc31e1-4c74-4504-aac6-f7850d78f0b1.jpg?v=1765780865&width=600", discount: 40, title: "CANTLE RAVEN", 
    img: "https://www.tigermarron.com/cdn/shop/files/FINAL_FESTIVE_WEBSITE_IMAGE_6.png?v=1765780865&width=1000", images:["https://www.tigermarron.com/cdn/shop/files/111_efab42fe-dc95-42a2-a2f2-3568d3619bfd.jpg?v=1758800218&width=112","https://www.tigermarron.com/cdn/shop/files/093A0187.jpg?v=1758800218&width=1000"],
    price: "₹ 5,600", mrp: "₹ 7,000" },
  { id: 4, hoverImage: "https://www.tigermarron.com/cdn/shop/files/2_7efd2531-e265-458a-8fd5-d47377f6c478.png?v=1754133390&width=600", discount: 20, title: "MAGNOLIA BEIGE", 
    img: "https://www.tigermarron.com/cdn/shop/files/1_f67fbed7-8ceb-4aac-b492-8533d755e2e1.jpg?v=1754133390&width=1000", images:["https://www.tigermarron.com/cdn/shop/files/5_85a9b567-643e-4bc9-8251-6a6dd12b2204.png?v=1754133390&width=112","https://www.tigermarron.com/cdn/shop/files/4_49db4f8e-b56b-4f3a-9b60-a0f5ab74dc10.png?v=1754133390&width=112"],
    price: "₹ 5,400", mrp: "₹ 9,000" },
  { id: 5, hoverImage: "https://www.tigermarron.com/cdn/shop/files/aa.jpg?v=1758800173&width=600", discount: 40, title: "MIDAS FLOWER", 
    img: "https://www.tigermarron.com/cdn/shop/files/FINAL_FESTIVE_WEBSITE_IMAGE_5.png?v=1758800448&width=1000", images:["https://www.tigermarron.com/cdn/shop/files/093A0192.jpg?v=1758800478&width=112","https://www.tigermarron.com/cdn/shop/files/D_b842a5eb-5666-49b4-a819-b09d50222366.jpg?v=1758800478&width=1000"],
     price: "₹ 6,000", mrp: "₹ 10,000" },
  { id: 6, hoverImage: "https://www.tigermarron.com/cdn/shop/files/00.jpg?v=1765780830&width=600", discount: 20, title: "EMPRESS", 
    img: "https://www.tigermarron.com/cdn/shop/files/FINALFESTIVEWEBSITEIMAGE_4.png?v=1765780830&width=1000",
     price: "₹ 4,800", mrp: "₹ 8,000" },
  { id: 7, hoverImage: "https://www.tigermarron.com/cdn/shop/files/11_4e97f065-3664-412b-9938-c8c5c854194c.jpg?v=1758789361&width=600", discount: 40, title: "GILDED STIRRUP PEARL", 
    img: "https://www.tigermarron.com/cdn/shop/files/1_12af90fb-0aa8-4a0f-a30c-0b7145288af5.png?v=1758789361&width=1000",
     price: "₹ 4,800", mrp: "₹ 9,000" },
  { id: 8, hoverImage: "https://www.tigermarron.com/cdn/shop/files/1_6ac0c098-39b2-40c9-b3c2-ef4d6d4aff24.jpg?v=1754133337&width=600", discount: 40, title: "GILDED STIRRUP SAGE", 
    img: "https://www.tigermarron.com/cdn/shop/files/FINAL_FESTIVE_WEBSITE_IMAGE_7.png?v=1765781535&width=1000", 
    price: "₹ 5,600", mrp: "₹ 9,000" },
  { id: 9, hoverImage: "https://www.tigermarron.com/cdn/shop/files/11.jpg?v=1754133355&width=600", discount: 40, title: "GIRTH AMBER", 
    img: "https://www.tigermarron.com/cdn/shop/files/FINAL_FESTIVE_WEBSITE_IMAGE_4.png?v=1758800951&width=1000", price: "₹ 9,600", mrp: "₹ 16,000" },
  { id: 10, hoverImage: "https://www.tigermarron.com/cdn/shop/files/1_c1228db5-5807-468d-844b-d44850322ed3.jpg?v=1754133403&width=600", discount: 40, title: "GILDED STIRRUP PEARL", img: "https://www.tigermarron.com/cdn/shop/files/1a_62eaee75-58a9-41b2-b0f9-54556d0914ef.jpg?v=1754133403&width=1000", price: "₹ 4,800", mrp: "₹ 8,000" },
  { id: 11, hoverImage: "https://www.tigermarron.com/cdn/shop/files/1a_ad0ea642-8152-4507-ae54-15483010c6d0.jpg?v=1754133401&width=600", discount: 40, title: "GILDED STIRRUP SAGE", img: "https://www.tigermarron.com/cdn/shop/files/1_463416ef-65d8-44e2-8baf-93d2a6269fc8.jpg?v=1754133401&width=1000", price: "₹ 4,600", mrp: "₹ 8,000" },
  { id: 12, hoverImage: "https://www.tigermarron.com/cdn/shop/files/1a_5132f74c-6c96-4d4b-88c0-04fd2fc269d9.jpg?v=1754133334&width=600", discount: 40, title: "GIRTH COCOA", img: "https://www.tigermarron.com/cdn/shop/files/1_7f252939-b1d7-4d32-b521-0ae71f0e8b72.jpg?v=1754133334&width=1000", price: "₹ 5,400", mrp: "₹ 9,000" },
  { id: 13, hoverImage: "https://www.tigermarron.com/cdn/shop/products/TMACC-090-2.jpg?v=1750006685&width=600", discount: 40, title: "TAKIN' NOTES", img: "https://www.tigermarron.com/cdn/shop/products/TMACC-090-1.jpg?v=1750006684&width=600", price: "₹ 2,100", mrp: "₹ 3,500" },
  { id: 14, hoverImage: "https://www.tigermarron.com/cdn/shop/files/New_Project_1_fefe0d99-89c8-49e6-bbfb-1e594e273e60.png?v=1760439896&width=600", discount: 20, title: "CABALLO BELT", img: "https://www.tigermarron.com/cdn/shop/files/1_1_e7734b16-f4e2-4e3a-8b19-1ed43fc94501.png?v=1760439896&width=1000", price: "₹ 2,800", mrp: "₹ 3,500" },
  { id: 15, hoverImage: "https://www.tigermarron.com/cdn/shop/products/TMMWT-060-2.jpg?v=1750006681&width=600", discount: 20, title: "CHA CHING", img: "https://www.tigermarron.com/cdn/shop/products/TMMWT-060-1.jpg?v=1750006681&width=600", price: "₹ 2,000", mrp: "₹ 2,500" },
  { id: 16, hoverImage: "https://www.tigermarron.com/cdn/shop/files/ChocolateForestcub.jpg?v=1750006653&width=600", discount: 30, title: "CHOCOLATE FOREST CUB", img: "https://www.tigermarron.com/cdn/shop/files/TMWBG-243-1.jpg?v=1750006653&width=1000", price: "₹ 5,600", mrp: "₹ 8,600" },
  { id: 17, hoverImage: "https://www.tigermarron.com/cdn/shop/files/TMACC-142RED_3.jpg?v=1750006589&width=1000", discount: 5, title: "VALENTINE HEART CHARM", img: "https://www.tigermarron.com/cdn/shop/files/TMACC-142RED_2.jpg?v=1750006589&width=500", price: "₹ 475", mrp: "₹ 500" },
  { id: 18, hoverImage: "https://www.tigermarron.com/cdn/shop/files/TMACC-143_1.jpg?v=1750006588&width=600", discount: 5, title: "VALENTINE WRISTLET", img: "https://www.tigermarron.com/cdn/shop/files/TMACC-143_2.jpg?v=1750006588&width=1000", price: "₹ 2,375", mrp: "₹ 2,500" }
  
];

const ProductPage = ({ filters, viewMode, onProductClick }) => {
  const { inStockOnly, maxPrice, sortBy } = filters;

  // 1. Filter Logic
  // Note: Since price is a string like "₹ 5,400", we convert it to a number for filtering
  let filteredList = products.filter((item) => {
    const numericPrice = Number(item.price.replace(/[^0-9]/g, ""));
    const matchesStock = inStockOnly ? item.inStock === true : true;
    const matchesPrice = numericPrice <= maxPrice;
    return matchesStock && matchesPrice;
  });
// Inside ProductPage.jsx sort logic:
filteredList.sort((a, b) => {
  const priceA = Number(a.price.replace(/[^0-9]/g, ""));
  const priceB = Number(b.price.replace(/[^0-9]/g, ""));

  switch (sortBy) {
    case "low-high":
      return priceA - priceB;
    case "high-low":
      return priceB - priceA;
    case "a-z":
      return a.title.localeCompare(b.title);
    case "z-a":
      return b.title.localeCompare(a.title);
    case "newest":
      return b.id - a.id; // Assumes higher ID = newer product
    default:
      return 0; // Featured / No change
  }
});
  // 2. Sort Logic
  // if (sortBy === "low-high") {
  //   filteredList.sort((a, b) => Number(a.price.replace(/[^0-9]/g, "")) - Number(b.price.replace(/[^0-9]/g, "")));
  // } else if (sortBy === "high-low") {
  //   filteredList.sort((a, b) => Number(b.price.replace(/[^0-9]/g, "")) - Number(a.price.replace(/[^0-9]/g, "")));
  // }

  return (
    
    <section className={`product-grid ${viewMode}`}>
      {filteredList.map((p) => (
        <div key={p.id} className="product-card" onClick={() => onProductClick?.(p)}>
          <div className="image-container">
            <div className="discount-badge">SAVE {p.discount}%</div>
            <img src={p.img} alt={p.title} className="main-img" />
            <img src={p.hoverImage} alt={p.title} className="hover-img" />
          </div>

          <div className="product-info">
            <h3 className="product-title">{p.title}</h3>
            <div className="price-container">
              <span className="current-price">{p.price}</span>
              <span className="original-mrp">{p.mrp}</span>
            </div>
            {viewMode === 'list' && (
              <p className="product-description">
              
              </p>
            )}
          </div>
        </div>
      ))}
    </section>
  );
};

export default ProductPage;