---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7722d5a4ded49807dffd663e7e9fdfbd8fb7f2e1d52fd806ea9df83559ffe9e5
title: Visa serverversion
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/version_server_view.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/version_server_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: caa9750dc7ac013940815b95d3d78a1236cf9b7c76ce14378434337238b5a35d
description: View the Tableau Server and TSM version numbers.
---
[Hoppa till huvudinnehåll](#main-content)

# Visa serverversion

Vilken version av Tableau Server du kör är viktigt. Det avgör vilken funktionalitet och kapacitet du har tillgång till. Vilken version det är är även viktigt när du uppgraderar, eftersom hur du uppgraderar i vissa fall beror på vilken version du uppgraderar från och vilken version du uppgraderar till. Det är enkelt att ta reda på vilken version du har när du väl vet var du ska leta.

- Visa version i Tableau Server – Alla serveranvändare kan se versionen av Tableau Server från hjälpmenyn i serverns webbgränssnitt.
- Att se version i Tableau Services Manager (TSM) – TSM-administratörer kan se versionerna av TSM och Tableau Server från TSM-kommandoraden (CLI).

## Att se serverversion från Tableau Server webbgränssnittet

- Klicka på informationsikonen (![Ikonen för information.](/tableau/next/sv-se/server-linux/sv-se/Img/icon_info.png)) och Om Tableau Server när du har loggat in på Tableau Server.
    
    ![En listrutemeny med alternativen Sökhjälp, Serverhjälp, Support och Om Tableau Server.](/tableau/next/sv-se/server-linux/sv-se/Img/help_menu.png)
    
    Tableau Server-versionen visas i dialogrutan Om Tableau Server:
    
    ![En dialogruta med Tableau Server-versionen, 2018.2.5 (20182.18.1214.0751) och 64-bitars Linux.](/tableau/next/sv-se/server-linux/sv-se/Img/about_server_linux.png)

## Visa serverversion och TSM-version från TSM-kommandoraden

1. Öppna en kommandotolk som administratör på den ursprungliga noden (noden där TSM är installerad).
2. Kör följande kommando:
    
    `tsm version`

Utdata visar versionerna av Tableau Services Manager (TSM) och Tableau Server.

Exempel:

C:\\>tsm version  
Tableau Services Manager command line version 20182.18.1214.0751.  
Tableau Server version 20182.18.1214.0751.

## Kort version, lång version och version\_code

I de flesta fall, när du behöver ta reda på ditt versionsnummer, måste du känna till det ”korta” versionsnumret. Detta versionsnummer visas i dialogrutan Om Tableau Server och består av tre delar: större version, mindre version och underhållsversion. Det korta versionsnumret har följande format: `nnnn.n.n`. Exempel:`2018.2.5`.

Den längre versionen inkluderar det stora och det mindre versionsnumret såväl som build-specifik information och den har följande format: `nnnnn.nn.nnnn.nnnn`, till exampel: 20182.18.1214.0751. När du ser en referens till `<version_code>` i den här dokumentationen så betyder det detta långa versionsnumret. Den vanligaste referensen till `version_code` eller det långa versionsnumret i dokumentationen är när vi diskuterar installationsplatser eller sökvägar till skript- och klasskatalogerna.

Tableau Server installeras under en `/packages` \-katalog i sökvägar vars namn innehåller det långa versionsnumret. Det innebär att när du går till en plats i `/packages`\-katalogen måste du inkludera det långa versionsnumret. Det kan t.ex. vara `/scripts`\-katalogen: `/opt/tableau/tableau_server/packages/scripts.<version_code>/`.

Exempel: `/opt/tableau/tableau server/packages/scripts.20182.18.1214.0751`

### Hitta det långa versionsnumret

Även detta längre versionsnummer visas i dialogrutan Om Tableau Server – inom parentes:

![En dialogruta med Tableau Server-versionsinformation och versionen markerad.](/tableau/next/sv-se/server-linux/sv-se/Img/about_server_linux-long.png)