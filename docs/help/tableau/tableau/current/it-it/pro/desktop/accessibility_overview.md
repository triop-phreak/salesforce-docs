---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 731de2319d812d8e8b65505f200b8b2a31dc605f6227e2be2a24f58bb8f2f0ad
title: Creare viste dei dati accessibili
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/accessibility_overview.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/accessibility_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c0f90e7a4848717f0aaec065fdc3a6bf6aa69cd6d4f562d321f165af344fb3de
description: Requirements and features for building WCAG 2.2 AA and Section 508 accessible data views in Tableau.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Creare viste dei dati accessibili

Puoi utilizzare Tableau per creare dashboard conformi alle Linee guida per l’accessibilità dei contenuti Web (WCAG 2.2 AA). Questo risulta utile se desideri rendere che le dashboard siano il più possibile accessibili o se il tuo lavoro deve essere conforme ai requisiti della [Sezione 508 degli Stati Uniti](https://www.section508.gov/) o ad altre leggi e normative relative all’accessibilità. Questo comprende la creazione di viste accessibili agli utenti di utilità per la lettura dello schermo, tastiere braille, navigazione con la sola tastiera e così via.

## Visualizza i controlli che supportano l’accessibilità

Puoi utilizzare Tableau Desktop per creare una vista accessibile che includa elementi allineati con le Linee guida per l’accessibilità dei contenuti Web (WCAG 2.2 AA), quindi pubblicare e incorporare tale vista in una pagina Web ugualmente in linea con le norme WCAG 2.2 AA.

Il seguente esempio mostra una vista con un grafico a dispersione e include diversi elementi che migliorano l’accessibilità. Per ulteriori informazioni, vedi [Best practice per la progettazione di viste accessibili](https://help.tableau.com/current/pro/desktop/it-it/accessibility_best_practice.htm) e [Authoring delle viste per l’accessibilità](https://help.tableau.com/current/pro/desktop/it-it/accessibility_create_view.htm).

![Grafico a dispersione con didascalie degli elementi accessibili numerate da 1 a 8](/tableau/current/it-it/pro/desktop/it-it/Img/accessibility_callout1.png)  
Titolo (1), filtri singoli e multivalore (2), legende delle categorie (3), didascalie (4), schede (5), testo alternativo per le visualizzazioni (6), tavolozza per daltonici (7), finestra Visualizza dati (8).  

**Nota:** la tavolozza dei colori per daltonici aiuta a selezionare i colori che possono essere riconosciuti dagli utenti con problemi visivi. Quando assegni i colori a valori di dimensione diversa, accertati che forniscano un contrasto sufficiente e che non siano troppo vicini l’uno all’altro sulla gamma chiara-scura.

## Supporto aggiuntivo per viste accessibili

Oltre ai controlli mostrati nella figura, Tableau supporta anche le seguenti funzionalità per aiutarti a creare le viste accessibili:

- Navigazione con tastiera
- Contesto programmatico per tecnologie assistive (utilizzando i ruoli ARIA)
- Un equivalente testuale per i grafici e le visualizzazioni
- Conformità con gli standard di contrasto
- Autenticazione all’accesso a Tableau Server per viste incorporate
- Testo alternativo per le visualizzazioni (Tableau Cloud versione 23.2 e successive)

**Nota:** se utilizzi un’origine dati che richiede l’autenticazione, puoi incorporare le credenziali per l’origine dati durante la pubblicazione per impedire la visualizzazione della pagina di autenticazione e renderla più accessibile. Per informazioni su come incorporare le credenziali per l’origine di dati, vedi [Impostare le credenziali per accedere ai dati pubblicati](https://help.tableau.com/current/pro/desktop/it-it/publishing_sharing_authentication.htm), "Impostare il tipo di autenticazione", sezione Password incorporata.

## Risorse aggiuntive

Le risorse esterne seguenti possono aiutarti per la progettazione delle viste per l’accessibilità.

- [Linee guida per l’accessibilità dei contenuti Web](https://www.w3.org/WAI/standards-guidelines/wcag/glance/) (WCAG 2.2 AA)
- [Consigli e strumenti per il contrasto del colore](https://www.smashingmagazine.com/2014/10/color-contrast-tips-and-tools-for-accessibility/)
- [Analizzatore di contrasto del colore](https://www.paciellogroup.com/resources/contrastanalyser/)

**Dichiarazione di non responsabilità:** anche se facciamo ogni sforzo per garantire che i link a siti esterni siano esatti, aggiornati e pertinenti, Tableau non può assumersi la responsabilità per l’accuratezza o l’aggiornamento delle pagine di fornitori esterni. Contatta il sito esterno per informazioni sul suo contenuto.

Per informazioni, linee guida ed esempi su come creare le viste accessibili, fai riferimento agli argomenti seguenti in questa sezione.

## Altri articoli in questa sezione