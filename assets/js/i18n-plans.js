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

  ["tr", "en", "es", "de", "fr", "it", "pt", "nl", "pl", "ar"].forEach(BATCH);
})();
