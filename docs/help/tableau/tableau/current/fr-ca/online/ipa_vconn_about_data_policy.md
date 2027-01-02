---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b6fd88e2822098c64348e47b74a4e163d34d810033d76ca1c54fc333cb2d540c
title: À propos des stratégies de données
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/ipa_vconn_about_data_policy.md
canonical_url: https://help.tableau.com/current/online/fr-ca/ipa_vconn_about_data_policy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1ac9e2765bb79d3d0721be873742ee6faf3c32a8e34c8956adc4f68e50dd0ba2
description: Quick help on data policies that apply row-level security in a virtual connection.
products:
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# À propos des stratégies de données

Utilisez une stratégie de données lorsque vous voulez appliquer la sécurité au niveau des lignes à une ou plusieurs tables dans la connexion. Les stratégies de données s’appliquent aux connexions en direct et aux extraits.

Une stratégie de données comporte trois composants principaux :

![Un exemple des trois composantes d’une stratégie de données](/tableau/current/fr-ca/online/fr-ca/Img/ipa_vconns_policy_components.png)

1. Les tables auxquelles elle s’applique, appelées tables de stratégie. Ce sont les tables qui sont filtrées.
2. Les colonnes mappées qui définissent les relations entre les tables (par exemple entre les tables de droits et les tables de faits), et entre les colonnes de table et les colonnes de stratégie. Une colonne de stratégie est la colonne utilisée pour filtrer les données.
3. La condition de stratégie, qui est une expression évaluée pour chaque ligne lors d’une requête. Lorsque TRUE, la ligne est affichée dans la requête.

Cliquez sur ![le bouton Créer une nouvelle stratégie](/tableau/current/fr-ca/online/fr-ca/Img/ipa_Create_New_Policy_btn.png) pour commencer.

[Lire la rubrique complète](https://help.tableau.com/current/online/fr-ca/dm_vconn_create_rlspolicy.htm)

## Tâches connexes

[À propos de l’éditeur de connexion virtuelle](https://help.tableau.com/current/online/fr-ca/ipa_vconn_about_editor.htm)

[Ajouter des tables à la connexion](https://help.tableau.com/current/online/fr-ca/ipa_vconn_add_tables.htm)

[Créer et tester des stratégies de données](https://help.tableau.com/current/online/fr-ca/ipa_vconn_create_data_policy.htm)

Vous ne trouvez pas ce dont vous avez besoin?

Consultez [toute l’aide de Tableau](https://www.tableau.com/fr-ca/support/help) en ligne