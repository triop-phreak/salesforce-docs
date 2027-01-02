---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0a47eeee92383ef07037c1b082878d638d63ec38f9528b48131e419d113e7994
title: Aktivera Kör som tjänst-konto för att agera som operativsystem
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/runas_os.md
canonical_url: https://help.tableau.com/current/server/sv-se/runas_os.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6262f30f8a11779478961ffbc79da1c9d1ea17ba13478a35578ae5518acf904c
description: Enable the Run As service account to act as the operating system for Kerberos delegation.
---
[Hoppa till huvudinnehåll](#main-content)

# Aktivera Kör som tjänst-konto för att agera som operativsystem

För att använda Kerberos-delegering med Tableau Server måste du konfigurera Kör som tjänst-kontot så att det agerar som operativsystem på varje Tableau Server-nod.

1. På datorn som kör Tableau Server väljer du Start > Kontrollpanelen > Administrativa verktyg > Lokal säkerhetspolicy.
2. Expandera Lokala säkerhetsinställningar i fönstret Lokal policy, klicka på Tilldelning av användarrättigheter, högerklicka sedan på Agera som en del av operativsystemet och välj Egenskaper.
    
    ![Fönstret Lokal säkerhetspolicy, som visar inställningar för Tilldelning av användarrättigheter och har inställningen Agera som en del av operativsystemet markerad.](/tableau/current/sv-se/server/sv-se/Img/runas_os.png)
3. I fönstret Agera som en del av operativsystemets egenskaper klickar du på Lägg till användare eller grupp.
4. Ange `<domain>\<username>` för ett Tableau Server Kör som tjänst-konto (till exempel: `MYCOMPANY\tableau_server`) och klicka sedan på Kontrollera namn.
5. När kontot har ställts in på rätt sätt blir det understruket. Klicka på OK.
6. Klicka på OK för att stänga fönstren för lokal säkerhetspolicy.