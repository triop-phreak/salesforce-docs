---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 85eaf4f52e5b233858e05a0d1008d053b0bb9982f3374c3463852b87736c7e81
title: Hantera identitetsmigrering
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/identity_migration_manage.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/identity_migration_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 669968a65e6f3f8f84d74814519f9b8b73905a45c95c0f49a1aaeaa6ccc25dae
description: Monitor and manage identity migration jobs and settings on Tableau Server.
products:
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Hantera identitetsmigrering

Som administratör kan du övervaka och hantera identitetsmigreringen, bland annat ändringar i körningen av migreringsjobb, via den dedikerade sidan Identitetsmigrering som finns på sidan Användare i Tableau Server. Den här sidan är tillgänglig under hela migreringsprocessen.

![En översiktssida för identitetsmigrering.](/tableau/current/sv-se/server-linux/sv-se/Img/id_mig_main.png)

Migreringsjobben har utformats för att köras i bakgrunden utan att störa användningen av Tableau Server. Om det behövs kan du emellertid ändra hur ofta migreringsjobben körs samt när de körs och hur länge.

Migreringen kan ta allt från 3 minuter till 10 dagar, beroende på Tableau Server-driftsättningens storlek och vilka ändringar av standardinställningarna som gjorts under migreringen. Om du t.ex. har 10 000 användare tar migreringen runt 30 minuter.

**Obs!** Alla autentiseringsfunktioner och användarrelaterade funktioner fungerar som vanligt när migreringsjobben körs.

## Hantera identitetsmigreringsjobb

Du kan hantera följande aspekter av identitetsmigreringen:

Lösa identitetskonflikter

