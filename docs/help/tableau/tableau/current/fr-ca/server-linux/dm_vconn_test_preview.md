---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d573a9b5ae4271c3081da2fe12ebf6a26d549d07e12019545235e35a6889ce62
title: Tester la sécurité au niveau de la ligne avec l’aperçu en tant qu’utilisateur
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/dm_vconn_test_preview.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/dm_vconn_test_preview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 079575bbf6289ad6d9002420f6f5518e5e414184460a85fecae82f331dfaae90
description: Test a virtual connection data policy using Preview as user to verify row-level security.
products:
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# Tester la sécurité au niveau de la ligne avec l’aperçu en tant qu’utilisateur

Utilisez Aperçu en tant qu’utilisateur pour tester votre stratégie de données. Vous pouvez voir les données telles que l’utilisateur les voit et vous assurer que la sécurité au niveau des lignes fonctionne comme prévu. Cela aide lorsque la stratégie de données vous empêche de voir les lignes du tableau (par exemple, si seuls les représentants commerciaux peuvent voir les lignes et que vous n’êtes pas un représentant commercial).

Pour prévisualiser les données lorsque la stratégie de données est appliquée :

1. Sélectionnez une table.
2. Dans la section Détails de la table, cochez la case Avec application de la stratégie.
3. Cliquez sur Aperçu en tant qu’utilisateur, sélectionnez un groupe (facultatif) et un utilisateur.
4. Vérifiez que la stratégie affiche les données correctes pour cet utilisateur dans les détails de la table.
5. Répétez pour d’autres utilisateurs selon les besoins.

> [!TIP]
> 
> **Conseil :** dans Détails de la table, cliquez su r![Icône de volet qui affiche la plage de valeurs dans une colonne pour une stratégie de données.](/tableau/current/fr-ca/server-linux/fr-ca/Img/ipa_Panes_show_16px_medium.png) pour afficher la plage de valeurs d’une colonne, y compris les valeurs affichées et celles qui sont filtrées par la stratégie de données. Sélectionnez une ou deux colonnes qui sont de bons indicateurs que la stratégie filtre correctement les données.

## Qui peut le faire?

Pour tester une connexion virtuelle, vous devez :

- avoir des informations d’identification à la base de données à laquelle la connexion virtuelle se connecte, et
- être un administrateur de serveur ou de site, ou avoir le rôle Creator.

## Étape suivante

Après avoir testé votre stratégie de données, lorsque vous êtes prêt à partager la connexion virtuelle avec d’autres personnes, consultez [Publier une connexion virtuelle et définir des autorisations](https://help.tableau.com/current/server-linux/fr-ca/dm_vconn_publish_save.htm).