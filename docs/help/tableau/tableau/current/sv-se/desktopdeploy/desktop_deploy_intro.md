---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c23e614f0fac1ec0a40c6a289439871860a199fac44bbf9dcece35e6362ef6ec
title: Innan du installerar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/desktopdeploy/desktop_deploy_intro.md
canonical_url: https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8b36365a94e03a3ac13dd0ecfe1e0bb59343ecb5be6251985623ce3add35d63a
description: Review system requirements, product keys, and ports before installing Tableau Desktop.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Public
---
[Hoppa till huvudinnehåll](#main-content)

# Innan du installerar

I denna artikel finns en översikt över informationen som du behöver känna till innan du installerar Tableau Desktop, Tableau Prep Builder, Tableau Reader eller Tableau Public för dig själv eller för andra i din organisation.

> [!IMPORTANT]
> 
> **Viktigt:** Installera inte Tableau Prep Builder och Tableau Server på samma dator.Vi rekommenderar dock att du installerar Tableau Prep Builder på samma dator som Tableau Desktop.

## Systemkrav

Du kan installera Tableau Desktop, Tableau Prep Builder, Tableau Reader eller Tableau Public på en Windows-dator eller en Mac-dator.Alla datorer där du driftsätter Tableau-produkter måste uppfylla minimisystemkraven, såsom operativsystem som stöds, minneskrav och virtuella miljöer som stöds.

Se de tekniska specifikationerna för:

- [Tableau Desktop](https://www.tableau.com/sv-se/products/techspecs#desktop)
- [Tableau Prep](https://www.tableau.com/sv-se/products/techspecs#prep)
- [Tableau Public](https://www.tableau.com/sv-se/products/techspecs#public)
- [Tableau Reader](https://www.tableau.com/sv-se/products/techspecs#reader)

### Apple Silicon-stöd

Från och med 2024.2-versionen inkluderar Tableau Desktop och Tableau Prep Builder inbyggt stöd för Apple Silicon.Läs följande Knowledge Base-artiklar innan du distribuerar installationspaketen för Tableau Desktop eller Tableau Prep Builder för Apple Silicon:

- [Native Apple Silicon support for Tableau Desktop, Prep, Reader, and Public](https://help.salesforce.com/s/articleView?id=002234045&type=1)
- [Some Database Connectors are Missing in Apple Silicon version of Tableau Desktop and Prep Builder](https://help.salesforce.com/s/articleView?id=002234044&type=1)
- [Apple Silicon (ARM) and Intel Mac Versions of Tableau Prep Builder are Unable to Run Simultaneously](https://help.salesforce.com/s/articleView?id=002234043&type=1)

**Obs!** Apple Silicon-installationsprogram för Tableau Desktop och Tableau Prep Builder har för närvarande inte stöd för offlineaktivering. Vi planerar att lägga till den här funktionen i en framtida version. Om du behöver aktivera offline använder du Intel-baserade installationsprogram.

## Produktnycklar och licenshantering

För att driftsätta Tableau Desktop eller Tableau Prep Builder måste du köpa en Creator-licens eller ha en befintlig Creator-roll på Tableau Server och Tableau Cloud.Köp en skaparlicens genom att klicka på [Köp Tableau](https://buy.tableau.com/sv-se/).

När du köper en skaparlicens aktiverar den både Tableau Desktop och Tableau Prep Builder samt inkluderar en skaparlicens för Tableau Server eller Tableau Cloud.Efter ditt köp får du ett välkomstmeddelande via e-post som innehåller den information som du behöver för att ladda ner och installera programvaran.

Om du befinner dig i en miljö med Tableau Cloud eller Tableau Server där inloggningsbaserad licenshantering finns information i [Hitta din produktnyckel](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_product_key.htm).[](https://help.tableau.com/current/server/sv-se/license_lblm.htm)

Tableau tillhandahåller olika verktyg för att hjälpa dig att spåra och hantera licensiering och användning i din organisation.Beroende på om du använder produktnycklar eller inloggningsbaserad licenshantering kommer du att vilja välja lämpligt verktyg som tillhandahålls av Tableau för att hjälpa dig att spåra och hantera licensiering.Mer information om att hantera licenser finns i [Hantera Tableau Desktop-licensanvändning](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_reporting_admin.htm).

Om du är student eller lärare kan du begära en gratis ettårig licens.Mer information finns på sidan [Akademiska program](https://www.tableau.com/sv-se/academic).

Tableau Reader, Tableau Desktop Free Edition och Tableau Desktop Public Edition är kostnadsfria och kräver ingen licens.

## Portar och internetuppkoppling

Tableau Desktop, Tableau Reader, Tableau Desktop Public Edition och Tableau Prep Builder har utformats för att fungera med internetuppkoppling och använder vanliga portar (80 och 443).Exempelvis kräver Tableau Desktop tillgång till internet för att läsa in kartvyer, för att läsa in webbsidor i instrumentpaneler och för att behandla licensförfrågningar.

Om Tableau inte har direktåtkomst till internet måste du se till att det finns åtkomst till de nödvändiga domänerna och att brandväggsinställningarna på den datorn såväl som i organisationens nätverk har konfigurerats för att tillåta denna internetåtkomst.Din nätverksadministratör kan behöva konfigurera brandväggs- och proxyinställningar.

Om licensieringsdomänen blockeras uppmanas du av licensaktiveringsprocessen att använda dig av offlineaktivering, vilket kräver åtkomst till internet med en annan dator.Om Tableau Desktop aktiverades offline kräver uppgradingsprocessen en uppdaterad produktnyckel.Mer information finns i avsnittet ”Aktivera Tableau Desktop offline (om så krävs)” i [Installera från användargränssnittet](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_download_and_install.htm).

Mer information finns i [Nödvändiga adresser, proxyer och portar](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_proxy.htm).

## Proxymiljöer

Tableau Prep Builder stöder inte proxyer med genomströmning eller manuell proxyautentisering.Se [Stöd för proxymiljö](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_proxy.htm#proxy).

## Antal installerade versioner

Flera versioner av Tableau Desktop och Tableau Prep Builder kan installeras sida vid sida.

De installerade objekten som delas av varje version, som filtypsåtgärder, registerposter och så vidare, är inte versionsspecifika, så de tilldelas den senaste versionen av produkten som installerades.

Du kan endast installera en version av Tableau Public åt gången.

### Felsöka installation av Tableau Desktop Free Edition

Om du försöker installera Tableau Desktop Free Edition på en dator som tidigare haft en licensierad version med inloggningsbaserad licenshantering (LBLM) installerad, så kanske inget alternativ för att installera Free Edition visas.I så fall måste du inaktivera LBLM på din dator innan du installerar Tableau Desktop Free Edition.

## SSL-konfiguration

Tableau Desktop och Prep Builder kräver en kedjefil för att kunna ansluta till en SSL-aktiverad Tableau Server.För att ansluta till en server som använder SSL måste du se till att det nödvändiga rotcertifikatet är installerat på datorn där Tableau Desktop och Prep Builder är installerade.

Mer information finns i [Konfigurera SSL](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_ssl.htm).

## Databasdrivrutiner

> [!IMPORTANT]
> 
> **Viktigt:**Tableau Prep Builder finns endast i 64-bitarsversion.Om du redan har 32-bitars drivrutiner installerade måste du installera 64-bitarsversionen av dessa drivrutiner för att ansluta till dina data med Tableau Prep Builder.

Tableau använder anslutningar för att ansluta till olika databaser, och vissa anslutningar kräver drivrutiner för att kommunicera med dessa databaser.När det gäller drivrutiner är det enklaste sättet att installera Tableau och sedan försöka ansluta till data.

Tableau informerar dig första gången du försöker ansluta genom att visa en dialogruta som denna:

![En avisering om att användaren måste ladda ner en drivrutin för att använda kopplingen.](/tableau/current/sv-se/desktopdeploy/sv-se/Img/NeedDriver.PNG)

Om detta fel visas klickar du på knappen Ladda ner drivrutin för att gå till sidan [Ladda ner drivrutin](http://www.tableau.com/sv-se/support/drivers) på Tableau webbplatsen.Följ anvisningarna för din anslutning för att få drivrutinen du behöver.

Tableau Prep Builder kräver en specifik drivrutin för att ansluta till en Oracle-databas.Gå till sidan för [nedladdning av drivrutiner](https://www.tableau.com/sv-se/support/drivers#oracle) och leta upp rätt drivrutin för **Tableau Prep Builder:_<version>_** längst ner på sidan. Ladda ner den och installera den sedan.

Mer information om de olika anslutningarna som stöder Tableau Desktop finns i [Exempel på anslutningar](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#exampleconnections_overview.htm) i hjälpen.

## Kompatibilitet

Du kan stöta på filkompatibilitetsproblem när du försöker dela filer mellan olika versioner av Tableau Desktop och mellan Tableau Desktop och Tableau Server samt Tableau Cloud.Se till att den version av Tableau Desktop som du installerar och efterföljande uppdateringar är kompatibla med den version av Tableau Server som används.Du kan till exempel inte publicera till Tableau Server från Tableau Desktop om du använder en Tableau Desktop\-version som är nyare än Tableau Server-versionen.

Mer information finns i [Kompatibilitet för Tableau-versioner](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_version_compat_top.htm).

## Uppdateringshantering (endast Tableau Desktop)

Som standard installerar Tableau Desktop punktutgåvor (underhåll) när de blir tillgängliga.

Om du vill ha mer kontroll över vilken version av Tableau Desktop som är installerad för användare, kan du stänga av produktuppdateringsfunktionen för dina användare.Du kan också styra vilken version av Tableau Desktop dina användare kan uppdatera till.

Du kan stänga av produktuppdateringar för varje Tableau Desktop under installationsprocessen från anpassningssidan på installationsprogrammet (Windows) eller genom att inkludera ett kommandoradsalternativ.Detta stänger också av funktionen Kontrollera produktuppdateringar, som gör det möjligt för användare att kontrollera och installera de senaste Tableau Desktop\-underhållsuppdateringarna till sin dator när som helst.Om Tableau Desktop redan är installerat kan du driftsätta en registeruppdatering (eller .plist för Mac) till befintliga Tableau Desktop\-klienter för att hantera uppdateringar.

Mer information om hur du kontrollerar produktuppdateringar för dina användare finns i [Kontrollera produktuppdateringar för Tableau Desktop](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_product_updates_admin.htm).

## Hantering av filåterställning

I händelse av en krasch, skapar och sparar Tableau Desktop och Tableau Prep Builder automatiskt en återställd version av ditt pågående arbete.

Tableau Desktop sparar automatiskt din användares arbetsböcker med några minuters mellanrum. och sparar den återställda versionen av arbetsboken på samma plats som originalfilen eller i användarens mapp Min Tableau-lagringsplats/arbetsböckerna som en Tableau arbetsbokåterställning (.twbr) -fil.Nya arbetsböcker sparas med namnet ”Bok1” följt av ett numeriskt ID.

Tableau Prep Builder (version 2020.3.3 och senare) sparar automatiskt din flödesfil varje gång den ändras.I händelse av en krasch eller oväntad avstängning lagras den återställda versionen av filen i användarens mapp Min Tableau Prep-lagringsplats/återställda flöden med samma namn, som en Tableau flödesåterställningsfil (.tflr).Nya flöden sparas med namnet ”Flöde1”.

Filåterställningsfunktionen är aktiverad som standard.Användare av Tableau Desktop kan aktivera och inaktivera det här alternativet från menyn Hjälp under Inställningar och prestanda > Aktivera automatisk sparning.Om du vill inaktivera den här funktionen under installationen kan du ändra inställningen för egenskapen `AUTOSAVE`.I så fall kommer menyalternativet Aktivera automatisk sparning inte att vara tillgängligt för användaren.

Användare av Tableau Prep Builder kan inte stänga av och slå på den här funktionen.Istället kan administratörer inaktivera funktionen under installationen genom att ändra inställningen för egenskapen `AUTOSAVE`.

Den här funktionen kan också stängas av för Tableau Desktop och Tableau Prep Builder av en administratör efter installation.Mer information finns i [Stäng av filåterställning](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_setting_changes.htm#autosave_off).

## Andra artiklar i det här avsnittet