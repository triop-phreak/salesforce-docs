---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f538a5348b6055ebd9aeb7933804f6d9f45ef05c9237adcea9ffad37b627bf61
title: Planifier des actualisations d’extraits pour une connexion virtuelle
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/dm_vconn_extract.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/dm_vconn_extract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 07eabab384e4b6546b08213e361e8396d6b32c2d05c4142eda2cf9171681c691
description: Schedule extract refreshes for the tables in a virtual connection to keep data fresh.
products:
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# Planifier des actualisations d’extraits pour une connexion virtuelle

L’un des avantages des connexions virtuelles est que vous pouvez réutiliser le même extrait plusieurs fois, ce qui réduit la prolifération des données et supprime les tâches d’actualisation d’extraits redondantes. Pour vous assurer que les données d’extrait sont actualisées pour tout contenu utilisant une connexion virtuelle, vous pouvez créer une programmation d’actualisation d’extrait pour les tables de votre connexion une fois la connexion publiée.

Vous pouvez également programmer des actualisations d’extraits de sources de données et de classeurs qui utilisent des connexions virtuelles. Consultez les sections [Programmer des actualisations sur Tableau Cloud](https://help.tableau.com/current/online/fr-ca/schedule_add.htm) et [Actualiser les données selon une programmation](https://help.tableau.com/current/server/fr-ca/schedule_add.htm) (Tableau Server).

## Extraire les tableaux

Consultez [Extraire les données d’une table](https://help.tableau.com/current/online/fr-ca/dm_vconn_create_conn.htm#vconn_extract_table_data).

## Programmer des actualisations d’extraits sur Tableau Server

1. Accédez à la page Connexion virtuelle. (Dans la page Accueil ou Explorer, cliquez sur Connexions virtuelles dans le menu déroulant, puis sélectionnez votre connexion virtuelle.)
2. En haut de la page, le titre Données de l’extrait doit s’afficher. Si le titre qui s’affiche est Données en direct, actualisez votre navigateur.
3. Sélectionnez l’onglet Tâches planifiées et cliquez sur +Nouvelle tâche.
4. La boîte de dialogue Créer une tâche planifiée s’ouvre. La boîte de dialogue Créer une tâche planifiée ne s’affiche pas de la même façon dans Tableau Server et Tableau Cloud. Si vous utilisez Tableau Cloud, consultez [Programmer des actualisations d’extraits pour une connexion virtuelle](https://help.tableau.com/current/online/fr-ca/dm_vconn_extract.htm#schedule-extract-refreshes-on-tableau-cloud) dans l’aide du produit Tableau Cloud.
5. Sélectionnez une programmation dans le menu déroulant.
6. Dans les cas où plusieurs tables utilisent des extraits, sélectionnez Dépendant ou Indépendant. (Dans Tableau Server 2023.3 et versions antérieures, il s’agissait des options « Garder les tables synchronisées » et « Actualiser les tables indépendamment », mais la signification sous-jacente reste la même.)
    - Dépendant signifie qu’aucun des extraits ne sera mis à jour si les tâches d’actualisation d’extrait d’une ou de plusieurs tables échouent.
    - Indépendant signifie que la réussite ou l’échec de la tâche d’extrait d’une table n’affecte pas la mise à jour des extraits des autres tables.
7. Sélectionnez Type d’actualisation. Vous pouvez configurer le type d’extrait dans l’éditeur de connexion virtuelle. Pour plus d’informations, consultez la section Extraits incrémentiels de la page [Créer une connexion virtuelle](https://help.tableau.com/current/server-linux/fr-ca/dm_vconn_create_conn.htm#incremental-extract). (Dans Tableau Server 2023.3 et versions antérieures, les connexions virtuelles ne prennent pas en charge les extraits incrémentiels. Vous ne verrez donc pas ces options.)
    - Complète signifie que les tâches d’actualisation d’extrait complète seront exécutées sur tous les extraits de la connexion virtuelle, qu’ils soient configurés pour une actualisation d’extrait complète ou pour une actualisation d’extrait incrémentielle.
    - Incrémentielle signifie que les tâches d’actualisation d’extrait incrémentielle seront exécutées sur tous les extraits incrémentiels de la connexion virtuelle. Pour tous les autres extraits de la connexion virtuelle, des tâches d’actualisation d’extrait complète seront exécutées.
8. Sélectionnez Ajouter ou modifier des tables et sélectionnez les tables que vous souhaitez actualiser.
9. Sélectionnez OK.
10. Sélectionnez Appliquer.
![](/tableau/current/fr-ca/server-linux/fr-ca/Img/dm_vconn_server_extract_sched.png)

## Limite de délai d’expiration pour les actualisations d’extraits

Pour garantir que les tâches d’actualisation longues n’occupent pas toutes les ressources système et n’empêchent pas les actualisations d’autres extraits sur votre site, les actualisations d’extraits pour une connexion virtuelle sont soumises à une limite de temps de deux heures. Pour plus d’informations sur la limite de délai d’expiration pour les tâches d’actualisation et des suggestions de résolution de ces erreurs, consultez [Délai d’actualisation des extraits](https://help.tableau.com/current/online/fr-ca/schedule_add.htm#timeout). Remarque : Depuis Tableau Cloud juin 2024 et Tableau Server 2024.2, les connexions virtuelles prennent en charge l’actualisation incrémentielle pour les extraits de table. Avant cette version, les connexions virtuelles ne prenaient en charge que les actualisations complètes.

## Qui peut le faire?

Pour publier une connexion virtuelle ou définir des autorisations, vous devez :

- avoir des informations d’identification à la base de données à laquelle la connexion virtuelle se connecte, et
- être un administrateur de serveur ou de site, ou avoir le rôle Creator.

## Étape suivante

Après avoir planifié des actualisations d’extraits pour une connexion virtuelle, vous pouvez [Utiliser une connexion virtuelle](https://help.tableau.com/current/server-linux/fr-ca/dm_vconn_use.htm).[Utiliser une connexion virtuelle](https://help.tableau.com/current/server-linux/fr-ca/dm_vconn_use.htm)