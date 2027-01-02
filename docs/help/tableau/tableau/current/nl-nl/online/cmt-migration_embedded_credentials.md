---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ba5bc45ff85b8a29b2cfcb6d67087d47d86ba9df12abe14b0a81ca326a291d01
title: Werkmappen en databronnen met ingesloten referenties migreren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/cmt-migration_embedded_credentials.md
canonical_url: https://help.tableau.com/current/online/nl-nl/cmt-migration_embedded_credentials.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3e88558f47987aa4bc0a9e3e01b436ee936fc011e2d1c627b56c857a34a47007
description: Migrate workbooks and data sources with embedded credentials from Tableau Server to Tableau Cloud.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Werkmappen en databronnen met ingesloten referenties migreren

Vanaf versie 2023.1 kunnen geautoriseerde gebruikers werkmappen en gepubliceerde databronnen met ingesloten referenties migreren van Tableau Server naar Tableau Cloud. Er is aanvullende configuratie vereist voordat u kunt migreren met Content Migration Tool.

**Opmerking:** Content Migration Tool ondersteunt geen migratie van ingesloten referenties voor OAuth-verbindingen. Zie [Migratiebeperkingen](https://help.tableau.com/current/online/nl-nl/cmt-migration_limitations.htm) voor meer informatie.

## Overzicht

Het migreren van ingesloten referenties met behulp van Content Migration Tool (CMT) is beschikbaar wanneer verbinding wordt gemaakt met Tableau Server als de bronsite en Tableau Cloud als de bestemmingssite. Beide sites moeten een [Advanced Management](https://help.tableau.com/current/online/nl-nl/itm_intro.htm)\-licentie hebben.

Nu we de vereisten hebben besproken, gaan we bespreken hoe migratie werkt. U zult nauw moeten samenwerken met de Tableau Cloud\-sitebeheerder en TSM-beheerder (soms dezelfde persoon) om de functie toe te staan en een sitegebruiker te autoriseren. Nadat de functie is geactiveerd, stelt de geautoriseerde sitegebruiker een migratieplan op en selecteert de publicatieopties _Ingesloten referenties voor werkmappen migreren_ en _Ingesloten referenties voor databronnen migreren_.

Bij het uitvoeren van het migratieplan worden alle vereiste inhoudsreferenties in een versleuteld inhoudsmanifest verzonden van Tableau Server naar Tableau Cloud. Terwijl CMT inhoud publiceert, sluit de Tableau Cloud\-bestemmingssite overeenkomende referenties veilig in vanuit het manifest in de inhoud (werkmappen of gepubliceerde databronnen). Eventuele problemen die optreden tijdens de migratie verschijnen op het tabblad Fouten en waarschuwingen in CMT. Zie [Overzicht migratieplan](https://help.tableau.com/current/online/nl-nl/cmt-depl_plan_overview.htm) voor meer informatie.

## Migratie van ingesloten referenties toestaan

Gebruik de volgende stappen om de migratie van ingesloten referenties van Tableau Server naar Tableau Cloud toe te staan.

### Tableau Cloud

1. Open een browservenster en meld u aan bij Tableau Cloud als sitebeheerder.
2. Selecteer Instellingen > Algemeen en scrol omlaag naar Inhoudsmigratie beheren.
    
    ![Interface voor het beheren van versleutelingssleutels voor de migratie van inhoud met opties om nieuwe sleutels te maken.](/tableau/current/nl-nl/online/nl-nl/Img/cmt-plan-manage-content-migration.png)
3. Klik op Nieuwe sleutel maken om een versleutelingssleutelpaar te genereren.
    
    **Opmerking:** De openbare sleutel wordt slechts één keer weergegeven. Als u de sleutel verliest voordat u de configuratie hebt voltooid, moet u een nieuwe sleutel genereren.
4. Klik in het venster dat wordt geopend op Naar klembord kopiëren en sluit vervolgens het venster.
5. Plak de openbare sleutel in een bestand en bewaar dit op een veilige locatie. De TSM-beheerder gebruikt de openbare sleutel om migratie toe te staan. U kunt de vervaldatum van de openbare sleutel bekijken op de pagina Instellingen.

### TSM-opdrachtregelinterface

1. Afhankelijk van uw besturingssysteem voert u een van de volgende handelingen uit:
    
    - Tableau Server op Windows: Open de Windows-opdrachtprompt met een account dat lid is van de Beheerdersgroep op een knooppunt in het cluster.
    - Tableau Server op Linux: Open een opdrachtprompt met een account dat lid is van de `tsmadmin`\-groep op een knooppunt in het cluster.
2. Gebruik `tsm security authorize-credential-migration` om de migratie van ingesloten referenties naar de Tableau Cloud\-site toe te staan. Zie [tsm security](https://help.tableau.com/current/server-linux/nl-nl/cli_security_tsm.htm) in Help bij Tableau Server voor meer informatie.
    
    `tsm security authorize-credential-migration --source-site-url-namespace <Tableau Server site ID> --destination-site-url-namespace <Tableau Cloud site ID> --destination-server-url <Tableau Cloud site url> --authorized-migration-runner <username> --destination-public-encryption-key <public key>`
    
    **Opmerking:** Gebruik bij het uitvoeren van TSM-opdrachten vanaf een extern knooppunt `tsm login` om een sessie met de Tableau Server - Beheercontroller te verifiëren voordat `tsm security authorize-credential-migration` wordt uitgevoerd.
3. (Optioneel) Gebruik `tsm security cancel-credential-migrations` om verleende autorisaties te annuleren. Standaard vervalt de migratieautorisatie na 7 dagen of het aantal dagen dat is opgegeven bij de optie `--expiration-time-in-days`.

### Content Migration Tool

1. Open Content Migration Tool en selecteer Nieuw plan maken of Bladeren voor een plan.
2. Klik op de pagina Sites op Aanmelden bij Tableau en maak verbinding met Tableau Server als de bron en Tableau Cloud als de bestemming. Migratie van ingesloten referenties is alleen beschikbaar wanneer u migreert van Tableau Server naar Tableau Cloud.
3. Stel uw migratieplan op en selecteer de volgende publicatieopties:
    
    - Selecteer op de pagina Publicatieopties voor werkmappen de optie Ingesloten referenties voor werkmappen migreren. Zie [Migratieplannen: Werkmappen](https://help.tableau.com/current/online/nl-nl/cmt-plan_workbooks.htm) voor meer informatie.
    - Selecteer op de pagina Publicatieopties voor databronnen de optie Ingesloten referenties voor databronnen migreren. Zie [Migratieplannen: Gepubliceerde databronnen](https://help.tableau.com/current/online/nl-nl/cmt-plan_datasources.htm) voor meer informatie.
4. Als u klaar bent, klikt u op Verifiëren en uitvoeren om de migratie te starten.

De door u geselecteerde werkmappen en gepubliceerde databronnen worden gemigreerd naar uw Tableau Cloud\-site en zouden niet om verificatie moeten vragen. Zie [Problemen oplossen](#troubleshooting) als u problemen ondervindt tijdens het migreren van ingesloten referenties.

## Problemen oplossen

In dit gedeelte vindt u enkele veelvoorkomende migratieproblemen die u kunt tegenkomen en suggesties om deze op te lossen.

### Er is geen optie om ingesloten referenties te migreren

U kunt alleen ingesloten referenties van een Tableau Server naar een Tableau Cloud\-site migreren. Tableau Server en Content Migration Tool moeten draaien op versies 2023.1 of hoger. Zie [Content Migration Tool van Tableau installeren](https://help.tableau.com/current/online/nl-nl/cmt-install.htm) voor meer informatie.

### Het migreren van ingesloten referenties is mislukt

In het tabblad [Fouten en waarschuwingen](https://help.tableau.com/current/online/nl-nl/cmt-depl_plan_overview.htm) van CMT, ontvangt u mogelijk een foutmelding die aangeeft dat het migreren van de ingesloten referenties is mislukt. Dit kan gebeuren wanneer de openbare sleutel die is gebruikt om de migratie te autoriseren, is verlopen.

Ga als een Tableau Cloud\-sitebeheerder naar de pagina Instellingen en controleer of de openbare sleutel geldig is. U moet een nieuw versleutelingspaar maken om de migratie te autoriseren als de openbare sleutel verloopt. Zie [Migratie van ingesloten referenties toestaan](#allow-migration).

## Wie kan dit doen?

- De Tableau Cloud\-sitebeheerder en TSM-beheerder zijn nodig om de migratie van ingesloten referenties toe te staan.
- De geautoriseerde sitegebruiker moet een Explorer-rol of hoger hebben. Ze moeten ook de mogelijkheden voor Weergave en Downloaden/Een kopie opslaan hebben voor werkmappen op de bronsite en de mogelijkheden voor Weergave en publiceren hebben voor doelprojecten op de bestemmingssite.

Zie [Machtigingen](https://help.tableau.com/current/online/nl-nl/permissions.htm) voor meer informatie.