import { useEffect } from "react";
import BannerSection from "../../components/BannerSection/BannerSection";
import { Link } from "react-router-dom";
import { applySeo } from "../../utils/seoHead";
import usePagePreload from "../../hooks/usePagePreload";
const SITEMAP_SEO = {
    title: "Sitemap | Auro Pumps",
    description:
        "Explore the Auro Pumps website sitemap to find industrial pump products, molten metal and molten salt equipment, applications, company information, clients and contact details.",
    keywords:
        "Auro Pumps sitemap, Auro Pumps website pages, industrial pumps, vertical pumps, horizontal pumps, molten metal pumps, molten salt pumps, industrial pump manufacturer India",
    canonical: "https://auropumps.com/sitemap",
};

function SiteMap() {
    useEffect(() => {
        applySeo(SITEMAP_SEO);
    }, []);
    usePagePreload();
  return (
      <>
          <BannerSection
              title="Sitemap"
              />
          <section className="w-full py-10 sm:py-14 md:py-16 lg:py-100">
              <div className="container mx-auto">

                  <h1 className="sr-only">Auro Pumps Sitemap</h1>
                  {/* ================= HOME ================= */}
                  <h2 className="text-2xl font-bold text-primary mb-3">
                      <Link to="https://auropumps.com/" className="hover:underline">
                          Industrial, Molten Metal & Molten Salt Pump Manufacturer in India
                      </Link>
                  </h2>

                  <p className="text-secondary leading-relaxed mb-4">
                      Discover Auro Pumps, an ISO-certified Indian manufacturer specializing
                      in heavy-duty industrial process pumps, molten metal pumps, and molten
                      salt systems engineered for extreme temperatures and corrosive chemical
                      applications worldwide.
                  </p>

                  <h2 className="text-2xl font-bold text-primary mb-3">
                      <Link
                          to="https://auropumps.com/metal-pumps-manufacturer-india"
                          className="hover:underline"
                      >
                          Industrial Metal, Process & Molten Salt Pumps
                      </Link>
                  </h2>

                  <p className="text-secondary leading-relaxed mb-4">
                      Explore our complete range of engineered metallic and non-metallic
                      pumps, including horizontal end-suction, vertical submerged, magnetic
                      drive, and specialized molten metal and salt transfer equipment built
                      for demanding industrial operations.
                  </p>

                  <h2 className="text-2xl font-bold text-primary mb-3">
                      <Link
                          to="https://auropumps.com/metal-pumps-manufacturer-india#vertical-pumps"
                          className="hover:underline"
                      >
                          Vertical Submerged & Cantilever Pumps
                      </Link>
                  </h2>

                  <p className="text-secondary leading-relaxed mb-4">
                      Browse high-reliability vertical pumps designed for deep sump, tank,
                      and pit applications, offering submerged, cantilever, jacketed, and
                      sealless configurations for corrosive chemicals and high-temperature
                      fluids.
                  </p>
                  <div className="ml-4 sm:ml-6">

                      <h3 className="text-lg font-semibold text-primary mb-1.5">
                          <Link
                              to="https://auropumps.com/metal-pumps-manufacturer-india/vertical-pumps/accv-extended-shaft-vertical-submerged-pumps"
                              className="hover:underline"
                          >
                              ACCV Extended Shaft Vertical Submerged Pumps
                          </Link>
                      </h3>

                      <p className="text-secondary leading-relaxed mb-4">
                          Heavy-duty vertical submerged pumps engineered with extended shaft
                          lengths for reliable transfer of corrosive chemicals, acids, and hot
                          liquids from deep sumps and storage tanks without priming issues.
                      </p>

                      <h3 className="text-lg font-semibold text-primary mb-1.5">
                          <Link
                              to="https://auropumps.com/metal-pumps-manufacturer-india/vertical-pumps/accv-c-vertical-submerged-cantilever-pumps"
                              className="hover:underline"
                          >
                              ACCV-C Vertical Submerged Cantilever Pumps
                          </Link>
                      </h3>

                      <p className="text-secondary leading-relaxed mb-4">
                          Bearing-free submerged cantilever vertical pumps designed to handle
                          abrasive slurries, corrosive fluids, and high-temperature media
                          while eliminating bottom bush wear and minimizing maintenance
                          downtime.
                      </p>

                      <h3 className="text-lg font-semibold text-primary mb-1.5">
                          <Link
                              to="https://auropumps.com/metal-pumps-manufacturer-india/vertical-pumps/accv-j-extended-shaft-vertical-jacketed-pumps"
                              className="hover:underline"
                          >
                              ACCV-J Extended Shaft Vertical Jacketed Pumps
                          </Link>
                      </h3>

                      <p className="text-secondary leading-relaxed mb-4">
                          Steam- or thermal-oil-jacketed vertical submerged pumps built to
                          maintain uniform fluid temperatures and prevent solidification
                          when transferring molten sulfur, bitumen, resins, and viscous
                          chemicals.
                      </p>

                      <h3 className="text-lg font-semibold text-primary mb-1.5">
                          <Link
                              to="https://auropumps.com/metal-pumps-manufacturer-india/vertical-pumps/appv-non-metallic-extended-shaft-vertical-pumps"
                              className="hover:underline"
                          >
                              APPV Non-Metallic Extended Shaft Vertical Pumps
                          </Link>
                      </h3>

                      <p className="text-secondary leading-relaxed mb-4">
                          Corrosion-resistant polypropylene and PVDF vertical submerged
                          pumps engineered for safe, leak-free transfer of aggressive
                          acids, alkalis, and plating solutions from sumps and chemical
                          tanks.
                      </p>

                      <h3 className="text-lg font-semibold text-primary mb-1.5">
                          <Link
                              to="https://auropumps.com/metal-pumps-manufacturer-india/vertical-pumps/amz-molten-zinc-and-galvalume-pumps"
                              className="hover:underline"
                          >
                              AMZ Molten Zinc & Galvalume Pumps
                          </Link>
                      </h3>

                      <p className="text-secondary leading-relaxed mb-4">
                          Specialized vertical pumps constructed from high-temperature
                          alloys to safely and efficiently transfer molten zinc and
                          galvalume in continuous galvanizing lines and metallurgical plants.
                      </p>

                      <h3 className="text-lg font-semibold text-primary mb-1.5">
                          <Link
                              to="https://auropumps.com/metal-pumps-manufacturer-india/vertical-pumps/aml-molten-lead-tin-pumps"
                              className="hover:underline"
                          >
                              AML Molten Lead & Tin Pumps
                          </Link>
                      </h3>

                      <p className="text-secondary leading-relaxed mb-4">
                          Rugged vertical molten metal pumps engineered for continuous
                          operation in high-temperature smelting, refining, and battery
                          manufacturing environments handling molten lead and tin alloys.
                      </p>

                      <h3 className="text-lg font-semibold text-primary mb-1.5">
                          <Link
                              to="https://auropumps.com/metal-pumps-manufacturer-india/vertical-pumps/acvmag"
                              className="hover:underline"
                          >
                              ACVMAG Vertical Magnetic Drive Pumps
                          </Link>
                      </h3>

                      <p className="text-secondary leading-relaxed mb-4">
                          Sealless vertical magnetic drive pumps offering zero-leakage
                          performance for hazardous, toxic, and corrosive chemicals in
                          sump and tank-top installations where mechanical seals are
                          prone to failure.
                      </p>

                  </div>
                  <h2 className="text-2xl font-bold text-primary mb-3">
                      <Link
                          to="https://auropumps.com/metal-pumps-manufacturer-india#horizontal-pumps"
                          className="hover:underline"
                      >
                          Horizontal Process & Chemical Pumps
                      </Link>
                  </h2>

                  <p className="text-secondary leading-relaxed mb-4">
                      View our versatile portfolio of horizontal centrifugal pumps,
                      featuring end-suction, self-priming, thermic fluid, multistage,
                      and sealless magnetic drive designs for continuous industrial
                      fluid handling.
                  </p>

                  <div className="ml-4 sm:ml-6">

                      <h3 className="text-lg font-semibold text-primary mb-1.5">
                          <Link
                              to="https://auropumps.com/metal-pumps-manufacturer-india/horizontal-pumps/acc-end-suction-pumps"
                              className="hover:underline"
                          >
                              ACC Horizontal End Suction Process Pumps
                          </Link>
                      </h3>

                      <p className="text-secondary leading-relaxed mb-4">
                          Back-pull-out horizontal centrifugal end-suction pumps manufactured
                          to international standards for reliable transfer of clear, corrosive,
                          and slightly contaminated process liquids across chemical and
                          pharmaceutical industries.
                      </p>

                      <h3 className="text-lg font-semibold text-primary mb-1.5">
                          <Link
                              to="https://auropumps.com/metal-pumps-manufacturer-india/horizontal-pumps/acc-j-jacketed-end-suction-pumps"
                              className="hover:underline"
                          >
                              ACC-J Jacketed End Suction Pumps
                          </Link>
                      </h3>

                      <p className="text-secondary leading-relaxed mb-4">
                          Fully jacketed horizontal end-suction process pumps designed to
                          circulate heating or cooling media, preventing crystallization
                          or freezing of high-melting-point liquids like molten sulfur
                          and fatty acids.
                      </p>

                      <h3 className="text-lg font-semibold text-primary mb-1.5">
                          <Link
                              to="https://auropumps.com/metal-pumps-manufacturer-india/horizontal-pumps/actf-aircooled-thermic-fluid-pumps"
                              className="hover:underline"
                          >
                              ACTF Air-Cooled Thermic Fluid Pumps
                          </Link>
                      </h3>

                      <p className="text-secondary leading-relaxed mb-4">
                          Heat-dissipating, air-cooled horizontal centrifugal pumps
                          engineered to circulate synthetic and mineral heat transfer
                          oils up to 350&deg;C without requiring external water-cooling jackets.
                      </p>

                      <h3 className="text-lg font-semibold text-primary mb-1.5">
                          <Link
                              to="https://auropumps.com/metal-pumps-manufacturer-india/horizontal-pumps/acctf-water-cooled-thermic-fluid-pumps"
                              className="hover:underline"
                          >
                              ACCTF Water-Cooled Thermic Fluid Pumps
                          </Link>
                      </h3>

                      <p className="text-secondary leading-relaxed mb-4">
                          High-temperature horizontal thermic fluid pumps equipped with
                          water-cooled stuffing boxes and bearing housings for safe,
                          continuous circulation of hot heat-transfer oils in demanding
                          thermal systems.
                      </p>

                      <h3 className="text-lg font-semibold text-primary mb-1.5">
                          <Link
                              to="https://auropumps.com/metal-pumps-manufacturer-india/horizontal-pumps/asp-non-clog-self-priming-pumps"
                              className="hover:underline"
                          >
                              ASP Non-Clog Self-Priming Mud & Sewage Pumps
                          </Link>
                      </h3>

                      <p className="text-secondary leading-relaxed mb-4">
                          Heavy-duty horizontal self-priming pumps featuring open impellers
                          and quick-access inspection covers to handle solids-laden effluents,
                          sewage, sludges, and muddy industrial wastewater without clogging.
                      </p>

                      <h3 className="text-lg font-semibold text-primary mb-1.5">
                          <Link
                              to="https://auropumps.com/metal-pumps-manufacturer-india/horizontal-pumps/acm-close-coupled-pumps"
                              className="hover:underline"
                          >
                              ACM Close-Coupled Monoblock Process Pumps
                          </Link>
                      </h3>

                      <p className="text-secondary leading-relaxed mb-4">
                          Compact, space-saving close-coupled horizontal centrifugal pumps
                          designed for easy installation, low vibration, and dependable
                          transfer of clean and mildly corrosive industrial liquids.
                      </p>

                      <h3 className="text-lg font-semibold text-primary mb-1.5">
                          <Link
                              to="https://auropumps.com/metal-pumps-manufacturer-india/horizontal-pumps/acvi-vertical-inline-pumps"
                              className="hover:underline"
                          >
                              ACVI Vertical Inline Process Pumps
                          </Link>
                      </h3>

                      <p className="text-secondary leading-relaxed mb-4">
                          Space-efficient vertical inline centrifugal pumps engineered
                          for direct pipeline mounting in HVAC, booster systems,
                          water treatment, and light chemical circulation duties.
                      </p>

                      <h3 className="text-lg font-semibold text-primary mb-1.5">
                          <Link
                              to="https://auropumps.com/metal-pumps-manufacturer-india/horizontal-pumps/acmag-magnetic-drive-pumps"
                              className="hover:underline"
                          >
                              ACMAG Sealless Magnetic Drive Pumps
                          </Link>
                      </h3>

                      <p className="text-secondary leading-relaxed mb-4">
                          Hermetically sealed horizontal magnetic drive pumps that
                          eliminate mechanical seal leaks, providing safe, emission-free
                          transfer of toxic, flammable, and aggressive chemical fluids.
                      </p>

                      <h3 className="text-lg font-semibold text-primary mb-1.5">
                          <Link
                              to="https://auropumps.com/metal-pumps-manufacturer-india/horizontal-pumps/app-non-metallic-pp-pumps"
                              className="hover:underline"
                          >
                              APP Non-Metallic Polypropylene Process Pumps
                          </Link>
                      </h3>

                      <p className="text-secondary leading-relaxed mb-4">
                          Solid-molded polypropylene horizontal centrifugal pumps
                          offering superior chemical resistance and cost-effective
                          performance for handling hydrochloric acid, sulfuric acid,
                          and corrosive effluents.
                      </p>

                      <h3 className="text-lg font-semibold text-primary mb-1.5">
                          <Link
                              to="https://auropumps.com/metal-pumps-manufacturer-india/horizontal-pumps/pn-multistage-high-pressure-pumps"
                              className="hover:underline"
                          >
                              PN Multistage High-Pressure Pumps
                          </Link>
                      </h3>

                      <p className="text-secondary leading-relaxed mb-4">
                          Horizontal ring-section multistage centrifugal pumps engineered
                          to generate high discharge pressures for boiler feedwater,
                          reverse osmosis, pressure boosting, and condensate transfer
                          applications.
                      </p>

                      <h3 className="text-lg font-semibold text-primary mb-1.5">
                          <Link
                              to="https://auropumps.com/metal-pumps-manufacturer-india/horizontal-pumps/va-multistage-self-priming-pumps"
                              className="hover:underline"
                          >
                              VA Multistage Self-Priming Pumps
                          </Link>
                      </h3>

                      <p className="text-secondary leading-relaxed mb-4">
                          Side-channel multistage self-priming pumps capable of handling
                          entrained gases and volatile liquids with low NPSH requirements
                          for LPG, solvents, and boiler feed duties.
                      </p>

                  </div>

                  <h2 className="text-2xl font-bold text-primary mb-3">
                      <Link
                          to="https://auropumps.com/metal-pumps-manufacturer-india#molten-metal-equipments"
                          className="hover:underline"
                      >
                          Molten Metal Handling Equipment
                      </Link>
                  </h2>

                  <p className="text-secondary leading-relaxed mb-4">
                      Explore specialized equipment engineered for extreme metallurgical
                      temperatures, including molten zinc, galvalume, lead, and tin pumps,
                      agitators, and pneumatic dross removal systems.
                  </p>

                  <div className="ml-4 sm:ml-6">

                      <h3 className="text-lg font-semibold text-primary mb-1.5">
                          <Link
                              to="https://auropumps.com/metal-pumps-manufacturer-india/molten-metal-equipments/aag-molten-lead-agitators"
                              className="hover:underline"
                          >
                              AAG Molten Lead Agitators
                          </Link>
                      </h3>

                      <p className="text-secondary leading-relaxed mb-4">
                          High-temperature vertical agitators designed to maintain uniform
                          alloy composition and temperature distribution in molten lead
                          refining kettles and smelting furnaces.
                      </p>

                      <h3 className="text-lg font-semibold text-primary mb-1.5">
                          <Link
                              to="https://auropumps.com/metal-pumps-manufacturer-india/molten-metal-equipments/adg-pneumatic-dross-grabber"
                              className="hover:underline"
                          >
                              ADG Pneumatic Dross Grabber
                          </Link>
                      </h3>

                      <p className="text-secondary leading-relaxed mb-4">
                          Air-operated pneumatic dross grabbers built to safely, rapidly,
                          and cleanly skim surface dross and oxides from molten zinc and
                          lead baths while improving operator safety.
                      </p>

                      <h3 className="text-lg font-semibold text-primary mb-1.5">
                          <Link
                              to="https://auropumps.com/metal-pumps-manufacturer-india/molten-metal-equipments/amz-molten-zinc-and-galvalume-pumps"
                              className="hover:underline"
                          >
                              AMZ Molten Zinc & Galvalume Pumps
                          </Link>
                      </h3>

                      <p className="text-secondary leading-relaxed mb-4">
                          High-alloy vertical transfer pumps engineered to withstand
                          severe thermal shock and erosion when pumping molten zinc
                          and galvalume in galvanizing operations.
                      </p>

                      <h3 className="text-lg font-semibold text-primary mb-1.5">
                          <Link
                              to="https://auropumps.com/metal-pumps-manufacturer-india/molten-metal-equipments/aml-molten-lead-tin-pumps"
                              className="hover:underline"
                          >
                              AML Molten Lead & Tin Pumps
                          </Link>
                      </h3>

                      <p className="text-secondary leading-relaxed mb-4">
                          Custom-engineered vertical pumps built for reliable, continuous
                          transfer of molten lead and tin in battery plants, cable
                          sheathing, and non-ferrous metal refineries.
                      </p>

                  </div>

                  <h2 className="text-2xl font-bold text-primary mb-3">
                      <Link
                          to="https://auropumps.com/metal-pumps-manufacturer-india#molten-salt-equipments"
                          className="hover:underline"
                      >
                          Molten Salt Pumps & Thermal Storage Systems
                      </Link>
                  </h2>

                  <p className="text-secondary leading-relaxed mb-4">
                      Discover high-temperature molten salt pumps and integrated
                      circulation systems designed for concentrated solar power (CSP),
                      chemical reactors, and industrial thermal energy storage.
                  </p>

                  <div className="ml-4 sm:ml-6">

                      <h3 className="text-lg font-semibold text-primary mb-1.5">
                          <Link
                              to="https://auropumps.com/metal-pumps-manufacturer-india/molten-salt-equipments/accv-molten-salt-pumps"
                              className="hover:underline"
                          >
                              ACCV High-Temperature Molten Salt Pumps
                          </Link>
                      </h3>

                      <p className="text-secondary leading-relaxed mb-4">
                          Long-shaft vertical submerged and cantilever pumps engineered
                          to circulate nitrate and chloride molten salts at temperatures
                          up to 800&deg;C with maximum thermal stability.
                      </p>

                      <h3 className="text-lg font-semibold text-primary mb-1.5">
                          <Link
                              to="https://auropumps.com/metal-pumps-manufacturer-india/molten-salt-equipments/msl-molten-salt-systems"
                              className="hover:underline"
                          >
                              MSL Integrated Molten Salt Systems
                          </Link>
                      </h3>

                      <p className="text-secondary leading-relaxed mb-4">
                          Turnkey molten salt heating, circulation, and thermal storage
                          skid systems engineered for precise temperature control in
                          chemical processing and renewable energy plants.
                      </p>

                  </div>

                  <h2 className="text-2xl font-bold text-primary mb-3">
                      <Link
                          to="https://auropumps.com/industrial-pump-applications"
                          className="hover:underline"
                      >
                          Industrial Pump Applications & Solutions
                      </Link>
                  </h2>

                  <p className="text-secondary leading-relaxed mb-4">
                      Learn how Auro Pumps delivers tailored pumping solutions across
                      critical sectors, including molten metals, molten salts, sulfuric
                      acid, caustic soda, solvents, and chemical processing.
                  </p>

                  <div className="ml-4 sm:ml-6">

                      <h3 className="text-lg font-semibold text-primary mb-1.5">
                          <Link
                              to="https://auropumps.com/industrial-pump-applications#caustic-soda"
                              className="hover:underline"
                          >
                              Pumps for Caustic Soda (NaOH) Handling
                          </Link>
                      </h3>

                      <p className="text-secondary leading-relaxed mb-4">
                          Specialized nickel-alloy and stainless-steel pumps engineered
                          to resist stress corrosion cracking and safely transfer hot,
                          concentrated caustic soda solutions across chlor-alkali plants.
                      </p>

                      <h3 className="text-lg font-semibold text-primary mb-1.5">
                          <Link
                              to="https://auropumps.com/industrial-pump-applications#solvents"
                              className="hover:underline"
                          >
                              Pumps for Volatile & Flammable Solvents
                          </Link>
                      </h3>

                      <p className="text-secondary leading-relaxed mb-4">
                          Sealless magnetic drive and explosion-proof process pumps
                          designed for leak-free, safe transfer of volatile organic
                          solvents in pharmaceutical and specialty chemical manufacturing.
                      </p>

                      <h3 className="text-lg font-semibold text-primary mb-1.5">
                          <Link
                              to="https://auropumps.com/industrial-pump-applications/molten-sulfur"
                              className="hover:underline"
                          >
                              Molten Sulfur Transfer Pumps
                          </Link>
                      </h3>

                      <p className="text-secondary leading-relaxed mb-4">
                          Steam-jacketed vertical and horizontal pumps engineered to
                          maintain precise operating temperatures (120&deg;C&ndash;150&deg;C) and
                          prevent solidification during molten sulfur transfer.
                      </p>

                      <h3 className="text-lg font-semibold text-primary mb-1.5">
                          <Link
                              to="https://auropumps.com/industrial-pump-applications/molten-zinc-galvalume"
                              className="hover:underline"
                          >
                              Molten Zinc & Galvalume Pumping Solutions
                          </Link>
                      </h3>

                      <p className="text-secondary leading-relaxed mb-4">
                          High-durability alloy pumps and dross handling equipment
                          designed for continuous galvanizing lines, kettle emptying,
                          and molten zinc transfer under extreme thermal conditions.
                      </p>

                      <h3 className="text-lg font-semibold text-primary mb-1.5">
                          <Link
                              to="https://auropumps.com/industrial-pump-applications/molten-lead-tin"
                              className="hover:underline"
                          >
                              Molten Lead & Tin Pumping Solutions
                          </Link>
                      </h3>

                      <p className="text-secondary leading-relaxed mb-4">
                          Engineered vertical pumps and agitators built for safe,
                          continuous circulation and transfer of molten lead and tin
                          in smelting, refining, and battery production.
                      </p>

                      <h3 className="text-lg font-semibold text-primary mb-1.5">
                          <Link
                              to="https://auropumps.com/industrial-pump-applications/molten-salts"
                              className="hover:underline"
                          >
                              Molten Salt Pumping & Thermal Energy Solutions
                          </Link>
                      </h3>

                      <p className="text-secondary leading-relaxed mb-4">
                          Ultra-high-temperature vertical pumps built to handle
                          corrosive nitrate and nitrite molten salts in heat transfer
                          loops, chemical synthesis, and solar thermal plants.
                      </p>

                      <h3 className="text-lg font-semibold text-primary mb-1.5">
                          <Link
                              to="https://auropumps.com/industrial-pump-applications/sulfuric-acid-oleum"
                              className="hover:underline"
                          >
                              Sulfuric Acid & Oleum Process Pumps
                          </Link>
                      </h3>

                      <p className="text-secondary leading-relaxed mb-4">
                          Corrosion-resistant alloy and non-metallic pumps specifically
                          engineered to safely handle concentrated sulfuric acid,
                          dilute acids, and fuming oleum in fertilizer and chemical plants.
                      </p>

                      <h3 className="text-lg font-semibold text-primary mb-1.5">
                          <Link
                              to="https://auropumps.com/about-molten-salt-pump-manufacturer"
                              className="hover:underline"
                          >
                              About Auro Pumps - Leading Industrial Pump Manufacturer
                          </Link>
                      </h3>

                      <p className="text-secondary leading-relaxed mb-4">
                          Established in 1984 in Gujarat, India, Auro Pumps combines
                          decades of metallurgical expertise, precision engineering,
                          and global exports to manufacture world-class industrial
                          and molten metal pumps.
                      </p>

                  </div>
                  <h2 className="text-2xl font-bold text-primary mb-3">
                      <Link
                          to="https://auropumps.com/clients"
                          className="hover:underline"
                      >
                          Our Global Clients & Industry Partners
                      </Link>
                  </h2>

                  <p className="text-secondary leading-relaxed mb-4">
                      See the leading steel, chemical, pharmaceutical, galvanizing,
                      and energy companies across India and over 40 countries that
                      trust Auro Pumps for mission-critical fluid handling.
                  </p>

                  <h2 className="text-2xl font-bold text-primary mb-3">
                      <Link
                          to="https://auropumps.com/contact-us-for-molten-metal-pumps"
                          className="hover:underline"
                      >
                          Contact Auro Pumps for Enquiries & Technical Support
                      </Link>
                  </h2>

                  <p className="text-secondary leading-relaxed mb-4">
                      Get in touch with our engineering and sales team in Palej,
                      Gujarat, India for custom pump selection, technical datasheets,
                      quotations, and global export inquiries.
                  </p>

                  <ul className="space-y-6 text-sm lg:mt-5 mt-3 text-gray-333333">

                      <li className="flex items-start gap-4">
                          <span className="bg-primary p-2 rounded-full flex-shrink-0">
                              <picture>
                                  <source
                                      srcSet={`${import.meta.env.BASE_URL}assets/images/location-icon.webp`}
                                      type="image/webp"
                                  />
                                  <img
                                      src={`${import.meta.env.BASE_URL}assets/images/location-icon.png`}
                                      alt="Location"
                                      className="h-4 w-4 object-contain"
                                  />
                              </picture>
                          </span>
                          <span className="leading-relaxed text-secondary">
                              <h3 className="text-lg text-primary font-bold mb-1">
                                  Auro Pumps
                              </h3>
                              Plot No. 104/5 & 6<br />
                              G.I.D.C. Palej, Bharuch District, Gujarat - 392220, INDIA
                          </span>
                      </li>

                      <li className="flex items-center gap-4">

                          <span className="bg-primary p-2 rounded-full flex-shrink-0">
                              <picture>
                                  <source
                                      srcSet={`${import.meta.env.BASE_URL}assets/images/email-icon.webp`}
                                      type="image/webp"
                                  />
                                  <img
                                      src={`${import.meta.env.BASE_URL}assets/images/email-icon.png`}
                                      alt="Email"
                                      className="h-4 w-4 object-contain"
                                  />
                              </picture>
                          </span>

                          {/* Emails Column */}
                          <div className="flex flex-col">
                              <a
                                  href="mailto:sales@auropumps.com"
                                  className="hover:text-primary text-secondary"
                              >
                                  sales@auropumps.com
                              </a>

                              {/*  
                              <a
                                  href="mailto:purchase@auropumps.com"
                                  className="hover:text-primary text-secondary"
                              >
                                  purchase@auropumps.com
                              </a> */}
                          </div>

                      </li>

                  </ul>

              </div>
          </section>
      </>
  );
}

export default SiteMap;