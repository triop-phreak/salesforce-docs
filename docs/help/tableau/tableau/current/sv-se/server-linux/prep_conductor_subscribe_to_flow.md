---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fd07731d2097ba52bd6061504096bba5a2b39d250b204b699e67384bd6f4c4e7
title: Meddela användare om slutförda flödeskörningar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/prep_conductor_subscribe_to_flow.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/prep_conductor_subscribe_to_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4c0d783477b89ade2741589eb280fba48c846ff5bf2bf98962d0d8a1731b5037
description: Configure email notifications for successful flow runs and subscriptions.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Hoppa till huvudinnehåll](#main-content)

# Meddela användare om slutförda flödeskörningar

_Stöds i Tableau Prep Builder version 2021.4.1 och senare och från och med version 2021.4 av Tableau Server och Tableau Cloud. Data Management krävs för att använda den här funktionen._

Flödesägare kan prenumerera på e-postaviseringar för sig själva, enskilda användare och grupper för att få information om schemalagda uppgifter för slutförda flödeskörningar. E-postaviseringen innehåller länkar till data inom Tableau-miljön och i Tableau Server, och du kan välja att inkludera information om flödeskörningen i bifogade Excel- och CSV-filer.

Flödesprenumerationer läggs till de aktiviteter som är schemalagda för flödena. Det går att lägga till flödesprenumertioner när du skapar en ny flödesuppgift eller i en befintlig flödesuppgift. E-postaviseringar skickas när den schemalagda uppgiften har slutförts.

## Konfigurera platsinställningar för flödesprenumerationer

Som standard är platsinställningen Flödesprenumerationer för att skicka och ta emot e-postaviseringar aktiverad.

![Platsinställningen Flödesprenumeration med kryssrutan för att skicka och ta emot e-postmeddelanden markerad.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_conductor_subscribe_site.png)

- Med alternativet Låt användare skicka eller ta emot e-postmeddelanden som innehåller flödesutdata kan flödesägaren emot och prenumerera på meddelanden om slutförda flödeskörningar. Från e-postaviseringen kan användarna komma åt hela datakällan eller se flödesinformationen i Tableau.
- Endast Tableau Server (rekommenderas inte): Med alternativet Bifoga .csv- och .xlsx-flödesutdatafiler kan flödesägaren bifoga filer i e-postaviseringar. E-postmottagarna måste läggas till i Tableau Server, men filerna innehåller datakällan och kan exponeras utanför Tableau-systemet. Det här alternativet är endast tillgängligt för lokala miljöer.

## Publicera flödet

Publicera flödesutdata som antingen en fil, en databastabell eller en datakälla. Tänk på följande när du sparar flödet:

- (Endast lokalt) När du publicerar kan du spara utdata som en fil eller som en databastabell och välja att bifoga antingen en .csv- eller .xlsx-fil i e-postaviseringen.
- När du publicerar och sparar utdata som en publicerad datakälla ger e-postaviseringen en länk till flödet i Tableau. Filer kan inte bifogas i e-postaviseringen.
- När du väljer att spara som filutdata måste du använda en nätverksresurs, och ut- och indataplatsen måste inkluderas i en godkännandelista. Mer information finns i [Steg 4: Godkännandelista med in- och utdataplatser](https://help.tableau.com/current/server/sv-se/prep_conductor_configure_network_shares.htm).
- Flödesprenumerationer stöds i Windows och Linux. Följande begränsningar gäller för flödesprenumerationer på Linux:
    
    - Filutdata måste matas ut till en Windows-server.
    - För flöden som matas ut till en fil använder du UNC-format för sökvägen: \\\\server\\sökväg\\filnamn. Använd inte en lokal enhetsbeteckning.
    - Den anslutna sökvägen måste vara med i godkännandelistan.
- När du bifogar filer till ett e-postmeddelande är filgränsen cirka 25 MB för Tableau Cloud. När du använder en lokal Tableau Server konfigurerar du storleken på bifogade filer.

## Lägga till flödesprenumeration

1. Som ägare av flödet kan du välja ett flöde publicerat på Tableau Server eller Tableau Cloud för att lägga till prenumerationer för e-postaviseringar.
2. Du kan lägga till prenumerationer i en ny eller befintlig uppgift:
    - Om du lägger till en prenumeration i en ny uppgift:
        1. Klicka på Schemalagda uppgifter > Ny uppgift.
        2. I dialogrutan Ny aktivitet väljer du ett schema för att köra flödet från listrutan Välj ett schema.
        3. Aktivera Skicka e-post när det är klart

- Om du lägger till en prenumeration på en befintlig uppgift:
    1. Klicka på Prenumerationer > Prenumerera.
    2. I dialogrutan Lägg till flödesprenumeration väljer du ett schema från listrutan Frekvens.

4. I fältet Skicka till börjar du skriva in namnet på användaren eller gruppen så fylls fältet i automatiskt. Välj de användare och grupper som du vill skicka en avisering till.
    
    Användare och grupper måste läggas till i Tableau-miljön av administratören.
5. (Valfritt) För att inkluderas i aviseringen markerar du rutan Skicka till mig.
6. (Valfritt) I fältet Ämne kan du anpassa standardämnesraden för e-postaviseringar om flödeskörning.
7. (Valfritt) Lägg till information om flödeskörningen i textrutan E-postmeddelande.
8. Klicka på Inkludera utdata och välj den typ av utdata som du vill inkludera i e-postmeddelandet.

- Om du har publicerat flödet som utdata från en fil eller databastabell kan du i Tableau Server välja att bifoga .csv- eller .xlsx-filer som innehåller datakällan i e-postmeddelandet. Detta rekommenderas inte eftersom data kan exponeras utanför Tableau-systemet.
![Kryssrutan för att inkludera datakällan som en bilaga när flödesutdata publiceras som en fil eller till en databastabell.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_conductor_subscribe_text_out.png)- Om du har publicerat flödet som en datakälla kan du välja att inkludera länken till datakällan. Det stöds inte att bifoga filer i e-postmeddelandet.
![Kryssrutan för att inkludera länken till datakällan när flödesutdata publiceras som en datakälla.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_conductor_subscribe_pub_data.png)

10. Om du lägger till en prenumeration i en befintlig uppgift klickar du på Prenumerera.

## Avsluta en flödesprenumeration

För att avsluta prenumerationen på e-postaviseringar gör du följande.

1. Klicka på Avsluta prenumeration längst ner i ett prenumerationsmelj.
2. Som flödesägare loggar du in på Tableau Server eller Tableau Cloud. Klicka på ikonen Aviseringar högst upp på sidan.
3. Expandera menyn ... och välj sedan Ta bort avisering.

Följ dessa steg för att avsluta och ta bort prenumerationen som flödesägare.

1. Klicka på Prenumerationer.
2. Öppna det publicerade flödet i Tableau Server eller Tableau Cloud.
3. I listan över flödesprenumerationer klickar du i urvalsrutan för det flöde som du vill avsluta prenumerationen på.
4. Välj Åtgärder \> Avsluta prenumeration.

![Menyn Åtgärder på fliken Prenumerationer, som visar alternativet Avsluta prenumeration.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_conductor_subscribe_unsbscribe.png)

## Visa prenumerationer

Du kan se dina aktuella flödesprenumerationer i Tableau Server eller Tableau Cloud.

- På fliken Prenumerationer på sidan Översikt kan du se listan över aktuella prenumerationer.
- På fliken Prenumerationer på sidan Aktiviteter kan du se listan över prenumerationer och prenumerationer på arbetsböcker.

## Återuppta avbrutna flödesprenumerationer

Ibland misslyckas prenumerationer på grund av ett problem med flödet. Om en prenumeration misslyckas mer än fem gånger får du en e-postavisering om att din schemalagda flödesuppgift har avbrutits.

På sidan Flödesöversikt kan du se när en schemalagd flödesuppgift misslyckas.

![Sidan Flödesöversikt med information om en flödeskörning, inklusive utmatningssteg, utdatanamn, status, schema och fel.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_conductor_subscribe_overview.png)

Det finns några sätt att återuppta en avbruten flödesuppgift. Om du är flödesägare:

- I området Mitt innehåll på Tableaus webbsidor visas en ikon i kolumnen Senaste uppdatering som indikerar att prenumerationen har inaktiverats. Välj … > Återuppta schemalagda uppgifter för att återuppta.
    
    ![Menyalternativen för att återuppta en avbruten flödesuppgift, med alternativet Återuppta schemalagda uppgifter markerat.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_conductor_subscription_resume.png)
- På sidan Schemalagda uppgifter visas en ikon i kolumnen Senast uppdaterade för att indikera att prenumerationen har avbrutits. Markera flödet och klicka sedan på Åtgärder \> Återuppta.![Menyn Åtgärder på fliken Schemalagda uppgifter, som visar alternativet Fortsätt.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_conductor_subscribe_resume_task.png)

## Få åtkomst till flödesdata från en e-postavisering

Beroende på hur flödesaviseringen konfigurerades kan du komma åt datakällan och de bifogade filerna från e-postaviseringen.

- Klicka på Visa flöde för att öppna flödet i Tableau Server eller Tableau Cloud.
- Klicka på den bifogade filen för att visa flödesdata.

![Ett e-postmeddelande som bekräftar att ett flöde har genomförts. E-postmeddelandet innehåller information om flödet, dess datakälla och avsändaren.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_conductor_subscribe_email.png)

### Vem kan göra detta?

- Flödesägare kan skapa prenumerationer på flödesaviseringar för flöden de äger.
- För att få aviseringar måste användare och grupper läggas till i Tableau-miljön av administratören.

Mer information finns i följande artiklar:

- Windows: [Ställa in användares platsroller](https://help.tableau.com/current/server/sv-se/users_site_roles.htm) och [Innehållsbehörigheter och ägarskap](https://help.tableau.com/current/server/sv-se/permissions.htm)
- Linux: [Ställa in användares platsroller](https://help.tableau.com/current/server-linux/sv-se/users_site_roles.htm) och [Innehållsbehörigheter och ägarskap](https://help.tableau.com/current/server-linux/sv-se/permissions.htm)