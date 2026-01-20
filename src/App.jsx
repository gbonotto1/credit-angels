import React, { useState } from 'react';

// Questa versione NON usa librerie esterne per evitare errori di installazione.
// Usa semplici icone testuali o emoji per garantire che il sito appaia.

const App = () => {
  const [activeTab, setActiveTab] = useState('debtor'); // 'debtor' | 'creditor'
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // State for the mini-calculator demo
  const [demoAmount, setDemoAmount] = useState(50000); 
  const [demoBudget, setDemoBudget] = useState(2500);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  // Icone semplici fatte a mano (SVG inline) per non dover installare nulla
  const Icons = {
    Logo: () => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <path d="m9 12 2 2 4-4"/>
      </svg>
    ),
    Menu: () => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
    ),
    X: () => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
    ),
    ArrowRight: () => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
    ),
    Check: () => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
    )
  };

  const stepsContent = {
    debtor: [
      {
        emoji: "📝",
        title: "1. Elenca i tuoi debiti",
        desc: "Inserisci l'elenco delle fatture scadute o che vorresti saldare. Aggiungi semplicemente l'importo e il recapito email di ogni creditore."
      },
      {
        emoji: "💰",
        title: "2. Decidi il tuo budget",
        desc: "Senza stress. Sei tu a decidere quanto puoi permetterti di allocare ogni mese per rientrare complessivamente con tutti gli scaduti."
      },
      {
        emoji: "🤖",
        title: "3. L'algoritmo negozia",
        desc: "Il sistema calcola la distribuzione equa del budget e invia automaticamente una richiesta di piano di rientro a ogni creditore."
      },
      {
        emoji: "✅",
        title: "4. Un solo pagamento",
        desc: "Quando i creditori accettano, versi il forfait a CreditAngels. Noi distribuiamo le quote e teniamo informati i creditori."
      }
    ],
    creditor: [
      {
        emoji: "📂",
        title: "1. Carica le fatture",
        desc: "Elenca i crediti scaduti che vuoi recuperare inserendo l'importo e l'email del debitore. Noi ci occuperemo del contatto iniziale."
      },
      {
        emoji: "⏳",
        title: "2. Attendi la negoziazione",
        desc: "Il nostro algoritmo invita il debitore a definire un budget sostenibile per rientrare, preservando la relazione commerciale."
      },
      {
        emoji: "📊",
        title: "3. Ricevi proposta",
        desc: "Ti invieremo una richiesta di piano di rientro calcolata sulla reale disponibilità del debitore, per massimizzare le probabilità di incasso."
      },
      {
        emoji: "💎",
        title: "4. Incassa regolarmente",
        desc: "Una volta accettato il piano, riceverai notifiche mensili e i pagamenti distribuiti automaticamente dalla nostra piattaforma."
      }
    ]
  };

  const comparisonContent = {
    debtor: {
      title: "Perché usare CreditAngels invece di accordarti direttamente?",
      items: [
        { emoji: "🧮", title: "Calcolo Equo", desc: "La piattaforma calcola come distribuire il budget abbordabile a tutti i creditori." },
        { emoji: "⚖️", title: "Protezione Legale", desc: "Viene firmato un accordo automatico dove si impegnano a non perseguire azioni legali." },
        { emoji: "🤝", title: "Unico Pagamento", desc: "Fai un solo pagamento a CreditAngels e noi distribuiamo il budget ai tuoi creditori." },
        { emoji: "🧘", title: "Zero Stress", desc: "Riduci lo stress sapendo che nessun creditore ti farà un decreto ingiuntivo." },
        { emoji: "❤️", title: "Salva Relazioni", desc: "Mantieni un buon rapporto con il tuo fornitore, dimostrando la volontà di pagare." }
      ]
    },
    creditor: {
      title: "Perché usare CreditAngels invece di gestire il recupero da solo?",
      items: [
        { emoji: "🎯", title: "Piani Sostenibili", desc: "Aiutiamo il debitore a scegliere un budget reale, calcolando il piano più sicuro per te." },
        { emoji: "🔔", title: "Gestione Attiva", desc: "Ci preoccupiamo che il tuo cliente paghi ogni mese inviandogli notifiche e reminder." },
        { emoji: "📈", title: "Monitoraggio", desc: "Avrai una dashboard sempre attiva per monitorare lo stato del piano di rientro." },
        { emoji: "🚀", title: "Più Incassi", desc: "Finché i pagamenti passano dalla piattaforma, la regolarità degli incassi aumenta." },
        { emoji: "⚖️", title: "Tutela Legale", desc: "Se il debitore interrompe i pagamenti, ti inviamo il documento firmato per procedere." },
        { emoji: "🤝", title: "Clienti Fidelizzati", desc: "Conservi un buon rapporto con i clienti che erano in buona fede." }
      ]
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/90 backdrop-blur-md z-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 p-2 rounded-lg text-white">
                <Icons.Logo />
              </div>
              <span className="font-bold text-2xl tracking-tight text-slate-900">
                Credit<span className="text-blue-600">Angels</span>
              </span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 items-center">
              <button onClick={() => scrollToSection('how-it-works')} className="text-slate-600 hover:text-blue-600 transition">Come funziona</button>
              <button onClick={() => scrollToSection('why-us')} className="text-slate-600 hover:text-blue-600 transition">Perché noi</button>
              <button onClick={() => scrollToSection('pricing')} className="text-slate-600 hover:text-blue-600 transition">Quanto costa?</button>
              <button className="px-5 py-2.5 text-blue-600 font-semibold border border-blue-600 rounded-full hover:bg-blue-50 transition">Accedi</button>
              <button className="px-5 py-2.5 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition">Inizia Ora</button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={toggleMenu} className="text-slate-600 p-2">
                {isMenuOpen ? <Icons.X /> : <Icons.Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 absolute w-full shadow-xl">
            <div className="px-4 pt-2 pb-6 space-y-2">
              <button onClick={() => scrollToSection('how-it-works')} className="block w-full text-left px-3 py-3 text-slate-600 font-medium border-b border-slate-50">Come funziona</button>
              <button onClick={() => scrollToSection('why-us')} className="block w-full text-left px-3 py-3 text-slate-600 font-medium border-b border-slate-50">Perché noi</button>
              <button onClick={() => scrollToSection('pricing')} className="block w-full text-left px-3 py-3 text-slate-600 font-medium border-b border-slate-50">Quanto costa?</button>
              <div className="pt-4 flex flex-col gap-3">
                <button className="w-full py-3 text-blue-600 font-bold border border-blue-600 rounded-xl">Accedi</button>
                <button className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl shadow-md">Inizia Ora</button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 font-medium text-sm mb-6 border border-blue-100">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            La nuova era della mediazione B2B
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
            Trasformiamo il conflitto <br />
            in <span className="text-blue-600">soluzione condivisa</span>.
          </h1>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            CreditAngels media tra creditori e debitori nelle PMI. 
            Automatizziamo i piani di rientro per garantire liquidità ai fornitori e sostenibilità alle aziende.
          </p>
        </div>

        {/* The Choice Cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto relative z-10">
          
          {/* Card: Debitori */}
          <div 
            onClick={() => { setActiveTab('debtor'); scrollToSection('how-it-works'); }}
            className={`group cursor-pointer relative p-8 rounded-3xl border-2 transition-all duration-300 hover:shadow-xl ${activeTab === 'debtor' ? 'border-blue-500 bg-white shadow-lg ring-4 ring-blue-500/10' : 'border-slate-200 bg-white/50 hover:border-blue-300'}`}
          >
            <div className="bg-blue-100 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-2xl">
              📈
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Per le Aziende Debitrici</h3>
            <p className="text-lg font-medium text-blue-800 mb-4">
              "Stai cercando di pagare debiti scaduti?"
            </p>
            <p className="text-slate-600 mb-6">
              Ristruttura il tuo debito senza stress. Definisci un budget mensile sostenibile e lascia che il nostro algoritmo gestisca le negoziazioni.
            </p>
            <div className="flex items-center text-blue-600 font-bold group-hover:translate-x-2 transition-transform gap-2">
              Scopri la soluzione <Icons.ArrowRight />
            </div>
          </div>

          {/* Card: Creditori */}
          <div 
             onClick={() => { setActiveTab('creditor'); scrollToSection('how-it-works'); }}
             className={`group cursor-pointer relative p-8 rounded-3xl border-2 transition-all duration-300 hover:shadow-xl ${activeTab === 'creditor' ? 'border-emerald-500 bg-white shadow-lg ring-4 ring-emerald-500/10' : 'border-slate-200 bg-white/50 hover:border-emerald-300'}`}
          >
            <div className="bg-emerald-100 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-2xl">
              💶
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Per i Creditori</h3>
            <p className="text-lg font-medium text-emerald-800 mb-4">
              "Stai cercando di farti pagare fatture scadute?"
            </p>
            <p className="text-slate-600 mb-6">
              Recupera i tuoi crediti senza azioni legali costose. Ricevi pagamenti regolari e garantiti attraverso piani di rientro trasparenti.
            </p>
            <div className="flex items-center text-emerald-600 font-bold group-hover:translate-x-2 transition-transform gap-2">
              Recupera crediti ora <Icons.ArrowRight />
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION (Dynamic) */}
      <section id="how-it-works" className={`py-24 bg-white relative overflow-hidden transition-colors duration-500 ${activeTab === 'creditor' ? 'bg-emerald-50/30' : ''}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className={`font-bold tracking-wider text-sm uppercase ${activeTab === 'creditor' ? 'text-emerald-600' : 'text-blue-600'}`}>
              {activeTab === 'debtor' ? 'Soluzione per Debitori' : 'Soluzione per Creditori'}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mt-2 mb-4">
              Come funziona per <span className={activeTab === 'creditor' ? 'text-emerald-600' : 'text-blue-600'}>
                {activeTab === 'debtor' ? 'Te' : 'il Creditore'}
              </span>?
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">
              {activeTab === 'debtor' 
                ? "La nostra tecnologia agisce come mediatore neutrale, garantendo che il tuo budget venga rispettato mentre i tuoi fornitori vengono pagati."
                : "Automatizziamo il recupero preservando la relazione con il cliente. Lascia che il nostro algoritmo trovi il punto d'incontro ideale."
              }
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left Side: The Steps (Dynamic Map) */}
            <div className="space-y-10">
              {stepsContent[activeTab].map((step, index) => (
                <div key={index} className="flex gap-6 relative group">
                  {/* Vertical Line Connector */}
                  {index !== stepsContent[activeTab].length - 1 && (
                    <div className={`absolute left-6 top-12 bottom-[-40px] w-0.5 ${activeTab === 'creditor' ? 'bg-emerald-100' : 'bg-blue-100'}`}></div>
                  )}
                  
                  {/* Icon Circle */}
                  <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl border-4 border-white shadow-md z-10 transition-colors duration-300
                    ${activeTab === 'creditor' 
                      ? 'bg-emerald-100 text-emerald-600 group-hover:bg-emerald-200' 
                      : 'bg-blue-100 text-blue-600 group-hover:bg-blue-200'}`}>
                    {index + 1}
                  </div>
                  
                  {/* Content */}
                  <div className="pt-1">
                    <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                      <span>{step.emoji}</span> {step.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Side: Visual/Interactive Demo */}
            <div className={`rounded-3xl p-8 border shadow-xl relative transition-all duration-300 top-4
              ${activeTab === 'creditor' ? 'bg-white border-emerald-100' : 'bg-slate-50 border-slate-200'}`}>
              
              <div className={`absolute -top-4 -right-4 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg transform rotate-6
                ${activeTab === 'creditor' ? 'bg-emerald-500' : 'bg-blue-500'}`}>
                Demo {activeTab === 'debtor' ? 'Rientro' : 'Recupero'}
              </div>
              
              <h4 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                🧮 {activeTab === 'debtor' ? 'Simula il tuo piano' : 'Stima recupero'}
              </h4>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-500 mb-2">
                    {activeTab === 'debtor' ? 'Totale Debiti Scaduti (€)' : 'Totale Crediti Insoluti (€)'}
                  </label>
                  <input 
                    type="range" 
                    min="5000" 
                    max="100000" 
                    step="1000"
                    value={demoAmount}
                    onChange={(e) => setDemoAmount(parseInt(e.target.value))}
                    className={`w-full h-2 rounded-lg appearance-none cursor-pointer ${activeTab === 'creditor' ? 'accent-emerald-600 bg-emerald-100' : 'accent-blue-600 bg-slate-200'}`}
                  />
                  <div className="flex justify-between mt-1 font-mono text-slate-700 font-bold">
                    <span>€ 5k</span>
                    <span className={`px-2 rounded ${activeTab === 'creditor' ? 'text-emerald-600 bg-emerald-50' : 'text-blue-600 bg-blue-50'}`}>
                      € {demoAmount.toLocaleString('it-IT')}
                    </span>
                    <span>€ 100k</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-500 mb-2">
                    {activeTab === 'debtor' ? 'Budget Mensile Disponibile (€)' : 'Budget Stimato del Debitore (€)'}
                  </label>
                  <input 
                    type="range" 
                    min="100" 
                    max="10000" 
                    step="100"
                    value={demoBudget}
                    onChange={(e) => setDemoBudget(parseInt(e.target.value))}
                    className={`w-full h-2 rounded-lg appearance-none cursor-pointer ${activeTab === 'creditor' ? 'accent-emerald-600 bg-emerald-100' : 'accent-emerald-500 bg-slate-200'}`}
                  />
                  <div className="flex justify-between mt-1 font-mono text-slate-700 font-bold">
                    <span>€ 100</span>
                    <span className="text-emerald-600 bg-emerald-50 px-2 rounded">€ {demoBudget.toLocaleString('it-IT')}</span>
                    <span>€ 10k</span>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm mt-6">
                  <h5 className="text-xs font-bold text-slate-400 uppercase mb-3">Risultato Stimato</h5>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-slate-600 text-sm">Tempo di rientro</span>
                    <span className="font-bold text-slate-900">{Math.ceil(demoAmount / demoBudget)} Mesi</span>
                  </div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-slate-600 text-sm">Stato Negoziazione</span>
                    <span className="font-bold text-emerald-600">Ottimale</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2.5 mt-2">
                    <div className={`h-2.5 rounded-full ${activeTab === 'creditor' ? 'bg-emerald-500' : 'bg-blue-600'}`} style={{ width: '100%' }}></div>
                  </div>
                  <p className="text-xs text-slate-400 mt-2 text-center">
                    {activeTab === 'debtor' 
                      ? `L'algoritmo distribuirà €${demoBudget.toLocaleString()} a tutti i creditori proporzionalmente.`
                      : `Previsione di recupero del 100% in ${Math.ceil(demoAmount / demoBudget)} rate mensili.`}
                  </p>
                </div>

                <button className={`w-full py-3 text-white font-bold rounded-xl transition shadow-lg ${activeTab === 'creditor' ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/20' : 'bg-blue-600 hover:bg-blue-700 shadow-blue-600/20'}`}>
                  {activeTab === 'debtor' ? 'Avvia Negoziazione' : 'Inizia Recupero'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US (Comparison) */}
      <section id="why-us" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className={`text-2xl md:text-3xl font-bold text-center mb-12 leading-tight ${activeTab === 'creditor' ? 'text-emerald-900' : 'text-blue-900'}`}>
              {comparisonContent[activeTab].title}
            </h2>

            <div className="grid gap-6">
              {comparisonContent[activeTab].items.map((item, index) => (
                <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow flex gap-5 items-start">
                  <div className={`flex-shrink-0 p-3 rounded-xl text-2xl ${activeTab === 'creditor' ? 'bg-emerald-100' : 'bg-blue-100'}`}>
                    {item.emoji}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-800 mb-2">{item.title}</h3>
                    <p className="text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section id="pricing" className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${activeTab === 'creditor' ? 'text-emerald-900' : 'text-blue-900'}`}>
              Quanto mi costa?
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">
              Un modello di business trasparente e allineato ai tuoi obiettivi. 
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            {activeTab === 'debtor' ? (
              // DEBTOR PRICING CARD
              <div className="relative overflow-hidden bg-white rounded-3xl border-2 border-blue-100 shadow-xl p-8 md:p-12 text-center group hover:border-blue-200 transition-all">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-400 to-blue-600"></div>
                <div className="inline-flex items-center justify-center p-4 bg-blue-50 rounded-2xl mb-6 text-3xl">
                  💰
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Abbonamento Mensile Fisso</h3>
                <div className="flex justify-center items-baseline gap-2 mb-4">
                  <span className="text-5xl font-extrabold text-blue-600">€29</span>
                  <span className="text-slate-500 font-medium">/ mese</span>
                </div>
                <p className="text-slate-600 mb-8 leading-relaxed max-w-lg mx-auto">
                  Il servizio ha un costo fisso di 29 Euro al mese pagabili <strong>solo finché rimane attivo il piano di rientro</strong>. La somma verrà addebitata automaticamente dal tuo pagamento forfait mensile.
                </p>
                <div className="bg-blue-50 rounded-xl p-4 inline-block text-blue-800 text-sm font-semibold">
                  Nessun costo se interrompi il piano
                </div>
              </div>
            ) : (
              // CREDITOR PRICING CARD
              <div className="relative overflow-hidden bg-white rounded-3xl border-2 border-emerald-100 shadow-xl p-8 md:p-12 text-center group hover:border-emerald-200 transition-all">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-400 to-emerald-600"></div>
                <div className="inline-flex items-center justify-center p-4 bg-emerald-50 rounded-2xl mb-6 text-3xl">
                  🏦
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Commissione su Incassato</h3>
                <div className="flex justify-center items-baseline gap-2 mb-4">
                  <span className="text-5xl font-extrabold text-emerald-600">3%</span>
                  <span className="text-slate-500 font-medium">su ogni pagamento</span>
                </div>
                <p className="text-slate-600 mb-8 leading-relaxed max-w-lg mx-auto">
                  Credit Angels trattiene il 3% di tutti i pagamenti che il debitore effettua tramite la piattaforma. Nessun costo fisso, nessuna sorpresa.
                </p>
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-6 text-left max-w-md mx-auto">
                  <h4 className="font-bold text-slate-700 mb-2 flex items-center gap-2">
                    💡 Esempio Pratico:
                  </h4>
                  <div className="flex justify-between items-center text-sm mb-1 text-slate-600">
                    <span>Rata pagata dal debitore:</span>
                    <span className="font-medium">€100,00</span>
                  </div>
                  <div className="flex justify-between items-center text-sm mb-3 text-emerald-600">
                    <span>Commissione CreditAngels (3%):</span>
                    <span className="font-medium">- €3,00</span>
                  </div>
                  <div className="border-t border-slate-200 pt-2 flex justify-between items-center font-bold text-slate-800">
                    <span>Incasso netto per te:</span>
                    <span>€97,00</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 py-12 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="bg-slate-800 p-1.5 rounded-lg text-white">
              <Icons.Logo />
            </div>
            <span className="font-bold text-xl text-slate-800">
              CreditAngels
            </span>
          </div>
          <div className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} CreditAngels. Tutti i diritti riservati.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;