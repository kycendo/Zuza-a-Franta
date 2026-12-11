# Svatební web

Statickou responzivní šablonu zobrazíte otevřením souboru `index.html` v prohlížeči. Není potřeba žádný build.

Jména, datum, čas, místo a informace pro hosty vycházejí z dodaného svatebního oznámení. Před sdílením zkontrolujte údaje a doplňte program a způsob potvrzení účasti v `index.html`. Stránka zatím neobsahuje funkční formulář pro potvrzení účasti. Barvy a vzhled lze změnit v `styles.css`.

Ukázková fotografie se načítá z Unsplash, písma z Google Fonts a vložená mapa z Google Maps, takže pro jejich zobrazení je potřeba připojení k internetu. Mapa používá vyhledávání podle názvu a nepotřebuje API klíč; před sdílením ověřte, že ukazuje správné místo. Fotku můžete nahradit vlastní.

Jemné animace při posouvání, skrývání navigace při cestě dolů a přizpůsobení výšky úvodní sekce zajišťuje `script.js`. Při posouvání nahoru se navigace znovu zobrazí. Bez JavaScriptu a při zapnuté předvolbě omezení pohybu zůstává obsah i navigace viditelná.

Na mobilu úvodní sekce počítá s maximální výškou zobrazení. Pro dotykové prohlížeče na iOS má navíc přibližnou rezervu pod plovoucí spodní lištou; její výška se může mezi verzemi prohlížeče lišit. Obsah přitom zůstává zarovnaný podle aktuálně viditelné výšky.
