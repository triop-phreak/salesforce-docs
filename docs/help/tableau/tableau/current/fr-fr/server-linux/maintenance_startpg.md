---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0260897ea835b65ccf7af1a1159b6339244d49bf72624c7a421528a3149bec4e
title: Définir la page de démarrage par défaut pour tous les utilisateurs
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/maintenance_startpg.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/maintenance_startpg.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a2a9fba6189fdda68ef3f5335cb46595a1cfb83cae08bbdfcec5dfbe5d0f4d1a
description: Set the default start page for all users on a Tableau Cloud site.
---
[Passer au contenu principal](#main-content)

# Définir la page de démarrage par défaut pour tous les utilisateurs

Dans un nouveau déploiement, lorsqu’ils se connectent à un environnement de création Web Tableau Server, les utilisateurs sont dirigés sur l’écran d’accueil qui affiche une bannière de bienvenue en fonction du rôle. La page d’accueil affiche également les vues récentes, les favoris et le contenu le plus consulté du site. En tant qu’administrateur de serveur, vous pouvez modifier la page de destination par défaut des utilisateurs au niveau du serveur et du site. Par exemple, vous pouvez afficher tous les classeurs, et lorsqu’il se connecte, l’utilisateur voit les classeurs auxquels il a accès.

### Pour définir la page de démarrage par défaut pour tous les utilisateurs

1. Affichez la page ou la vue filtrée à définir comme page par défaut que les utilisateurs voient lorsqu’ils se connectent au site.
2. Sélectionnez votre icône de profil en haut à droite de la page.
3. Pour définir la page de démarrage par défaut pour :
    
    - Tous les utilisateurs d’un site : cliquez sur Définir comme page de démarrage et sur Pour les utilisateurs de ce site.
    - Tous les utilisateurs sur le serveur : cliquez sur Définir comme page de démarrage et sur Pour tous les utilisateurs Server.
    
    ![Menu pour définir la page de démarrage pour tous les utilisateurs du serveur.](/tableau/current/fr-fr/server-linux/fr-fr/Img/maintenance_set_defaultpg.png)

## Pages de démarrage et hiérarchie définies par l’utilisateur

Les utilisateurs peuvent également spécifier leurs propres pages de démarrage dans leur icône de profil et réinitialiser leurs pages de démarrage dans leurs paramètres de compte (voir [Accéder à votre profil et à vos paramètres de compte](https://help.tableau.com/current/pro/desktop/fr-fr/help.htm#useracct.htm)).

Si un utilisateur définit sa propre page de démarrage, elle remplace toute page de démarrage définie par un administrateur de serveur. La prochaine fois que l’utilisateur se connectera, il accèdera à la page de démarrage qu’il a définie. Si un administrateur de serveur définit des pages de démarrage pour un serveur et un site, les utilisateurs définiront par défaut la page de démarrage pour eux-mêmes (le cas échéant), puis la page de démarrage du site, puis la page de démarrage du serveur. Si aucun utilisateur ou administrateur n’a défini de page de démarrage, la page d’accueil par défaut s’affichera.