---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a62d58379d78d3016005d9db9d1c02731f7db502952e8bcf499d9c641c5ed94d
title: Over de identiteitsmigratie
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/identity_migration.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/identity_migration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 291c48ce03aa8052d13df8db50f43d9692582e6ec01953ddd447595054790c5c
description: Run the identity migration to move Tableau Server to use the Identity Service.
products:
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Over de identiteitsmigratie

Vanaf versie 2022.1 slaat Tableau Server identiteitsdata op en beheert deze met behulp van de Identiteitsservice. Identiteitsmigratie is een vereiste om [identiteitspools](https://help.tableau.com/current/server-linux/nl-nl/identity_pools.htm) te kunnen configureren en gebruiken.

> [!WARNING]
> 
> **Belangrijk:** als u de identiteitspoolfunctie niet wilt gebruiken, raden wij aan geen identiteitsmigratie uit te voeren. Als u de identiteitsmigratie uitvoert zonder plannen om identiteitspools te gebruiken, levert dit geen voordelen op voor uw Tableau Server-implementatie.

Voor bestaande implementaties kunt u, als u Tableau Server upgradet naar versie 2022.1 (of later) en een back-up van Tableau 2021.4 (of eerder) terugzet, de identiteitsmigratie starten nadat de upgrade van Tableau Server is voltooid om de nieuwe Identiteitsservice te vullen. Bij de identiteitsmigratie worden aanvullende Identiteitsservice-tabellen voor alle Tableau Server-gebruikers ingevuld. Deze tabellen worden vervolgens gebruikt om gebruikers via de Identiteitsservice te verifiëren. De migratie wordt op de achtergrond uitgevoerd en verstoort of belemmert het gebruik van Tableau Server door uw gebruikers niet.

Als beheerder kunt u de migratie bewaken en beheren, zoals het wijzigen van het tijdstip waarop de migratie wordt uitgevoerd of het oplossen van mogelijke migratieconflicten. Dit vindt plaats op een speciaal daarvoor bestemde **Identiteitsmigratie**\-pagina, die beschikbaar is via de gebruikerspagina van Tableau Server. Deze pagina is beschikbaar zolang het migratieproces duurt.

## Samenvatting van stappen voor bestaande implementaties

Voor nieuwe en bestaande implementaties moet u Tableau Server configureren voor gebruik van de Identiteitsservice nadat de migratie is voltooid. Zo kunt u profiteren van de verbeteringen in de identiteitsstructuur en identiteitspools configureren.

> [Stap 1: Voordat u begint](#step1)
> 
> [Stap 2: Nieuw schema en nieuwe aanmeldmogelijkheid inschakelen](#step2)
> 
> [Stap 3: Start de identiteitsmigratie](#step3)
> 
> [Stap 4: Voltooi de identiteitsmigratie](#step4)
> 
> [Stap 5: Configureer Tableau Server voor gebruik van de identiteitsservice](#step5)
> 
> [Stap 6: Schakel identiteitspools in](#step6)

### Kernbegrippen

- **Identiteitsservice** - een service in Tableau Server 2022.1 (en later) die verantwoordelijk is voor het beheer van gebruikersidentiteiten, waaronder verificatie en inrichting. De service maakt gebruik van een identiteitsschema waarin gebruikersidentiteiten worden weergegeven in Identiteitsservice-tabellen en de oude 'system\_users'-tabel.
- **Identiteitspools** - een tool die inrichtings- en verificatie-informatie gebruikt om gebruikerstoegang tot Tableau Server mogelijk te maken. Identiteitspools maken een meer gecentraliseerde en flexibele workflow voor het beheren van identiteiten mogelijk die is gebaseerd op de identiteitsservice voor het archiveren en beheren van gebruikersidentiteiten in Tableau Server.
- **Oudere identiteitenarchiefmodus** - een beperkt identiteitsschema dat wordt gebruikt door Tableau Server 2021.4 (en eerder), waarbij gebruikersidentiteiten alleen worden weergegeven in de oude 'system\_users'-tabel.
- **Identiteitsmigratie** - het auditproces waarbij bestaande Tableau Server-gebruikersidentiteiten worden beoordeeld, de externe identiteitenarchieven stroomopwaarts worden doorzocht op aanvullende identiteitsinformatie (indien van toepassing) en die die aanvullende identiteitsinformatie importeert in de Identiteitsservice.
- **Extern identiteitenarchief** - een type identiteitenarchief dat zich extern en stroomopwaarts van Tableau Server bevindt, waar alle identiteitsinformatie wordt opgeslagen en beheerd door een externe directoryservice (Active Directory (AD) of LDAP). Als dit is geconfigureerd, synchroniseert Tableau Server met de externe directory, zodat er een kopie van de identiteitsdata in Tableau Server aanwezig is.
- **Lokaal identiteitenarchief** - een type identiteitenarchief dat wordt geleverd door Tableau Server. Als dit is geconfigureerd, slaat Tableau Server identiteitsdata op en beheert deze in het Tableau Server-archief zonder dat er een externe directory voor deze data is geconfigureerd.
- **Systeemgebruiker** - een Tableau Server-gebruiker. Een gebruiker komt overeen met een aanmeldingsrecord ("system\_users") in zowel de Identiteitsservice (in de "system\_users\_identities"-tabel) als in de verouderde identiteitenarchiefmodus. Aan een 'system\_users'-record kunnen mogelijk meerdere gebruikersidentiteiten worden gekoppeld, die zich bij meerdere sites kunnen aanmelden. De koppeling tussen een 'system\_users'-record en sites wordt gedefinieerd in de 'users'-tabel.

### Doel van de identiteitsmigratie

Wanneer u een back-up van Tableau Server maakt, worden identiteitsdata opgeslagen in het identiteitsschema dat wordt gebruikt door de versie van Tableau Server waarvoor de back-up is gemaakt. De migratie is nodig om identiteitsdata uit het identiteitsschema dat in de back-up wordt gebruikt, over te zetten naar het identiteitsschema dat door de identiteitsservice wordt gebruikt.

**Identiteitsschema van Tableau Server 2021.4 en eerder**

![Een diagram van een applicatieservice met twee vakken met de labels "system\_users" en "domains".](/tableau/current/nl-nl/server-linux/nl-nl/Img/id_mig_tables_legacy.png)

Het identiteitsschema dat door de oude identiteitenarchiefmodus wordt gebruikt, bestaat uit twee tabellen: 'system\_users' en 'domains'.

**Identiteitsschema van Tableau Server 2022.1 en later**

![Een diagram dat de databasetabellen voor de identiteitsservice aangeeft.](/tableau/current/nl-nl/server-linux/nl-nl/Img/id_mig_tables.png)

Het identiteitsschema dat door de Identiteitsservice wordt gebruikt, omvat de oude 'system\_users'-tabellen en aanvullende Identiteitsservice-tabellen (\*\_identity\_stores en \*identities) waarin meer identiteitsinformatie wordt vastgelegd. De extra tabellen zorgen ervoor dat er minder problemen optreden die kunnen worden veroorzaakt door wijzigingen stroomopwaarts in de externe identiteitenarchieven.

### Wat gebeurt er tijdens de identiteitsmigratie?

Wanneer informatie over gebruikersidentiteiten wordt gemigreerd, worden identiteitsdata die zijn opgeslagen in de oude 'system\_users'-tabel aangevuld met de Identiteitsservice-tabellen.

Het type Identiteitsservice-tabellen waarmee de identiteitsinformatie wordt aangevuld, is afhankelijk van het type identiteitenarchief waarvoor Tableau Server is geconfigureerd: lokaal, Active Directory (AD) of Lightweight Directory Access Protocol (LDAP).

- Voor identiteitenarchieven het type **AD** nemen Identiteitsservice-tabellen alleen ondubbelzinnige kenmerken of kenmerken over die niet in dezelfde databaserecord zijn opgeslagen.
    
    Zo kunnen sAMAccountNAme en userPrincipalName (UPN) worden opgeslagen in dezelfde naamrecord van een oude 'systems\_users'-tabel, wat zich kan voordoen als gevolg van een complexe reeks regels. In de meeste gevallen kan de migratie de gebruikersidentiteit correct interpreteren en succesvol migreren. Als de migratie echter onduidelijke resultaten oplevert, moet u de onduidelijkheid handmatig bevestigen of het conflict handmatig oplossen via de speciale pagina Identiteitsmigratie. Zie [Identiteitsmigratieconflicten oplossen](https://help.tableau.com/current/server-linux/nl-nl/identity_migration_conflicts.htm) voor meer informatie.
- Voor identiteitenarchieven van het type **LDAP**, zoals AD-identiteitenarchieftypen, nemen Identiteitsservice-tabellen alleen ondubbelzinnige kenmerken over. In de meeste gevallen kan de migratie de gebruikersidentiteit correct interpreteren en succesvol migreren. Als de migratie echter onduidelijke resultaten oplevert, moet u de onduidelijkheid handmatig bevestigen of het conflict handmatig oplossen via de speciale pagina Identiteitsmigratie. Zie [Identiteitsmigratieconflicten oplossen](https://help.tableau.com/current/server-linux/nl-nl/identity_migration_conflicts.htm) voor meer informatie.
- Voor identiteitenarchieven van het type **Lokaal** nemen Identiteitsservice-tabellen de gebruikers- en domeinvelden rechtstreeks over. Dit betekent dat u geen aanvullende informatie hoeft te verstrekken of handmatig een oplossing hoeft te zoeken. Wanneer Tableau Server is geconfigureerd voor dit type identiteitenarchief, vindt de migratie van gebruikersidentiteiten plaats na het back-up- en herstelproces van Tableau Server.

## Voer de identiteitsmigratie uit

### Stap 1: Voordat u begint

Voordat u begint, moet u hieronder uw Tableau Server-versie en - upgrademethode (indien van toepassing) kiezen om de volgende stappen in de identiteitsmigratie te bepalen.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">Upgrade van</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">Upgrade naar</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">Upgrademethode</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">Volgende stappen</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">N.v.t.</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Server-versies: 2022.1.0 (en later), 2022.3.0 (en later), 2023.1 (en later) en later</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nieuwe installatie</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ga naar <a href="#step2">Stap 2</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Server-versies: 2022.1-2022.1.7, 2022.3-2022.3.9 of 2023.1-2023.1.5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Server-versies: 2022.1.8 (en later), 2022.3.10 (en later), 2023.1.6 (en later) en later</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">N.v.t.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Hebt u het nieuwe schema voor aanmelden ingeschakeld (d.w.z. <code>wgserver.authentication.legacy_identity_mode.enabled -v false</code>)?</p><ul><li><p>Zo niet, ga dan naar <a href="#step2">Stap 2</a>.</p></li><li><p>Zo ja, ga dan naar <a href="#step6">Stap 6</a>.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Server-versies: 2021.4.x of eerder</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Server-versies: 2022.1.8 (en later), 2022.3.10 (en later), 2023.1.6 (en later) en later</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">N.v.t.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ga naar <a href="#step2">Stap 2</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Tableau Server-versies: 2021.4.x of eerder</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Tableau Server-versies: 2022.1.0-2022.1.7, 2022.3.0-2022.3.9 of 2023.1.0-2023.1.5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Als u een <b>Blauwe/groene upgrade</b> uitvoert of voor <b>handmatig upgraden</b> van Tableau Server kiest door 1) Tableau Server op een nieuwe machine te installeren en vervolgens 2) <b>een back-up van Tableau Server te maken en deze te herstellen met behulp van de <a href="https://help.tableau.com/current/server-linux/nl-nl/cli_maintenance_tsm.htm#tsm">tsm maintenance (backup and restore)</a>-opdrachten</b>, moet u enkele aanvullende stappen uitvoeren om de migratie te starten.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ga naar <a href="https://help.tableau.com/current/server-linux/nl-nl/identity_migration_troubleshoot.htm" class="xref">Problemen met de identiteitsmigratie oplossen</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Als u een <b>“in-place” upgrade van één server of meerdere knooppunten</b> van Tableau Server uitvoert met behulp van de hier beschreven methode, hoeft u geen extra stappen uit te voeren om de migratie te starten. De migratie start nadat de upgrade van Tableau Server naar versie 2022.1 (of later) is voltooid.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ga naar <a href="#step2">Stap 2</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Als u een <b>handmatig upgrade</b> van Tableau Server uitvoert door 1) Tableau Server op een nieuwe machine te installeren en vervolgens 2) <b>configuratie- en topologie-informatie exporteert en importeert met behulp van <a href="https://help.tableau.com/current/server-linux/nl-nl/cli_settings_tsm.htm">tsm settings (export and import)</a>-opdrachten</b>, hoeft u verder geen stappen uit te voeren om de migratie te starten. De migratie start nadat het importproces op de nieuwe Tableau Server-machine is voltooid.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Ga naar <a href="#step2">Stap 2</a>.</td></tr></tbody></table>

### Stap 2: Nieuw schema en nieuwe aanmeldmogelijkheid inschakelen

Voordat de identiteitsmigratie wordt gestart, moet het nieuwe identiteitsschema worden ingeschakeld met de tsm-opdracht [features.NewIdentityMode](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm#identity_mode_new) en om aanmelding bij Tableau Server te blijven toestaan terwijl het identiteitsmigratieproces wordt uitgevoerd door de tsm-opdrachten [wgserver.authentication.legacy\_identity\_mode.enabled](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm#legacy_identity_mode) of [tsm authentication legacy-identity-mode <commands>](https://help.tableau.com/current/server-linux/nl-nl/cli_authentication_tsm.htm#tsm_identity_mig_legacy).

1. Open een opdrachtprompt als beheerder op het eerste knooppunt (waarop TSM is geïnstalleerd) in het cluster.
2. Voer de volgende opdracht uit:
    
    ```
    tsm configuration set -k features.NewIdentityMode -v true
    ```
3. Voer de volgende opdrachten uit, afhankelijk van de versie van Tableau Server die u gebruikt:
    
    - Voor Tableau Server-versies 2022.1.8 (en later), 2022.3.10 (en later), 2023.1.6 (en later), en later:
        
        ```
        tsm configuration set -k wgserver.authentication.legacy_identity_mode.enabled -v true
        tsm pending-changes apply
        ```
    - Voor Tableau Server-versies 2022.1.0-2022.1.7, 2022.3-2022.3.9 of 2023.1-2023.1.5:
        
        ```
        tsm authentication legacy-identity-mode enable
        tsm pending-changes apply
        ```
    
    **Opmerking:** wanneer u deze opdrachten uitvoert, wordt Tableau Server opnieuw opgestart.

### Stap 3: Start de identiteitsmigratie

**Opmerking:** Als u een upgrade hebt uitgevoerd naar Tableau Server-versie 2022.1-2022.1.7, 2022.3-2022.3.9 of 2023.1-2023.1.5, wordt de identiteitsmigratie standaard gestart en kunt u doorgaan naar [Stap 4: Voltooi de identiteitsmigratie](#step4).

Om de identiteitsmigratie te starten, moet u de identiteitsmigratiefunctie inschakelen met behulp van de tsm-opdracht [features.IdentityMigrationBackgroundJob](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm#identity_migration).

1. Voer de volgende opdracht uit:
    
    ```
    tsm configuration set -k features.IdentityMigrationBackgroundJob -v true
    ```

Nadat de identiteitsmigratie is begonnen, verwijzen wij u naar een melding in Tableau Server met een link naar de pagina Identiteitsmigratie. Op de pagina Identiteitsmigratie kunt u de status van de identiteitsmigratie en identiteitsconflicten controleren die moeten worden opgelost.

### Stap 4: Voltooi de identiteitsmigratie

**Opmerking**: Sla deze stap over als u een nieuwe installatie uitvoert.

Om de identiteitsmigratie te voltooien, moeten alle identiteitsconflicten worden opgelost of bevestigd voordat u de identiteitsservice voor Tableau Server kunt inschakelen.

1. Meld u als beheerder aan bij Tableau Server.
2. Selecteer in het linker navigatiedeelvenster Gebruikers (of Alle sites > Gebruikers voor een Tableau Server met meerdere sites) en klik vervolgens op de pagina Identiteitsmigratie om te controleren of de migratie is gestart.
    
    U kunt de voortgang ervan bewaken en beheren via de speciale pagina Identiteitsmigratie, die beschikbaar is op de pagina Gebruikers van Tableau Server. Zie [De identiteitsmigratie beheren](https://help.tableau.com/current/server-linux/nl-nl/identity_migration_manage.htm) voor meer informatie.
3. Los alle identiteitsconflicten op of bevestig ze zoals beschreven in [Identiteitsmigratieconflicten oplossen](https://help.tableau.com/current/server-linux/nl-nl/identity_migration_conflicts.htm), zodat op het tabblad Alle fouten "0" wordt weergegeven, zoals in de afbeelding hieronder.
    
    ![Samenvatting van identiteitsmigratie met nul fouten.](/tableau/current/nl-nl/server-linux/nl-nl/Img/id_mig_failures_acknowledge.png)
4. Voer _een_ van de volgende handelingen uit:
    
    - Als u de identiteitsmigratietaak nu wilt uitvoeren, klikt u naast de kop Migratieoverzicht op de vervolgkeuzepijl Planning bewerken en selecteert u vervolgens Nu uitvoeren.
        
        ![Vervolgkeuzemenu voor het bewerken van het migratieschema met opties om dit uit te schakelen of nu uit te voeren.](/tableau/current/nl-nl/server-linux/nl-nl/Img/id_mig_overview_runnow.png)
    - U kunt er ook voor kiezen om te wachten tot de migratietaak op het eerstvolgende geplande tijdstip wordt uitgevoerd.
5. Nadat de migratie is voltooid, controleert u op de pagina Identiteitsmigratie of het migratieoverzicht het volgende weergeeft: 100% compleet.
    
    ![De voortgangsbalk voor de identiteitsmigratie geeft aan dat de migratie 100% voltooid is.](/tableau/current/nl-nl/server-linux/nl-nl/Img/id_mig_complete.png)

### Stap 5: Configureer Tableau Server voor gebruik van de identiteitsservice

Nadat de identiteitsmigratie is voltooid, configureert u Tableau Server om de identiteitsservice te gebruiken.

1. Open een opdrachtprompt als beheerder op het eerste knooppunt (waar TSM is geïnstalleerd) in het cluster.
2. Voer de volgende opdrachten uit, afhankelijk van de versie van Tableau Server die u gebruikt:
    
    - Voor Tableau Server-versies 2022.1.8 (en later), 2022.3.10 (en later), 2023.1.6 (en later), en later:
        
        ```
        tsm configuration set -k wgserver.authentication.legacy_identity_mode.enabled -v false
        ```
    - Voor Tableau Server-versies 2022.1-2022.1.7, 2022.3-2022.3.9 of 2023.1-2023.1.5:
        
        ```
        tsm authentication legacy-identity-mode disable
        ```
    
    **Opmerking:** Nadat u een van de bovenstaande opdrachten hebt uitgevoerd, wordt de speciale pagina Identiteitsmigratie verwijderd en is deze niet langer toegankelijk. De pagina is alleen toegankelijk als `tsm configuration set -k wgserver.authentication.legacy_identity_mode.enabled` is `true` of `tsm authentication legacy-identity-mode` is ingeschakeld.

Nadat Tableau Server is geconfigureerd voor het gebruik van de identiteitsservice, zoekt Tableau Server, wanneer gebruikers zich bij Tableau Server aanmelden, naar hun gebruikersidentiteiten met behulp van hun ID's in de geconfigureerde identiteitenarchief. Op basis van de identificatiedata worden de universele unieke identificatiedata (UUID) geretourneerd en gebruikt om aan bestaande Tableau Server-gebruikersidentiteiten te koppelen. Dit proces genereert vervolgens sessies voor de gebruikers en voltooit de verificatieworkflow.

### Stap 6: Schakel identiteitspools in

Wanneer u de identiteitsmigratie hebt voltooid en de identiteitsservice hebt ingeschakeld, schakelt u de functie voor identiteitspools in ter voorbereiding op de configuratie van [identiteitspools](https://help.tableau.com/current/server-linux/nl-nl/identity_migration_manage.htm).

1. Voer de volgende opdrachten uit:
    
    ```
    tsm configuration set -k features.IdentityPools -v true
    tsm pending-changes apply
    ```

**Opmerking:** wanneer u deze opdrachten uitvoert, wordt Tableau Server opnieuw opgestart.

## Andere artikelen in deze sectie