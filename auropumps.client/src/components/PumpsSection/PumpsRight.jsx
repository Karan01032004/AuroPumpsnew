import React, { useState, useEffect } from "react";
import { FiChevronDown } from "react-icons/fi";
import api from "../../poweradmin/api/axios";
import { useNavigate } from "react-router-dom";
import { IMAGE_BASE_URL } from "../../poweradmin/api/axios";  
const PumpsRight = () => {
    const [activeTab, setActiveTab] = useState(null);
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);
    //const [activeTab, setActiveTab] = useState(null);
    const [products, setProducts] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [itemsPerView, setItemsPerView] = useState(3);
    const [isTransitioning, setIsTransitioning] = useState(true);
    const categoryList = Array.isArray(categories)
        ? categories
        : Array.isArray(categories?.data)
            ? categories.data
            : [];
    const activeCategoryObj = categoryList.find(
        cat => cat.id === activeTab
    );
    useEffect(() => {
        const loadCategories = async () => {
            try {
                const res = await api.get("/ProductsCategory/category-list");
                const nextCategories = Array.isArray(res.data)
                    ? res.data
                    : Array.isArray(res.data?.data)
                        ? res.data.data
                        : [];

                setCategories(nextCategories);

                if (nextCategories.length > 0) {
                    setActiveTab(nextCategories[0].id); // first active
                }
            } catch (err) {
                console.error(err);
            }
        }; 
        loadCategories();
    }, []);
    useEffect(() => {
        if (!activeTab) return;

        const loadProducts = async () => {
            try {
                const res = await api.get(`/product/list-by-category/${activeTab}`);
                setProducts(res.data);
            } catch (err) {
                console.error(err);
            }
        }; 
        loadProducts();
    }, [activeTab]);
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 769) {
                setItemsPerView(1);
            } else if (window.innerWidth < 992) {
                setItemsPerView(2);
            } else {
                setItemsPerView(3);
            }
        }; 
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []); 
    const displayProducts = products; 
    const isSliderActive = products.length > itemsPerView; 
    const extendedProducts = isSliderActive
        ? [...products, ...products]
        : products;

    useEffect(() => {
        if (!isSliderActive) return;

        const interval = setInterval(() => {
            setCurrentIndex((prev) => prev + 1);
            setIsTransitioning(true);
        }, 3000);

        return () => clearInterval(interval);
    }, [displayProducts, itemsPerView]);

    useEffect(() => {
        if (currentIndex >= products.length) {
            setTimeout(() => {
                setIsTransitioning(false);
                setCurrentIndex(0);
            }, 700);
        }
    }, [currentIndex, products.length]);

    useEffect(() => {
       
    }, [activeTab]); 
    return (
        <div className="w-full lg:w-2/3 lg:mt-10">

            {/* ================= MOBILE DROPDOWN (<769px) ================= */}
            <div className="relative block lg:hidden mb-6">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-full flex justify-between items-center px-4 py-3 rounded-md 
                    bg-[#F4F3FF] border border-gray-200 text-secondary text-sm font-medium"
                >
                    {categoryList.find((tab) => tab.id === activeTab)?.title}
                    <FiChevronDown
                        className={`text-primary text-sm transition-transform duration-300 ${isOpen ? "rotate-180" : ""
                            }`}
                    />
                </button>

                {isOpen && (
                    <div className="absolute left-0 w-full mt-2 bg-white shadow-md rounded-md z-50 overflow-hidden">
                        {categoryList.map((tab) => (
                            <div
                                key={tab.id}
                                onClick={() => {
                                    setActiveTab(tab.id);
                                    setIsOpen(false);
                                }}
                                className={`px-4 py-3 text-sm cursor-pointer transition border-b border-gray-200 last:border-b-0
    ${activeTab === tab.id
                                        ? "bg-primary text-white"
                                        : "text-secondary hover:bg-[#F4F3FF]"
                                    }`}
                            >
                                {tab.title}
                            </div>
                        ))}
                    </div>  
                )}
            </div>

            {/* ================= DESKTOP TABS (>=769px) ================= */}
            <div className="hidden lg:flex flex-wrap gap-1 mb-6 bg-[#F4F3FF] p-1 rounded-md">
                {categoryList.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-3 py-3 rounded-md text-sm font-medium transition
            ${activeTab === tab.id
                                ? "bg-primary text-white"
                                : "text-secondary hover:bg-white"
                            }`}
                    >
                        {tab.title}
                    </button>
                ))}
            </div> 
            {/* ================= PRODUCTS ================= */}
            <div className="relative">
                <div className="overflow-hidden">
                    <div
                        className={`flex ${isTransitioning ? "transition-transform duration-700 ease-in-out" : ""}`}
                        style={{
                            transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
                        }}
                    >

                        {extendedProducts.map((product, index) => {
                            const isVideoPath = (path = "") =>
                                /\.(mp4|webm|ogg|mov|m4v)(?:$|[?#])/i.test(path);

                            // Check both backend media fields
                            const mediaList = [product.image, product.image2].filter(Boolean);

                            // Prefer video if backend has added one
                            const displayMedia =
                                mediaList.find((media) => isVideoPath(media)) ||
                                mediaList[0];

                            // Use the other image as a poster if available
                            const posterMedia = mediaList.find(
                                (media) => media !== displayMedia && !isVideoPath(media)
                            );

                            const isVideo = isVideoPath(displayMedia);

                            const getMediaUrl = (path) => {
                                if (!path) return "";

                                if (/^https?:\/\//i.test(path)) {
                                    return path;
                                }

                                return `${IMAGE_BASE_URL.replace(/\/$/, "")}/${path.replace(/^\/+/, "")}`;
                            };

                            const mediaUrl = getMediaUrl(displayMedia);
                            const posterUrl = getMediaUrl(posterMedia);

                            return (
                                <div
                                    key={`${product.id || product.slug || index}-${index}`}
                                    className="flex-shrink-0 px-3"
                                    style={{ width: `${100 / itemsPerView}%` }}
                                >
                                    <div
                                        onClick={() =>
                                            navigate(
                                                `/metal-pumps-manufacturer-india/${activeCategoryObj?.slug}/${product.slug}`
                                            )
                                        }
                                        className="bg-white rounded-xl shadow-sm p-4 hover:shadow-md transition cursor-pointer h-full grid grid-rows-[208px_auto]"
                                    >
                                        <div className="w-full h-52 flex items-center justify-center overflow-hidden rounded-lg bg-white">
                                            {displayMedia ? (
                                                isVideo ? (
                                                    <video
                                                        key={mediaUrl}
                                                        src={mediaUrl}
                                                        poster={posterUrl || undefined}
                                                        className="w-full h-full object-contain"
                                                        autoPlay
                                                        muted
                                                        loop
                                                        playsInline
                                                        preload="auto"
                                                        onLoadedData={(e) => {
                                                            e.currentTarget
                                                                .play()
                                                                .catch((err) => {
                                                                    console.warn(
                                                                        "Video autoplay failed:",
                                                                        mediaUrl,
                                                                        err
                                                                    );
                                                                });
                                                        }}
                                                        onError={(e) => {
                                                            console.error(
                                                                "Video failed to load:",
                                                                mediaUrl,
                                                                e.currentTarget.error
                                                            );
                                                        }}
                                                    />
                                                ) : (
                                                    <img
                                                        src={mediaUrl}
                                                        alt={product.name || product.title}
                                                        className="w-full h-full object-contain"
                                                        loading={index < itemsPerView ? "eager" : "lazy"}
                                                        decoding="async"
                                                    />
                                                )
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">
                                                    No Image
                                                </div>
                                            )}
                                        </div>

                                        <h4 className="mt-4 border-t border-gray-200 pt-3 text-sm font-semibold text-secondary text-center leading-snug">
                                            {product.name || product.title}
                                        </h4>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}; 
export default PumpsRight;
