"use client";
import Link from "next/link";
import { ThemeSetter } from "@/components/ui/ThemeSetter";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import dynamic from "next/dynamic";

// Import dynamically to avoid SSR issues with Leaflet
const ProductionMap = dynamic(
    () => import("@/components/production/ProductionMap").then(mod => mod.ProductionMap),
    { ssr: false }
);

type FilterType = "all" | "vegetables" | "fish" | "meat" | "cheese";

const producers = {
    "ferme-de-bray": { type: "cheese" as FilterType, name: "Ferme de Bray", category: "Fromages AOP" },
    "pecheurs": { type: "fish" as FilterType, name: "Pêcheurs de Fécamp", category: "Poissons frais" },
    "maraicher": { type: "vegetables" as FilterType, name: "Maraîcher de la Vallée", category: "Légumes bio" },
    "vergers": { type: "vegetables" as FilterType, name: "Vergers de Normandie", category: "Fruits & Légumes" },
};

export default function ProductionPage() {
    const [activeProducer, setActiveProducer] = useState<string | null>("ferme-de-bray");
    const [activeFilter, setActiveFilter] = useState<FilterType>("all");

    return (
        <>
            <ThemeSetter theme="copper" />

            {/* Hero Section */}
            <ScrollReveal animation="fade">
                <section className="relative px-6 py-12 md:py-16 lg:px-20 max-w-[1440px] mx-auto w-full flex flex-col items-center text-center pt-32">
                <div className="max-w-3xl space-y-6">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] bg-gradient-to-br from-white via-white to-gray-500 bg-clip-text text-transparent font-display">
                        Au Cœur du <span className="text-primary">Terroir Normand</span>
                    </h1>
                    <p className="text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto">
                        Une cuisine sincère commence par des produits d&apos;exception. Nous tissons des liens directs avec les artisans qui façonnent l&apos;identité culinaire de Le mojo, privilégiant le circuit court et le respect des saisons.
                    </p>
                    {/* AI Traceability Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 shadow-lg backdrop-blur-sm mt-4">
                        <span className="material-symbols-outlined text-primary !text-[18px]">verified_user</span>
                        <span className="text-primary/90 text-xs font-bold uppercase tracking-wider">Traçabilité IA : 100% Local & Vérifié</span>
                    </div>
                </div>
            </section>

            {/* Interactive Map Section */}
            <section className="flex-1 w-full px-4 md:px-8 pb-8 flex flex-col items-center">
                <div className="relative w-full max-w-[1440px] h-[700px] bg-[#221810] rounded-2xl overflow-hidden border border-[#392f28] shadow-2xl">
                    {/* Filter Controls (Floating Top Left) */}
                    <div className="absolute top-6 left-6 z-[1001] flex flex-col gap-3 bg-[#1a1a1a]/90 backdrop-blur-md p-4 rounded-xl border border-white/10 shadow-xl">
                        <div className="flex items-center gap-2">
                            <h3 className="text-white text-xs font-bold uppercase tracking-widest opacity-70">Filtrer par type</h3>
                            {activeFilter !== "all" && (
                                <span className="text-primary text-[10px] font-bold animate-pulse">
                                    {Object.values(producers).filter(p => p.type === activeFilter).length} résultat(s)
                                </span>
                            )}
                        </div>
                        <div className="flex flex-wrap gap-2 max-w-[300px]">
                            <FilterButton 
                                icon="grid_view" 
                                label="Tout" 
                                active={activeFilter === "all"} 
                                onClick={() => setActiveFilter("all")}
                                count={Object.keys(producers).length}
                            />
                            <FilterButton 
                                icon="potted_plant" 
                                label="Légumes" 
                                active={activeFilter === "vegetables"} 
                                onClick={() => setActiveFilter("vegetables")}
                                count={Object.values(producers).filter(p => p.type === "vegetables").length}
                            />
                            <FilterButton 
                                icon="set_meal" 
                                label="Poissons" 
                                active={activeFilter === "fish"} 
                                onClick={() => setActiveFilter("fish")}
                                count={Object.values(producers).filter(p => p.type === "fish").length}
                            />
                            <FilterButton 
                                icon="lunch_dining" 
                                label="Viandes" 
                                active={activeFilter === "meat"} 
                                onClick={() => setActiveFilter("meat")}
                                count={0}
                            />
                            <FilterButton 
                                icon="local_pizza" 
                                label="Fromages" 
                                active={activeFilter === "cheese"} 
                                onClick={() => setActiveFilter("cheese")}
                                count={Object.values(producers).filter(p => p.type === "cheese").length}
                            />
                        </div>
                    </div>

                    {/* Real Interactive Map */}
                    <div className="absolute inset-0 z-0">
                        <ProductionMap 
                            activeProducer={activeProducer}
                            onSelectProducer={setActiveProducer}
                            activeFilter={activeFilter}
                        />
                    </div>

                    {/* Producer Spotlight Card (Active State) */}
                    {activeProducer && (
                        <div className="absolute top-6 right-6 bottom-6 w-full max-w-[360px] bg-[#1a1a1a]/95 backdrop-blur-xl border border-[#392f28] rounded-xl shadow-2xl p-0 flex flex-col overflow-hidden animate-slideIn z-[1001]">
                            {activeProducer === "ferme-de-bray" && (
                                <>
                                    <div className="h-48 w-full relative">
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] to-transparent z-10"></div>
                                        <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBfCqRjVwckodImQsYkiOLDAqNsWDT0Wjweawk76qCzeIaGN7569UOBjpLwbw8Bkz32uQkaZqVUT8Lo-LZWohFK2CKlt8Aikzv3IZT2sKW27sJHK8DmD32adSSXNSkmeKRFMsrcoClN8-5JFwqtln_IAarUU3jR7gqECELizl29c62VC_wKhPrnDouUH7t-Rcf1t1TEIzsF_K8zWmSVTyK2a6ajkLnV-rvoB1xAaXNPb8z5HFl9JDSf7c3gzaA90-5O50FzZ2UUIxU')" }}></div>
                                        <div className="absolute top-4 right-4 z-20">
                                            <button className="size-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/80" onClick={() => setActiveProducer(null)}>
                                                <span className="material-symbols-outlined !text-[20px]">close</span>
                                            </button>
                                        </div>
                                        <div className="absolute bottom-4 left-4 z-20">
                                            <span className="bg-primary text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">Fromages AOP</span>
                                        </div>
                                    </div>
                                    <div className="p-6 flex flex-col gap-4 flex-1 overflow-y-auto">
                                        <div>
                                            <h2 className="text-2xl font-bold text-white mb-1">Ferme de Bray</h2>
                                            <div className="flex items-center gap-1 text-[#b9a89d] text-sm">
                                                <span className="material-symbols-outlined !text-[16px]">location_on</span>
                                                <span>Neufchâtel-en-Bray (28km)</span>
                                            </div>
                                        </div>
                                        <p className="text-sm text-gray-400 leading-relaxed">
                                            Depuis 4 générations, la famille Dubois affine le Cœur de Neufchâtel avec passion. Leurs vaches pâturent dans les vallées humides du Pays de Bray, donnant au lait une richesse unique.
                                        </p>
                                        <div className="w-full h-px bg-white/10 my-1"></div>
                                        <div className="space-y-3">
                                            <h4 className="text-xs font-bold text-primary uppercase tracking-widest">À la carte ce soir</h4>
                                            <div className="flex gap-3 items-start">
                                                <div className="size-12 rounded bg-[#27201c] shrink-0 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCGDvLxktQgGwzW0z-cpqE80tWzDv3c3ZE9ol07mDyzVKVKYx2vN32vZ1AH--or1sQdT4XLbbuMws-UKCEaQ3lsfCRNjfAACsMYBXhuyLjg4_CpinlgBrbUHMcmQ8sRXWqCOeNw-do_HwBUzDKkMZd5YZT5ScWa-iM0XfKqcfzT152kEaAis3OnadWbapBVqVAPzCoel34GGyf65bIA-U-VOkpd_4hqOOjh90REz38-tjyqELChjo-5dYPzhjfhFYMXOH3Tl37Ms18')" }}></div>
                                                <div>
                                                    <p className="text-sm font-bold text-white">L&apos;Assiette du Berger</p>
                                                    <p className="text-xs text-gray-500">Cœur de Neufchâtel rôti, miel de pommier.</p>
                                                </div>
                                            </div>
                                            <div className="flex gap-3 items-start">
                                                <div className="size-12 rounded bg-[#27201c] shrink-0 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBIX8wYigdFQoJSGxIc_G6yhdlXhkk4bTbcULyGOH4N_ScfaFIYSJy4MG7BCdFnHsXK3sEFd4rnIry4RDs2q3Pk_5p_SD4oy_8FgA6ou7atiGdDUDHj2bb8wPTMXnxg_f0rfqSweaoqMgF6UL5mqhYAgRkWS_a5NL7XcN827fEujT_TQr5bLDvJQiEZCrWr0PvFBPXnjtAYnK2i7Cl6Ve2c1EzUrG4odWK6DKgbZpTLf4A-2mV8rMrputwzoiyyrUpcPxCCt9sgXzE')" }}></div>
                                                <div>
                                                    <p className="text-sm font-bold text-white">Salade Brayonne</p>
                                                    <p className="text-xs text-gray-500">Pommes, noix, dés de fromage frais.</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="mt-auto pt-4">
                                            <Link href="/experience" className="w-full">
                                                <button className="w-full h-10 flex items-center justify-center gap-2 rounded-lg border border-white/20 hover:bg-white/5 text-sm font-medium transition-colors">
                                                    <span>Voir le reportage complet</span>
                                                    <span className="material-symbols-outlined !text-[16px]">arrow_forward</span>
                                                </button>
                                            </Link>
                                        </div>
                                    </div>
                                </>
                            )}
                            
                            {activeProducer === "pecheurs" && (
                                <>
                                    <div className="h-48 w-full relative">
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] to-transparent z-10"></div>
                                        <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDy0LEY_fJCc-I3lMcXAOzUewvc2V5PVl9c8aAZ4EadJ04zSePIjAczui62eUxCrvRbLEo_Gxyo3e4LMR7rLlKWoBvusEVlq_q6zzxQCt7VcacDpPOvdlwpAn709PTjwz57dp26zrvaFg9VuW9nRUZq4HXzjHEbmTt46a_8ns7hvEUEm5UZxn9eiByoy_rP62otWWYfd401TAysmOHeWRkLVODB-CQCxp7TB-UT8wkG7Kh7GFM2WNuQUjiEUa7-I0BuRRs_es0r5JE')" }}></div>
                                        <div className="absolute top-4 right-4 z-20">
                                            <button className="size-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/80" onClick={() => setActiveProducer(null)}>
                                                <span className="material-symbols-outlined !text-[20px]">close</span>
                                            </button>
                                        </div>
                                        <div className="absolute bottom-4 left-4 z-20">
                                            <span className="bg-primary text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">Poissons frais</span>
                                        </div>
                                    </div>
                                    <div className="p-6 flex flex-col gap-4 flex-1 overflow-y-auto">
                                        <div>
                                            <h2 className="text-2xl font-bold text-white mb-1">Pêcheurs de Fécamp</h2>
                                            <div className="flex items-center gap-1 text-[#b9a89d] text-sm">
                                                <span className="material-symbols-outlined !text-[16px]">location_on</span>
                                                <span>Fécamp (65km)</span>
                                            </div>
                                        </div>
                                        <p className="text-sm text-gray-400 leading-relaxed">
                                            Pêche quotidienne en Manche, poissons de ligne et fruits de mer d&apos;exception. Nos pêcheurs pratiquent une pêche responsable et sélective.
                                        </p>
                                        <div className="w-full h-px bg-white/10 my-1"></div>
                                        <div className="space-y-3">
                                            <h4 className="text-xs font-bold text-primary uppercase tracking-widest">À la carte ce soir</h4>
                                            <div className="flex gap-3 items-start">
                                                <div className="size-12 rounded bg-[#27201c] shrink-0 flex items-center justify-center">
                                                    <span className="material-symbols-outlined text-primary">set_meal</span>
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-white">Bar de ligne grillé</p>
                                                    <p className="text-xs text-gray-500">Beurre blanc, fenouil confit.</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="mt-auto pt-4">
                                            <Link href="/experience" className="w-full">
                                                <button className="w-full h-10 flex items-center justify-center gap-2 rounded-lg border border-white/20 hover:bg-white/5 text-sm font-medium transition-colors">
                                                    <span>Voir le reportage complet</span>
                                                    <span className="material-symbols-outlined !text-[16px]">arrow_forward</span>
                                                </button>
                                            </Link>
                                        </div>
                                    </div>
                                </>
                            )}

                            {(activeProducer === "maraicher" || activeProducer === "vergers") && (
                                <>
                                    <div className="h-48 w-full relative">
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] to-transparent z-10"></div>
                                        <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCiYZUTTh1F3FkxNcgpVwl2pN6FAr6LSlEQobgaXkic0pCLkAeZKJefCc6qnu8cihyzkkb9lQfcbsu2PsFZ2EzDAS3vRdkQP-ccsUGS4IXGg6g1Mtxfj5WtZMqbCNEE0nIL-khyzIUnzcoloqMg6M-tTYhU2U1_VSVISvadVu8uw46H9bIQ_tcUGMPNaXYFUXmQbUs4so8iAjPrjw6pWeHbpLamVQ_XNzURXWjvidLyVkHN0LPsoIYwO-HSHgTjY7RCX7iAuwzkHxM')" }}></div>
                                        <div className="absolute top-4 right-4 z-20">
                                            <button className="size-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/80" onClick={() => setActiveProducer(null)}>
                                                <span className="material-symbols-outlined !text-[20px]">close</span>
                                            </button>
                                        </div>
                                        <div className="absolute bottom-4 left-4 z-20">
                                            <span className="bg-primary text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
                                                {activeProducer === "maraicher" ? "Légumes bio" : "Fruits & Légumes"}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="p-6 flex flex-col gap-4 flex-1 overflow-y-auto">
                                        <div>
                                            <h2 className="text-2xl font-bold text-white mb-1">
                                                {activeProducer === "maraicher" ? "Maraîcher de la Vallée" : "Vergers de Normandie"}
                                            </h2>
                                            <div className="flex items-center gap-1 text-[#b9a89d] text-sm">
                                                <span className="material-symbols-outlined !text-[16px]">location_on</span>
                                                <span>{activeProducer === "maraicher" ? "Vallée de Seine (15km)" : "Pays de Caux (22km)"}</span>
                                            </div>
                                        </div>
                                        <p className="text-sm text-gray-400 leading-relaxed">
                                            {activeProducer === "maraicher" 
                                                ? "Culture biologique de légumes de saison dans la vallée de la Seine. Nos légumes sont récoltés le matin même pour une fraîcheur optimale."
                                                : "Pommes, poires et fruits à noyaux cultivés en agriculture raisonnée. Nos vergers perpétuent la tradition cidricole normande."}
                                        </p>
                                        <div className="w-full h-px bg-white/10 my-1"></div>
                                        <div className="space-y-3">
                                            <h4 className="text-xs font-bold text-primary uppercase tracking-widest">À la carte ce soir</h4>
                                            <div className="flex gap-3 items-start">
                                                <div className="size-12 rounded bg-[#27201c] shrink-0 flex items-center justify-center">
                                                    <span className="material-symbols-outlined text-primary">potted_plant</span>
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-white">Légumes de saison rôtis</p>
                                                    <p className="text-xs text-gray-500">Huile d&apos;olive, herbes fraîches.</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="mt-auto pt-4">
                                            <Link href="/experience" className="w-full">
                                                <button className="w-full h-10 flex items-center justify-center gap-2 rounded-lg border border-white/20 hover:bg-white/5 text-sm font-medium transition-colors">
                                                    <span>Voir le reportage complet</span>
                                                    <span className="material-symbols-outlined !text-[16px]">arrow_forward</span>
                                                </button>
                                            </Link>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    )}

                    {/* Map Legend */}
                    <div className="absolute bottom-6 left-6 z-[1001] flex flex-col gap-2 pointer-events-none">
                        <div className="bg-black/60 backdrop-blur px-3 py-1.5 rounded-lg border border-white/10 flex items-center gap-2 w-fit shadow-lg">
                            <span className="size-2 rounded-full bg-primary animate-pulse"></span>
                            <span className="text-[10px] text-gray-300 uppercase tracking-wider font-bold">Carte interactive en temps réel</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Product Categories */}
            <section className="w-full max-w-[1440px] mx-auto px-6 lg:px-20 py-12">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <CategoryCard title="Le Potager" count="5 Producteurs" img="https://lh3.googleusercontent.com/aida-public/AB6AXuCiYZUTTh1F3FkxNcgpVwl2pN6FAr6LSlEQobgaXkic0pCLkAeZKJefCc6qnu8cihyzkkb9lQfcbsu2PsFZ2EzDAS3vRdkQP-ccsUGS4IXGg6g1Mtxfj5WtZMqbCNEE0nIL-khyzIUnzcoloqMg6M-tTYhU2U1_VSVISvadVu8uw46H9bIQ_tcUGMPNaXYFUXmQbUs4so8iAjPrjw6pWeHbpLamVQ_XNzURXWjvidLyVkHN0LPsoIYwO-HSHgTjY7RCX7iAuwzkHxM" />
                    <CategoryCard title="La Mer" count="3 Pêcheurs" img="https://lh3.googleusercontent.com/aida-public/AB6AXuDy0LEY_fJCc-I3lMcXAOzUewvc2V5PVl9c8aAZ4EadJ04zSePIjAczui62eUxCrvRbLEo_Gxyo3e4LMR7rLlKWoBvusEVlq_q6zzxQCt7VcacDpPOvdlwpAn709PTjwz57dp26zrvaFg9VuW9nRUZq4HXzjHEbmTt46a_8ns7hvEUEm5UZxn9eiByoy_rP62otWWYfd401TAysmOHeWRkLVODB-CQCxp7TB-UT8wkG7Kh7GFM2WNuQUjiEUa7-I0BuRRs_es0r5JE" />
                    <CategoryCard title="L'Élevage" count="4 Éleveurs" img="https://lh3.googleusercontent.com/aida-public/AB6AXuDdiEsdkyNCQEriQOUeCK2yJHgdgGZQ2BvpowCRiV1CC_zqwtTNns32naH1_bTeO_OAYiKbw_7_91iiVSTOkZUAWSQ7Q2q2XxelE7Ok2-nx9z9ssYcxEbWWrZFHR7V_u_stWA13rv14rCwlSJ71oVIufD2cd2I4FjjW9qzrWSzEGqoHSArLNOHxez6WDLN4UX6RNmd1Rf0vL5LdObNC9FwC_MM_wUvJ5OLVGj91ftiDGHcLjaO9TMCRYQLq7ygvNH7SPREQOYW4gfA" />
                    <CategoryCard title="La Cave" count="8 Domaines" img="https://lh3.googleusercontent.com/aida-public/AB6AXuDywPc3xAN40Yjo6UOt3GcUEKmjc2YF4_MIiuzYcVX3QmGkB3ZvfLts4DKGlL9kxZrqOfPmpxvfHPdeS1E10TE_UxIA1Tm7YcN7tT8jGe9ZIL0J0hrIg-eDUx8pOUwNeyX7ixWeUuBKYmsqH97xx-U1QsOV-jd9ryz7CxDI0YrYrAPLObtIakUm-s0oJAFRFvHgx5pjqrn3aY1L7VCt_H2qoHpLZ2j__n-7om3rXyp67MrTd3RBYW-iHqoBZZOjETsKxQjSB-G2QBc" />
                </div>
            </section>
            </ScrollReveal>
        </>
    );
}

