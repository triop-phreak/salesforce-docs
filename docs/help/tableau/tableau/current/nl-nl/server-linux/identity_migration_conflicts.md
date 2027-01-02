---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c673456ec68a09fefee3cbf967b0042ec9fbcc8eb9f04950fdad5d3ab39c178a
title: Identiteitsmigratieconflicten oplossen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/identity_migration_conflicts.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/identity_migration_conflicts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8798c2e7fdd8e27ed3fb40199632757f53cc4f91d780ec9ef351499abee0c4b5
description: Resolve identity conflicts that block the Tableau Server identity migration.
products:
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Identiteitsmigratieconflicten oplossen

Tijdens de identiteitsmigratie kan Tableau Server bepaalde gebruikersidentiteiten tegenkomen die niet kunnen worden gemigreerd om de identiteitsservice te gebruiken. Wanneer gebruikersidentiteiten niet kunnen worden gemigreerd, ontstaan er identiteitsconflicten die u als beheerder handmatig moet oplossen.

Om ervoor te zorgen dat gebruikersidentiteiten juist worden gemigreerd, moet u alle identiteitsconflicten oplossen of verwerken voordat de identiteitsmigratie met behulp van de speciale pagina Identiteitsmigratie kan worden voltooid.

## Stap 1: Los identiteitsconflicten op

