---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 064efc6b4ccdf5db622deabd1c31ace9597714a7798f27d9bc85b9860c8e59af
title: De identiteitsmigratie beheren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/identity_migration_manage.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/identity_migration_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 473cd602470d885b24911528349c2a082d99d387df60c4ac43485a7df3939b57
description: Monitor and manage identity migration jobs and settings on Tableau Server.
products:
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# De identiteitsmigratie beheren

Als beheerder kunt u de identiteitsmigratie bewaken en beheren, waaronder het tijdstip wijzigen waarop de migratietaken worden uitgevoerd. U doet dit op de speciale pagina Identiteitsmigratie, die beschikbaar is op de pagina Gebruikers van Tableau Server. Deze pagina is beschikbaar zolang het migratieproces duurt.

![Pagina met overzicht van de identiteitsmigratie.](/tableau/current/nl-nl/server-linux/nl-nl/Img/id_mig_main.png)

De migratietaken zijn ontworpen om op de achtergrond te worden uitgevoerd, zonder het gebruik van Tableau Server te onderbreken of verstoren. Indien nodig kunt u echter aanpassingen aanbrengen die van invloed zijn op hoe vaak er migratietaken worden uitgevoerd, wanneer de migratietaken worden uitgevoerd en hoelang de migratietaken kunnen worden uitgevoerd.

Over het algemeen kan de migratie 3 minuten tot 10 dagen duren, afhankelijk van de grootte van uw Tableau Server-implementatie en eventuele wijzigingen in de standaardinstellingen die u tijdens de migratie aanbrengt. Als u bijvoorbeeld 10.000 gebruikers hebt, kan de migratie ongeveer 30 minuten duren.

**Opmerking:** Terwijl de migratietaken worden uitgevoerd, werken alle verificatie- en gebruikersgerelateerde functies normaal.

## Identiteitsmigratietaken beheren

U kunt de volgende aspecten van de identiteitsmigratie beheren.

Identiteitsconflicten oplossen

