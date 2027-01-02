---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: daeb0eab9d96a50fd0c1dd52dcd41fadde4e10875e21934a364fd01c74d765a7
title: Navigera administrationsområdena i webbmiljön
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/navigate_admin_settings.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/navigate_admin_settings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 529cecc643dce5d036589dcc3d020fa266ef2b8fd17d978bab124cd9a3d381dd
description: Navigate the admin areas of the Tableau web environment based on your role.
---
[Hoppa till huvudinnehåll](#main-content)

# Navigera administrationsområdena i webbmiljön

Som administratör på Tableau Server eller Tableau Cloud kan du komma åt administratörsinställningar som inte är tillgängliga för andra användare, för att konfigurera platser, användare, projekt och för att göra andra innehållsrelaterade uppgifter.

Inställningarna i den här artikeln hänvisar till webbmiljön Tableau. Tableau Server-administratörer med lämpliga inloggningsuppgifter kan också ändra serverinställningar som processor, cachelagring, autentisering, distribuerad driftsättning och relaterade konfigurationer med TSM-webbmiljön. Mer information finns i [Logga in på webbgränssnittet för Tableau Services Manager](https://help.tableau.com/current/server-linux/sv-se/sign_in_tsm.htm).

Om du letar efter inställningar för hantering av publicerat innehåll, se [Navigera Tableau på webben](https://help.tableau.com/current/pro/desktop/sv-se/navigating.htm) och [Hantera webbinnehåll](https://help.tableau.com/current/pro/desktop/sv-se/qs_content_page.htm) i Tableau användarhjälp.

## Åtkomst baserat på platsroll och antal platser

Menyerna du får när du loggar in på Tableau Server eller Tableau Cloud beror på följande villkor:

- Om du är plats- eller serveradministratör.
    
    Platsadministratörsåtkomst är tillgänglig på Tableau Cloud och Tableau Server. Serveradministratörsåtkomst finns endast på Tableau Server.
- Om du har tillgång till endast en plats eller till flera platser.

### Serveradministratör

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>På en <strong>server</strong> för en enda plats visas inte platsväljaren och alla andra menyer är desamma.</p></td><td><p><img src="https://help.tableau.com/current/server-linux/sv-se/Img/gs_ms_serveradmin_default.png" alt=""></p></td></tr><tr><td><p>I en miljö med <strong>flera platser</strong> gör menyerna till vänster det möjligt att ändra en specifik plats eller alla platser och att konfigurera användare, grupper, scheman, uppgifter och serverinställningar.</p><p>Om du vill komma åt platsadministratörsinställningar som påverkar alla platser öppnar du platsmenyn genom att klicka på pilen bredvid det aktuella platsnamnet och sedan välja <span class="uicontrol">Hantera alla platser</span>.</p><p>Flikarna <span class="uicontrol">Innehåll</span> och <span class="uicontrol">Gruppering</span> försvinner och texten i platsmenyn ändras till <span class="uicontrol">Alla platser</span> så att du vet att du hanterar inställningar för hela servern. Alternativ som <span class="uicontrol">Serverstatus</span> återspeglar vyn för hela servern.</p><p>Om du vill återgå till platsadministrationsmenyerna väljer du <span class="uicontrol">Alla platser</span>och väljer den plats du vill hantera.</p></td><td><p><img src="https://help.tableau.com/current/server-linux/sv-se/Img/gs_ms_serveradmin_site.png" alt="Menyn för en server för en enda plats, utan platsväljare."> <img src="https://help.tableau.com/current/server-linux/sv-se/Img/gs_ms_srvadmin_manage.png" alt="Platsmenyn som visar det valda alternativet Hantera alla platser."> <img alt="" src="https://help.tableau.com/current/server-linux/sv-se/Img/gs_ms_serveradmin_allsites.png"></p></td></tr></tbody></table>

### Platsadministratör

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>Om du är platsadministratör för Tableau Cloud eller Tableau Server, och du har tillgång till flera platser, får du menyer för att välja vilken plats som ska hanteras, och för att hantera platsens innehåll, användare, grupper, scheman och uppgifter, och för att övervaka dess status.</p><p>Platsväljaren visar namnet på den aktuella platsen. Om du vill gå till en annan plats väljer du platsmenyn och sedan platsnamnet.</p><p>Om du bara har tillgång till en plats visas inte platsväljaren, men alla andra menyer är desamma.</p></td><td><img src="https://help.tableau.com/current/server-linux/sv-se/Img/gs_ms_siteadmin_contentpage.png" alt="Menyn för flera platser med platsväljare för tillgängliga platser."></td></tr></tbody></table>

## Serveradministratörsuppgifter

Serveradministratörer (endast tillgängligt med Tableau Server Enterprise) kan göra följande:

- Övervaka serverstatus och aktivitet.
- Generera loggfiler.
- Lägga till platser och redigera platsinställningar. Endast serveradministratörer kan lägga till platser på servern.
- Lägga till användare på servern och tilldela användare till platser.
- Lägga till och hantera platsgrupper.
- Lägg till eller ta bort användare från [identitetspooler](https://help.tableau.com/current/server-linux/sv-se/identity_pools.htm).

För att hantera inställningar endast för en specifik plats måste du först navigera till platsen. Inom varje plats kan du göra följande:

- Administrera innehåll: Skapa projekt, flytta innehåll från ett projekt till ett annat, tilldela behörigheter, ändra ägarskap för en innehållsresurs osv.
- Hantera scheman för extraktuppdateringar och prenumerationer.
- Övervaka platsaktivitet och registrera mätvärden för arbetsbokprestanda.
- Hantera lagringsutrymmesgränser för innehåll som publiceras av användare.
- Tillåta webbredigering.
- Aktivera granskningshistorik.
- Tillåta platsadministratörer att lägga till och ta bort användare.
- Ange det maximala antalet licenser som platsen kan förbruka för varje licenstyp (Creator, Explorer, Viewer).
- Tillåta användare att prenumerera på arbetsböcker och vyer, och tillåta innehållsägare att prenumerera på andras arbetsböcker och vyer.
- Aktivera ögonblicksbilder offline för favoriter (endast iOS).

## Platsadministratörsuppgifter

En platsadministratör på Tableau Cloud eller Tableau Server kan utföra följande uppgifter:

- Administrera innehåll: Skapa projekt, flytta innehåll från ett projekt till ett annat, tilldela behörigheter, ändra ägarskap för en innehållsresurs osv.
- Visa, hantera och köra scheman manuellt för extraktuppdateringar och prenumerationer.
- Lägga till och hantera platsanvändare (om platsadministratören tillåter det, se [Referens för platsinställningar](https://help.tableau.com/current/server-linux/sv-se/sites_add.htm)).
- Lägga till och hantera platsgrupper.
- Övervaka platsaktivitet.