Er zijn verschillende manieren om identiteitsconflicten op te lossen, afhankelijk van het type conflict. Ongeacht het type conflict moeten alle gebruikersidentiteiten worden opgelost of verwerkt voordat u verder kunt gaan met [Stap 2](#step2) hieronder en voordat het identiteitsmigratieproces kan worden voltooid.

Wanneer er identiteitsconflicten ontstaan, worden de conflicten door de identiteitsmigratie gegroepeerd in typen. Met deze typen kunt u achterhalen waarom de migratie de gebruikersidentiteit niet automatisch kan migreren.

Er zijn enkele redenen waarom identiteitsconflicten kunnen ontstaan. Mogelijk ziet u een identiteitsconflict wanneer er bij de migratie een Tableau Server-gebruiker is geïdentificeerd die overeenkomt met meer dan één gebruikersidentiteit in het externe identiteitenarchief.

Wanneer er identiteitsconflicten worden geïdentificeerd, kunt u deze op een van de volgende manieren verwerken:

- **Migratie opnieuw proberen** - Met deze optie worden de geselecteerde gebruikersidentiteiten terug in de wachtrij geplaatst om opnieuw te worden gemigreerd. Nadat de migratietaken opnieuw zijn uitgevoerd, is het mogelijk dat de identiteitsconflicten zijn opgelost, dat de oorspronkelijke identiteitsconflicten opnieuw optreden of dat er nieuwe identiteitsconflicten ontstaan.
- **Erkennen** - Met deze optie worden de geselecteerde gebruikersidentiteiten verplaatst naar het tabblad Erkend. Wanneer u gebruikersidentiteiten erkent, begrijpt u dat 1) die gebruikers geen overeenkomende gebruikersidentiteiten in een identiteitenarchief hebben en daarom niet worden gemigreerd, en 2) die gebruikers zich niet kunnen aanmelden bij Tableau Server nadat u de identiteitsservice hebt ingeschakeld in [Stap 3](#step3) hieronder.
- **Opnieuw evalueren** - Wanneer conflicten al erkend zijn, op het tabblad Erkend, worden de geselecteerde gebruikersidentiteiten met deze optie teruggezet naar hun conflictstatus. Met deze optie krijgt u de kans om het oorspronkelijke conflict te bekijken, het conflict op te lossen of het identiteitsconflict opnieuw te erkennen.

### Beknopte referentie: Identiteitsconflicten

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;font-weight: bold;">Conflicttype</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;font-weight: bold;">Geldt voor configuratie</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;font-weight: bold;">Conflictreden</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;font-weight: bold;">Actie</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alle fouten</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alle</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Op dit tabblad staan alle identiteitsconflicten die zijn gecategoriseerd op de tabbladen Geen overeenkomsten, Dubbelzinnig, Duplicaat, Niet lokaal en Onbekend.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Migratie opnieuw proberen of erkennen</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Geen overeenkomsten</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AD, LDAP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Er zijn geen overeenkomende gebruikers in het externe identiteitenarchief voor de identiteiten van de gebruikers.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Migratie opnieuw proberen of erkennen</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Onduidelijk</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AD, LDAP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Voor de opgegeven gebruikersidentiteiten is er meer dan één mogelijke overeenkomst in het externe identiteitenarchief.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Probeer de migratie opnieuw, bevestig of selecteer een van de voorgestelde gebruikersidentiteiten</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Dupliceren</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AD</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Er zijn twee gebruikersidentiteiten gemaakt met behulp van één AD-account. Dit is een gevolg van verouderde functionaliteit die niet in de identiteitsservice wordt ondersteund.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Migratie opnieuw proberen of erkennen</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Niet lokaal</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Lokaal</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gebruikersidentiteiten die zijn gekoppeld aan een identiteitenarchief die niet lokaal is. Dit conflict treedt op, omdat er handmatige wijzigingen zijn aangebracht die niet worden ondersteund.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Migratie opnieuw proberen of erkennen</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Onbekend</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alle</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Dit conflict kan duiden op een interne fout van Tableau Server of een identiteitsconflict dat wordt veroorzaakt door een reden die niet in deze tabel staat vermeld.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Migratie opnieuw proberen of erkennen</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Erkend</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Alle</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Op dit tabblad worden alle gebruikersidentiteiten vastgelegd die niet worden gemigreerd. Deze gebruikers kunnen zich niet meer aanmelden bij Tableau Server nadat Tableau Server is geconfigureerd voor gebruik van de identiteitsservice.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Migratie opnieuw proberen of erkennen</td></tr></tbody></table>

Volg onderstaande stappen om een conflict op te lossen.

1. Meld u als beheerder aan bij Tableau Server.
2. Selecteer in het linker navigatiedeelvenster Gebruikers (of Alle sites > Gebruikers voor een Tableau Server met meerdere sites) en klik vervolgens op de pagina Identiteitsmigratie.

1. Selecteer een of meer gebruikersidentiteiten op het tabblad Alle fouten of in een van de conflictspecifieke tabbladen.
2. Klik in het vervolgkeuzemenu Acties op Migratie opnieuw proberen of Erkennen.
    
    Als u Migratie opnieuw proberen selecteert, kunnen de gebruikersidentiteiten verschillende conflicttypen genereren. In dit geval moet u de conflicten verwerken tot op het tabblad Alle fouten "0" wordt weergegeven, zoals in de afbeelding hieronder.
    
    ![Samenvatting van identiteitsmigratie met nul fouten.](/tableau/current/nl-nl/server-linux/nl-nl/Img/id_mig_failures_acknowledge.png)
    
    **Opmerking:** erkende gebruikersidentiteiten worden vanaf nu genegeerd in Active Directory (AD) en LDAP-groepssynchronisaties. Als gebruikers die aan deze gebruikersidentiteiten zijn gekoppeld, op een later tijdstip toegang tot Tableau Server nodig hebben, raadpleegt u [Problemen met de identiteitsmigratie oplossen](https://help.tableau.com/current/server-linux/nl-nl/identity_migration_troubleshoot.htm#acknowledged) voor meer informatie.

## Stap 2: Voltooi de identiteitsmigratie

Om de identiteitsmigratie te voltooien, moeten niet alleen alle identiteitsconflicten worden opgelost of verwerkt, maar moeten ook alle migratietaken worden uitgevoerd voordat u de identiteitsservice voor Tableau Server kunt inschakelen.

1. Voer _een_ van de volgende handelingen uit:
    
    - Als u de identiteitsmigratietaken nu wilt uitvoeren, klikt u naast de kop Migratieoverzicht op de vervolgkeuzepijl bij Planning bewerken en selecteert u vervolgens Nu uitvoeren.
        
        ![Vervolgkeuzemenu voor het bewerken van het migratieschema met opties om dit uit te schakelen of nu uit te voeren.](/tableau/current/nl-nl/server-linux/nl-nl/Img/id_mig_overview_runnow.png)
    - U kunt er ook voor kiezen om te wachten tot de migratie op het eerstvolgende geplande tijdstip wordt uitgevoerd.
2. Controleer op de pagina Identiteitsmigratie of voor het migratieoverzicht 100% voltooid wordt weergegeven.
    
    ![De voortgangsbalk voor de identiteitsmigratie geeft aan dat de migratie 100% voltooid is.](/tableau/current/nl-nl/server-linux/nl-nl/Img/id_mig_complete.png)

## Stap 3: Configureer Tableau Server voor gebruik van de identiteitsservice

Nadat de identiteitsmigratie is voltooid, configureert u Tableau Server voor het gebruik van de identiteitsservice om een veiligere en onveranderlijke identiteitsstructuur te garanderen voor het proces van het inrichten en verifiëren van gebruikers.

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

## Stap 4: Controleer of identiteitspools zijn ingeschakeld

1. Voer de volgende opdrachten uit:
    
    ```
    tsm configuration set -k features.IdentityPools -v true
    tsm pending-changes apply
    ```

**Opmerking:** wanneer u deze opdrachten uitvoert, wordt Tableau Server opnieuw opgestart.