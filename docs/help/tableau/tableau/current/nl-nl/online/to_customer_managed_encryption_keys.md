---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4e7f0505232d40e1484c1895901dfe80b36d10982901aef5e73e1fe9f121fa6e
title: Door de klant beheerde versleutelingssleutels
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/to_customer_managed_encryption_keys.md
canonical_url: https://help.tableau.com/current/online/nl-nl/to_customer_managed_encryption_keys.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9356cf112efffb27e790a9a9508b4fa97c3cfce21e5ecb1e426dfd40125d4fc5
description: Encrypt site data extracts with customer-managed encryption keys.
products:
  - Tableau Cloud
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Door de klant beheerde versleutelingssleutels

Met door de klant beheerde versleutelingssleutels krijgt u een extra beveiligingsniveau doordat u de data-extracten van uw site kunt versleutelen met een door de klant beheerde sitespecifieke sleutel. Het Salesforce Key Management System (KMS)-exemplaar slaat de standaard sitespecifieke versleutelingssleutel op voor iedereen die versleuteling op een site inschakelt.

Zie [Een externe KMS gebruiken voor extractversleutelingssleutels](https://help.tableau.com/current/online/nl-nl/to_external_kms_extracts.htm) als u een extern sleutelbeheersysteem wilt gebruiken in plaats van dat van Salesforce.

## Versleutelingsproces

Het versleutelingsproces volgt een sleutelhiërarchie. Eerst versleutelt Tableau Cloud een extract. Vervolgens kijkt Tableau Cloud KMS of er een geschikte datasleutel in de sleutelcaches zit. Als er geen sleutel wordt gevonden, wordt er een sleutel gegenereerd door de KMS GenerateDataKey-API, met behulp van de machtiging die wordt verleend door het sleutelbeleid dat aan de sleutel is gekoppeld. KMS gebruikt de CMK om een datasleutel te genereren en stuurt een kopie in platte tekst en een versleutelde kopie terug naar Tableau Cloud. Tableau Cloud gebruikt de platte-tekstkopie van de datasleutel om de data te versleutelen en slaat de versleutelde kopie van de sleutel samen met de versleutelde data op.

## Versleuteling inschakelen

Nadat u versleuteling hebt ingeschakeld, maakt Tableau Cloud een taak aan voor elk extract op uw site dat versleuteld moet worden. Deze taken hebben de laagste prioriteit. Elke eerder ingestelde extractietaak wordt uitgevoerd vóór de versleutelde extractietaak. Wanneer er extra bronnen beschikbaar zijn, voeren deze taken de versleuteling uit op alle extracten zonder dat ze vernieuwd hoeven te worden.

##### Om versleuteling in te schakelen, voert u de volgende stappen uit.

1. Log in bij uw Tableau Cloud-site.
2. Selecteer Instellingen in het navigatiedeelvenster links.
3. Selecteer het tabblad Beveiliging.
4. Selecteer Extracten versleutelen in de sectie Extractversleuteling.
5. Selecteer Gebruik de KMS van Salesforce.
6. Lees de waarschuwing over het inschakelen van versleuteling en selecteer vervolgens **Versleuteling inschakelen**.

**Opmerking:** zodra u versleuteling hebt ingeschakeld, kunt u die niet uitschakelen. Als u op een gegeven moment Tableau+, Tableau Enterprise of Advanced Management niet meer hebt, kunt u nog steeds werken met uw versleutelde extracten, maar u kunt de sleutels niet beheren.

## Genereren en sleutel rouleren

U kunt een sleutel volgens het schema van uw bedrijf laten rouleren voor extra beveiliging. Bij het rouleren wordt er een sleutel gemaakt die gebaseerd is op de originele sleutel.

**Opmerking:** Als er sprake is van een lange vernieuwingsfrequentie of als het extract niet wordt vernieuwd, wordt het extract versleuteld met de laatste actieve sleutel in plaats van de nieuwe sleutel.

##### Voer de volgende stappen uit om een sleutel te rouleren.

1. Selecteer het tabblad **Beveiliging**.
2. Selecteer **Sleutel genereren** onder **Extractversleuteling**.

## Versleuteling uitschakelen

Zodra u versleuteling hebt ingeschakeld, kunt u die niet uitschakelen. Als u op een gegeven moment Tableau+, Tableau Enterprise of Advanced Management niet meer hebt, kunt u nog steeds werken met uw versleutelde extracten, maar u kunt de sleutels niet beheren.

## Een sleutel verwijderen (niet-herstelbare data-extracten)

> [!IMPORTANT]
> 
> **Waarschuwing:** Als u een sleutel verwijdert, is er geen manier om opnieuw toegang te krijgen tot de data-extracten.

Verwijder de sleutel alleen als er sprake is van een ernstig veiligheidsincident. Nadat u de sleutel hebt verwijderd, hebt u geen toegang meer tot uw data-extracten. Data-extracten die aan de verwijderde sleutel zijn gekoppeld, zijn permanent niet beschikbaar.

##### Voer de volgende stappen uit om een sleutel te verwijderen.

1. Selecteer het tabblad **Beveiliging**.
2. In **Acties** selecteert u **Sleutel verwijderen...** onder **Extract****versleuteling**.
3. Typ **Sleutel verwijderen** in het tekstveld.
    
    > [!IMPORTANT]
    > 
    > **Waarschuwing:** Nadat u de sleutel hebt verwijderd, hebt u geen toegang meer tot uw data-extracten. Verwijder de sleutel alleen als er sprake is van een ernstig veiligheidsincident.
4. Selecteer **Sleutel verwijderen** of **Annuleren**.

## Auditlogboeken

Download de auditlogboeken om te zien welke bewerkingen op uw sleutels zijn uitgevoerd, zoals het maken, rouleren, verwijderen, ontsleutelen en downloaden van logboeken. Het auditlogboek bevat ook de volgende informatie.

- Datum en tijd
- Gebeurtenistype
- Geslaagd of mislukt
- Geverifieerde identiteit van de aanroepende dienst
- Gebruiker
- Sleutelnaam

## Veelgestelde vragen (FAQ)

Vraag:

Wat gebeurt er als ik mijn Advanced Management-licentie niet verleng?

Antwoord:

Als u de Advanced Management-licentie niet verlengt, wordt de functie 'Door de klant beheerde versleutelingssleutels' automatisch uitgeschakeld.

Vraag:

Wat gebeurt er met mijn belangrijkste data als ik geen Tableau Cloud\-klant meer ben?

Antwoord:

Volgens het Tableau Cloud-databeleid geldt een wachttijd van 90 dagen voordat uw belangrijkste data worden verwijderd.

Vraag:

Wat gebeurt er als ik naar een andere Tableau Cloud\-regio verhuis?

Antwoord:

De belangrijkste data bevinden zich in de Salesforce (KMS)-instantie die zich in dezelfde regio bevindt als uw Tableau Cloud\-pod. Als u naar een andere regio wilt verhuizen, moet u de functie uitschakelen en eerst uw extracties uitvoeren.