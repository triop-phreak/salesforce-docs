---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 60466768ffad74cda36b795988ef726c8f51527c0499a8538d0a0eab1141c0bb
title: Résoudre les problèmes liés aux rapports sur les licences Desktop
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server/trouble_desk_license_rpts.md
canonical_url: https://help.tableau.com/v0.0/server/fr-fr/trouble_desk_license_rpts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0c7c50915d88c228230cb9fd331f07dcd5bfe151670c20ead2be4512e8b66a80
description: Troubleshoot Desktop license reporting administrative views.
---
[Passer au contenu principal](#main-content)

# Résoudre les problèmes liés aux rapports sur les licences Desktop

Lorsque les instances de Tableau Server et Tableau Desktop sont correctement configurées, les informations d’utilisation de la licence Tableau Desktop sont disponibles dans deux vues administratives, [Utilisation des licences Tableau Desktop](https://help.tableau.com/v0.0/server/fr-fr/adminview_desktop_license_usage.htm) et [Expiration des licences Tableau Desktop](https://help.tableau.com/v0.0/server/fr-fr/adminview_desktop_license_expiration.htm). Si vous ne pouvez pas voir ces vues, vérifiez les exigences ci-dessous. Si vous pouvez voir les vues, mais qu’elles ne contiennent aucune donnée, vous pouvez résoudre le problème en vous référant à la rubrique Résolution des problèmes dans le Guide de déploiement de Desktop : [Résolution des problèmes liés aux rapports sur les licences](https://help.tableau.com/current/desktopdeploy/fr-fr/desktop_deploy_troubleshoot.htm#trouble). Pour plus d’informations sur la configuration de Tableau Desktop, voir [Configurer les rapports sur les licences Desktop](https://help.tableau.com/current/desktopdeploy/fr-fr/desktop_deploy_reporting_admin.htm) dans le guide de déploiement de Tableau Desktop.

## Les vues administratives ne sont pas disponibles

Les vues administratives des rapports de licences Desktop sont disponibles uniquement aux administrateurs de Tableau Server. Si vous ne voyez pas les liens vers les vues Utilisation des licences Desktop et Expiration des licences Desktop sur la page État du serveur (sélectionnez Gérer tous les sites du menu de sites), vérifiez ce qui suit :

- Vous êtes connecté en tant qu’un administrateur Tableau Server.
- Vous utilisez Tableau Server version 10.0 ou ultérieure et les utilisateurs exécutent Tableau Desktop version 10.0 ou ultérieure. La fonction Rapports sur les licences Desktop est disponible à partir de la version 10.0 de Tableau Server et Tableau Desktop.
- La fonction Rapports sur les licences Desktop de Tableau Server est activée. (La fonction est désactivée par défaut.) Pour plus d’informations, consultez [Activer et configurer les rapports sur les licences Desktop](https://help.tableau.com/current/desktopdeploy/fr-fr/desktop_deploy_reporting_admin.htm#enable).