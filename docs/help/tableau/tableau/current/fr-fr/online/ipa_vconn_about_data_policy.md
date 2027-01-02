---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b84d8cecf3c7f3360cadf1322e9d77c5282884c78107dcc938949d823cd510a
title: À propos des stratégies de données
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/ipa_vconn_about_data_policy.md
canonical_url: https://help.tableau.com/current/online/fr-fr/ipa_vconn_about_data_policy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 36f5e9898c3fef645d4ee396d7a9b033a9ddd3b4aee324a33dfbf449b48edc75
description: Quick help on data policies that apply row-level security in a virtual connection.
products:
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# À propos des stratégies de données

Utilisez une stratégie de données pour appliquer la sécurité au niveau des lignes à une ou plusieurs tables dans la connexion. Les stratégies de données s’appliquent à la fois aux connexions en direct et aux connexions d’extraits.

Une stratégie des données est constituée de trois composants principaux :

![Un exemple des trois composantes d’une stratégie de données](/tableau/current/fr-fr/online/fr-fr/Img/ipa_vconns_policy_components.png)

1. Les tables auxquelles elle s’applique, appelées tables de stratégie. Ce sont les tables qui sont filtrées.
2. Les colonnes mappées qui définissent les relations entre les tables (par exemple entre les tables de droits et de faits), et entre les colonnes de table et les colonnes de stratégie. Une colonne de stratégie est la colonne utilisée pour filtrer les données.
3. La condition de stratégie, qui est une expression évaluée pour chaque ligne lors d’une requête. Lorsque la valeur est TRUE, la ligne est affichée dans la requête.

Pour commencer, cliquez sur ![Bouton Créer une nouvelle stratégie](/tableau/current/fr-fr/online/fr-fr/Img/ipa_Create_New_Policy_btn.png).

[Lire la rubrique en entier](https://help.tableau.com/current/online/fr-fr/dm_vconn_create_rlspolicy.htm)

## Tâches connexes

[À propos de l’éditeur de connexion virtuelle](https://help.tableau.com/current/online/fr-fr/ipa_vconn_about_editor.htm)

[Ajouter des tables à la connexion](https://help.tableau.com/current/online/fr-fr/ipa_vconn_add_tables.htm)

[Créer et tester des politiques de données](https://help.tableau.com/current/online/fr-fr/ipa_vconn_create_data_policy.htm)

Vous ne trouvez pas ce dont vous avez besoin ?

Consultez [toute l’aide de Tableau](https://www.tableau.com/fr-fr/support/help) en ligne