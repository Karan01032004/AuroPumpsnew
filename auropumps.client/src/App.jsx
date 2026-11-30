import { BrowserRouter, Routes, Route } from "react-router-dom";
import {
    useEffect,
    useState,
    useLayoutEffect,
} from "react";

import { useLocation } from "react-router-dom";
import AppLayout from "./layout/AppLayout";
import Home from "./pages/Home/Home";
import ContactUs from "./pages/ContactUs/ContactUs";
import Company from "./pages/Company/Company";
import Application from "./pages/Application/Application";
import Products from "./pages/Products/Products";
import ThankYou from "./pages/ThankYou/ThankYou";
import Error from "./pages/Error/Error";
import SiteMap from "./pages/SiteMap/SiteMap";
import FAQ from "./pages/FAQ/FAQ";
import ScrollToTop from "./components/Common/ScrollToTop";
import ScrollToHash from "./components/Common/ScrollToHash";

import { ThemeProvider } from "./poweradmin/context/ThemeContext";
import ProtectedRoute from "./routes/ProtectedRoute";
import { Toaster } from "react-hot-toast";
import Dashboard from "./poweradmin/pages/Dashboard/Dashboard";
import PoweradminLayout from "./poweradmin/layout/PoweradminLayout";
import BannerManagement from "./poweradmin/pages/BannerManagemnet/BannerManagement";
import BannerForm from "./poweradmin/pages/BannerManagemnet/BannerForm";
import BannerTable from "./poweradmin/pages/BannerManagemnet/BannerTable";
import InquiryTable from "./poweradmin/pages/InquiryManagement/InquiryTable";
import PdfInquiryTable from "./poweradmin/pages/InquiryManagement/PdfInquiryTable";
 
import PageContentTable from "./poweradmin/pages/PageContent/PageContentTable";
import PageDetailsForm from "./poweradmin/pages/PageContent/PageDetailsForm";
import AddProduct from "./poweradmin/pages/ProductManagement/AddProduct";
import AddApplication from "./poweradmin/pages/ApplicationManagement/AddApplication";
import ViewProduct from "./poweradmin/pages/ProductManagement/ViewProduct";
import ViewApplication from "./poweradmin/pages/ApplicationManagement/ViewApplication";
import AddCategory from "./poweradmin/pages/CategoryManagement/AddCategory";
import ViewCategory from "./poweradmin/pages/CategoryManagement/ViewCategory";
import SignIn from "./poweradmin/pages/SignIn/SignIn";
import ForgotPassword from "./poweradmin/pages/ForgotPassword/ForgotPassword";
import OtpVerify from "./poweradmin/pages/ForgotPassword/OtpVerify";
import AddBlog from "./poweradmin/pages/BlogManagement/AddBlog";
import ViewBlog from "./poweradmin/pages/BlogManagement/ViewBlogs";
import AddImageGallery from "./poweradmin/pages/CategoryManagement/AddImageGallery";
import Viewimagegallery from "./poweradmin/pages/CategoryManagement/Viewimagegallery";
import InquiryDetails from "./poweradmin/pages/InquiryManagement/InquiryDetails";
import AddProductCategory from "./poweradmin/pages/ProductManagement/AddCategory";
import ViewProductCategory from "./poweradmin/pages/ProductManagement/ViewCategory";
import ClientsPage from "./pages/ClientsPage/ClientsPage";
import PdfInquiryDetails from "./poweradmin/pages/InquiryManagement/PdfInquiryDetails";
import ProductCategory from "./pages/Products/ProductCategory/ProductCategory";


function RouteLoaderWatcher({
    setShowLoader,
    setLoaderExit,
}) {
    const location = useLocation();

    useLayoutEffect(() => {
        let handled = false;
        let minimumTimer;
        let removeTimer;
        let maxTimer;

        const startTime = Date.now();

        // Show loader whenever the route changes
        setShowLoader(true);
        setLoaderExit(false);

        window.__APP_CRITICAL_READY__ = false;

        const hideLoader = () => {
            if (handled) return;

            handled = true;

            const elapsed = Date.now() - startTime;
            const remaining = Math.max(0, 700 - elapsed);

            minimumTimer = window.setTimeout(() => {
                setLoaderExit(true);

                removeTimer = window.setTimeout(() => {
                    setShowLoader(false);
                }, 650);
            }, remaining);
        };

        window.addEventListener(
            "app:critical-content-ready",
            hideLoader
        );

        // Handle readiness if the page finished very quickly
        if (window.__APP_CRITICAL_READY__) {
            hideLoader();
        }

        // Safety limit: loader starts exiting after 2.5 seconds
        maxTimer = window.setTimeout(() => {
            hideLoader();
        }, 2500);

        return () => {
            window.removeEventListener(
                "app:critical-content-ready",
                hideLoader
            );

            clearTimeout(minimumTimer);
            clearTimeout(removeTimer);
            clearTimeout(maxTimer);
        };
    }, [location.pathname, setShowLoader, setLoaderExit]);

    return null;
}


