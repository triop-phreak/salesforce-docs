---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed1832467c76d02437da05c66235f6e55a19aa8a0ff17b4785eef66211d33a70
title: À propos des stratégies de données
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server/ipa_vconn_about_data_policy.md
canonical_url: https://help.tableau.com/v0.0/server/fr-fr/ipa_vconn_about_data_policy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7f223fba0e245e0171fbfce838f11e872c76a92afa750ef1079c5484ad26ba23
description: Quick help on data policies that apply row-level security in a virtual connection.
products:
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# À propos des stratégies de données

Utilisez une stratégie de données pour appliquer la sécurité au niveau des lignes à une ou plusieurs tables dans la connexion. Les stratégies de données s’appliquent à la fois aux connexions en direct et aux connexions d’extraits.

Une stratégie des données est constituée de trois composants principaux :

![Un exemple des trois composantes d’une stratégie de données](/tableau/next/fr-fr/server/fr-fr/Img/ipa_vconns_policy_components.png)

1. Les tables auxquelles elle s’applique, appelées tables de stratégie. Ce sont les tables qui sont filtrées.
2. Les colonnes mappées qui définissent les relations entre les tables (par exemple entre les tables de droits et de faits), et entre les colonnes de table et les colonnes de stratégie. Une colonne de stratégie est la colonne utilisée pour filtrer les données.
3. La condition de stratégie, qui est une expression évaluée pour chaque ligne lors d’une requête. Lorsque la valeur est TRUE, la ligne est affichée dans la requête.

Pour commencer, cliquez sur ![Bouton Créer une nouvelle stratégie](/tableau/next/fr-fr/server/fr-fr/Img/ipa_Create_New_Policy_btn.png).

[Lire la rubrique en entier](https://help.tableau.com/current/server/fr-fr/dm_vconn_create_rlspolicy.htm)

## Tâches connexes

[À propos de l’éditeur de connexion virtuelle](https://help.tableau.com/v0.0/server/fr-fr/ipa_vconn_about_editor.htm)

[Ajouter des tables à la connexion](https://help.tableau.com/v0.0/server/fr-fr/ipa_vconn_add_tables.htm)

[Créer et tester des politiques de données](https://help.tableau.com/v0.0/server/fr-fr/ipa_vconn_create_data_policy.htm)

Vous ne trouvez pas ce dont vous avez besoin ?

Consultez [toute l’aide de Tableau](https://www.tableau.com/fr-fr/support/help) en ligne