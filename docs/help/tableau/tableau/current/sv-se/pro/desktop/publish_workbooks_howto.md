---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 33c4e57f9a2769b82fecbdb13e135e6763a725480c4f425fd3b22692ccb9da96
title: Publicera en arbetsbok
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/publish_workbooks_howto.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/publish_workbooks_howto.htm
source_site: help.tableau.com
content_type: documentation
content_hash: be0843c0fd26567d5e06f4cdd635e521761fb740a4a6bb7a0ae91d51799fce52
description: Comprehensive steps and options for publishing a workbook to Tableau.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Omfattande steg för att publicera en arbetsbok

1. Öppna den arbetsbok du vill publicera i Tableau Desktop.
2. Välj **Server** > **Publicera arbetsbok**.
    
    Om alternativet Publicera arbetsbok inte visas på menyn Server kontrollerar du att det som är aktiverat är ett arbetsblad eller en instrumentpanel (inte fliken Datakälla).
    
    Logga in på en server vid behov. För Tableau Cloud anger du **https://online.tableau.com**. Mer information finns i [Logga in på Tableau Server eller Tableau Cloud från Tableau Desktop](https://help.tableau.com/current/pro/desktop/sv-se/sign_in_server.htm).
3. I dialogrutan Publicera arbetsbok markerar du projektet, anger ett namn för arbetsboken och lägger till söktaggar.
    
    Taggar hjälper användare att hitta relaterade arbetsböcker när de surfar runt på servern. Separera taggar med ett kommatecken eller mellanslag. För att lägga till en tagg som innehåller ett mellanslag skriver du in den mellan citattecken.
    
    ![](/tableau/current/sv-se/pro/desktop/sv-se/Img/publish-add-tags.png)