Information om granskning av eventuella identitetskonflikter under migreringen finns i [Lösa konflikter vid identitetsmigrering](https://help.tableau.com/current/server-linux/sv-se/identity_migration_conflicts.htm).

Ändra dagligt schema för migreringsjobb

1. Logga in på Tableau Server som administratör.
2. Gå till den vänstra navigeringsrutan, välj Användare (eller Alla platser > Användare om Tableau Server har flera platser) och klicka sedan på sidan Identitetsmigrering.

1. Klicka på knappen Redigera schema intill rubriken Migreringsöversikt.
2. Du kan ändra när och hur ofta jobben ska köras i dialogrutan Redigera scheman.
    
    **Obs!** Du kan ignorera alternativen Prioritet och Genomförande i den här dialogrutan.
    
    ![Dialogrutan Redigera schema med alternativ för att redigera migreringsfrekvensen.](/tableau/current/sv-se/server-linux/sv-se/Img/id_mig_schedule.png)
3. Klicka på Uppdatera när du är klar.

Starta ett migreringsjobb

1. Logga in på Tableau Server som administratör.
2. Gå till den vänstra navigeringsrutan, välj Användare (eller Alla platser > Användare om Tableau Server har flera platser) och klicka sedan på sidan Identitetsmigrering.

1. Välj en eller flera användare på valfri flik.
2. Välj Försök migrera igen eller Bekräfta i menyn Åtgärder, beroende på vad du vill göra.
    
    ![Listrutemenyn Åtgärder för identitetsmigrering, med alternativen Försök migrera igen eller Bekräfta.](/tableau/current/sv-se/server-linux/sv-se/Img/id_mig_actions.png)
3. Klicka på listrutan Redigera schema intill rubriken Migreringsöversikt.
4. Välj Kör nu.
    
    ![En listrutemeny för att redigera migreringsschemat, med alternativet Kör nu markerat.](/tableau/current/sv-se/server-linux/sv-se/Img/id_mig_runnow.png)

Pausa identitetsmigreringen

1. Logga in på Tableau Server som administratör.
2. Gå till den vänstra navigeringsrutan, välj Användare (eller Alla platser > Användare om Tableau Server har flera platser) och klicka sedan på sidan Identitetsmigrering.

1. Klicka på listrutan Redigera schema intill rubriken Migreringsöversikt.
2. Välj Inaktivera.

Starta om identitetsmigreringen

1. Logga in på Tableau Server som administratör.
2. Gå till den vänstra navigeringsrutan, välj Användare (eller Alla platser > Användare om Tableau Server har flera platser) och klicka sedan på sidan Identitetsmigrering.

1. Klicka på listrutan Redigera schema intill rubriken Migreringsöversikt.
2. Välj Aktivera.

## Ändra inställningarna för identitetsmigrering

Minska eventuell belastning på Tableau Server under identitetsmigreringen genom att konfigurera migreringen med de standardinställningar som visas nedan.

### Migreringsinställningar

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;text-align: center;">Typ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;text-align: center;">tsm-kommando</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;text-align: center;">Standard</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Procedur</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Jobbschema</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ej tillämpligt</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">03.00, dagligen till slutförd</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Kan konfigureras på sidan Identitetsmigrering, läs <a href="#schedule" class="xref">Ändra dagligt schema för migreringsjobb</a> ovan.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Användaridentitetsbegäranden per sekund (frekvens)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tsm authentication identity-migration configure -–rate</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Upp till 5</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" rowspan="2"><p>Vid behov kan du använda kommandot <code>tsm authentication identity-migration</code> för att ändra migreringsinställningarna ovan med hjälp av stegen nedan.</p><ol><li value="1">Öppna en kommandotolk som administratör på den första noden (där TSM är installerat) i klustret.</li><li value="2"><p>Kör ett eller båda kommandon som beskrivs i <a href="https://help.tableau.com/current/server-linux/sv-se/cli_authentication_tsm.htm#tsm_identity_mig_config"><code>tsm authentication identity-migration</code></a>.</p><p>Du kan t.ex. ändra körtiden för individuella jobb och frekvens baserat på deras standardvärden med följande kommandon:</p><p><code>tsm authentication identity-migration configure --job-run-time 180 --rate 3</code></p></li></ol></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Körtid för individuella jobb</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tsm authentication identity-migration configure -–job-run-time</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">120&nbsp;minuter</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><a name="enable"></a>Aktivera identitetsmigrering</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>tsm configuration set -k features.IdentityMigrationBackgroundJob</code></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>false</code></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Om identitetsmigrering aktiveras kan Tableau Server använda identitetstjänsten för att lagra och hantera information om användaridentiteter.</p><ol><li value="1"><p>Öppna en kommandotolk som administratör på den initiala noden (där TSM installerats) i klustret.</p></li><li value="2"><p>Kör följande kommando:</p><p><code>tsm configuration set -k features.IdentityMigrationBackgroundJob -v true</code></p></li></ol><p><b>Obs!</b> Identitetsmigreringen och identitetstjänsten är en förutsättning för att vissa saker som <a href="https://help.tableau.com/current/server-linux/sv-se/identity_pools.htm" target="_blank">identitetspooler</a> ska kunna användas. Mer information om tsm-kommandot finns i avsnittet <a href="https://help.tableau.com/current/server-linux/sv-se/cli_configuration-set_tsm.htm#identity_migration" class="xref">features.IdentityMigrationBackgroundJob</a>.</p></td></tr></tbody></table>

### Inaktivera identitetsmigrering

Om du har uppgraderat till Tableau Server version 2021.4.21, 2022.1.17, 2022.3.9 och 2023.1.5 kan du behöva inaktivera identitetsmigrering. Om identitetsmigrering inaktiveras kan Tableau Server inte använda identitetstjänsten för att lagra och hantera information om användaridentiteter.

1. Öppna en kommandotolk som administratör på den initiala noden (där TSM installerats) i klustret.
2. Kör följande kommando:
    
    `tsm configuration set -k features.IdentityMigrationBackgroundJob -v false`

**Obs!** Identitetsmigreringen och identitetstjänsten är en förutsättning för att vissa saker som [identitetspooler](https://help.tableau.com/current/server-linux/sv-se/identity_pools.htm) ska kunna användas.

## Slutför identitetsmigreringen och konfigurera identitetstjänsten

När alla användarkonflikter har åtgärdats och migreringsjobben körs, måste du konfigurera Tableau Server att använda identitetstjänsten för att slutföra identitetsmigreringen.

### Steg 1: Validera och slutför identitetsmigreringen

1. Logga in på Tableau Server som administratör.
2. Från den vänstra navigeringsrutan, välj Användare (eller Alla platser > Användare för en Tableau Server på flera platser) och klicka sedan på sidan Identitetsmigrering för att verifiera att migreringen har startat.
    
    Du kan övervaka och hantera förloppet med hjälp av den dedikerade sidan för identitetsmigrering som finns tillgänglig från samma sida som användaren av Tableau Server använder. Du hittar mer information i [Hantera identitetsmigrering](#).
3. Lös eller bekräfta alla identitetskonflikter enligt beskrivningen i [Lösa konflikter vid identitetsmigrering](https://help.tableau.com/current/server-linux/sv-se/identity_migration_conflicts.htm) så att fliken Alla fel visar 0 som i bilden nedan.
    
    ![En sammanfattning för identitetsmigrering som visar noll fel.](/tableau/current/sv-se/server-linux/sv-se/Img/id_mig_failures_acknowledge.png)
4. Gör _något_ av följande:
    
    - För att köra identitetsmigreringsjobbet nu, klicka på listmenyn Redigera schema bredvid rubriken Migrationsöversikt och välj sedan Kör nu.
        
        ![En listrutemeny för att redigera migreringsschemat, med alternativ för att inaktivera eller köra nu.](/tableau/current/sv-se/server-linux/sv-se/Img/id_mig_overview_runnow.png)
    - Som ett alternativ kan du vänta tills migreringsjobbet körs under nästa schemalagda tid.
5. När migreringen har slutförts verifierar du att migreringsöversikten visar 100% complete på sidan Identitetsmigrering,.
    
    ![En förloppsindikator för identitetsmigrering som indikerar 100 % slutförande.](/tableau/current/sv-se/server-linux/sv-se/Img/id_mig_complete.png)

### Steg 2: Konfigurera Tableau Server till att använda identitetstjänsten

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

### Steg 3: Aktivera identitetspooler

1. Kör följande kommandon:
    
    ```
    tsm configuration set -k features.IdentityPools -v true
    tsm pending-changes apply
    ```

**Obs!** Om du kör dessa kommandon startas Tableau Server om.