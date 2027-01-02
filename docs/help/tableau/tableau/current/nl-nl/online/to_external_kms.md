---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 941b8f8e8c35b5356cf046009a2be48c7684b0166dd1c7aade0328092d537ba6
title: Een externe KMS gebruiken voor sleutelbeheer
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/to_external_kms.md
canonical_url: https://help.tableau.com/current/online/nl-nl/to_external_kms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4b9f6b80e31952cf2fffb7f61863366a0dbd069051637b35a200860f0d6cf8a0
description: Use an external KMS for extract encryption keys on Tableau Cloud.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een externe KMS gebruiken voor sleutelbeheer

Veel organisaties hebben rechtstreekse controle nodig over de versleutelingssleutels waarmee hun bedrijfskritieke data worden beschermd.Het gebruik van een externe sleutelbeheerservice (KMS) voldoet aan deze vereiste, doordat klanten de controle over hun versleutelingssleutels kunnen behouden dankzij een vertrouwde externe leverancier van sleutelbeheer.Door rechtstreekse controle over de versleutelingssleutels te bieden, verbetert het gebruik van een externe KMS de kracht en effectiviteit van de beveiliging voor organisaties aanzienlijk. Dit geldt met name voor organisaties die zich zorgen maken over ongeautoriseerde toegang tot deze kritieke sleutels.

Daarnaast is extern beheer van hun versleutelingssleutels van essentieel belang om aan de verschillende wettelijke en nalevingsvereisten te kunnen voldoen.Rechtstreekse controle over versleutelingssleutels helpt organisaties ook bij het behoud van datasoevereiniteit, wat belangrijk is voor juridische en geografische overwegingen met betrekking tot dataopslag en -toegang.

Sinds februari 2026 biedt Tableau Cloud extern sleutelbeheer uitsluitend via Amazon Web Services (AWS) KMS.

Opmerking: externe KMS-functies zijn beschikbaar vanaf Tableau Cloud februari 2026 als u Tableau+, Tableau Enterprise of Advanced Management hebt.Als u op een gegeven moment Tableau+, Tableau Enterprise of Advanced Management niet meer hebt, kunt u nog wel werken met uw versleutelde objecten, maar kunt u geen sleutels beheren.

## Functies met externe KMS-ondersteuning

U kunt een externe KMS gebruiken om versleutelingssleutels op te slaan voor:

- Extractversleuteling
- Versleuteling van datareferenties

Opmerking: als u een externe KMS wilt gebruiken voor de versleuteling van datareferenties, schakelt u eerst externe KMS in voor extractversleuteling.

Tableau versleutelt zowel extracten als datareferenties met het standaard AES-GCM-algoritme van Salesforce.

## Andere artikelen in deze sectie