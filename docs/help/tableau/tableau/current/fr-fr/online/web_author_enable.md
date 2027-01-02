---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 633eb1e3e1c93abf953ad240bd3a4c30a274e363cc32b6632162dd3c91f03287
title: Définir l’accès à la création Web d’un site
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/web_author_enable.md
canonical_url: https://help.tableau.com/current/online/fr-fr/web_author_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5333e94bf8b465f1855dbf469894fbe81e15a7dbaaae199564f4473d38c49d20
description: Set a site's web authoring access and functionality on Tableau Server.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Définir l’accès à la création Web et aux fonctions d’un site

Les administrateurs de Tableau Server peuvent spécifier au niveau du site s’ils souhaitent autoriser les utilisateurs à modifier les vues publiées dans l’environnement Web et à configurer d’autres fonctionnalités de création Web.

Par défaut, la fonctionnalité de création Web est activée pour tous les sites. Les utilisateurs dotés de la fonctionnalité Modification sur le Web peuvent créer et modifier les classeurs directement sur le serveur. Désactivez la création Web si vous souhaitez que les utilisateurs soient capables de visualiser les classeurs publiés et d’interagir avec eux, mais sans apporter aucune modification aux informations principales.

Les étapes ci-dessous décrivent comment configurer la création Web et autres fonctionnalités associées pour un site entier. Pour contrôler plus précisément la manière dont les utilisateurs peuvent utiliser la modification Web, vous pouvez utiliser des projets, des groupes et des autorisations. Consultez [Définir l’accès à la modification Web, à l’enregistrement et au téléchargement pour le contenu](https://help.tableau.com/current/server/fr-fr/web_author_who.htm).

Pour plus d’informations sur l’activation de la création de flux sur le Web, consultez [Créer et modifier des flux sur le Web](https://help.tableau.com/current/server/fr-fr/web_author_flows.htm).

## Activer ou désactiver la création Web pour un site

**Remarque** : ce paramètre n’est actuellement disponible que pour Tableau Server. La création Web est activée pour Tableau Cloud et ne peut pas être désactivée.

1. Dans un navigateur Web, connectez-vous au serveur en tant qu’administrateur et rendez-vous sur le site pour lequel vous souhaitez activer la création Web. Sur un site, cliquez sur Paramètres.
2. Dans la section **Création Web**, sélectionnez Classeurs. Autoriser les utilisateurs à modifier les classeurs dans leur navigateur pour activer la fonctionnalité.
    
    Décochez la case pour désactiver la création Web pour ce site.
    
    ![Rendre les vues de votre site non modifiables](/tableau/current/fr-fr/online/fr-fr/Img/web_author_disable4.png)
3. Si vous utilisez déjà votre site et si vous souhaitez que la modification prenne effet immédiatement, redémarrez le serveur.
    
    Sinon, la modification est appliquée après l’expiration du cache de la session serveur où lors de la prochaine connexion de l’utilisateur, après déconnexion.

### Remarques

- Lorsque vous activez la création Web, assurez-vous que sur les classeurs ou vues appropriés, la règle d’autorisation pour un utilisateur ou un groupe autorise la fonctionnalité **Modification Web**.
- Si vous désactivez la création Web sur un site de production et que vous ne terminez pas la dernière étape pour redémarrer le serveur, il se peut que les utilisateurs continuent d’avoir accès à la création jusqu’à ce que le cache de leur session expire ou qu’ils se déconnectent.

## Déterminer les sites autorisant la création Web

Pour vérifier quels sites autorisent la création Web, sur le menu de sélection de site en haut, sélectionnez Gérer tous les sites, puis accédez à la page Sites.

![La page Sites indiquant les sites qui autorisent la création de sites Web.](/tableau/current/fr-fr/online/fr-fr/Img/web_author_disable3.png)

## À propos des jointures entre bases de données

Pour améliorer les performances des jointures entre bases de données, Tableau décidera désormais par défaut s’il doit effectuer des jointures dans Tableau à l’aide d’Hyper ou déplacer les données dans la base de données en direct connectée en tant que table temporaire et y effectuer des jointures.

L’option dans Paramètres pour chaque site permettant de configurer des jointures entre bases de données est toujours visible, mais elle ne peut plus être modifiée par rapport à l’option par défaut.

![Paramètre de jointures entre bases de données avec des options permettant de toujours effectuer des jointures dans la base de données ou de laisser Tableau décider où effectuer la jointure.](/tableau/current/fr-fr/online/fr-fr/Img/cross_database_join_web_setting.png)

Pour plus d’informations, consultez [Améliorer les performances des jointures entre bases de données](https://help.tableau.com/current/pro/desktop/fr-fr/joining_tables.htm#cross_dbase_joins_perf).