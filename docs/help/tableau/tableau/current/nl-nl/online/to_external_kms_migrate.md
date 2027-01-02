---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a2c5e7c29791271051306c9e0e22591ddbb282ff603330e21c8f498ffff399a1
title: Migreren van door de klant beheerde versleutelingssleutels naar een externe KMS
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/to_external_kms_migrate.md
canonical_url: https://help.tableau.com/current/online/nl-nl/to_external_kms_migrate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cbf1a7ea6600962b9a8e69fc86d72b999846046c69dfb5aa10552d0a2d8d3121
description: "Opmerking: het overstappen van door de klant beheerde versleutelingssleutels naar een externe KMS is permanent en kan niet ongedaan worden gemaakt"
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Migreren van door de klant beheerde versleutelingssleutels naar een externe KMS

> [!WARNING]
> 
> **Opmerking:** het overstappen van door de klant beheerde versleutelingssleutels naar een externe KMS is permanent en kan niet ongedaan worden gemaakt.Zie [Een externe KMS gebruiken voor sleutelbeheer](https://help.tableau.com/current/online/nl-nl/to_external_kms.htm) voor meer informatie over het gebruik van een externe KMS.

Het migreren van door de klant beheerde versleutelingssleutels (die gebruikmaken van de KMS van Salesforce) naar een externe KMS is eenvoudig, maar het is permanent en kan niet ongedaan worden gemaakt.Na de wijziging beheert u uw sleutels in de externe KMS in plaats van in de KMS van Salesforce.Zorg ervoor dat u begrijpt hoe u basissleutelfuncties in de externe KMS moet uitvoeren voordat u migreert van door de klant beheerde versleutelingssleutels naar een externe KMS.

Na de migratie worden nieuwe extracten geschreven door de sleutel die is afgeleid van de externe KMS.De Salesforce KMS-sleutel blijft extracten lezen die met deze sleutel zijn geschreven, totdat de extracten worden vernieuwd met behulp van de sleutel in de externe KMS.

Zie [Door de klant beheerde versleutelingssleutels](https://help.tableau.com/current/online/nl-nl/to_customer_managed_encryption_keys.htm) voor meer informatie over door de klant beheerde versleutelingssleutels en de Salesforce KMS.

Migreren van door de klant beheerde versleutelingssleutels naar een externe KMS:

1. Log in bij uw Tableau Cloud-site.
2. Selecteer Instellingen in het navigatiedeelvenster links.
3. Selecteer het tabblad Beveiliging.
4. Wijzig in de sectie Extractversleuteling de selectie van Gebruik de KMS van Salesforce in Gebruik een externe KMS.
5. Lees de waarschuwing en selecteer vervolgens Overstappen op externe KMS.