4. För Behörigheter ska du godkänna standardprojektinställningarna.
    
    I allmänhet hanterar en platsadministratör behörigheter på servern. Om du anser att din arbetsbok är ett undantag samarbetar du med administratören för att komma fram till den bästa lösningen. Mer information finns i [Ange behörigheter när du publicerar en datakälla eller arbetsbok](https://help.tableau.com/current/pro/desktop/sv-se/publish_workbooks_permissions_add.htm#permissions).
5. För Datakällor väljer du Redigera om du vill ändra huruvida data ska bäddas in i arbetsboken eller publiceras separat eller ändra hur användare autentiserar med datakällor.
    
    - Om du publicerar ett extrakt och vill konfigurera ett uppdateringsschema måste du välja Bädda in lösenord eller Tillåt uppdateringsåtkomst.
    - Om din arbetsbok ansluter till en Tableau-datakälla rekommenderar vi att du bäddar in lösenordet. Om du i stället väljer att fråga användarna behöver de ytterligare behörigheter för datakällan.
    
    Mer information finns i [Ange autentiseringsuppgifter för åtkomst till publicerade data](https://help.tableau.com/current/pro/desktop/sv-se/publishing_sharing_authentication.htm).
6. Konfigurera [Variabla publiceringsalternativ](#variable-options) som är tillgängliga för den här arbetsboken.
7. Klicka på Publicera.
8. (Valfritt) Ställ in ett uppdateringsschema för varje extrakt du har publicerat.
    
    Arbetsflödet för publicering guidar dig genom dessa steg. För vissa datatyper som du publicerar på Tableau Cloud startar publiceringsprocessen Tableau Bridge på din dator.
    
    Mer information finns i [Schemalägg extraktuppdatering när du publicerar en arbetsbok](https://help.tableau.com/current/pro/desktop/sv-se/publish_workbooks_schedules.htm).

## Variabla publiceringsalternativ

Följande alternativ visas när de är lämpliga för arbetsboken.

### Visa eller dölja blad

Som standard publicerar Tableau Desktop alla blad i en arbetsbok med flera blad. I avsnittet Blad i dialogrutan Publicera arbetsbok kan du ange vilka blad som ska inkluderas. Att dölja blad är användbart när du vill publicera en instrumentpanel eller berättelse utan att visa de arbetsblad som användes för att skapa den.

**Viktigt:** Att dölja blad är ingen säkerhetsåtgärd. Alla som har kapaciteten Ladda ner arbetsbok/Spara en kopia kan komma åt de dolda bladen. Andra redigeringsbehörigheter kan också ge åtkomst till dolda blad. För mer information, se [Innehållsåtkomst och ägarskap](https://help.tableau.com/current/server/sv-se/permissions.htm) i Tableau Server-hjälpen.

### Visa blad som flikar

Om du väljer flera blad att visa kan du ange hur användarna navigerar mellan dem.

- Markera kryssrutan Visa blad som flikar för att tillhandahålla flikbaserad navigering.
    
    ![](/tableau/current/sv-se/pro/desktop/sv-se/Img/pubilsh_sheets_as_tabs.png)
- Avmarkera kryssrutan för att tillåta att personer bara öppnar en vy åt gången.

Konfigurationen av bladen på flikarna påverkar tillämpliga behörigheter. När en arbetsbok visar blad som flikar tillämpas behörighetsregler på arbetsboksnivå på bladen. Om bladen inte visas som flikar gäller inga ändringar av arbetsboksbehörigheterna för de individuella bladen (vyerna). Behörigheter på visningsnivå måste anges för sig. Se fliken [Ange innehållsbehörigheter](https://help.tableau.com/current/server/sv-se/permissions.htm#set-permissions) i ämnet [Behörigheter](https://help.tableau.com/current/server/sv-se/permissions.htm) för mer information.

### Visa val

Använd Visa val för att markera en viss del av vyn när andra öppnar arbetsboken. Gör dina val i Tableau Desktop innan du startar publiceringsprocessen.

### Inkludera externa filer

I allmänhet gäller att om dina vyer innehåller information som inte finns på servern kan du använda Inkludera externa filer när du publicerar. Med det här alternativet kan du inkludera en lokal platt fil. När du markerar Inkludera externa filer paketerar Tableau in en kopia av den lokala filen (t.ex. Excel eller CSV) i arbetsboken. Det gör att andra kan se dina data, men det skapar en statisk ögonblicksbild.

Huruvida alternativet Inkludera externa filer är tillgängligt eller inte beror på om du publicerar till Tableau Server eller till Tableau Cloud.

**För Tableau Server**

Om du publicerar innehåll som refererar till data eller bilder på en mappad enhet kan du välja Inkludera externa filer när du publicerar. Alternativt kan du ändra anslutningsinformationen så att arbetsboken hänvisar UNC-sökvägen till datan. Du kan till exempel ändra **D:\\datakälla.xls** till **\\\\filesrv\\datakälla.xls**.

**För Tableau Cloud**

Du kan publicera en arbetsbok kopplad till lokala data, som Excel eller privata nätverksdata i text, som Excel-filer och SQL Server-data, som Tableau Cloud inte kan ansluta direkt till. Kontrollera om anslutningarna i datakällan stöds av Tableau Bridge. Mer information finns i [Anslutningar som stöds](https://help.tableau.com/current/online/sv-se/to_sync_local_data.htm#supported-connectors).

Gör något av följande:

- Om alla kopplingar stöds av Tableau Bridge kan du ignorera kryssrutan **Inkludera externa filer**, men du måste använda Bridge för att hålla data uppdaterade. Mer information finns i [Använda Bridge för att hålla data uppdaterade](https://help.tableau.com/current/online/sv-se/qs_refresh_local_data.htm).
- Om en av anslutningarna i datakällan inte stöds av Tableau Bridge kan du markera kryssrutan **Inkludera externa filer**. Tableau Cloud kan sedan uppdatera data som det går att ansluta direkt till. Filbaserade data kan inte uppdateras och dess data förblir statiska i det här fallet.
- För platta filer (Excel, .csv, .txt) behöver du inte markera kryssrutan Inkludera externa filer. Ett skuggextrakt skapas och vyn bör visas korrekt.   
    Om du dessutom publicerar en datakälla för sig (inte inbäddad i en arbetsbok) lagras inte filen på servern om du markerar rutan Inkludera externa filer. För att hålla en publicerad datakälla uppdaterad måste du använda Tableau Bridge och säkerställa att filen finns på en nätverksplats (UNC-sökväg) som kan nås.

### Förhandsgranska enhetslayouter

Om du vill se hur dina designer visas på mobila enheter klickar du på Förhandsgranska enhetslayouter i webbläsaren när publiceringen är klar. Välj sedan en enhetstyp ovanför visualiseringen och en specifik instrumentpanel på menyn till höger.

Om du inte gillar en förhandsgranskning av enheten, öppna arbetsboken i Tableau Desktop, [justera enhetslayouter](https://help.tableau.com/current/pro/desktop/sv-se/dashboards_dsd_create.htm)och publicera igen.

![Förhandsgranskning av enhetslayouter med flikar för skrivbord, surfplatta och telefon.](/tableau/current/sv-se/pro/desktop/sv-se/Img/dashboard_dsd_web_preview.png)

### Välj hur du vill generera miniatyrbilder för arbetsböcker med användarfilter

På servern kan användare bläddra bland Tableau-innehåll med en miniatyrbildsvy. Dessa miniatyrbilder baseras på arbetsboksblad. Om arbetsboken innehåller användarfilter kan du ange vilket användarfilter som ska användas när du skapar miniatyrbilderna. Om du till exempel vill att miniatyrbilden ska visa alla regioner i en försäljningsprognos genererar du miniatyrbilderna baserat på en användare som kan se alla regioner.

I följande scenarier visas en generisk bild istället för miniatyrbilden i vyn.

- Användaren du väljer har inte behörighet att visa data.
- Data kommer från en Tableau Server-datakälla som använder datakällfilter, användarberäkningar, impersonering eller andra användarreferenser.

![En markör som hovrar över knappen Användarspecifik vy för att visa en miniatyrbild med mer information.](/tableau/current/sv-se/pro/desktop/sv-se/Img/thumbnails2.png)

Mer information om användarfilter finns i [Begränsa åtkomst på dataradsnivå](https://help.tableau.com/current/pro/desktop/sv-se/publish_userfilters.htm).