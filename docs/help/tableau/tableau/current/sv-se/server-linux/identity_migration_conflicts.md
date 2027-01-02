---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 595191498941cdddb538165965f289200f26500804bb1784d862e8dbbac10799
title: Lösa konflikter vid identitetsmigrering
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/identity_migration_conflicts.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/identity_migration_conflicts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2de8546be3347a9d7536a361dd0507db8e2fd4dbd39dddd5c0eef67e5cb7d3b5
description: Resolve identity conflicts that block the Tableau Server identity migration.
products:
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Lösa konflikter vid identitetsmigrering

Under identitetsmigrering kan Tableau Server stöta på vissa användaridentiteter som inte kan migreras för att använda identitetstjänsten. När användaridentiteter inte kan migreras blir de identitetskonflikter som kräver manuell lösning av administratören.

För att säkerställa att användaridentiteter migreras korrekt måste alla identitetskonflikter lösas eller hanteras innan identitetsmigreringen kan slutföras med hjälp av den dedikerade sidan Identitetsmigrering.

## Steg 1: Lös identitetskonflikter

Identitetskonflikter kan lösas på olika sätt beroende på typ av konflikt. Oavsett konflikttyp måste alla användaridentiteter lösas eller adresseras innan du kan gå vidare till [steg 2](#step2) nedan och innan processen för identitetsmigrering kan slutföras.

När identitetskonflikter uppstår grupperar identitetsmigreringen konflikterna i typer. Dessa typer hjälper till hitta orsaken till att migreringen inte kan migrera användaridentiteten automatiskt.

Det finns flera anledningar till att identitetskonflikter kan uppstå. Det kan exempelvis uppstå en identitetskonflikt när migreringen har identifierat en Tableau Server-användare som matchar mer än en användaridentitet i det externa identitetsregistret.

När identitetskonflikter identifieras kan du lösa dem med något av följande alternativ:

- **Försök migrera igen** – Med det här alternativet flyttas de valda användaridentiteterna tillbaka till kön så de kan migreras igen. När migreringsprocesserna har körts igen är det möjligt att identitetskonflikter löser sig på egen hand, att de ursprungliga identitetskonflikterna återkommer eller att nya identitetskonflikter uppstår.
- **Bekräfta** – Med det här alternativet flyttas de valda användaridentiteterna till fliken Bekräftade. När du bekräftar användaridentiteter bekräftar du 1) att dessa användare inte har matchande användaridentiteter i ett identitetsregister och därför inte kommer att migreras, och 2) att dessa användare kommer inte att kunna logga in på Tableau Server efter att du aktiverat identitetstjänsten i [steg 3](#step3) nedan.
- **Omvärdera** – När konflikter redan har bekräftats flyttar detta alternativ tillbaka de valda användaridentiteterna till konfliktstatus, från fliken Bekräftade. Det här alternativet ger dig möjlighet att se den ursprungliga konflikten, lösa konflikten eller bekräfta identitetskonflikten igen.

### Snabbreferens: Identitetskonflikter

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;font-weight: bold;">Konflikttyp</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;font-weight: bold;">Gäller konfiguration</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;font-weight: bold;">Konfliktorsak</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;font-weight: bold;">Åtgärd</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alla fel</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Allt</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Den här fliken fångar upp alla identitetskonflikter som kategoriserats i flikarna Ingen matchning, Otydlig, Dubblett, Inte lokal och Okänd.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Försök migrera igen eller bekräfta</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Inga matchningar</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AD, LDAP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Användaridentiteterna har inga matchande användare i det externa identitetsregistret.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Försök migrera igen eller bekräfta</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Otydligt</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AD, LDAP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">För de angivna användaridentiteterna finns det mer än en möjlig matchning i det externa identitetsregistret.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Försök migrera igen, bekräfta eller välj en av de föreslagna användaridentiteterna</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Dubblett</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AD</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Två användaridentiteter skapades med endast ett AD-konto. Detta är en artefakt av gammal funktionalitet som inte stöds i identitetstjänsten.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Försök migrera igen eller bekräfta</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Inte lokal</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Lokal</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Användaridentiteter som är kopplade till ett identitetsregister som inte är lokalt. Denna konflikt uppstår eftersom manuella ändringar som inte stöds har utförts.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Försök migrera igen eller bekräfta</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Okänd</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Allt</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Denna konflikt kan tyda på ett internt Tableau Server-fel eller en identitetskonflikt som orsakats av en orsak som inte finns med i denna tabell.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Försök migrera igen eller bekräfta</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Bekräftat</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Allt</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Den här fliken fångar upp alla användaridentiteter som inte kommer att migreras. Dessa användare kommer inte att kunna logga in på Tableau Server efter att Tableau Server har konfigurerats för att använda identitetstjänsten.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Försök migrera igen eller bekräfta</td></tr></tbody></table>

Följ stegen nedan för att lösa en konflikt.

1. Logga in på Tableau Server som administratör.
2. Gå till den vänstra navigeringsrutan, välj Användare (eller Alla platser > Användare om Tableau Server har flera platser) och klicka sedan på sidan Identitetsmigrering.

1. Välj en eller flera användaridentiteter på fliken Alla fel eller på en av de konfliktspecifika flikarna.
2. På listrutemenyn Åtgärder klickar du på Försök migrera igen eller Bekräfta.
    
    Om du väljer ”Försök migrera igen” kan användaridentiteterna generera olika typer av konflikter. I det här fallet åtgärdar du konflikterna efter behov tills fliken Alla fel visar 0 som i bilden nedan.
    
    ![En sammanfattning för identitetsmigrering som visar noll fel.](/tableau/current/sv-se/server-linux/sv-se/Img/id_mig_failures_acknowledge.png)
    
    **Obs!** Användaridentiteter som bekräftats ignoreras i framtida synkroniseringar av Active Directory- och LDAP-grupper. Om användare som är associerade med de här användaridentiteterna behöver komma åt Tableau Server senare kan du läsa om det i [Felsöka problem med identitetsmigreringen](https://help.tableau.com/current/server-linux/sv-se/identity_migration_troubleshoot.htm#acknowledged).

## Steg 2: Slutför identitetsmigreringen

För att slutföra identitetsmigrering måste du, förutom att lösa eller hantera alla identitetskonflikter, gå igenom alla migreringsprocesser innan du kan aktivera identitetstjänsten för Tableau Server.

1. Gör _något_ av följande:
    
    - Om du vill köra identitetsmigreringen direkt klickar du på listrutepilen Redigera schema bredvid rubriken Migreringsöversikt och väljer sedan Kör nu.
        
        ![En listrutemeny för att redigera migreringsschemat, med alternativ för att inaktivera eller köra nu.](/tableau/current/sv-se/server-linux/sv-se/Img/id_mig_overview_runnow.png)
    - Alternativt kan du vänta på att migreringen ska köras under nästa schemalagda tid.
2. Kontrollera att migreringsöversikten visar 100 % slutförd på sidan Identitetsmigrering.
    
    ![En förloppsindikator för identitetsmigrering som indikerar 100 % slutförande.](/tableau/current/sv-se/server-linux/sv-se/Img/id_mig_complete.png)

## Steg 3: Konfigurera Tableau Server till att använda identitetstjänsten

När identitetsmigreringen är klar konfigurerar du Tableau Server till att använda identitetstjänsten för att säkerställa en säkrare och mer oföränderlig identitetsstruktur för användarens etablerings- och autentiseringsprocess.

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

## Steg 4: Kontrollera att identitetspooler körs

1. Kör följande kommandon:
    
    ```
    tsm configuration set -k features.IdentityPools -v true
    tsm pending-changes apply
    ```

**Obs!** Om du kör dessa kommandon startas Tableau Server om.