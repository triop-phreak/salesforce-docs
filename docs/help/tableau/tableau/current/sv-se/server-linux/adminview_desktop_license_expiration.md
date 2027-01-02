---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f6696eef82e11ad36fe1209a845a3e54d26be2675e55dc758f6d9763ba975000
title: Utgångstider för Tableau Desktop-licenser
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/adminview_desktop_license_expiration.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/adminview_desktop_license_expiration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4054e5f28aea1b9fb798e346398b2e64242827f93f9d9b50c69877743a254721
description: Monitor Tableau license expiration dates and statuses using this Tableau Server admin view.
---
[Hoppa till huvudinnehåll](#main-content)

# Utgångstider för Tableau Desktop-licenser

**Obs!** Den här vyn är bara tillgänglig för serveradministratörer.Klicka på platsmenyn och välj **Hantera alla platser** för att komma åt servervyer för driftsättningar på flera platser.Information om hur du navigerar till administratörsvyer finns i [Administrativa vyer](https://help.tableau.com/current/server-linux/sv-se/adminview.htm) .

Vyn med utgångstider för Tableau Desktop\-licenser ger serveradministratörer information om vilka Tableau Desktop\-licenser i organisationen som har upphört att gälla eller behöver förnyas.Detta kan hjälpa dig att hantera licenser på ett effektivt sätt.Du kan besvara följande frågor med den här vyn:

- Vilka prenumerationslicenser har upphört att gälla?
- För vilka beständiga licenser har underhållet upphört?
- För vilka beständiga licenser är förnyelse av underhåll på gång?

Hur du kan förnya en licens eller få ytterligare förnyelseinformation beskrivs i [Så här förnyar du Tableau-licenser](https://www.tableau.com/sv-se/support/renew).

**Obs!** Om data om licenser ska kunna hämtas måste varje exemplar av Tableau Desktop ha konfigurerats för att skicka data till Tableau Server.Den här konfigurationen kan du göra i samband med att du installerar och konfigurerar Tableau med hjälp av skript eller program från andra tillverkare.Du hittar mer information i [Hantera Tableau Desktop\-licensanvändning](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_reporting_admin.htm).  
  
Om du vill visa licensdata måste licensrapportering för Tableau Desktop vara aktiverat på Tableau Server.Läs mer i [Aktivera och konfigurera licensrapportering för Tableau Desktop](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_reporting_admin.htm#enable).

Filter:

- **Produktnycklar** – Skriv en sträng som filtrerar instrumentpanelen så att enbart licenser som innehåller den strängen visas.Om du exempelvis bara vill se licenser som börjar med TDTD så skriv TDTD och filtrera vyn genom att trycka på Retur.Återställ filtret genom att klicka på krysset (x) efter strängen.
- **Avdelning** – Använd det här filtret för att styra vilka avdelningar som instrumentpanelen visar licenser för.Filtret fylls i baserat på de värden för avdelning som används vid registrering av Tableau Desktop\-kopior.
- **Varaktighet** – Använd det här filtret för att styra hur länge instrumentpanelen ska visa informationen.

Vyn innehåller följande tabeller, som påverkas av de filter du anger överst i vyn:

- Nycklar för vilka underhållet har upphört – I den här tabellen visas de produktnycklar för vilka underhållet har upphört att gälla, med en lodrät linje som anger den tidpunkt då sexmånadersfönstret för förnyelse av underhållet stängs.Om underhållet av en nyckel har varit utgånget under mer än sex månader måste du köpa en ny nyckel om du vill kvalificera dig för support eller uppgraderingar.
- **Prenumerationslicenser som har upphört att gälla** – Här visas de prenumerationslicenser som har upphört.
- Det underhållsschema som gäller för mina nycklar – Här visas nycklarna och deras underhållsstatus.