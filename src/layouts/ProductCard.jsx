import React from "react";

const ProductCard = ({ image, title, price, oldPrice, discount, status }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition relative overflow-hidden">
      {/* Badge status */}
      {status && (
        <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
          {status}
        </span>
      )}

      {/* Gambar produk */}
      <img
        src={image}
        alt={title}
        className="w-full h-40 object-cover rounded"
      />

      {/* Nama produk */}
      <h3 className="text-lg font-semibold mt-4 text-center">{title}</h3>

      {/* Harga */}
      <div className="flex items-center justify-center mt-2 gap-2">
        <span className="text-green-600 font-bold">${price}</span>
        {oldPrice && (
          <span className="text-gray-400 line-through text-sm">${oldPrice}</span>
        )}
      </div>

      {/* Diskon */}
      {discount && (
        <p className="text-center text-red-500 text-sm mt-1">
          {discount}% OFF
        </p>
      )}
    </div>
  );
};

export default ProductCard;