Voor een overzicht van de identiteitsconflicten die u tijdens de migratie kunt tegenkomen, verwijzen wij u naar [Identiteitsmigratieconflicten oplossen](https://help.tableau.com/current/server-linux/nl-nl/identity_migration_conflicts.htm).

Wijzig de dagelijkse migratietaakplanning

1. Meld u als beheerder aan bij Tableau Server.
2. Selecteer in het linker navigatiedeelvenster Gebruikers (of Alle sites > Gebruikers voor een Tableau Server met meerdere sites) en klik vervolgens op de pagina Identiteitsmigratie.

1. Klik naast de kop Migratieoverzicht op de knop Planning bewerken.
2. In het dialoogvenster Planning bewerken kunt u wijzigen wanneer en hoe vaak taken kunnen worden uitgevoerd.
    
    **Opmerking:** u kunt de opties Prioriteit en Uitvoering in dit dialoogvenster negeren.
    
    ![Het dialoogvenster Schema bewerken met opties voor het bewerken van de frequentie van migraties.](/tableau/current/nl-nl/server-linux/nl-nl/Img/id_mig_schedule.png)
3. Klik op Bijwerken als u klaar bent.

Een migratietaak starten

1. Meld u als beheerder aan bij Tableau Server.
2. Selecteer in het linker navigatiedeelvenster Gebruikers (of Alle sites > Gebruikers voor een Tableau Server met meerdere sites) en klik vervolgens op de pagina Identiteitsmigratie.

1. Selecteer op een willekeurig tabblad een of meerdere gebruikers.
2. Selecteer in het menu Acties de optie Migratie opnieuw proberen of Erkennen, afhankelijk van wat u wilt doen.
    
    ![Keuzemenu voor identiteitsmigratieacties met de opties Migratie opnieuw proberen of Erkennen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/id_mig_actions.png)
3. Klik naast de kop Migratieoverzicht op de vervolgkeuzepijl bij Planning bewerken.
4. Selecteer Nu uitvoeren.
    
    ![Keuzemenu voor het bewerken van het migratieschema, waarbij de optie om deze nu uit te voeren is gemarkeerd.](/tableau/current/nl-nl/server-linux/nl-nl/Img/id_mig_runnow.png)

Onderbreek de identiteitsmigratie

1. Meld u als beheerder aan bij Tableau Server.
2. Selecteer in het linker navigatiedeelvenster Gebruikers (of Alle sites > Gebruikers voor een Tableau Server met meerdere sites) en klik vervolgens op de pagina Identiteitsmigratie.

1. Klik naast de kop Migratieoverzicht op de vervolgkeuzepijl bij Planning bewerken.
2. Selecteer Uitschakelen.

Start de identiteitsmigratie opnieuw

1. Meld u als beheerder aan bij Tableau Server.
2. Selecteer in het linker navigatiedeelvenster Gebruikers (of Alle sites > Gebruikers voor een Tableau Server met meerdere sites) en klik vervolgens op de pagina Identiteitsmigratie.

1. Klik naast de kop Migratieoverzicht op de vervolgkeuzepijl bij Planning bewerken.
2. Selecteer Inschakelen.

## Instellingen voor Identiteitsmigratie wijzigen

Om de mogelijke belasting van uw Tableau Server als gevolg van de identiteitsmigratie te beperken, is de migratie zodanig geconfigureerd dat deze wordt uitgevoerd met de hieronder vermelde standaardinstellingen.

### Migratie-instellingen

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;text-align: center;">Type</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;text-align: center;">tsm-opdracht</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;text-align: center;">Standaard</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Procedure</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Werkplanning</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">N.v.t.</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">03:00 uur, dagelijks tot voltooid</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Configureerbaar op de pagina Identiteitsmigratie. Zie <a href="#schedule" class="xref">Wijzig de dagelijkse migratietaakplanning</a> hierboven.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gebruikersidentiteitsaanvragen per seconde (snelheid)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tsm authentication identity-migration configure -–rate</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tot 5</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" rowspan="2"><p>Indien nodig kunt u met de opdracht <code>tsm authentication identity-migration</code> en de onderstaande stappen de hierboven vermelde migratie-instellingen wijzigen.</p><ol><li value="1">Open een opdrachtprompt als beheerder op het eerste knooppunt (waarop TSM is geïnstalleerd) in het cluster.</li><li value="2"><p>Voer een of beide opdrachten uit die beschreven staan in <a href="https://help.tableau.com/current/server-linux/nl-nl/cli_authentication_tsm.htm#tsm_identity_mig_config"><code>tsm authentication identity-migration</code></a>.</p><p>Als u bijvoorbeeld de standaardwaarden voor de uitvoeringstijd en snelheid van een afzonderlijke taak wilt wijzigen, kunt u de volgende opdracht uitvoeren:</p><p><code>tsm authentication identity-migration configure --job-run-time 180 --rate 3</code></p></li></ol></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Individuele looptijd van taak</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tsm authentication identity-migration configure -–job-run-time</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">120 minuten</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><a name="enable"></a>Identiteitsmigratie inschakelen</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>tsm configuration set -k features.IdentityMigrationBackgroundJob</code></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>false</code></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Door de identiteitsmigratie in te schakelen, kan Tableau Server de identiteitsservice gebruiken om identiteitsdata van gebruikers op te slaan en te beheren.</p><ol><li value="1"><p>Open een opdrachtprompt als beheerder op het eerste knooppunt (waarop TSM is geïnstalleerd) in het cluster.</p></li><li value="2"><p>Voer de volgende opdracht uit:</p><p><code>tsm configuration set -k features.IdentityMigrationBackgroundJob -v true</code></p></li></ol><p><b>Opmerking:</b> de identiteitsmigratie en het gebruik van de identiteitsservice is een vereiste voor bepaalde mogelijkheden, zoals <a href="https://help.tableau.com/current/server-linux/nl-nl/identity_pools.htm" target="_blank">Identiteitspools</a>. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm#identity_migration" class="xref">features.IdentityMigrationBackgroundJob</a> voor meer informatie over de tsm-opdracht.</p></td></tr></tbody></table>

### Identiteitsmigratie uitschakelen

Als u een upgrade hebt uitgevoerd naar Tableau Server-versie 2021.4.21, 2022.1.17, 2022.3.9 of 2023.1.5, moet u de identiteitsmigratie mogelijk uitschakelen. Door de identiteitsmigratie uit te schakelen, kan Tableau Server de identiteitsservice niet gebruiken om identiteitsdata van gebruikers op te slaan en te beheren.

1. Open een opdrachtprompt als beheerder op het eerste knooppunt (waarop TSM is geïnstalleerd) in het cluster.
2. Voer de volgende opdracht uit:
    
    `tsm configuration set -k features.IdentityMigrationBackgroundJob -v false`

**Opmerking:** de identiteitsmigratie en het gebruik van de identiteitsservice is een vereiste voor bepaalde mogelijkheden, zoals [Identiteitspools](https://help.tableau.com/current/server-linux/nl-nl/identity_pools.htm).

## Voltooi de identiteitsmigratie en configureer de identiteitsservice

Nadat alle gebruikersconflicten zijn opgelost of verwerkt en de migratietaken zijn uitgevoerd, moet u Tableau Server configureren voor gebruik van de identiteitsservice om het identiteitsmigratieproces te voltooien.

### Stap 1: Valideer en voltooi de identiteitsmigratie

1. Meld u als beheerder aan bij Tableau Server.
2. Selecteer in het linker navigatiedeelvenster Gebruikers (of Alle sites > Gebruikers voor een Tableau Server met meerdere sites) en klik vervolgens op de pagina Identiteitsmigratie om te controleren of de migratie is gestart.
    
    U kunt de voortgang ervan bewaken en beheren via de speciale pagina Identiteitsmigratie, die beschikbaar is op de pagina Gebruikers van Tableau Server. Zie [De identiteitsmigratie beheren](#) voor meer informatie.
3. Los alle identiteitsconflicten op of bevestig ze zoals beschreven in [Identiteitsmigratieconflicten oplossen](https://help.tableau.com/current/server-linux/nl-nl/identity_migration_conflicts.htm), zodat op het tabblad Alle fouten "0" wordt weergegeven, zoals in de afbeelding hieronder.
    
    ![Samenvatting van identiteitsmigratie met nul fouten.](/tableau/current/nl-nl/server-linux/nl-nl/Img/id_mig_failures_acknowledge.png)
4. Voer _een_ van de volgende handelingen uit:
    
    - Als u de identiteitsmigratietaak nu wilt uitvoeren, klikt u naast de kop Migratieoverzicht op de vervolgkeuzepijl Planning bewerken en selecteert u vervolgens Nu uitvoeren.
        
        ![Vervolgkeuzemenu voor het bewerken van het migratieschema met opties om dit uit te schakelen of nu uit te voeren.](/tableau/current/nl-nl/server-linux/nl-nl/Img/id_mig_overview_runnow.png)
    - U kunt er ook voor kiezen om te wachten tot de migratietaak op het eerstvolgende geplande tijdstip wordt uitgevoerd.
5. Nadat de migratie is voltooid, controleert u op de pagina Identiteitsmigratie of het migratieoverzicht het volgende weergeeft: 100% compleet.
    
    ![De voortgangsbalk voor de identiteitsmigratie geeft aan dat de migratie 100% voltooid is.](/tableau/current/nl-nl/server-linux/nl-nl/Img/id_mig_complete.png)

### Stap 2: Configureer Tableau Server voor gebruik van de identiteitsservice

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

### Stap 3: Schakel identiteitspools in

1. Voer de volgende opdrachten uit:
    
    ```
    tsm configuration set -k features.IdentityPools -v true
    tsm pending-changes apply
    ```

**Opmerking:** wanneer u deze opdrachten uitvoert, wordt Tableau Server opnieuw opgestart.