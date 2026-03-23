import React from 'react';
import { MENU_DATA } from '../constants';
import { ArrowLeft, Printer, MapPin, Phone } from 'lucide-react';
import { getCategoryTheme } from '../themeUtils';

interface PrintableViewProps {
  onBack: () => void;
}

const PrintableView: React.FC<PrintableViewProps> = ({ onBack }) => {
  const handlePrint = () => {
    window.print();
  };

  const info = MENU_DATA.informacion_negocio;

  const getSolidColor = (categoryName: string) => {
    const lower = categoryName.toLowerCase();
    if (lower.includes('principal')) return '#E77C06';
    if (lower.includes('trío') || lower.includes('trio')) return '#10B981';
    if (lower.includes('parrilla')) return '#EF4444';
    if (lower.includes('chaufa')) return '#8B5CF6';
    if (lower.includes('frito')) return '#F59E0B';
    if (lower.includes('patarashca')) return '#84CC16';
    if (lower.includes('juane')) return '#EAB308';
    if (lower.includes('concentrado')) return '#06B6D4';
    if (lower.includes('ceviche') || lower.includes('marino')) return '#3B82F6';
    if (lower.includes('criollo')) return '#F43F5E';
    if (lower.includes('porcion')) return '#64748B';
    if (lower.includes('postre')) return '#EC4899';
    if (lower.includes('bebida')) return '#0EA5E9';
    return '#193826';
  };

  // Grouping menu categories into 6 focused pages to avoid overflow
  const pages = [
    {
      isFirst: true,
      categories: [MENU_DATA.menu[0], MENU_DATA.menu[1]] // Principales, Tríos
    },
    {
      categories: [MENU_DATA.menu[2], MENU_DATA.menu[3], MENU_DATA.menu[4]] // Parrillas, Chaufas, Fritos
    },
    {
      categories: [MENU_DATA.menu[5], MENU_DATA.menu[6], MENU_DATA.menu[7]] // Patarashcas, Juanes, Concentrados
    },
    {
      categories: [MENU_DATA.menu[8]] // Ceviches
    },
    {
      categories: [MENU_DATA.menu[9], MENU_DATA.menu[10], MENU_DATA.menu[11]] // Criollos, Porciones, Postres
    },
    {
      isLast: true,
      categories: [MENU_DATA.menu[12]] // Bebidas + Final
    }
  ];

  const PageHeader = ({ isFirst }: { isFirst?: boolean }) => (
    <div className={`flex flex-col items-center w-full relative ${isFirst ? 'mb-8' : 'mb-4 border-b border-selva-dark/10 pb-2'}`}>
      {isFirst ? (
        <>
          <div className="bg-selva-accent text-white px-6 py-1 text-xs uppercase font-title tracking-[0.4em] mb-4 rounded-b-lg shadow-md">
            Experiencia Amazónica
          </div>
          <h1 className="text-8xl font-title text-selva-dark mb-0 leading-[0.8] tracking-tighter text-center">
            {info.nombre}
          </h1>
          <div className="flex items-center gap-4 mt-2">
            <div className="h-px w-8 bg-selva-accent opacity-50"></div>
            <p className="font-script text-5xl text-selva-accent leading-none">Parrilla & Fusión</p>
            <div className="h-px w-8 bg-selva-accent opacity-50"></div>
          </div>
          <div className="flex justify-center items-center gap-8 mt-6 text-[10px] font-bold text-selva-dark/50 uppercase tracking-widest text-center px-4">
            <span className="flex items-center gap-1.5"><MapPin size={12} className="text-selva-accent" /> {info.direccion}</span>
            <span className="flex items-center gap-1.5"><Phone size={12} className="text-selva-accent" /> {info.whatsapp}</span>
          </div>
        </>
      ) : (
        <div className="flex justify-between items-center w-full">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-title text-selva-dark tracking-tighter">{info.nombre}</h2>
            <div className="h-4 w-px bg-gray-300"></div>
            <p className="font-script text-xl text-selva-accent">Carta de Sabores</p>
          </div>
          <div className="flex gap-4 text-[9px] font-bold uppercase tracking-tighter text-gray-400">
            <span>{info.whatsapp}</span>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-200 p-0 sm:p-4 md:p-8 font-body print:p-0 print:bg-white text-selva-dark">
      {/* Interaction Bar - Hidden when printing */}
      <div className="max-w-4xl mx-auto mb-10 flex justify-between items-center px-8 py-5 bg-selva-dark text-white shadow-2xl rounded-3xl print:hidden border-b-8 border-orange-600/20">
        <button 
          onClick={onBack}
          className="flex items-center gap-3 hover:text-selva-accent transition-all font-bold group uppercase tracking-widest text-xs"
        >
          <div className="bg-white/10 p-2.5 rounded-full group-hover:bg-white/20">
            <ArrowLeft size={20} />
          </div>
          Volver a la App
        </button>
        <button 
          onClick={handlePrint}
          className="flex items-center gap-3 bg-selva-accent text-white px-10 py-4 rounded-full hover:bg-orange-600 transition-all shadow-[0_10px_30px_rgba(231,124,6,0.3)] font-title text-2xl uppercase tracking-[0.2em] group active:scale-95"
        >
          <Printer size={26} className="group-hover:rotate-12 transition-transform" />
          Imprimir Menú
        </button>
      </div>

      {/* Pages Container */}
      <div className="flex flex-col items-center gap-16 print:gap-0 print:block">
        {pages.map((page, pIdx) => (
          <div 
            key={pIdx} 
            className="w-[21cm] h-[29.7cm] bg-[#FFFCF5] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.4)] print:shadow-none print:w-full print:h-[29.7cm] p-12 relative flex flex-col border border-gray-100 print:border-none print:mb-0 transition-transform duration-500"
            style={{ breakAfter: 'page', pageBreakAfter: 'always' }}
          >
            {/* Amazonian Accents */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-selva-accent"></div>
            <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-selva-accent"></div>

            <PageHeader isFirst={page.isFirst} />

            <div className="flex-1 flex flex-col gap-10 overflow-hidden print:overflow-visible">
              {page.categories.map((category, cIdx) => {
                if (!category) return null;
                const theme = getCategoryTheme(category.categoria);
                const solidColor = getSolidColor(category.categoria);
                const Icon = theme.icon;

                return (
                  <div key={cIdx} className="flex flex-col">
                    <div className="flex items-center gap-4 mb-4">
                      <div 
                        className="p-2.5 rounded-xl text-white shadow-xl flex-shrink-0"
                        style={{ backgroundColor: solidColor }}
                      >
                        <Icon size={24} />
                      </div>
                      <div className="flex-1">
                        <h2 className="text-3xl font-title text-selva-dark uppercase tracking-wide leading-none">
                          {category.categoria}
                        </h2>
                        <div className="h-1 w-16 mt-2 rounded-full opacity-40" style={{ backgroundColor: solidColor }}></div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-x-12 gap-y-4">
                      {category.items && (
                        <div 
                          className="col-span-2 grid grid-cols-2 gap-x-10 gap-y-3.5 p-6 rounded-3xl bg-white shadow-sm border-2"
                          style={{ borderLeftColor: solidColor, borderLeftWidth: '12px' }}
                        >
                          {category.items.map((item, i) => (
                            <div key={i} className="flex flex-col">
                              <div className="flex justify-between items-baseline gap-1">
                                <span className="font-title text-[18px] text-selva-dark leading-none font-black uppercase whitespace-nowrap overflow-hidden text-ellipsis">{item.nombre}</span>
                                <div className="flex-1 border-b-2 border-dotted border-gray-100 mx-1 mb-1"></div>
                                <span className="font-title text-xl font-bold leading-none min-w-[55px] text-right" style={{ color: solidColor }}>
                                  {item.precio ? `S/ ${item.precio.toFixed(0)}` : 'S/ --'}
                                </span>
                              </div>
                              {item.descripcion && (
                                <p className="text-[10px] text-gray-500 font-body italic mt-1 leading-tight">{item.descripcion}</p>
                              )}
                            </div>
                          ))}
                        </div>
                      )}

                      {category.subcategorias && (
                        <div className="col-span-2 grid grid-cols-2 gap-8">
                          {category.subcategorias.map((sub, i) => (
                            <div 
                              key={i} 
                              className="flex flex-col p-6 rounded-3xl bg-white shadow-sm border-2"
                              style={{ borderTopColor: solidColor, borderTopWidth: '10px' }}
                            >
                              <h3 className="font-script text-4xl mb-4 border-b border-gray-100 pb-2" style={{ color: solidColor }}>{sub.nombre}</h3>
                              <div className="flex flex-col gap-4">
                                {sub.items.map((item, j) => (
                                  <div key={j} className="flex flex-col">
                                    <div className="flex justify-between items-baseline gap-1">
                                      <span className="font-title text-[17px] text-selva-dark leading-none font-black uppercase text-ellipsis overflow-hidden whitespace-nowrap">{item.nombre}</span>
                                      <div className="flex-1 border-b-2 border-dotted border-gray-100 mx-1 mb-1"></div>
                                      <span className="font-title text-xl font-bold leading-none min-w-[50px] text-right" style={{ color: solidColor }}>
                                        {item.precio ? `S/ ${item.precio.toFixed(0)}` : 'S/ --'}
                                      </span>
                                    </div>
                                    {item.descripcion && (
                                      <p className="text-[9px] text-gray-400 font-body italic mt-1 leading-tight">{item.descripcion}</p>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-auto flex justify-between items-end border-t border-selva-dark/10 pt-6">
              <div className="flex-1">
                {page.isLast ? (
                  <div className="text-center w-full">
                    <p className="text-lg text-selva-dark uppercase tracking-[0.4em] font-title font-black mb-1">
                      Pasión Amazónica
                    </p>
                    <p className="text-[9px] text-gray-400 font-body uppercase tracking-tighter">
                      Huepetuhe • Una experiencia única de sabor
                    </p>
                  </div>
                ) : (
                  <p className="text-[9px] text-gray-400 font-body uppercase tracking-widest italic">{info.nombre} • Menú de Temporada</p>
                )}
              </div>
              <div className="bg-selva-dark text-white px-3 py-1 rounded-full text-[10px] font-title tracking-widest flex-shrink-0">
                Página {pIdx + 1} / {pages.length}
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @media print {
          body {
            background-color: white !important;
            padding: 0 !important;
            margin: 0 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .min-h-screen {
            min-height: 0 !important;
            padding: 0 !important;
          }
          div.w-\\[21cm\\] {
            box-shadow: none !important;
            margin: 0 !important;
            border: none !important;
            break-after: page !important;
            page-break-after: always !important;
            display: block !important;
            width: 21cm !important;
            height: 29.7cm !important;
            padding: 1.5cm !important;
          }
          .print\\:hidden {
            display: none !important;
          }
          @page {
            margin: 0;
            size: A4 portrait;
          }
        }
      `}</style>
    </div>
  );
};

export default PrintableView;
