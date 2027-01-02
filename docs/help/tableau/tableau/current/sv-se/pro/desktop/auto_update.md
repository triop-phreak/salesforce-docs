---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8b91676824efea7bbc89bdc48648d536200dd7c4b7ca03337c80d8724b7a1e4f
title: Inaktivera eller aktivera produktuppdateringar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/auto_update.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/auto_update.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 440afb66934fdc65a42026d1d6d80166b3bea93e55a2e9508bbb2c99251d6dfa
description: Turn Tableau Desktop product updates off or on, or control maintenance updates as an administrator.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Inaktivera eller aktivera produktuppdateringar

Tableau Desktop innehåller en produktuppdateringsfunktion, så att du alltid har de mest aktuella funktionerna, säkerhetslösningarna och felkorrigeringarna.När du startat Tableau Desktop uppmanas du att ladda ner en uppdaterad version av Tableau Desktop, om sådan finns.Uppdateringen laddas ner omedelbart och installeras när du avslutar Tableau.

Du kan även välja att skjuta upp eller hoppa över uppdateringen.Om du gör det kan du alltid söka efter produktuppdateringar genom att gå till Hjälp > Sök efter produktuppdateringar.

Mer information om hur du aktiverar eller inaktiverar produktuppdateringar finns i artikeln [Hantera produktuppdateringar](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_product_updates_admin.htm) i driftsättningsguiden för Tableau Desktop och Tableau Prep.

Tänk på följande:

- Installationsprogrammen för produktuppdateringen laddas ner till mappen Hämtade filer/TableauAutoUpdate.Om mappen Hämtade filer inte finns laddas installationsprogrammen ner till mappen TEMP/TableauAutoUpdate.
- Om produktunderhållet har gått ut laddas inte uppdateringar ner, och de installeras därmed inte heller på datorn.Mer information finns i [Förnya dina licenser med Tableau](https://www.tableau.com/sv-se/support/product-renewal-faqs).
- Det kan hända att du inte uppmanas att utföra produktuppdateringar.Detta kan bero på flera anledningar.Mer information finns i avsnittet **Felsöka underhållsuppdateringar** i artikeln [Felsöka en installation av Tableau Desktop](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_troubleshoot.htm) i driftsättningsguiden för Tableau Desktop och Tableau Prep.

## Inaktivera produktuppdateringar

Som standard är produktuppdateringar aktiverade.Du kan inaktivera produktuppdateringar från menyn Hjälp eller, i Windows, genom att köra installationsprogrammet.

### Använda menyn Hjälp

Gå till Hjälp \> Inställningar och prestanda > Aktivera automatiska produktuppdateringar och avmarkera kryssrutan.

### Kör installationsprogrammet (endast Windows)

Du inaktiverar produktuppdateringar i Windows genom att köra installationsprogrammet för Tableau Desktop och sedan klicka på Anpassa.I dialogrutan ”Anpassade inställningar”

1. avmarkerar du kryssrutan Sök efter Tableau-produktuppdateringar.
2. Klicka på Installera.

Om du vill aktivera produktuppdateringar igen kör du installationsprogrammet, klickar på Anpassa och markerar kryssrutan.

## Administratörer hanterar produktuppdateringar

Som administratör kan du aktivera eller inaktivera produktuppdateringar för användarna.Du kan också bestämma vilken version av Tableau Desktop som användarna ska uppdatera till.I stället för att användarna uppdaterar till valfri version (eller inte alls) kan du säkerställa att användarna uppdaterar till den version du vill.Mer information finns i [Hantera produktuppdateringar](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_product_updates_admin.htm) i driftsättningsguiden för Tableau Desktop och Tableau Prep.