function FilterButton({ icon, label, active, onClick, count }: { icon: string; label: string; active?: boolean; onClick: () => void; count: number }) {
    return (
        <button 
            onClick={onClick}
            className={cn(
                "relative flex items-center gap-2 h-9 px-4 rounded-full border transition-all duration-300 group",
                active 
                    ? "bg-primary text-white shadow-lg shadow-primary/30 border-primary scale-105" 
                    : "bg-[#1a1a1a]/80 backdrop-blur text-gray-300 border-white/10 hover:border-primary/50 hover:text-white hover:scale-105"
            )}
        >
            <span className={cn(
                "material-symbols-outlined !text-[18px] transition-transform",
                active && "animate-bounce"
            )}>{icon}</span>
            <span className="text-xs font-bold">{label}</span>
            {count > 0 && (
                <span className={cn(
                    "ml-1 text-[10px] font-bold px-1.5 py-0.5 rounded-full transition-all",
                    active ? "bg-white/20" : "bg-primary/20 text-primary group-hover:bg-primary/30"
                )}>
                    {count}
                </span>
            )}
            {active && (
                <span className="absolute inset-0 rounded-full bg-primary/20 animate-ping"></span>
            )}
        </button>
    );
}

function CategoryCard({ title, count, img }: { title: string; count: string; img: string }) {
    return (
        <Link href="#" className="group relative overflow-hidden rounded-xl aspect-[4/3] flex items-end p-6 border border-[#392f28] hover:border-primary/50 transition-colors">
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: `url('${img}')` }}></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
            <div className="relative z-10">
                <h3 className="text-white text-lg font-bold mb-1">{title}</h3>
                <p className="text-primary text-xs font-medium opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">{count}</p>
            </div>
        </Link>
    );
}
