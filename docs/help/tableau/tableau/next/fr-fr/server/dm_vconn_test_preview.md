---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aee5c4bdc6be89c0223293c67be4f7f84f6dd21139c7c8eccd47cd2c074e8326
title: Tester la sécurité au niveau des lignes avec l’option Afficher en tant qu’utilisateur
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server/dm_vconn_test_preview.md
canonical_url: https://help.tableau.com/v0.0/server/fr-fr/dm_vconn_test_preview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f0404f651749227d99ecef8883b091fba859f58c1de95d28575da0bc3a357352
description: Test a virtual connection data policy using Preview as user to verify row-level security.
products:
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# Tester la sécurité au niveau des lignes avec l’option Afficher en tant qu’utilisateur

Utilisez Aperçu en tant qu’utilisateur pour tester votre stratégie des données. Vous pouvez voir les données telles que l’utilisateur les voit et vérifier que la sécurité au niveau des lignes fonctionne comme prévu. Cette fonction est utile lorsque la stratégie des données vous empêche de voir les lignes de la table (par exemple, si seuls les commerciaux peuvent voir les lignes et que vous n’êtes pas un commercial).

Pour prévisualiser les données lorsque la stratégie des données est appliquée :

1. Sélectionnez une table.
2. Dans la section Détails de la table, cochez la case Avec application de la stratégie.
3. Cliquez sur l’option Afficher en tant qu’utilisateur, puis sélectionnez un Groupe (facultatif) et un Utilisateur.
4. Vérifiez que la stratégie affiche les données correctes pour cet utilisateur dans les détails de la table.
5. Répétez l’opération pour d’autres utilisateurs selon les besoins.

> [!TIP]
> 
> **Conseil :** dans Détails du tableau, cliquez sur ![Icône de volet qui affiche la plage de valeurs dans une colonne pour une stratégie de données.](/tableau/next/fr-fr/server/fr-fr/Img/ipa_Panes_show_16px_medium.png) pour afficher la plage de valeurs d’une colonne, y compris les valeurs affichées et celles qui sont filtrées par la stratégie de données. Sélectionnez une ou deux colonnes qui sont de bons indicateurs d’un filtrage correct des données par la stratégie.

## Qui peut le faire ?

Pour tester une connexion virtuelle, vous devez

- avoir des informations d’identification pour la base de données à laquelle la connexion virtuelle se connecte, et
- être un administrateur de serveur ou de site, ou un utilisateur Creator.

## Étape suivante

Après avoir testé votre stratégie des données, quand vous êtes prêt à partager la connexion virtuelle avec d’autres, consultez [Publier une connexion virtuelle et définir des autorisations](https://help.tableau.com/v0.0/server/fr-fr/dm_vconn_publish_save.htm).