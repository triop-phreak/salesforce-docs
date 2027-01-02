---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7222ef7772d724d37908f70e93e5334604998eb504451e9122f24faf8f1ea697
title: Aktivera Kör som tjänst-konto för att agera som operativsystem
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/runas_os.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/runas_os.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 883604d61796ac3b4c470b40ad749937dec005c8136191b1a76eca4fc8f58979
description: Enable the Run As service account to act as the operating system for Kerberos delegation.
---
[Hoppa till huvudinnehåll](#main-content)

# Aktivera Kör som tjänst-konto för att agera som operativsystem

För att använda Kerberos-delegering med Tableau Server måste du konfigurera Kör som tjänst-kontot så att det agerar som operativsystem på varje Tableau Server-nod.

1. På datorn som kör Tableau Server väljer du Start > Kontrollpanelen > Administrativa verktyg > Lokal säkerhetspolicy.
2. Expandera Lokala säkerhetsinställningar i fönstret Lokal policy, klicka på Tilldelning av användarrättigheter, högerklicka sedan på Agera som en del av operativsystemet och välj Egenskaper.
    
    ![Fönstret Lokal säkerhetspolicy, som visar inställningar för Tilldelning av användarrättigheter och har inställningen Agera som en del av operativsystemet markerad.](/tableau/next/sv-se/server/sv-se/Img/runas_os.png)
3. I fönstret Agera som en del av operativsystemets egenskaper klickar du på Lägg till användare eller grupp.
4. Ange `<domain>\<username>` för ett Tableau Server Kör som tjänst-konto (till exempel: `MYCOMPANY\tableau_server`) och klicka sedan på Kontrollera namn.
5. När kontot har ställts in på rätt sätt blir det understruket. Klicka på OK.
6. Klicka på OK för att stänga fönstren för lokal säkerhetspolicy.