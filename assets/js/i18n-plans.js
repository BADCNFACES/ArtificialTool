/* Artificial Tool — site v7.2 sürüm metinleri: Ultimate Yıllık (ultimateplus), CaptureUV tokenları.
   i18n.js ve i18n-cuv.js'ten sonra yüklenir; aynı anahtarları günceller, yenilerini ekler.
   Fiyatlar config.js → prices / periods içinde. */
(function () {
  if (!window.I18N) return;
  const A = (l, o) => { if (I18N[l]) Object.assign(I18N[l], o); };

  // SSS: 1. (fiyat) ve 4. (CaptureUV) cevabını günceller, soruları olduğu gibi bırakır
  const FAQ = (l, price, cuv) => {
    const d = I18N[l]; if (!d || !Array.isArray(d.faq)) return;
    const f = d.faq.map(x => x.slice());
    if (f[0]) f[0][1] = price;
    if (f[3]) f[3][1] = cuv;
    d.faq = f;
  };
  // CaptureUV bölümündeki "Toplu" kutucuğu: yalnız Ultimate Yıllık'ta
  const BATCH = l => {
    const d = I18N[l]; if (!d || !d["cuv.s3"]) return;
    if (!d["cuv.s3"].includes("Ultimate")) d["cuv.s3"] = d["cuv.s3"] + " · Ultimate " + d["ed.yearly"];
  };

  A("tr", {
    "ed.yearly": "Yıllık", "ed.ultimateplus": "Ultimate Yıllık",
    "lane.ultimateplus": "Yıllık öde: 90 yüz ve toplu mod",
    "plan.hot": "En avantajlı", "plan.month": "/ ay", "plan.year": "/ yıl",
    "plans.lead": "Lite, Standart ve Ultimate aylık Buy Me a Coffee üyeliği; Ultimate yıllık da alınabilir. Üyeliğini başlat, ardından kod talebini gönder; anahtarın e-postana gelir.",
    "plans.note": "Tek cihaz lisansı · aylık üyelik istediğin zaman iptal · CaptureUV'de token yalnız yüzü export edince düşer",
    "pl.ultimate": ["Lite ve Standart'taki her şey", "CaptureUV: ayda 5 yüz (kullanılmayan devreder, en fazla 10)", "Token yalnız yüzü export edince düşer", "Hair Updater ve Converter (Face Hub tam)", "Stadium Hub tam: Tifo ve Crowd Studio", "Comp Data Editor", "Locale: tek dosyadan tüm dillere çeviri", "Yakında: Broadcast Hub ve Career Hub"],
    "pl.ultimateplus": ["Ultimate'taki her şey", "CaptureUV: 90 yüz, ilk günden hesabında", "Yıl boyunca istediğin hızda kullan", "Toplu mod: ID listesiyle çok oyuncuya birden yüz", "Token yalnız yüzü export edince düşer", "12 ay aylık Ultimate'a göre 50\u00a0€ ucuz, 30 yüz fazla"],
    "rs1.p": "Buy Me a Coffee'de Lite (1\u00a0€ / ay), Standart (10\u00a0€ / ay), Ultimate (25\u00a0€ / ay) ya da Ultimate Yıllık (250\u00a0€ / yıl) üyeliğini başlat.",
  });
  FAQ("tr",
    "Buy Me a Coffee üyeliği: Lite 1\u00a0€ / ay, Standart 10\u00a0€ / ay, Ultimate 25\u00a0€ / ay, Ultimate Yıllık 250\u00a0€ / yıl. Aylık üyeliği istediğin zaman iptal edebilirsin; ödediğin dönemin sonuna kadar çalışır.",
    "Ultimate'te ayda 5 yüz (kullanılmayanlar devreder, en fazla 10); Ultimate Yıllık'ta 90 yüz ve toplu mod. Token yalnız yüzü export edince düşer. Erken erişimde: doku temizliği her güncellemede gelişiyor.");

  A("en", {
    "ed.yearly": "Yearly", "ed.ultimateplus": "Ultimate Yearly",
    "lane.ultimateplus": "Pay yearly: 90 faces and batch mode",
    "plan.hot": "Best value", "plan.month": "/ month", "plan.year": "/ year",
    "plans.lead": "Lite, Standard and Ultimate are monthly Buy Me a Coffee memberships; Ultimate is also available yearly. Start your membership, then send a code request; your key arrives by e-mail.",
    "plans.note": "Single-device license · monthly memberships cancel anytime · CaptureUV uses a token only when you export a face",
    "pl.ultimate": ["Everything in Lite and Standard", "CaptureUV: 5 faces a month (unused roll over, up to 10)", "A token is used only when you export a face", "Hair Updater and Converter (full Face Hub)", "Full Stadium Hub: Tifo and Crowd Studio", "Comp Data Editor", "Locale: translate one file into every language", "Coming: Broadcast Hub and Career Hub"],
    "pl.ultimateplus": ["Everything in Ultimate", "CaptureUV: 90 faces, available from day one", "Use them at your own pace all year", "Batch mode: faces for many players from an ID list", "A token is used only when you export a face", "€50 less than 12 months of Ultimate, 30 more faces"],
    "rs1.p": "Start a Lite (€1 / month), Standard (€10 / month), Ultimate (€25 / month) or Ultimate Yearly (€250 / year) membership on Buy Me a Coffee.",
  });
  FAQ("en",
    "A Buy Me a Coffee membership: Lite €1 / month, Standard €10 / month, Ultimate €25 / month, Ultimate Yearly €250 / year. Cancel a monthly membership anytime; it keeps working until the end of the paid period.",
    "Ultimate gives 5 faces a month (unused ones roll over, up to 10); Ultimate Yearly gives 90 faces plus batch mode. A token is used only when you export a face. It's in early access: texture cleaning improves with every update.");

  A("es", {
    "ed.yearly": "Anual", "ed.ultimateplus": "Ultimate Anual",
    "lane.ultimateplus": "Pago anual: 90 caras y modo lote",
    "plan.hot": "Mejor precio", "plan.month": "/ mes", "plan.year": "/ año",
    "plans.lead": "Lite, Standard y Ultimate son membresías mensuales de Buy Me a Coffee; Ultimate también está disponible anual. Activa tu membresía y envía la solicitud de código; la clave te llega por e-mail.",
    "plans.note": "Licencia para un dispositivo · las membresías mensuales se cancelan cuando quieras · CaptureUV solo gasta un token al exportar una cara",
    "pl.ultimate": ["Todo lo de Lite y Standard", "CaptureUV: 5 caras al mes (las no usadas se acumulan, hasta 10)", "Solo se gasta un token al exportar una cara", "Hair Updater y Converter (Face Hub completo)", "Stadium Hub completo: Tifo y Crowd Studio", "Comp Data Editor", "Locale: traduce un archivo a todos los idiomas", "Próximamente: Broadcast Hub y Career Hub"],
    "pl.ultimateplus": ["Todo lo de Ultimate", "CaptureUV: 90 caras disponibles desde el primer día", "Úsalas a tu ritmo durante todo el año", "Modo lote: caras para muchos jugadores desde una lista de ID", "Solo se gasta un token al exportar una cara", "50\u00a0€ menos que 12 meses de Ultimate y 30 caras más"],
    "rs1.p": "Activa en Buy Me a Coffee la membresía Lite (1\u00a0€ / mes), Standard (10\u00a0€ / mes), Ultimate (25\u00a0€ / mes) o Ultimate Anual (250\u00a0€ / año).",
  });
  FAQ("es",
    "Membresía de Buy Me a Coffee: Lite 1\u00a0€ / mes, Standard 10\u00a0€ / mes, Ultimate 25\u00a0€ / mes, Ultimate Anual 250\u00a0€ / año. Cancela la mensual cuando quieras; funciona hasta el final del periodo pagado.",
    "Ultimate da 5 caras al mes (las no usadas se acumulan, hasta 10); Ultimate Anual da 90 caras y modo lote. Solo se gasta un token al exportar una cara. Está en acceso anticipado: la limpieza de texturas mejora con cada actualización.");

  A("de", {
    "ed.yearly": "Jährlich", "ed.ultimateplus": "Ultimate Jährlich",
    "lane.ultimateplus": "Jährlich zahlen: 90 Gesichter und Stapelmodus",
    "plan.hot": "Bester Preis", "plan.month": "/ Monat", "plan.year": "/ Jahr",
    "plans.lead": "Lite, Standard und Ultimate sind monatliche Buy-Me-a-Coffee-Mitgliedschaften; Ultimate gibt es auch jährlich. Mitgliedschaft starten, dann Code anfragen; dein Schlüssel kommt per E-Mail.",
    "plans.note": "Lizenz für ein Gerät · Monatsmitgliedschaften jederzeit kündbar · CaptureUV verbraucht nur beim Export eines Gesichts einen Token",
    "pl.ultimate": ["Alles aus Lite und Standard", "CaptureUV: 5 Gesichter pro Monat (ungenutzte werden übertragen, max. 10)", "Ein Token wird nur beim Export eines Gesichts verbraucht", "Hair Updater und Converter (Face Hub komplett)", "Stadium Hub komplett: Tifo und Crowd Studio", "Comp Data Editor", "Locale: eine Datei in alle Sprachen übersetzen", "Bald: Broadcast Hub und Career Hub"],
    "pl.ultimateplus": ["Alles aus Ultimate", "CaptureUV: 90 Gesichter, ab dem ersten Tag verfügbar", "Nutze sie das ganze Jahr in deinem Tempo", "Stapelmodus: Gesichter für viele Spieler aus einer ID-Liste", "Ein Token wird nur beim Export eines Gesichts verbraucht", "50\u00a0€ günstiger als 12 Monate Ultimate, 30 Gesichter mehr"],
    "rs1.p": "Starte auf Buy Me a Coffee eine Mitgliedschaft: Lite (1\u00a0€ / Monat), Standard (10\u00a0€ / Monat), Ultimate (25\u00a0€ / Monat) oder Ultimate Jährlich (250\u00a0€ / Jahr).",
  });
  FAQ("de",
    "Buy-Me-a-Coffee-Mitgliedschaft: Lite 1\u00a0€ / Monat, Standard 10\u00a0€ / Monat, Ultimate 25\u00a0€ / Monat, Ultimate Jährlich 250\u00a0€ / Jahr. Monatliche Mitgliedschaften sind jederzeit kündbar und laufen bis zum Ende des bezahlten Zeitraums.",
    "Ultimate bietet 5 Gesichter pro Monat (ungenutzte werden übertragen, max. 10); Ultimate Jährlich 90 Gesichter plus Stapelmodus. Ein Token wird nur beim Export eines Gesichts verbraucht. Early Access: Die Texturbereinigung wird mit jedem Update besser.");

  A("fr", {
    "ed.yearly": "Annuel", "ed.ultimateplus": "Ultimate Annuel",
    "lane.ultimateplus": "Paiement annuel : 90 visages et mode lot",
    "plan.hot": "Meilleur prix", "plan.month": "/ mois", "plan.year": "/ an",
    "plans.lead": "Lite, Standard et Ultimate sont des abonnements mensuels Buy Me a Coffee ; Ultimate existe aussi à l'année. Lancez votre abonnement, puis envoyez une demande de code ; votre clé arrive par e-mail.",
    "plans.note": "Licence pour un appareil · abonnements mensuels résiliables à tout moment · CaptureUV n'utilise un jeton qu'à l'export d'un visage",
    "pl.ultimate": ["Tout ce qu'offrent Lite et Standard", "CaptureUV : 5 visages par mois (non utilisés reportés, jusqu'à 10)", "Un jeton n'est utilisé qu'à l'export d'un visage", "Hair Updater et Converter (Hub Visage complet)", "Hub Stade complet : Tifo et Crowd Studio", "Comp Data Editor", "Locale : traduire un fichier dans toutes les langues", "Bientôt : Broadcast Hub et Career Hub"],
    "pl.ultimateplus": ["Tout ce qu'offre Ultimate", "CaptureUV : 90 visages, disponibles dès le premier jour", "Utilisez-les à votre rythme toute l'année", "Mode lot : des visages pour de nombreux joueurs depuis une liste d'ID", "Un jeton n'est utilisé qu'à l'export d'un visage", "50\u00a0€ de moins que 12 mois d'Ultimate, 30 visages en plus"],
    "rs1.p": "Lancez sur Buy Me a Coffee l'abonnement Lite (1\u00a0€ / mois), Standard (10\u00a0€ / mois), Ultimate (25\u00a0€ / mois) ou Ultimate Annuel (250\u00a0€ / an).",
  });
  FAQ("fr",
    "Abonnement Buy Me a Coffee : Lite 1\u00a0€ / mois, Standard 10\u00a0€ / mois, Ultimate 25\u00a0€ / mois, Ultimate Annuel 250\u00a0€ / an. Les abonnements mensuels sont résiliables à tout moment et fonctionnent jusqu'à la fin de la période payée.",
    "Ultimate donne 5 visages par mois (non utilisés reportés, jusqu'à 10) ; Ultimate Annuel donne 90 visages et le mode lot. Un jeton n'est utilisé qu'à l'export d'un visage. En accès anticipé : le nettoyage des textures s'améliore à chaque mise à jour.");

  A("it", {
    "ed.yearly": "Annuale", "ed.ultimateplus": "Ultimate Annuale",
    "lane.ultimateplus": "Paghi l'anno: 90 volti e modalità batch",
    "plan.hot": "Più conveniente", "plan.month": "/ mese", "plan.year": "/ anno",
    "plans.lead": "Lite, Standard e Ultimate sono abbonamenti mensili su Buy Me a Coffee; Ultimate è disponibile anche annuale. Attiva l'abbonamento, poi invia la richiesta del codice; la chiave ti arriva via e-mail.",
    "plans.note": "Licenza per un dispositivo · gli abbonamenti mensili si annullano quando vuoi · CaptureUV usa un token solo quando esporti un volto",
    "pl.ultimate": ["Tutto di Lite e Standard", "CaptureUV: 5 volti al mese (quelli non usati si accumulano, fino a 10)", "Un token si usa solo quando esporti un volto", "Hair Updater e Converter (Hub Volto completo)", "Hub Stadio completo: Tifo e Crowd Studio", "Comp Data Editor", "Locale: traduci un file in tutte le lingue", "In arrivo: Broadcast Hub e Career Hub"],
    "pl.ultimateplus": ["Tutto di Ultimate", "CaptureUV: 90 volti, disponibili dal primo giorno", "Usali al tuo ritmo per tutto l'anno", "Modalità batch: volti per molti giocatori da un elenco di ID", "Un token si usa solo quando esporti un volto", "50\u00a0€ in meno di 12 mesi di Ultimate, 30 volti in più"],
    "rs1.p": "Attiva su Buy Me a Coffee l'abbonamento Lite (1\u00a0€ / mese), Standard (10\u00a0€ / mese), Ultimate (25\u00a0€ / mese) o Ultimate Annuale (250\u00a0€ / anno).",
  });
  FAQ("it",
    "Abbonamento Buy Me a Coffee: Lite 1\u00a0€ / mese, Standard 10\u00a0€ / mese, Ultimate 25\u00a0€ / mese, Ultimate Annuale 250\u00a0€ / anno. Puoi annullare l'abbonamento mensile quando vuoi; funziona fino alla fine del periodo pagato.",
    "Ultimate offre 5 volti al mese (quelli non usati si accumulano, fino a 10); Ultimate Annuale offre 90 volti e la modalità batch. Un token si usa solo quando esporti un volto. È in accesso anticipato: la pulizia delle texture migliora a ogni aggiornamento.");

  A("pt", {
    "ed.yearly": "Anual", "ed.ultimateplus": "Ultimate Anual",
    "lane.ultimateplus": "Pague por ano: 90 rostos e modo lote",
    "plan.hot": "Melhor preço", "plan.month": "/ mês", "plan.year": "/ ano",
    "plans.lead": "Lite, Standard e Ultimate são assinaturas mensais no Buy Me a Coffee; o Ultimate também tem plano anual. Ative sua assinatura e envie a solicitação de código; sua chave chega por e-mail.",
    "plans.note": "Licença para um dispositivo · assinaturas mensais podem ser canceladas a qualquer momento · o CaptureUV só usa um token ao exportar um rosto",
    "pl.ultimate": ["Tudo do Lite e do Standard", "CaptureUV: 5 rostos por mês (os não usados acumulam, até 10)", "Um token só é usado ao exportar um rosto", "Hair Updater e Converter (Hub de Rostos completo)", "Hub de Estádios completo: Tifo e Crowd Studio", "Comp Data Editor", "Locale: traduza um arquivo para todos os idiomas", "Em breve: Broadcast Hub e Career Hub"],
    "pl.ultimateplus": ["Tudo do Ultimate", "CaptureUV: 90 rostos, disponíveis desde o primeiro dia", "Use no seu ritmo durante o ano todo", "Modo lote: rostos para muitos jogadores a partir de uma lista de IDs", "Um token só é usado ao exportar um rosto", "50\u00a0€ a menos que 12 meses de Ultimate, 30 rostos a mais"],
    "rs1.p": "Ative no Buy Me a Coffee a assinatura Lite (1\u00a0€ / mês), Standard (10\u00a0€ / mês), Ultimate (25\u00a0€ / mês) ou Ultimate Anual (250\u00a0€ / ano).",
  });
  FAQ("pt",
    "Assinatura no Buy Me a Coffee: Lite 1\u00a0€ / mês, Standard 10\u00a0€ / mês, Ultimate 25\u00a0€ / mês, Ultimate Anual 250\u00a0€ / ano. Cancele a mensal quando quiser; ela funciona até o fim do período pago.",
    "O Ultimate dá 5 rostos por mês (os não usados acumulam, até 10); o Ultimate Anual dá 90 rostos e modo lote. Um token só é usado ao exportar um rosto. Está em acesso antecipado: a limpeza de texturas melhora a cada atualização.");

  A("nl", {
    "ed.yearly": "Jaarlijks", "ed.ultimateplus": "Ultimate Jaarlijks",
    "lane.ultimateplus": "Per jaar betalen: 90 gezichten en batchmodus",
    "plan.hot": "Voordeligst", "plan.month": "/ maand", "plan.year": "/ jaar",
    "plans.lead": "Lite, Standard en Ultimate zijn maandelijkse Buy Me a Coffee-lidmaatschappen; Ultimate kan ook per jaar. Start je lidmaatschap en stuur daarna een codeaanvraag; je sleutel komt per e-mail.",
    "plans.note": "Licentie voor één apparaat · maandlidmaatschappen altijd opzegbaar · CaptureUV gebruikt alleen een token als je een gezicht exporteert",
    "pl.ultimate": ["Alles uit Lite en Standard", "CaptureUV: 5 gezichten per maand (ongebruikte schuiven door, max. 10)", "Een token gaat er pas af als je een gezicht exporteert", "Hair Updater en Converter (volledige Gezicht-Hub)", "Volledige Stadion-Hub: Tifo en Crowd Studio", "Comp Data Editor", "Locale: één bestand naar alle talen vertalen", "Binnenkort: Broadcast Hub en Career Hub"],
    "pl.ultimateplus": ["Alles uit Ultimate", "CaptureUV: 90 gezichten, vanaf dag één beschikbaar", "Gebruik ze het hele jaar in je eigen tempo", "Batchmodus: gezichten voor veel spelers vanuit een ID-lijst", "Een token gaat er pas af als je een gezicht exporteert", "50\u00a0€ goedkoper dan 12 maanden Ultimate, 30 gezichten meer"],
    "rs1.p": "Start op Buy Me a Coffee een lidmaatschap: Lite (1\u00a0€ / maand), Standard (10\u00a0€ / maand), Ultimate (25\u00a0€ / maand) of Ultimate Jaarlijks (250\u00a0€ / jaar).",
  });
  FAQ("nl",
    "Buy Me a Coffee-lidmaatschap: Lite 1\u00a0€ / maand, Standard 10\u00a0€ / maand, Ultimate 25\u00a0€ / maand, Ultimate Jaarlijks 250\u00a0€ / jaar. Een maandlidmaatschap kun je altijd opzeggen; het werkt tot het einde van de betaalde periode.",
    "Ultimate geeft 5 gezichten per maand (ongebruikte schuiven door, max. 10); Ultimate Jaarlijks geeft 90 gezichten en batchmodus. Een token gaat er pas af als je een gezicht exporteert. Early access: de textuuropschoning wordt met elke update beter.");

  A("pl", {
    "ed.yearly": "Roczny", "ed.ultimateplus": "Ultimate Roczny",
    "lane.ultimateplus": "Płatność roczna: 90 twarzy i tryb seryjny",
    "plan.hot": "Najkorzystniej", "plan.month": "/ mies.", "plan.year": "/ rok",
    "plans.lead": "Lite, Standard i Ultimate to miesięczne członkostwa w Buy Me a Coffee; Ultimate jest też dostępny w wersji rocznej. Rozpocznij członkostwo, a potem wyślij prośbę o kod; klucz przyjdzie e-mailem.",
    "plans.note": "Licencja na jedno urządzenie · członkostwa miesięczne można anulować w każdej chwili · CaptureUV zużywa token tylko przy eksporcie twarzy",
    "pl.ultimate": ["Wszystko z Lite i Standard", "CaptureUV: 5 twarzy miesięcznie (niewykorzystane przechodzą dalej, maks. 10)", "Token jest zużywany tylko przy eksporcie twarzy", "Hair Updater i Converter (pełny Hub twarzy)", "Pełny Hub stadionów: Tifo i Crowd Studio", "Comp Data Editor", "Locale: tłumaczenie jednego pliku na wszystkie języki", "Wkrótce: Broadcast Hub i Career Hub"],
    "pl.ultimateplus": ["Wszystko z Ultimate", "CaptureUV: 90 twarzy dostępnych od pierwszego dnia", "Korzystaj w swoim tempie przez cały rok", "Tryb seryjny: twarze dla wielu graczy z listy ID", "Token jest zużywany tylko przy eksporcie twarzy", "50\u00a0€ taniej niż 12 miesięcy Ultimate, 30 twarzy więcej"],
    "rs1.p": "Rozpocznij w Buy Me a Coffee członkostwo Lite (1\u00a0€ / mies.), Standard (10\u00a0€ / mies.), Ultimate (25\u00a0€ / mies.) lub Ultimate Roczny (250\u00a0€ / rok).",
  });
  FAQ("pl",
    "Członkostwo w Buy Me a Coffee: Lite 1\u00a0€ / mies., Standard 10\u00a0€ / mies., Ultimate 25\u00a0€ / mies., Ultimate Roczny 250\u00a0€ / rok. Członkostwo miesięczne możesz anulować w każdej chwili; działa do końca opłaconego okresu.",
    "Ultimate daje 5 twarzy miesięcznie (niewykorzystane przechodzą dalej, maks. 10); Ultimate Roczny daje 90 twarzy i tryb seryjny. Token jest zużywany tylko przy eksporcie twarzy. Wczesny dostęp: czyszczenie tekstur poprawia się z każdą aktualizacją.");

  A("ar", {
    "ed.yearly": "سنوي", "ed.ultimateplus": "Ultimate السنوي",
    "lane.ultimateplus": "ادفع سنويًا: 90 وجهًا ووضع الدفعات",
    "plan.hot": "الأوفر", "plan.month": "/ شهر", "plan.year": "/ سنة",
    "plans.lead": "Lite و Standard و Ultimate اشتراكات شهرية عبر Buy Me a Coffee، ويتوفر Ultimate أيضًا باشتراك سنوي. ابدأ اشتراكك ثم أرسل طلب الرمز؛ يصلك المفتاح بالبريد الإلكتروني.",
    "plans.note": "ترخيص لجهاز واحد · يمكن إلغاء الاشتراكات الشهرية في أي وقت · لا يستهلك CaptureUV رمزًا إلا عند تصدير الوجه",
    "pl.ultimate": ["كل ما في Lite و Standard", "CaptureUV: خمسة وجوه شهريًا (غير المستخدم يُرحَّل، حتى 10)", "يُستهلك الرمز فقط عند تصدير الوجه", "Hair Updater و Converter (مركز الوجوه كاملًا)", "مركز الملاعب كاملًا: Tifo و Crowd Studio", "Comp Data Editor", "Locale: ترجمة ملف واحد إلى كل اللغات", "قريبًا: Broadcast Hub و Career Hub"],
    "pl.ultimateplus": ["كل ما في Ultimate", "CaptureUV: تسعون وجهًا متاحة من اليوم الأول", "استخدمها بالوتيرة التي تناسبك طوال العام", "وضع الدفعات: وجوه لعدة لاعبين من قائمة معرّفات", "يُستهلك الرمز فقط عند تصدير الوجه", "أرخص بـ 50\u00a0€ من 12 شهرًا من Ultimate، مع 30 وجهًا إضافيًا"],
    "rs1.p": "ابدأ في Buy Me a Coffee اشتراك Lite (1\u00a0€ / شهر) أو Standard (10\u00a0€ / شهر) أو Ultimate (25\u00a0€ / شهر) أو Ultimate السنوي (250\u00a0€ / سنة).",
  });
  FAQ("ar",
    "اشتراك Buy Me a Coffee: Lite بـ 1\u00a0€ / شهر، Standard بـ 10\u00a0€ / شهر، Ultimate بـ 25\u00a0€ / شهر، Ultimate السنوي بـ 250\u00a0€ / سنة. يمكنك إلغاء الاشتراك الشهري في أي وقت؛ ويعمل حتى نهاية الفترة المدفوعة.",
    "يمنح Ultimate خمسة وجوه شهريًا (غير المستخدم يُرحَّل، حتى 10)، ويمنح Ultimate السنوي 90 وجهًا مع وضع الدفعات. يُستهلك الرمز فقط عند تصدير الوجه. ما زال في الوصول المبكر: يتحسن تنظيف الخامات مع كل تحديث.");


  /* ---- v7.3: ek CaptureUV tokenı (5 € / token, Buy Me a Coffee) ---- */
  const TK = {
    tr: {"tk.no": "Ek token", "tk.title": "Ek CaptureUV tokenı", "tk.per": "/ token",
      "tk.lead": "Ayın 5 tokenı yetmediyse yıllığa geçmeden ek token alabilirsin. Yalnız aktif Ultimate üyeleri içindir; tokenlar lisansına eklenir ve bitene kadar durur.",
      "tk.buy": "Buy Me a Coffee'de token al", "tk.plansLink": "Ek CaptureUV tokenı: 5 € / token (aktif Ultimate üyeleri) →",
      "tk.s1t": "Token al", "tk.s1p": "Buy Me a Coffee sayfamızda kaç token istediğini seç ve öde.",
      "tk.s2t": "Talebi gönder", "tk.s2p": "Lisans anahtarını, Buy Me a Coffee adını ve e-postanı yaz.",
      "tk.s3t": "Tokenların yüklenir", "tk.s3p": "Ödeme eşleşince tokenlar lisansına eklenir, e-postayla haber verilir; programda başlıkta görünür.",
      "tk.key": "Lisans anahtarın", "tk.payer": "Buy Me a Coffee adın", "tk.email": "E-posta adresin", "tk.qty": "Kaç token aldın?",
      "tk.send": "Token talebini gönder", "tk.okTitle": "Talebin alındı", "tk.okText": "Ödemen eşleşince tokenların lisansına eklenecek ve e-posta gelecek.",
      "err.KEY_NOT_FOUND": "Bu lisans anahtarı bulunamadı.", "err.NOT_ULTIMATE": "Ek token yalnız Ultimate üyeleri içindir.",
      "err.SUB_EXPIRED": "Üyeliğin aktif değil; önce Ultimate üyeliğini yenile.", "err.BAD_QTY": "Token adedini yaz."},
    en: {"tk.no": "Extra tokens", "tk.title": "Extra CaptureUV tokens", "tk.per": "/ token",
      "tk.lead": "Need more than this month's 5 tokens? Buy extra tokens without going yearly. For active Ultimate members only; tokens are added to your license and stay until used.",
      "tk.buy": "Buy tokens on Buy Me a Coffee", "tk.plansLink": "Extra CaptureUV tokens: €5 / token (active Ultimate members) →",
      "tk.s1t": "Buy tokens", "tk.s1p": "Pick how many tokens you need on our Buy Me a Coffee page and pay.",
      "tk.s2t": "Send the request", "tk.s2p": "Enter your license key, Buy Me a Coffee name and e-mail.",
      "tk.s3t": "Tokens added", "tk.s3p": "Once the payment matches, the tokens are added to your license and you get an e-mail; the program shows them in the header.",
      "tk.key": "Your license key", "tk.payer": "Your Buy Me a Coffee name", "tk.email": "Your e-mail", "tk.qty": "How many tokens did you buy?",
      "tk.send": "Send token request", "tk.okTitle": "Request received", "tk.okText": "Once your payment matches, the tokens are added to your license and you'll get an e-mail.",
      "err.KEY_NOT_FOUND": "This license key wasn't found.", "err.NOT_ULTIMATE": "Extra tokens are for Ultimate members only.",
      "err.SUB_EXPIRED": "Your membership isn't active; renew Ultimate first.", "err.BAD_QTY": "Enter the number of tokens."},
    es: {"tk.no": "Tokens extra", "tk.title": "Tokens extra de CaptureUV", "tk.per": "/ token",
      "tk.lead": "¿No te bastan los 5 tokens del mes? Compra tokens extra sin pasar al plan anual. Solo para miembros Ultimate activos; se añaden a tu licencia y no caducan hasta usarlos.",
      "tk.buy": "Comprar tokens en Buy Me a Coffee", "tk.plansLink": "Tokens extra de CaptureUV: 5 € / token (miembros Ultimate activos) →",
      "tk.s1t": "Compra tokens", "tk.s1p": "Elige cuántos tokens quieres en nuestra página de Buy Me a Coffee y paga.",
      "tk.s2t": "Envía la solicitud", "tk.s2p": "Escribe tu clave de licencia, tu nombre de Buy Me a Coffee y tu e-mail.",
      "tk.s3t": "Tokens añadidos", "tk.s3p": "Cuando el pago coincide, los tokens se añaden a tu licencia y recibes un e-mail; el programa los muestra arriba.",
      "tk.key": "Tu clave de licencia", "tk.payer": "Tu nombre de Buy Me a Coffee", "tk.email": "Tu e-mail", "tk.qty": "¿Cuántos tokens compraste?",
      "tk.send": "Enviar solicitud de tokens", "tk.okTitle": "Solicitud recibida", "tk.okText": "Cuando el pago coincida, los tokens se añadirán a tu licencia y recibirás un e-mail.",
      "err.KEY_NOT_FOUND": "No se encontró esta clave de licencia.", "err.NOT_ULTIMATE": "Los tokens extra son solo para miembros Ultimate.",
      "err.SUB_EXPIRED": "Tu membresía no está activa; renueva Ultimate primero.", "err.BAD_QTY": "Escribe el número de tokens."},
    de: {"tk.no": "Extra-Tokens", "tk.title": "Extra-CaptureUV-Tokens", "tk.per": "/ Token",
      "tk.lead": "Reichen die 5 Tokens im Monat nicht? Kaufe Extra-Tokens, ohne auf das Jahresabo zu wechseln. Nur für aktive Ultimate-Mitglieder; sie kommen auf deine Lizenz und bleiben, bis du sie nutzt.",
      "tk.buy": "Tokens bei Buy Me a Coffee kaufen", "tk.plansLink": "Extra-CaptureUV-Tokens: 5 € / Token (aktive Ultimate-Mitglieder) →",
      "tk.s1t": "Tokens kaufen", "tk.s1p": "Wähle auf unserer Buy-Me-a-Coffee-Seite die Anzahl und bezahle.",
      "tk.s2t": "Anfrage senden", "tk.s2p": "Gib Lizenzschlüssel, Buy-Me-a-Coffee-Namen und E-Mail an.",
      "tk.s3t": "Tokens gutgeschrieben", "tk.s3p": "Sobald die Zahlung passt, kommen die Tokens auf deine Lizenz und du bekommst eine E-Mail; das Programm zeigt sie oben an.",
      "tk.key": "Dein Lizenzschlüssel", "tk.payer": "Dein Buy-Me-a-Coffee-Name", "tk.email": "Deine E-Mail", "tk.qty": "Wie viele Tokens hast du gekauft?",
      "tk.send": "Token-Anfrage senden", "tk.okTitle": "Anfrage erhalten", "tk.okText": "Sobald die Zahlung passt, werden die Tokens gutgeschrieben und du bekommst eine E-Mail.",
      "err.KEY_NOT_FOUND": "Dieser Lizenzschlüssel wurde nicht gefunden.", "err.NOT_ULTIMATE": "Extra-Tokens gibt es nur für Ultimate-Mitglieder.",
      "err.SUB_EXPIRED": "Deine Mitgliedschaft ist nicht aktiv; verlängere zuerst Ultimate.", "err.BAD_QTY": "Gib die Anzahl der Tokens an."},
    fr: {"tk.no": "Jetons en plus", "tk.title": "Jetons CaptureUV en plus", "tk.per": "/ jeton",
      "tk.lead": "Les 5 jetons du mois ne suffisent pas ? Achetez des jetons en plus sans passer à l'annuel. Réservé aux membres Ultimate actifs ; ils s'ajoutent à votre licence et restent jusqu'à utilisation.",
      "tk.buy": "Acheter des jetons sur Buy Me a Coffee", "tk.plansLink": "Jetons CaptureUV en plus : 5 € / jeton (membres Ultimate actifs) →",
      "tk.s1t": "Achetez des jetons", "tk.s1p": "Choisissez le nombre de jetons sur notre page Buy Me a Coffee et payez.",
      "tk.s2t": "Envoyez la demande", "tk.s2p": "Indiquez votre clé de licence, votre nom Buy Me a Coffee et votre e-mail.",
      "tk.s3t": "Jetons ajoutés", "tk.s3p": "Dès que le paiement correspond, les jetons sont ajoutés à votre licence et vous recevez un e-mail ; le programme les affiche en haut.",
      "tk.key": "Votre clé de licence", "tk.payer": "Votre nom Buy Me a Coffee", "tk.email": "Votre e-mail", "tk.qty": "Combien de jetons avez-vous achetés ?",
      "tk.send": "Envoyer la demande de jetons", "tk.okTitle": "Demande reçue", "tk.okText": "Dès que votre paiement correspond, les jetons sont ajoutés à votre licence et vous recevez un e-mail.",
      "err.KEY_NOT_FOUND": "Clé de licence introuvable.", "err.NOT_ULTIMATE": "Les jetons en plus sont réservés aux membres Ultimate.",
      "err.SUB_EXPIRED": "Votre abonnement n'est pas actif ; renouvelez d'abord Ultimate.", "err.BAD_QTY": "Indiquez le nombre de jetons."},
    it: {"tk.no": "Token extra", "tk.title": "Token CaptureUV extra", "tk.per": "/ token",
      "tk.lead": "Non ti bastano i 5 token del mese? Compra token extra senza passare all'annuale. Solo per membri Ultimate attivi; si aggiungono alla licenza e restano finché non li usi.",
      "tk.buy": "Compra token su Buy Me a Coffee", "tk.plansLink": "Token CaptureUV extra: 5 € / token (membri Ultimate attivi) →",
      "tk.s1t": "Compra i token", "tk.s1p": "Scegli quanti token vuoi sulla nostra pagina Buy Me a Coffee e paga.",
      "tk.s2t": "Invia la richiesta", "tk.s2p": "Scrivi la chiave di licenza, il nome Buy Me a Coffee e l'e-mail.",
      "tk.s3t": "Token aggiunti", "tk.s3p": "Quando il pagamento corrisponde, i token vengono aggiunti alla licenza e ricevi un'e-mail; il programma li mostra in alto.",
      "tk.key": "La tua chiave di licenza", "tk.payer": "Il tuo nome Buy Me a Coffee", "tk.email": "La tua e-mail", "tk.qty": "Quanti token hai comprato?",
      "tk.send": "Invia richiesta token", "tk.okTitle": "Richiesta ricevuta", "tk.okText": "Quando il pagamento corrisponde, i token vengono aggiunti alla licenza e ricevi un'e-mail.",
      "err.KEY_NOT_FOUND": "Chiave di licenza non trovata.", "err.NOT_ULTIMATE": "I token extra sono solo per i membri Ultimate.",
      "err.SUB_EXPIRED": "L'abbonamento non è attivo; rinnova prima Ultimate.", "err.BAD_QTY": "Scrivi il numero di token."},
    pt: {"tk.no": "Tokens extras", "tk.title": "Tokens extras do CaptureUV", "tk.per": "/ token",
      "tk.lead": "Os 5 tokens do mês não bastam? Compre tokens extras sem passar para o anual. Só para assinantes Ultimate ativos; eles vão para a sua licença e ficam até serem usados.",
      "tk.buy": "Comprar tokens no Buy Me a Coffee", "tk.plansLink": "Tokens extras do CaptureUV: 5 € / token (assinantes Ultimate ativos) →",
      "tk.s1t": "Compre tokens", "tk.s1p": "Escolha quantos tokens quer na nossa página do Buy Me a Coffee e pague.",
      "tk.s2t": "Envie a solicitação", "tk.s2p": "Informe sua chave de licença, seu nome no Buy Me a Coffee e seu e-mail.",
      "tk.s3t": "Tokens adicionados", "tk.s3p": "Quando o pagamento bate, os tokens vão para a sua licença e você recebe um e-mail; o programa mostra no topo.",
      "tk.key": "Sua chave de licença", "tk.payer": "Seu nome no Buy Me a Coffee", "tk.email": "Seu e-mail", "tk.qty": "Quantos tokens você comprou?",
      "tk.send": "Enviar solicitação de tokens", "tk.okTitle": "Solicitação recebida", "tk.okText": "Quando o pagamento bater, os tokens serão adicionados à sua licença e você receberá um e-mail.",
      "err.KEY_NOT_FOUND": "Chave de licença não encontrada.", "err.NOT_ULTIMATE": "Tokens extras são só para assinantes Ultimate.",
      "err.SUB_EXPIRED": "Sua assinatura não está ativa; renove o Ultimate primeiro.", "err.BAD_QTY": "Informe a quantidade de tokens."},
    nl: {"tk.no": "Extra tokens", "tk.title": "Extra CaptureUV-tokens", "tk.per": "/ token",
      "tk.lead": "Zijn de 5 tokens per maand niet genoeg? Koop extra tokens zonder over te stappen op jaarlijks. Alleen voor actieve Ultimate-leden; ze komen op je licentie en blijven tot je ze gebruikt.",
      "tk.buy": "Tokens kopen op Buy Me a Coffee", "tk.plansLink": "Extra CaptureUV-tokens: 5 € / token (actieve Ultimate-leden) →",
      "tk.s1t": "Koop tokens", "tk.s1p": "Kies op onze Buy Me a Coffee-pagina hoeveel tokens je wilt en betaal.",
      "tk.s2t": "Stuur de aanvraag", "tk.s2p": "Vul je licentiesleutel, Buy Me a Coffee-naam en e-mail in.",
      "tk.s3t": "Tokens toegevoegd", "tk.s3p": "Zodra de betaling klopt, komen de tokens op je licentie en krijg je een e-mail; het programma toont ze bovenaan.",
      "tk.key": "Je licentiesleutel", "tk.payer": "Je Buy Me a Coffee-naam", "tk.email": "Je e-mail", "tk.qty": "Hoeveel tokens heb je gekocht?",
      "tk.send": "Tokenaanvraag versturen", "tk.okTitle": "Aanvraag ontvangen", "tk.okText": "Zodra je betaling klopt, komen de tokens op je licentie en krijg je een e-mail.",
      "err.KEY_NOT_FOUND": "Deze licentiesleutel is niet gevonden.", "err.NOT_ULTIMATE": "Extra tokens zijn alleen voor Ultimate-leden.",
      "err.SUB_EXPIRED": "Je lidmaatschap is niet actief; verleng eerst Ultimate.", "err.BAD_QTY": "Vul het aantal tokens in."},
    pl: {"tk.no": "Dodatkowe tokeny", "tk.title": "Dodatkowe tokeny CaptureUV", "tk.per": "/ token",
      "tk.lead": "Nie wystarcza 5 tokenów miesięcznie? Kup dodatkowe bez przechodzenia na plan roczny. Tylko dla aktywnych członków Ultimate; trafiają na licencję i zostają, aż ich użyjesz.",
      "tk.buy": "Kup tokeny w Buy Me a Coffee", "tk.plansLink": "Dodatkowe tokeny CaptureUV: 5 € / token (aktywni członkowie Ultimate) →",
      "tk.s1t": "Kup tokeny", "tk.s1p": "Wybierz liczbę tokenów na naszej stronie Buy Me a Coffee i zapłać.",
      "tk.s2t": "Wyślij zgłoszenie", "tk.s2p": "Podaj klucz licencji, nazwę z Buy Me a Coffee i e-mail.",
      "tk.s3t": "Tokeny dodane", "tk.s3p": "Gdy płatność się zgadza, tokeny trafiają na licencję, a Ty dostajesz e-mail; program pokazuje je u góry.",
      "tk.key": "Twój klucz licencji", "tk.payer": "Twoja nazwa w Buy Me a Coffee", "tk.email": "Twój e-mail", "tk.qty": "Ile tokenów kupiłeś?",
      "tk.send": "Wyślij zgłoszenie tokenów", "tk.okTitle": "Zgłoszenie przyjęte", "tk.okText": "Gdy płatność się zgodzi, tokeny zostaną dodane do licencji i dostaniesz e-mail.",
      "err.KEY_NOT_FOUND": "Nie znaleziono tego klucza licencji.", "err.NOT_ULTIMATE": "Dodatkowe tokeny są tylko dla członków Ultimate.",
      "err.SUB_EXPIRED": "Członkostwo nie jest aktywne; najpierw odnów Ultimate.", "err.BAD_QTY": "Podaj liczbę tokenów."},
    ar: {"tk.no": "رموز إضافية", "tk.title": "رموز CaptureUV إضافية", "tk.per": "/ رمز",
      "tk.lead": "لا تكفيك رموز الشهر الخمسة؟ اشترِ رموزًا إضافية دون الانتقال إلى الاشتراك السنوي. لأعضاء Ultimate النشطين فقط؛ تُضاف إلى ترخيصك وتبقى حتى تستخدمها.",
      "tk.buy": "اشترِ الرموز عبر Buy Me a Coffee", "tk.plansLink": "رموز CaptureUV إضافية: 5 € للرمز (لأعضاء Ultimate النشطين) ←",
      "tk.s1t": "اشترِ الرموز", "tk.s1p": "اختر عدد الرموز في صفحتنا على Buy Me a Coffee وادفع.",
      "tk.s2t": "أرسل الطلب", "tk.s2p": "اكتب مفتاح الترخيص واسمك في Buy Me a Coffee وبريدك الإلكتروني.",
      "tk.s3t": "تُضاف الرموز", "tk.s3p": "عند مطابقة الدفع تُضاف الرموز إلى ترخيصك وتصلك رسالة؛ ويعرضها البرنامج في الأعلى.",
      "tk.key": "مفتاح الترخيص", "tk.payer": "اسمك في Buy Me a Coffee", "tk.email": "بريدك الإلكتروني", "tk.qty": "كم رمزًا اشتريت؟",
      "tk.send": "أرسل طلب الرموز", "tk.okTitle": "تم استلام الطلب", "tk.okText": "عند مطابقة الدفع ستُضاف الرموز إلى ترخيصك وتصلك رسالة.",
      "err.KEY_NOT_FOUND": "لم يُعثر على مفتاح الترخيص هذا.", "err.NOT_ULTIMATE": "الرموز الإضافية لأعضاء Ultimate فقط.",
      "err.SUB_EXPIRED": "اشتراكك غير نشط؛ جدّد Ultimate أولًا.", "err.BAD_QTY": "اكتب عدد الرموز."},
  };
  Object.keys(TK).forEach(l => A(l, TK[l]));

  ["tr", "en", "es", "de", "fr", "it", "pt", "nl", "pl", "ar"].forEach(BATCH);
})();
