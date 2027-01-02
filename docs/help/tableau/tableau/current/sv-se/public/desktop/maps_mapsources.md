---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: af2fd7c4cdedc68e8b8fe7f1416c7742b3e6229ac8f53db5aa4e7b9563c49e41
title: Välja bakgrundskartor
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/maps_mapsources.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/maps_mapsources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fbc1e82c560549928948f42c96547d144e3efd7c7cfe5fbc48fcd3c5e190fc7d
description: Select and change the background map for your map views in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Välja bakgrundskartor

Tableau levereras med en uppsättning bakgrundskartor installerade som du kan använda för att skapa kartvyer.

Som standard visas Tableau-kartor med ett ljust bakgrundslager som tillhandahålls av Mapbox-kartor.

De åtta bakgrundskartorna som följer med Tableau beskrivs i denna tabell.

| Bakgrundskarta | Beskrivning |
| --- | --- |
| Ljus | En subtil karta som lägger tonvikten på markeringarna samtidigt som den ger geografiska sammanhang. Alla områden utan data visas i vitt eller ljusgrått. |
| Normal | En allmän karta som liknar den ljusa. Landområden utan data visas i vitt eller ljusgrått, och vattendrag visas i ljusblått. |
| Mörk | En subtil karta som lägger tonvikten på markeringar samtidigt som den ger geografiska sammanhang. Den ljusa kartans invers; områden utan data visas i svart eller mörkgrått. |
| Gator | En allmän karta som inkluderar större väg- och transportnät. |
| Utomhus | En allmän karta som inkluderar terräng och natur, inklusive vattendrag och parker. |
| Satellit | En stiliserad karta med globala satellitbilder. |
| Offline | En karta som du kan använda när du inte är ansluten till internet. Den här bakgrundskartan sparar bilderna som utgör kartan i ett cacheminne på din dator för förbättrad prestanda och offlineåtkomst. Se avsnittet för offlinekartor för mer information. |
| Inget | En visualisering som visar data mellan latitud och longitud på en annan typ än en karta. |

## Ändra bakgrundskartan:

I Tableau väljer du Karta \> Bakgrundskartor och sedan den bakgrundskarta du vill använda.

## Ändra din standardbakgrundskarta i Tableau Desktop (funktion inaktuell)

> [!WARNING]
> 
> **Obs!** Att ändra din standardbakgrundskarta är en äldre funktion som bara fungerar med WMS-kartor på Tableau Desktop. Vi rekommenderar inte att du använder den här funktionen.

Du kan välja att ställa in din standardbakgrundskarta till en webbkartstjänst (WMS) eller offlinekarta. För att lära dig mer om hur du använder en WMS-karta, se [Använda WMS-servrar (Web Map Service).](https://help.tableau.com/current/pro/desktop/sv-se/maps_mapsources_wms.htm).

Så anger du en bakgrundskarta som standard:

1. I Tableau Desktop väljer du Karta > Bakgrundskartor > Lägg till WMP-karta… eller Offline.
2. Välj Karta > Bakgrundskartor > Ange som standard för att ange den valda bakgrundskartan som standard.

Bakgrundskartan sparas automatiskt som en Tableau-kartkälla (.tmsd) och placeras i kartkällans mapp i din Min Tableau-

lagringsplats. Den är nu standardbakgrundskartan för alla nya arbetsblad.

## Använda offlinebakgrundskartan

Du kan skapa och inspektera data i en kartvy offline med offlinebakgrundskartan som följer med Tableau Desktop.

**Så använder du offlinebakgrundskartan:**

- Välj Karta > Bakgrundskartor > Offline i Tableau

**Obs!** Offlinebakgrundskartan använder kartbilder som finns sparade lagrade på din dator. Du kan hitta dessa bilder på följande platser:

- På Windows: `C:\Program Files\Tableau\<Tableau Version>\Local\Maps`
- På Mac: `//Applications/<Tableau Version>.app/Contents/install/local/maps`

Det finns dock flera åtgärder som kräver att Tableau hämtar en kartbild som kanske inte finns sparad. Om den nya kartbilden inte finns sparad på din dator kan du inte ladda den förrän du återansluter till onlinekartan som följer med Tableau.

Du kan behöva återansluta till onlinekartan för att göra ett eller flera av följande:

- Slå på eller stänga av lager – om du vill aktivera ett lager som inte är lagrat i cacheminnet måste Tableau ansluta för att hämta nödvändig information.
- Zooma in eller ut – att zooma in eller ut på en karta kräver olika kartbilder. Om bilderna på den angivna zoomnivån inte finns i cacheminnet måste Tableau hämta de uppdaterade kartorna.
- Panorera – att panorera kräver ibland nya kartbilder. Om du arbetar offline och inte har de nödvändiga kartbilderna och förklaringarna sparade i cacheminnet laddas inte de nya bilderna och förklaringarna.

**Så återansluter du till Tableau-kartan:**

- Välj Karta > Bakgrundskartor > Tableau i Tableau Desktop

Obs! Om du ställer in en karta till att vara offline och sedan publicerar arbetsboken fortsätter den publicerade arbetsboken att använda kartor sparade offline. Detta med alla funktioner och begränsningar för offlinekartor som angetts tidigare.