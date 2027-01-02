---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7870083b4d25b46864a8d2056310517ddca3fc3d871ee7ad2237ad7f43fb8535
title: Hantera aviseringar om extraktuppdatering
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/extract_refresh_alert.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/extract_refresh_alert.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f7eee0ba97bba8bf547a46b3e0689d72c4660451a51e192281c1e4e81e9670b4
description: Handle and resolve extract refresh alerts and suspended refreshes on Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Hantera aviseringar om extraktuppdatering

En varning visas om den schemalagda uppdatering i Tableau Server inte gick att utföra. Om en schemalagd uppdatering misslyckas fem gånger i rad, inaktiveras uppdateringen av Tableau Server. Om uppdateringen pausas gör Tableau Server inga nya försök att köra den igenom om ingen vidtar åtgärder för att lösa problemet.

**Obs!** Antalet misslyckade uppdateringar i följd är som standard fem, men detta går att ändra av Tableau Server-administratören med alternativet `backgrounder.failure_threshold_for_run_prevention`. Mer information finns i [Alternativ för tsm configuration set](https://help.tableau.com/v0.0/server-linux/sv-se/cli_configuration-set_tsm.htm).

![Varningsmenyn med tre relaterade ikoner.](/tableau/next/sv-se/server-linux/sv-se/Img/maintenance_alerts.png)

Varningsmenyn visas endast om extraktuppdateringen misslyckades och om du är:

- system- eller platsadministratör
- författaren av arbetsboken eller datakällan som inte kunde uppdateras
- författaren av arbetsboken som är kopplad till den datakälla som inte kunde uppdateras.

När du öppnar varningsmenyn visas mer information om uppdateringsfelen.

![En underhållsavisering med information om en inaktuell datakälla.](/tableau/next/sv-se/server-linux/sv-se/Img/maintenance_alerts_details.png)

Om en Datakälla har angetts som Inbäddad är definitionen av datakällan (som inloggningsuppgifter eller databasnamn) inbäddad (eller lagrad) i själva arbetsboken som ursprungligen skapades i Tableau Desktop.

Om ett namn på en datakälla eller arbetsbok är angivet som Datakälla (till exempel Datakälla: sales\_data) är datakällan en Tableau Server-datakälla. Definitionen av datakällan finns på Tableau Server.

I rutan Data i Tableau Desktop kan du se om datakällan finns på Tableau Server eller lokalt. Om datakällan finns på servarna visas en Tableau-ikon bredvid namnet på datakällan i stället för en databasikon.  

![En meny med ett alternativ för befolkningsdata markerat.](/tableau/next/sv-se/server-linux/sv-se/Img/data_source_ts_icon.png)

## Åtgärda problem med extraktuppdatering

Vidta någon av följande åtgärder för att lösa uppdateringsproblemen beroende på vilken anledning som visas i varningen:

- **Fel som är kopplade till validering av åtkomsttoken eller inloggningsuppgifter för användare**
    
    Det går att åtgärda vissa uppdateringsproblem genom att klicka på Anslutningsinformation i varningen. Markera kryssrutan bredvid datakällan som orsakar problemet och klicka på Åtgärder > Redigera anslutning. Ange sedan den information som saknas. Klicka på Spara när du är klar. När du har uppdaterat anslutningsinformationen startas uppdateringsschemat om av Tableau Server.
    
    Om du ursprungligen bäddade in inloggningsuppgifterna eller annan data-anslutningsinformation när du publicerade arbetsboken eller datakällan från Tableau Desktop, kan du publicera arbetsboken eller datakällan på nytt. Som en del av publiceringsprocessen kan du välja att ange ett nytt uppdateringsschema. Om du inte väljer ett nytt schema startar det befintliga om i Tableau Server.
- **Fel som indikerar att det inte gick att nå databasen**
    
    Bekräfta att databasen är online och att det går att logga in och få åtkomst till data. Du kan använda länken Försök igen i aviseringen för att starta om uppdateringsschemat.
- **Fel som uppstår vid användning av användarfilter eller impersonering**
    
    Se [Tableaus kunskapsbas](https://kb.tableau.com/articles/issue/extract-refresh-unsuccessful-when-using-user-filters?lang=sv-se).

Om problemet inte går att lösa genom att justera dataanslutningen måste du åtgärda det i Tableau Desktop och publicera arbetsboken på nytt.

**Tips:** Du som administratör kan när som helst justera dataanslutningarna på sidan Dataanslutningar som du når genom att klicka på fliken Innehåll och Dataanslutningar på valfri plats.