function App() {
    const [showLoader, setShowLoader] = useState(true);
    const [loaderExit, setLoaderExit] = useState(false);

    //useEffect(() => {
    //    const startExit = window.setTimeout(() => {
    //        setLoaderExit(true);
    //    }, 2100);

    //    const hideLoader = window.setTimeout(() => {
    //        setShowLoader(false);
    //    }, 2750);

    //    return () => {
    //        window.clearTimeout(startExit);
    //        window.clearTimeout(hideLoader);
    //    };
    //}, []);



    //useEffect(() => {
    //    const MIN_LOADER_TIME = 700;
    //    const MAX_LOADER_TIME = 2500;
    //    const FADE_DURATION = 650;

    //    const startTime = Date.now();
    //    let minimumTimer;
    //    let removeTimer;
    //    let handled = false;

    //    const hideLoader = () => {
    //        if (handled) return;
    //        handled = true;

    //        const elapsed = Date.now() - startTime;
    //        const remaining = Math.max(0, MIN_LOADER_TIME - elapsed);

    //        minimumTimer = window.setTimeout(() => {
    //            setLoaderExit(true);

    //            removeTimer = window.setTimeout(() => {
    //                setShowLoader(false);
    //            }, FADE_DURATION);
    //        }, remaining);
    //    };

    //    window.addEventListener(
    //        "app:critical-content-ready",
    //        hideLoader
    //    );

    //    // If Home is already ready before this listener is registered
    //    if (window.__APP_CRITICAL_READY__) {
    //        hideLoader();
    //    }

    //    // Maximum loader time: 2.5 seconds
    //    const maxTimer = window.setTimeout(() => {
    //        hideLoader();
    //    }, MAX_LOADER_TIME);

    //    return () => {
    //        window.removeEventListener(
    //            "app:critical-content-ready",
    //            hideLoader
    //        );

    //        window.clearTimeout(maxTimer);
    //        window.clearTimeout(minimumTimer);
    //        window.clearTimeout(removeTimer);
    //    };
    //}, []);



    //useEffect(() => {

    //    const disableContextMenu = (e) => {
    //        e.preventDefault();
    //    };

    //    const disableKeys = (e) => {
    //        if (
    //            e.key === "F12" ||
    //            (e.ctrlKey && e.shiftKey && ["I", "J", "C"].includes(e.key.toUpperCase())) ||
    //            (e.ctrlKey && e.key.toUpperCase() === "U") ||
    //            (e.ctrlKey && e.key.toUpperCase() === "S")
    //        ) {
    //            e.preventDefault();
    //            return false;
    //        }
    //    };

    //    document.addEventListener("contextmenu", disableContextMenu);
    //    document.addEventListener("keydown", disableKeys);

    //    return () => {
    //        document.removeEventListener("contextmenu", disableContextMenu);
    //        document.removeEventListener("keydown", disableKeys);
    //    };

    //}, []);

    useEffect(() => {
        const disableMediaContextMenu = (e) => {
            if (
                e.target.closest("img") ||
                e.target.closest("video")
            ) {
                e.preventDefault();
            }
        };

        document.addEventListener("contextmenu", disableMediaContextMenu);

        return () => {
            document.removeEventListener("contextmenu", disableMediaContextMenu);
        };
    }, []);



        
    return (
        <>
            {showLoader && (
                <div
                    className={`app-loader ${loaderExit ? "app-loader--exit" : ""}`}
                    aria-hidden="true"
                >
                    <div className="app-loader__backdrop"></div>
                    <div className="app-loader__aurora app-loader__aurora--one"></div>
                    <div className="app-loader__aurora app-loader__aurora--two"></div>
                    <div className="app-loader__grid"></div>

                    <div className="app-loader__content">
                        <div className="app-loader__badge">Since 1984</div>
                        <div className="app-loader__visual">
                            <div className="app-loader__orbit app-loader__orbit--outer"></div>
                            <div className="app-loader__orbit app-loader__orbit--inner"></div>
                            <div className="app-loader__ring-highlight"></div>
                            <span className="app-loader__spark app-loader__spark--one"></span>
                            <span className="app-loader__spark app-loader__spark--two"></span>

                            <div className="app-loader__logo-shell">
                                <div className="app-loader__logo-glow"></div>
                                <img
                                    src={`${import.meta.env.BASE_URL}assets/images/auropumps-loader-logo.png`}
                                    alt="Auro Pumps"
                                    className="app-loader__logo"
                                />
                            </div>
                        </div>

                        <div className="app-loader__text-wrap">
                            <p className="app-loader__eyebrow">Est in 1984 with technology from Pompe Vergani SpA, Italy</p>
                            <div className="app-loader__title font-rockwell">AURO PUMPS PVT.LTD.</div>
                           
                            <div className="app-loader__pulse-track">
                                <span className="app-loader__pulse-line"></span>
                            </div>
                   
                        </div>
                    </div>
                </div>
            )}

            <BrowserRouter basename="/">
                <RouteLoaderWatcher
                    setShowLoader={setShowLoader}
                    setLoaderExit={setLoaderExit}
                />
                <ScrollToTop />
                <ScrollToHash />
                <ThemeProvider>
                    <Toaster position="top-right" reverseOrder={false} />
                    <Routes>
                        {/* Public Layout Routes */}
                        <Route element={<AppLayout />}>
                            <Route path="/" element={<Home />} />
                            <Route path="contact-us-for-molten-metal-pumps" element={<ContactUs />} />
                            <Route path="about-molten-salt-pump-manufacturer" element={<Company />} />
                            <Route path="clients" element={<ClientsPage />} />
                            <Route path="industrial-pump-applications" element={<Application />} />
                            <Route path="industrial-pump-applications/:categoryId" element={<Application />} />
                            <Route path="metal-pumps-manufacturer-india" element={<Products />} />
                            <Route path="/products/:categorySlug" element={<ProductCategory />} />
                            <Route path="/metal-pumps-manufacturer-india/:productSlug" element={<Products />} />
                            <Route path="/metal-pumps-manufacturer-india/:categorySlug/:productSlug" element={<Products />} />
                            <Route path="/thank-you" element={<ThankYou />} />
                            <Route path="/sitemap" element={<SiteMap />} />
                            <Route path="/faq" element={<FAQ />} />
                        </Route>

                        {/* Auth Routes */}
                        <Route path="/signin" element={<SignIn />} />
                        <Route path="/forgot-password" element={<ForgotPassword />} />
                        <Route path="/verify-otp" element={<OtpVerify />} />

                        {/* Poweradmin Protected Routes */}
                        <Route
                            path="/poweradmin"
                        element={
                            <ProtectedRoute>
                                <PoweradminLayout />
                            </ProtectedRoute>
                        }
                >
                        <Route path="dashboard" element={<Dashboard />} />
                        <Route path="inquiry" element={<InquiryTable />} />
                        <Route path="pdf-inquiry" element={<PdfInquiryTable />} />
                        <Route path="page-content" element={<PageContentTable />} />
                        <Route path="add-product" element={<AddProduct />} />
                        <Route path="add-application" element={<AddApplication />} />
                        <Route path="view-product" element={<ViewProduct />} />
                        <Route path="view-Application" element={<ViewApplication />} />

                        <Route path="add-category" element={<AddCategory />} />
                        <Route path="Addimagegallery" element={<AddImageGallery />} />
                        <Route path="Viewimagegallery" element={<Viewimagegallery />} />
                        <Route path="view-category" element={<ViewCategory />} />
                        <Route path="view-inquiry/:id" element={<InquiryDetails />} />
                        <Route path="view-pdfinquiry/:id" element={<PdfInquiryDetails />} />
                        <Route path="edit-category/:id" element={<AddCategory />} />
                        <Route path="edit-image-gallery/:id" element={<AddImageGallery />} />
                        <Route path="edit-product/:id" element={<AddProduct />} />
                        <Route path="edit-application/:id" element={<AddApplication />} />
                        <Route path="page-content/:id" element={<PageDetailsForm />} />
                        <Route path="pagecontent/add" element={<PageDetailsForm />} />
                        <Route path="add-blog" element={<AddBlog />} />
                        <Route path="view-blog" element={<ViewBlog />} />
                        <Route path="add-Productcategory" element={<AddProductCategory />} />
                        <Route path="edit-Productcategory/:id" element={<AddProductCategory />} />
                        <Route path="view-Productcategory" element={<ViewProductCategory />} />
                        <Route path="banner" element={<BannerManagement />}>
                            <Route index element={<BannerTable />} />
                            <Route path="add" element={<BannerForm />} />
                            <Route path="edit/:id" element={<BannerForm />} />
                        </Route>
                    </Route>

                    {/* 404 Catch-All Route (Must be last) */}
                    <Route element={<AppLayout />}>
                        <Route path="*" element={<Error />} />
                    </Route>
                </Routes>
            </ThemeProvider>
        </BrowserRouter >
        </>
    );
}

export default App;
