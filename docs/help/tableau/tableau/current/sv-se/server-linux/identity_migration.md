---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 20a334c57bc609eac6fdcaa00d2a80ddd80bb049addaecc3e3bda164b96413cb
title: Om identitetsmigrering
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/identity_migration.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/identity_migration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cf7ef201fac4f17a50149db8280c2ad4bd9ac70b9cbff22aad3ae3ce18d44138
description: Run the identity migration to move Tableau Server to use the Identity Service.
products:
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Om identitetsmigrering

Från och med version 2022.1 lagrar och hanterar Tableau Server identitetsinformation med hjälp av identitetstjänsten. Identitetsmigrering är en förutsättning för att konfigurera och använda [identitetspooler](https://help.tableau.com/current/server-linux/sv-se/identity_pools.htm).

> [!WARNING]
> 
> **Viktigt:** Om du inte tänker använda funktionen för identitetspooler rekommenderar vi att du inte kör identitetsmigreringen. Att köra identitetsmigreringen utan några planer på att använda identitetspooler medför inga fördelar för Tableau Server-driftsättningen.

För befintliga driftsättningar, och om du uppgraderar Tableau Server till version 2022.1 (eller senare) och återställer en säkerhetskopia av Tableau 2021.4 (eller tidigare), kan du starta identitetsmigreringen efter att Tableau Server har uppgraderats för att fylla i den nya identitetstjänsten. Identitetsmigreringen fyller i kompletterande identitetstjänsttabeller för alla Tableau Server-användare, som sedan används för att autentisera användare via identitetstjänsten. Migreringen körs i bakgrunden och kommer inte att avbryta eller störa dina användares användning av Tableau Server.

Som administratör kan du övervaka och hantera migreringen, inklusive att ändra när migreringen körs eller lösa eventuella migreringskonflikter, via en dedikerad sida för **identitetsmigrering** som är tillgänglig från Tableau Servers användarsida. Den här sidan är tillgänglig under hela migreringsprocessen.

## Sammanfattning av steg för befintliga driftsättningar

För nya och befintliga driftsättningar måste du konfigurera Tableau Server till att använda identitetstjänsten efter att migreringen är klar för att dra nytta av förbättringarna av identitetsstrukturen och för att konfigurera identitetspooler.

> [Steg 1: Innan du börjar](#step1)
> 
> [Steg 2: Aktivera det nya schemat och inloggningsfunktionen](#step2)
> 
> [Steg 3: Starta identitetsmigreringen](#step3)
> 
> [Steg 4: Slutför identitetsmigreringen](#step4)
> 
> [Steg 5: Konfigurera Tableau Server till att använda identitetstjänsten](#step5)
> 
> [Steg 6: Aktivera identitetspooler](#step6)

### Nyckelbegrepp

- **Identitetstjänst** - en tjänst i Tableau Server 2022.1 (och senare) som ansvarar för administration av användaridentiteter, inklusive autentisering och tillhandahållande. Tjänsten använder ett identitetsschema där användaridentiteter representeras av identitetstjänsttabeller och den äldre ”system\_users”-tabellen.
- **Identitetspooler** – ett verktyg för identitetshantering som använder provisionerings- och autentiseringsinformation för ge användarna tillgång till Tableau Server. Med identitetspooler kan du använda ett mer centraliserat och flexibelt arbetsflöde för identitetshantering som bygger på identitetstjänsten för lagring och hantering av användaridentiteter i Tableau Server.
- **Äldre identitetsregisterläge** - ett begränsat identitetsschema som används av Tableau Server 2021.4 (och tidigare), där användaridentiteter endast representeras av den äldre ”system\_users”-tabellen.
- **Identitetsmigrering** - den granskningsprocess som utvärderar befintliga Tableau Server-användaridentiteter, frågar externa identitetslager uppströms efter ytterligare identitetsinformation (beroende på vad som är lämpligt) och importerar den ytterligare identitetsinformationen till identitetstjänsten.
- **Externt identitetslager** - en extern identitetslagertyp och uppströms till Tableau Server där all identitetsinformation lagras och hanteras av en extern katalogtjänst (Active Directory (AD) eller LDAP). Om konfigurerat synkroniseras Tableau Server till den externa katalogen så att en kopia av identitetsinformationen finns i Tableau Server.
- **Lokalt identitetslager** - en typ av identitetslager som tillhandahålls av Tableau Server. Om konfigurerat lagrar och hanterar Tableau Server identitetsinformation på Tableau Server-lagringsplatsen utan någon konfigurerad extern katalog för denna information.
- **Systemanvändare -** en Tableau Server-användare. En användare motsvarar en inloggningspost (”system\_users”) i både identitetstjänsten (genom tabellen ”system\_users\_identities”) och äldre lagringsläge för identitet. En ”system\_users”-post kan potentiellt ha flera användaridentiteter kopplade till sig och vara aktiverad för att logga in på flera platser. Länken mellan en ”system\_users”-post och platser definieras i ”users”-tabellen.

### Identitetsmigreringens syfte

När du skapar en säkerhetskopia av Tableau Server sparas identitetsinformationen i det identitetsschema som används av den version av Tableau Server som säkerhetskopian skapades för. Migreringen är nödvändig för att fylla i identitetsinformation från det identitetsschema som används i säkerhetskopian till det identitetsschema som används av identitetstjänsten.

**Identitetsschema för Tableau Server 2021.4 och tidigare**

![Ett diagram över en programtjänst med två rutor som är märkta ”system\_users” och ”domains”.](/tableau/current/sv-se/server-linux/sv-se/Img/id_mig_tables_legacy.png)

Identitetsschemat som används av det äldre identitetslagringsläget består av två tabeller, ”system\_users” och ”domäner.”

**Identitetsschema för Tableau Server 2022.1 och senare**

![Ett diagram som visar databastabellerna för identitetstjänsten.](/tableau/current/sv-se/server-linux/sv-se/Img/id_mig_tables.png)

Identitetsschemat som används av identitetstjänsten innehåller de äldre ”system\_users”-tabellerna och kompletterande uppströms identitetstjänsttabeller (\*\_identity\_stores och \*identities) som samlar in mer identitetsinformation. De ytterligare tabellerna hjälper till att minska problem som kan orsakas av förändringar uppströms i de externa identitetslagren.

### Vad som händer under identitetsmigreringen

När information om användaridentiteter migreras kompletteras identitetsinformation som lagras i den äldre ”system\_users”-tabellen med identitetstjänsttabellerna.

Typen av identitetstjänsttabeller som identitetsinformationen kompletteras med beror på vilken typ av identitetslager Tableau Server är konfigurerat för: lokalt, Active Directory (AD) eller Lightweight Directory Access Protocol (LDAP).

- För **AD**\-identitetslagringstyper ärver identitetstjänsttabeller endast entydiga attribut eller attribut som inte lagras i samma databaspost.
    
    Till exempel kan sAMAccountNAme och userPrincipalName (UPN) lagras i samma namnpost i en äldre ”systems\_users”-tabell, vilket kan uppstå som ett resultat av en komplex serie regler. I de flesta fall kan migreringen tolka och migrera användaridentiteten korrekt. Men om migreringen ger tvetydiga resultat måste du antingen bekräfta tvetydigheten manuellt eller lösa den manuellt med hjälp av den dedikerade sidan för Identitetsmigrering. Mer information finns i [Lösa konflikter vid identitetsmigrering](https://help.tableau.com/current/server-linux/sv-se/identity_migration_conflicts.htm).
- För **LDAP**\-identitetslagringstyper, exempelvis AD-identitetslagringstyper, ärver identitetstjänsttabeller endast otvetydiga attribut. I de flesta fall kan migreringen tolka och migrera användaridentiteten korrekt. Men om migreringen ger tvetydiga resultat måste du antingen bekräfta tvetydigheten manuellt eller lösa den manuellt med hjälp av den dedikerade sidan för Identitetsmigrering. Mer information finns i [Lösa konflikter vid identitetsmigrering](https://help.tableau.com/current/server-linux/sv-se/identity_migration_conflicts.htm).
- För **lokala** identitetslagringstyper ärver identitetstjänsttabeller användaren och domänfälten direkt. Detta innebär att ingen ytterligare information eller manuell lösning krävs från dig. När Tableau Server är konfigurerad för denna typ av identitetslagring sker migrering av användaridentiteter efter återställningsprocessen för Tableau Server-säkerhetskopiering.

## Utföra identitetsmigreringen

### Steg 1: Innan du börjar

Innan du börjar bör du identifiera din Tableau Server-version och uppgraderingsmetod (om tillämpligt) nedan för att avgöra vilket nästa steg i identitetsmigreringen är.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">Uppgradering från</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">Uppgradering till</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">Uppgraderingsmetod</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">Nästa steg</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ej tillämpligt</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Server-versioner: 2022.1.0 (och senare), 2022.3.0 (och senare), 2023.1 (och senare) och senare</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ny installation</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Gå till <a href="#step2">Steg 2</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Server-versioner: 2022.1–2022.1.7, 2022.3–2022.3.9 eller 2023.1–2023.1.5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Server-versioner: 2022.1.8 (och senare), 2022.3.10 (och senare), 2023.1.6 (och senare) och senare</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ej tillämpligt</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Har du aktiverat det nya schemat för inloggning (dvs. <code>wgserver.authentication.legacy_identity_mode.enabled -v false</code>)?</p><ul><li><p>Om nej, gå till <a href="#step2">Steg 2</a>.</p></li><li><p>Om ja, gå till <a href="#step6">Steg 6</a>.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Server-versioner: 2021.4.x eller tidigare</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Server-versioner: 2022.1.8 (och senare), 2022.3.10 (och senare), 2023.1.6 (och senare) och senare</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ej tillämpligt</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Gå till <a href="#step2">Steg 2</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Tableau Server-versioner: 2021.4.x eller tidigare</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Tableau Server-versioner: 2022.1.0–2022.1.7, 2022.3.0–2022.3.9 eller 2023.1.0–2023.1.5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Om du utför en <b>blå/grön uppgradering</b> eller <b>manuell uppgradering</b> av Tableau Server genom att 1) installera Tableau Server på en ny maskin och sedan 2) <b>säkerhetskopiera och återställa Tableau Server med hjälp av kommandona <a href="https://help.tableau.com/current/server-linux/sv-se/cli_maintenance_tsm.htm#tsm">tsm-underhåll (säkerhetskopiering och återställning)</a></b> måste du vidta några ytterligare åtgärder för att initiera migreringen.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Gå till <a href="https://help.tableau.com/current/server-linux/sv-se/identity_migration_troubleshoot.htm" class="xref">Felsöka problem med identitetsmigrering</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Om du gör en <b>Tableau Server-uppgradering ”på plats” av enkel server eller flera noder</b> med hjälp av den metod som beskrivs här krävs inga ytterligare steg från dig för att initiera migreringen. Migreringen initieras efter att Tableau Server-uppgraderingen till version 2022.1 (eller senare) är klar.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Gå till <a href="#step2">Steg 2</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Om du <b>manuellt uppgraderar</b> Tableau Server genom att 1) installera Tableau Server på en ny maskin och sedan 2) <b>exportera och importera konfigurations- och topologiinformation med hjälp av <a href="https://help.tableau.com/current/server-linux/sv-se/cli_settings_tsm.htm">tsm-inställningar (export och import)</a> -kommandon </b>krävs det inte heller några ytterligare steg från dig för att initiera migreringen. Migreringen initieras efter att importprocessen har slutförts på den nya Tableau Server-maskinen.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Gå till <a href="#step2">Steg 2</a>.</td></tr></tbody></table>

### Steg 2: Aktivera det nya schemat och inloggningsfunktionen

Innan identitetsmigreringen inleds måste det nya identitetsschemat aktiveras av tsm-kommandot [features.NewIdentityMode](https://help.tableau.com/current/server-linux/sv-se/cli_configuration-set_tsm.htm#identity_mode_new) och fortsätta tillåta inloggning i Tableau Server medan identitetsmigreringsprocessen äger rum av tsm-kommandot [wgserver.authentication.legacy\_identity\_mode.enabled](https://help.tableau.com/current/server-linux/sv-se/cli_configuration-set_tsm.htm#legacy_identity_mode) eller [tsm authentication legacy-identity-mode <kommandon>](https://help.tableau.com/current/server-linux/sv-se/cli_authentication_tsm.htm#tsm_identity_mig_legacy).

1. Öppna en kommandotolk som administratör på den initiala noden (där TSM installerats) i klustret.
2. Kör följande kommando:
    
    ```
    tsm configuration set -k features.NewIdentityMode -v true
    ```
3. Kör följande kommandon, beroende på vilken version av Tableau Server du kör:
    
    - För Tableau Server-version 2022.1.8 (och senare), 2022.3.10 (och senare), 2023.1.6 (och senare) och senare:
        
        ```
        tsm configuration set -k wgserver.authentication.legacy_identity_mode.enabled -v true
        tsm pending-changes apply
        ```
    - För Tableau Server-version 2022.1.0–2022.1.7, 2022.3–2022.3.9 eller 2023.1–2023.1.5:
        
        ```
        tsm authentication legacy-identity-mode enable
        tsm pending-changes apply
        ```
    
    **Obs!** Om du kör dessa kommandon startas Tableau Server om.

### Steg 3: Starta identitetsmigreringen

**Obs!** Om du har uppgraderat till Tableau Server-version 2022.1–2022.1.7, 2022.3–2022.3.9 eller 2023.1–2023.1.5 startas identitetsmigreringen som standard och du kan gå vidare till [Steg 4: Slutför identitetsmigreringen](#step4) nedan.

För att starta identitetsmigreringen måste du aktivera funktionen för identitetsmigrering med [features.IdentityMigrationBackgroundJob](https://help.tableau.com/current/server-linux/sv-se/cli_configuration-set_tsm.htm#identity_migration).

1. Kör följande kommando:
    
    ```
    tsm configuration set -k features.IdentityMigrationBackgroundJob -v true
    ```

När identitetsmigreringen har börjat visas ett meddelande i Tableau Server som länkar till sidan Identitetsmigrering. På sidan Identitetsmigrering kan du övervaka statusen för identitetsmigreringen och eventuella identitetskonflikter som måste lösas.

### Steg 4: Slutför identitetsmigreringen

**Obs!** Hoppa över det här steget för nya installationer.

För att slutföra identitetsmigreringen måste alla identitetskonflikter lösas eller bekräftas innan du kan aktivera identitetstjänsten för Tableau Server.

1. Logga in på Tableau Server som administratör.
2. Från den vänstra navigeringsrutan, välj Användare (eller Alla platser > Användare för en Tableau Server på flera platser) och klicka sedan på sidan Identitetsmigrering för att verifiera att migreringen har startat.
    
    Du kan övervaka och hantera förloppet med hjälp av den dedikerade sidan för identitetsmigrering som finns tillgänglig från samma sida som användaren av Tableau Server använder. Du hittar mer information i [Hantera identitetsmigrering](https://help.tableau.com/current/server-linux/sv-se/identity_migration_manage.htm).
3. Lös eller bekräfta alla identitetskonflikter enligt beskrivningen i [Lösa konflikter vid identitetsmigrering](https://help.tableau.com/current/server-linux/sv-se/identity_migration_conflicts.htm) så att fliken Alla fel visar 0 som i bilden nedan.
    
    ![En sammanfattning för identitetsmigrering som visar noll fel.](/tableau/current/sv-se/server-linux/sv-se/Img/id_mig_failures_acknowledge.png)
4. Gör _något_ av följande:
    
    - För att köra identitetsmigreringsjobbet nu, klicka på listmenyn Redigera schema bredvid rubriken Migrationsöversikt och välj sedan Kör nu.
        
        ![En listrutemeny för att redigera migreringsschemat, med alternativ för att inaktivera eller köra nu.](/tableau/current/sv-se/server-linux/sv-se/Img/id_mig_overview_runnow.png)
    - Som ett alternativ kan du vänta tills migreringsjobbet körs under nästa schemalagda tid.
5. När migreringen har slutförts verifierar du att migreringsöversikten visar 100% complete på sidan Identitetsmigrering,.
    
    ![En förloppsindikator för identitetsmigrering som indikerar 100 % slutförande.](/tableau/current/sv-se/server-linux/sv-se/Img/id_mig_complete.png)

### Steg 5: Konfigurera Tableau Server till att använda identitetstjänsten

När identitetsmigreringen har slutförts konfigurerar du Tableau Server för användning av identitetstjänsten.

1. Öppna en kommandotolk som administratör på den initiala noden (där TSM har installerats) i klustret.
2. Kör följande kommandon, beroende på vilken version av Tableau Server du kör:
    
    - För Tableau Server-version 2022.1.8 (och senare), 2022.3.10 (och senare), 2023.1.6 (och senare) och senare:
        
        ```
        tsm configuration set -k wgserver.authentication.legacy_identity_mode.enabled -v false
        ```
    - För Tableau Server-version 2022.1–2022.1.7, 2022.3–2022.3.9 eller 2023.1–2023.1.5:
        
        ```
        tsm authentication legacy-identity-mode disable
        ```
    
    **Obs!** När ett av kommandona ovan har körts tas den dedikerade sidan Identitetsmigrering bort och är inte längre tillgänglig. Sidan är bara tillgänglig när `tsm configuration set -k wgserver.authentication.legacy_identity_mode.enabled` är `true` eller `tsm authentication legacy-identity-mode` är aktiverat.

När Tableau Server har konfigurerats för att använda identitetstjänsten och användare loggar in på Tableau Server, så söker Tableau Server efter deras identiteter med hjälp av deras identifierare i det konfigurerade identitetsregistret. Utifrån dessa identifierare returneras UUID (Universal Unique Identifier) som används för att matcha befintliga Tableau Server-användaridentiteter. Den här processen genererar sedan sessioner för användarna och slutför autentiseringsarbetsflödet.

### Steg 6: Aktivera identitetspooler

När du har slutfört identitetsmigreringen och aktiverat identitetstjänsten kan du aktivera identitetspoolsfunktionen som en förberedelse för konfigurering av [identitetspooler](https://help.tableau.com/current/server-linux/sv-se/identity_migration_manage.htm).

1. Kör följande kommandon:
    
    ```
    tsm configuration set -k features.IdentityPools -v true
    tsm pending-changes apply
    ```

**Obs!** Om du kör dessa kommandon startas Tableau Server om.

## Andra artiklar i det här avsnittet