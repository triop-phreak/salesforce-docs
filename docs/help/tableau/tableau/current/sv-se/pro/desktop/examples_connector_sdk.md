---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 368005824c1dff2804270f4dff781385a46989674dc3e8d3930174d61805fbe3
title: Kopplingar skapade med Tableau Connector SDK
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_connector_sdk.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_connector_sdk.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 63392218def4cbbff32c2ab3f87b45c9e5be2e01142aec570083fd0fdebb98a3
description: Use and install connectors built with the Tableau Connector SDK from the Tableau Exchange.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Hoppa till huvudinnehåll](#main-content)

# Kopplingar skapade med Tableau Connector SDK

Tableau har utmärkt anslutning, som gör att du kan visualisera data var du än befinner dig.Förutom de dussintals integrerade kopplingar och ytterligare kopplingar som skapats av partners (finns på [Tableau Exchange](https://extensiongallery.tableau.com/)), erbjuder Tableau verktygen för att skapa en anpassad koppling med Tableau Connector SDK.

**Obs!** Kopplingar som skapats med Tableau Connector SDK kallas ibland för plugin-program, eftersom de ”pluggas in” till Tableau så att de kan ansluta till dina data.

## Om Tableau Connector SDK och kopplingsfiler

Du kan använda Tableau Connector SDK för att skapa och anpassa en koppling.Kopplingar som skapats av partners (vare sig de har skapats av dig eller någon annan) stöder vanligtvis de flesta funktionerna hos de inbyggda Tableau-kopplingarna.Dessa inkluderar [att definiera en datakälla](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm), [visualisera dina data](https://help.tableau.com/current/pro/desktop/sv-se/getstarted_buildmanual_ex1basic.htm), [publicera till en server](https://help.tableau.com/current/pro/desktop/sv-se/publish_overview.htm) (om servern har kopplingen), och så vidare.

Varje koppling består av en uppsättning XML- och JavaScript-filer, komprimerade till en enda komprimerad .jar-fil och med filtillägget ”.taco”.Denna TACO-fil signeras av utvecklaren med hjälp av en betrodd offentlig certifieringsmyndighet. XML- och JavaScript-filer är konfigurationsfiler som beskriver:

- Användargränssnittselement som behövs för att samla in användardata för att skapa en anslutning till en datakälla
- Eventuella dialekter eller anpassningar som behövs för anslutningen
- Så här ansluter du via ODBC- eller JDBC-drivrutinen

En koppling som har utvecklats med hjälp av Tableau Connector SDK är lämplig för anslutning till en ODBC- eller JDBC-drivrutin som gränssnitt via SQL.Den underliggande tekniken fungerar bra med relationsdatabaser.

## Stöd för partnerbyggda kontakter

Kopplingar som skapats av partners stöds inte direkt av Tableau.Men om du behöver hjälp finns det några ställen där du kan leta efter mer information.

- Vissa partnersidor på Tableau Exchange har en direktlänk till Stöd för att hjälpa dig.
- Leta efter en supportlänk eller README-fil på sidan Nedladdning av drivrutiner knuten till kopplingen.
- Kontakta skaparna av kontakten via länken Webbplats för utvecklare i Tableau Exchange.

## Skapa en egen koppling

För att skapa en egen anpassad koppling använder du verktygen och instruktionerna i [Tableau Connector](https://github.com/tableau/connector-plugin-sdk) SDK-lagringsplatsen på GitHub.

**Obs!**[Skicka in ett problem på GitHub](https://github.com/tableau/connector-plugin-sdk/issues) om du hittar ett problem med SDK eller någon av utvecklarproverna.

## Skicka en koppling till Tableau Exchange

Om du vill skicka in din koppling till Tableau Exchange följer du [stegen som beskrivs i Tableau Connector SDK](https://tableau.github.io/connector-plugin-sdk/docs/gallery-submission).

## Använd en koppling som skapats med Tableau Connector SDK

När du har skapat en koppling med Tableau Connector SDK följer du dessa steg för att använda den med Tableau:

1. Ladda ner kopplingsfilen, \[kopplingens namn\].taco.
2. Placera .taco-filen i följande katalog (standardplats):
    
    <table class="simple-table" style="width: 100%;"><colgroup><col style="width: 264px;"><col style="width: 33%;"><col></colgroup><tbody><tr><th>För <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></th><th>För Tableau Prep Builder</th><th>För Tableau Server, Tableau Prep Conductor, Tableau Prep Flow Authoring</th></tr><tr><td><ul><li>Windows - C:\Users\[Windows User]\Documents\My Tableau Repository\Connectors</li><li>macOS - /Users/[user]/Documents/My Tableau Repository/Connectors</li></ul></td><td><ul><li>Windows: C:\Användare\[Windows-användare]\Dokument\Min Tableau Prep-lagringsplats\Kopplingar</li><li>MacOS: /Användare/Dokument/Min Tableau Prep-lagringsplats/Kopplingar</li></ul></td><td><ul><li><p>Windows: C:\ProgramData\Tableau\Tableau Server\data\tabsvc\vizqlserver\Kopplingar</p></li><li><p>Windows: C:\ProgramData\Tableau\Tableau Server\data\tabsvc\flowminerva\Kopplingar</p></li><li><p>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\flowprocessor\Kopplingar</p></li><li><p>Linux: /opt/tableau/kopplingar</p></li></ul></td></tr></tbody></table>
3. Installera ODBC- eller JDBC-drivrutinen innan du ansluter.Följ instruktionerna för installation av drivrutinen från datakällan.

När du har installerat kopplingen kommer den att visas i listan över kopplingar i Tableau.

## Anslut Tableau till data

1. Starta Tableau. Under Anslut väljer du namnet på kopplingen du just installerade.För en fullständig lista över datakopplingar väljer du Mer under Till en server.
2. Ange den begärda informationen och välj sedan Logga in.
3. Vänta tills kopplingen hämtar dina data till Tableau.
4. Välj bladflik för att starta analysen.

## Om inläsningsordning för kopplingar

Om en koppling har samma klass som en koppling som redan har registrerats, kommer den nya kopplingen att avvisas.Detta innebär att först inlästa kopplingen har företräde när två kopplingar delar samma klassnamn.

Tableau läser in kopplingarna efter katalog i följande ordning:

1. Inbyggda Tableau-kopplingar
2. Kopplingar placerade i `C:\Program Files\Tableau\Connectors` (Windows) eller `/opt/tableau/connectors` (Linux)
3. Kontakter placerade i `My Tableau Repository/Connectors`
4. (Valfritt) Kopplingar i utvecklingssökvägen som anges av `-DConnectPluginsPath`

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.

- [Tableau Connector SDK](https://github.com/tableau/connector-plugin-sdk) – Hitta information och verktyg för att skapa och testa din anpassade anslutning.
- [Använda partnerbyggda kopplingar från Tableau Exchange](https://help.tableau.com/current/pro/desktop/sv-se/gallery_connectors.htm) – Hitta och installera en koppling från Tableau Exchange.