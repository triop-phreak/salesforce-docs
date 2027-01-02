---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ec3dcb00ec13459f926edd8a97ae1292da79b7df0e85405deecfac6768a20235
title: Använda tillägg för arbetsytor
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/tableau-studio-workspace-extensions.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/tableau-studio-workspace-extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5619be31614ec1d306543c26fdc466059ce1eafb5bccfea6da55531953e7d816
description: Tillägg för arbetsytor fungerar på arbetsytenivå i stället för i enskilda arbetsböcker och ger dig möjlighet att anpassa Tableau Studio genom att lägga till program i sidopanelen
---
[Hoppa till huvudinnehåll](#main-content)

# Använda tillägg för arbetsytor

Tillägg för arbetsytor fungerar på arbetsytenivå i stället för i enskilda arbetsböcker och ger dig möjlighet att anpassa Tableau Studio genom att lägga till program i sidopanelen.

Till skillnad från tillägg för instrumentpaneler och visualiseringar, som tillämpas på enskilda instrumenpaneler eller arbetsblad, kan du med tillägg för arbetsytor ansluta externa verktyg till ditt arbetsflöde och lägga till anpassade redigeringsfunktioner.

## Lägga till tillägg för arbetsytor

Tillägg för arbetsytor kan importeras som en samling tillägg eller DataApp-resurser som delas av andra Tableau-användare som en Tableau-paketfil, eller så kan de läggas till individuellt i Min Tableau-lagringsplats i mappen Tillägg.

### Ett fristående tillägg för arbetsyta

1. Ladda ner tilläggets .trex-fil till mappen Tillägg i Min Tableau-lagringsplats.
2. I Tableau Studio väljer du Tillägg och sedan Lägg till tillägg för arbetsyta.
3. Navigera till mappen för din Tableau-lagringsplats, markera tillägget och tryck sedan på Öppna.

Tillägget läses in på arbetsytan och en ikon visas i verktygsfältet.

### Ett tillägg för arbetsyta som en del av ett paket

I paket kan du samla webbinnehåll tillsammans med DataApps och tillägg – såsom tillägg för arbetsytor, visualiseringar och instrumentpaneler – direkt i en .tpkg-fil för att förenkla delning.

1. Ladda ner paketfilen till mappen för din Tableau-lagringsplats.
2. Välj Arkiv och sedan Importera paket i Tableau Studio.
3. Gå till mappen för din Tableau-lagringsplats, välj paketet och tryck sedan på Öppna.

Paketet läses in på din arbetsyta och en ikon visas i verktygsfältet.

## Hantera tillägg för arbetsytor

Du kan när som helst ta bort eller inaktivera dina tillägg för arbetsytor.

1. Välj Tillägg och sedan Hantera arbetsytetillägg i Tableau Studio .
2. Leta upp tillägget för arbetsyta i dialogrutan som öppnas.
3. Om du vill inaktivera tillägget ställer du knappen aktiverad på av och trycker sedan på OK.
4. Om du vill ta bort tillägget väljer du papperskorgsikonen till höger om tillägget.
5. Tryck på Ja i bekräftelserutan som visas för att bekräfta borttagningen.

**Obs!** Om du tar bort ett tillägg från arbetsytan raderas inte .trex- eller .tpgk-filerna som finns lagrade på Tableau-lagringsplatsen.Vi rekommenderar att du håller arbetsytan organiserad genom att regelbundet granska och rensa filerna i den här mappen.