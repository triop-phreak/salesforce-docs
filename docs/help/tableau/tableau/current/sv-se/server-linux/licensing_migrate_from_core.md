---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 07998f30f6f59dee0e413c0feb1cc292ca457bb41b793414791fac7748a57233
title: Migrera från kärnbaserad till användarbaserad licensiering
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/licensing_migrate_from_core.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/licensing_migrate_from_core.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9a7562e3379bd4d27317eef691dfa59446e44a2e49a8c9c0cd968a75b5462817
description: Migrate Tableau Server from core-based to role-based licensing.
---
[Hoppa till huvudinnehåll](#main-content)

# Migrera från kärnbaserad till användarbaserad licensiering

Du kan migrera Tableau Server från ett kärnbaserat licensmätvärde (som räknar processorkärnorna som du har Tableau Server installerat på) till ett användarbaserat licensmätvärde (som räknar namngivna användare). Läs mer om mätvärden för licensberäkningar i [Licensieringsöversikt](https://help.tableau.com/current/server-linux/sv-se/license_server_overview.htm#Licensing%20Overview).

## Förberedelser för migrering till användarbaserad licensiering

Med kärnbaserade licenser kan du ha ett obegränsat antal användare, inklusive gästkonton som endast har visningsbehörighet. Varje användare har en platsroll när de läggs till i Tableau Server, och dessa användare och platsroller kvarstår när licensieringen ändras. Eftersom användarbaserade licenser begränsar antalet användare bör du se till att dina nya användarbaserade licenser kan hantera det antal användare som för närvarande ansluter till Tableau Server, inklusive de användare som för närvarande använder gästkonton.

> [!IMPORTANT]
> 
> **Viktigt:** Om dina nya användarbaserade licenser är färre än det totala antalet användare flyttas vissa användare till platsrollen **olicensierad**, som kan vara mycket CPU-intensiv. Om du har ett stort antal användare kan dina processer på programservern bli otillgängliga tills alla användare har bearbetats. Detta kan ta flera timmar att slutföra, så planera därefter.

Innan du migrerar bör du kontrollera att du har användarlicenser och motsvarande produktnycklar så att alla användare har tillgång till Tableau Server när migreringen är klar:

- Logga in på [Tableaus kundportal](http://customer.tableausoftware.com/) för att verifiera licenserna och kopiera motsvarande produktnycklar.
- Mer information om platsroller finns i [Ställa in användarnas platsroller](https://help.tableau.com/current/server-linux/sv-se/users_site_roles.htm).
- För att räkna antalet användare i din Tableau Server-installation kan du exportera en lista över användarna och räkna dem med ett verktyg som Microsoft Excel. Du kan läsa mer om hur du exporterar en lista över användare i [Exportera en användarlista](http://kb.tableau.com/articles/howto/exporting-user-list?lang=sv-se).
- Du kan minska processorns arbetsbelastning genom att ta bort användare som inte längre finns eller som behöver få åtkomst från din miljö innan du migrerar.
- Om du använder Active Directory och det finns olicensierade användare kvar på servern kan du förhindra att licenser beviljas automatiskt till synkroniserade grupper genom att inaktivera synkronisering för migreringen.

## Migrera till användarbaserad licensiering

För att migrera till användarbaserad licensiering måste du stoppa Tableau Server, inaktivera den kärnbaserade produktnyckeln, aktivera de användarbaserade produktnycklarna och sedan starta Tableau Server igen. Eftersom denna process kommer att orsaka en omstart av Tableau Server och ett avbrott för Tableau Server-användare, bör du migrera licensiering under en period med låg användning.

1. Stoppa Tableau Server:
    
    Använd kommandot [`tsm stop`](https://help.tableau.com/current/server-linux/sv-se/cli_stop_tsm.htm).
2. Inaktivera kärnbaserade produktnycklar:
    
    Använd kommandot [`tsm licenses deactivate`](https://help.tableau.com/current/server-linux/sv-se/cli_licenses_tsm.htm#TSMDeactivate) för de kärnbaserade produktnycklarna.
3. Aktivera de användarbaserade produktnycklarna:
    
    Använd kommandot [`tsm licenses activate`](https://help.tableau.com/current/server-linux/sv-se/cli_licenses_tsm.htm#TSMActivate) för de användarbaserade produktnycklarna.
4. Starta Tableau Server:
    
    Använd kommandot [`tsm start`](https://help.tableau.com/current/server-linux/sv-se/cli_start_tsm.htm).

## Använd användarbaserade licenser på en server med kärnbaserad licensiering

I versionen 2018.1 av Tableau Server kan du lägga till Creator-användarbaserade licenser till Tableau Server-installationer med befintliga kärnbaserade licenser.

**Obs!** Om du uppgraderar en Tableau Server-installation till 2018.1 utan att aktivera rollbaserade licenser fungerar Tableau Server som tidigare, utan några ändringar i Tableau Servers användargränssnitt eller behörigheter förutom att den gamla platsrollen **viewer**\-platsrollen döps om till **skrivskyddad**. I version 2018.2 blev platsrollen **skrivskyddad** inaktuell och blev platsrollen **viewer** igen.

När **Creator**\-licenser introduceras i Tableau Server måste alla serveradministratör-användare ha **Creator**\-licensroller, vilket kan kräva ytterligare licenser. Administratörer kan aktivera ytterligare **Creator**\-licenser med kommandot `tsm licenses activate` i Tableau Server för att öka kapaciteten för licensierade användare. Aktivering av dessa användarbaserade licenser ger en kombination av funktionaliteten som beviljas av de användarbaserade Creator-licenserna och funktionaliteten som beviljas av den kärnbaserade licensen. Mer information om de olika typerna av användarbaserade licenser finns i [användarbaserade licenser](https://help.tableau.com/current/server-linux/sv-se/license_server_overview.htm#user-based).

**Obs!** Det obegränsade antalet användare som har tillgång till Tableau Server med kärnbaserad licensiering har samma funktionalitet som användare med en **Explorer**\-licens i användarbaserad licensiering. **Creator-**funktionaliteten är begränsad till den/de definierade användarlicensmodellen/-modellerna.

Om en Tableau Server-installation till exempel har en 16-kärnig licens som inkluderar gäståtkomst och du lägger till en uppdaterbar prenumerationslicens (USL) med produktnyckel/produktnycklar med 10 Creator-licenser, skulle den servern få följande funktionalitet:

- En gräns på 16 processorkärnor på maskinvara som kör Tableau Server
- Gäståtkomst
- Obegränsat antal Explorer/Viewer-licenser (från de obegränsade antalet användarlicenser som ingår i en kärnlicens)
- 10 Creator-licenser

### Exempel på att slutföra en migrering från kärnbaserad licensiering

För att utöka exemplet ovan: Om den kärnbaserade licensen sedan inaktiverades, skulle följande funktioner vara tillgängliga:

- Inga begränsningar för servermaskinvara
- Ingen gäståtkomst
- 10 Creator-licenser

Om du sedan lägger till 50 Explorer-licenser och 200 Viewer-licenser, efter att ha inaktiverat din kärnbaserade licens, skulle följande funktioner vara tillgängliga:

- Inga begränsningar för servermaskinvara
- Ingen gäståtkomst
- 10 Creator-licenser
- 50 Explorer-licenser
- 200 Viewer-licenser