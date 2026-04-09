import React from 'react';

const Products = () => {
  const urunListesi = [
    { id: 1, ad: "Modern Kanepe", fiyat: "12.500 TL" },
    { id: 2, ad: "Mermer Masa", fiyat: "7.200 TL" },
    { id: 3, ad: "Rustik Kitaplık", fiyat: "4.800 TL" }
  ];

  return (
    <div className="products_container">
      <h2>Ürün Kategorilerimiz</h2>
      <div className="grid_layout">
        {urunListesi.map(item => (
          <div key={item.id} className="product_card">
            <div className="placeholder_img">Ürün Görseli</div>
            <h3>{item.ad}</h3>
            <p>{item.fiyat}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;