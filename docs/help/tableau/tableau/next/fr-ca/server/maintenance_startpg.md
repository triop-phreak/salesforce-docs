---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 96a43ee2955e6896e76eac734330f48e11769236e5649bfe73761e43f484c24f
title: Définir la page de démarrage par défaut pour tous les utilisateurs
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server/maintenance_startpg.md
canonical_url: https://help.tableau.com/v0.0/server/fr-ca/maintenance_startpg.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 966285c3110d34865702851d71584fd29136bc17cb5717ac56745b6aaf70d95d
description: Set the default start page for all users on a Tableau Cloud site.
---
[Passer au contenu principal](#main-content)

# Définir la page de démarrage par défaut pour tous les utilisateurs

Dans un nouveau déploiement, lorsqu’ils se connectent à un environnement de création Web Tableau Server, les utilisateurs sont dirigés sur l’écran d’accueil qui affiche une bannière de bienvenue en fonction du rôle. La page d’accueil affiche également les vues récentes, les favoris et le contenu le plus consulté du site. En tant qu’administrateur de serveur, vous pouvez modifier la page de destination par défaut des utilisateurs au niveau du serveur et du site. Par exemple, vous pouvez afficher tous les classeurs, et lorsqu’il se connecte, l’utilisateur voit les classeurs auxquels il a accès.

### Pour définir la page de démarrage par défaut pour tous les utilisateurs

1. Affichez la page ou la vue filtrée à définir comme page par défaut que les utilisateurs voient lorsqu’ils se connectent au site.
2. Sélectionnez votre icône de profil en haut à droite de la page.
3. Pour définir la page de démarrage par défaut pour :
    
    - Tous les utilisateurs d’un site : cliquez sur Définir comme page de démarrage et sur Pour les utilisateurs de ce site.
    - Tous les utilisateurs sur le serveur : cliquez sur Définir comme page de démarrage et sur Pour tous les utilisateurs Server.
    
    ![Menu permettant de définir la page de démarrage pour tous les utilisateurs Server.](/tableau/next/fr-ca/server/fr-ca/Img/maintenance_set_defaultpg.png)

## Pages de démarrage et hiérarchie définies par l’utilisateur

Les utilisateurs peuvent également spécifier leurs propres pages de démarrage dans leur icône de profil et réinitialiser leurs pages de démarrage dans leurs paramètres de compte (voir [Accéder à votre profil et à vos paramètres de compte](https://help.tableau.com/current/pro/desktop/fr-ca/help.htm#useracct.htm)).

Si un utilisateur définit sa propre page de démarrage, elle remplace toute page de démarrage définie par un administrateur de serveur. La prochaine fois que l’utilisateur se connectera, il accèdera à la page de démarrage qu’il a définie. Si un administrateur de serveur définit des pages de démarrage pour un serveur et un site, les utilisateurs définiront par défaut la page de démarrage pour eux-mêmes (le cas échéant), puis la page de démarrage du site, puis la page de démarrage du serveur. Si aucun utilisateur ou administrateur n’a défini de page de démarrage, la page d’accueil par défaut s’affichera.