---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b7560b3dcf726b3e9bdd5c10af45d60740ebe51a38f545ed24ee0c765219285e
title: Bridge-extrakt
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/adminview_bridge_extract.md
canonical_url: https://help.tableau.com/current/online/sv-se/adminview_bridge_extract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c211f1f261153692dee96472255df1d5be9207a653e30b3569cd650fd1f640d6
description: Use the Bridge Extracts view to monitor 30 days of extract refresh activity by Tableau Bridge clients.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Bridge-extrakt

Administratörsvyn för Bridge-extrakt registrerar de senaste 30 dagarnas uppdateringsaktivitet av Tableau Bridge.

![Ett linjediagram som visar extraktuppdateringar över tid, tillsammans med ett annat diagram som visar antalet extraktfel efter orsak.](/tableau/current/sv-se/online/sv-se/Img/adminview_bridge_extracts.png)

Den här inbyggda administratörsvyn kan hjälpa till att svara på följande frågor som platsadministratören kan ha om uppdateringar som utförs av en eller alla Bridge-klienter som är registrerade på platsen:

- **Felfrekvens:** Hur ofta lyckas och misslyckas uppdateringar? Varför misslyckas uppdateringarna?
- **Gjorda förfrågningar:** Hur många uppdateringar är schemalagda?
- **Förfluten tid:** Hur lång tid tar uppdateringar?
- **Mättnad:** Hur upptagen är varje klient?

Du kan filtrera vyn efter klientnamn, när extraktdatakällan skapades, extraktdatakällans namn och uppdateringens varaktighet.

### Observationer om den här vyn

- Se till att du har en Bridge-klient kopplad till platsen om du inte ser några data i administratörsvyn. Alternativt kan du ändra värdet för filtret ”Extrakt skapat” i det övre högra hörnet av vyn.
- Om du inte ser de varaktighetsbaserade data du förväntar dig i vyn kan du rensa ”Genomsnittlig varaktighet på uppdatering (sekunder)” genom att klicka på ikonen Visa alla värden (![En filterikon med ett rött X.](/tableau/current/sv-se/online/sv-se/Img/adminview_show_all_values.png)).
- Hovra muspekaren över varje stapel i tabellen ”Vanliga extraktuppdateringsfel” för att se felet och felinformation. Om det finns mer än en datakälla kopplad till felet visas istället en asterisk (\*).
- I vissa fall kan uppgifter i vyn _Bridge-uppgifter för extrakt_ saknas eller vara ofullständiga. Detta beror på att vyn inte inkluderar vissa jobb, till exempel avbrutna eller misslyckade jobb. Använd _Bakgrundsuppgifter för extrakt_ för att se extraktspecifika uppgifter.