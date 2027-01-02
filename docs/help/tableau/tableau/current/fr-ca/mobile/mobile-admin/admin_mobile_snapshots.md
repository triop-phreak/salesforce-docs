---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4de768c42dc9fe6dd94572e761770485841466f135fcfc6a323f32faecd6a1da
title: Gérer les données Tableau Mobile sur les appareils
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/mobile/mobile-admin/admin_mobile_snapshots.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/fr-ca/admin_mobile_snapshots.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c1603e0f042128e157d24cb60fab72c1ab8e4f2003d3242f6be7e94088807c13
description: Lorsque des utilisateurs mobiles interagissent avec du contenu sur Tableau Server ou Tableau Cloud, le serveur traite les données métier sous-jacentes, et l’application Tableau Mobile en affiche un rendu à des fins d’affichage
---
[Passer au contenu principal](#main-content)

# Gérer les données Tableau Mobile sur les appareils

## Comprendre les aperçus et les métadonnées mis en cache

Lorsque des utilisateurs mobiles interagissent avec du contenu sur Tableau Server ou Tableau Cloud, le serveur traite les données métier sous-jacentes, et l’application Tableau Mobile en affiche un rendu à des fins d’affichage. Pour afficher le contenu plus rapidement, Tableau Mobile met en cache le contenu suivant sur l’appareil d’un utilisateur:

- Aperçus des classeurs et des vues définis comme pages de démarrage, des classeurs et des vues favoris, ainsi que des classeurs et des vues qui se trouvent dans les collections favorites
- Métadonnées des classeurs et vues favoris, par exemple le nom et l’heure de la dernière synchronisation avec le serveur

Ce contenu est chiffré avec d’autres données sensibles par Tableau Mobile. Pour plus d’informations, voir [Chiffrement des données sur les appareils mobiles](https://help.tableau.com/current/mobile/mobile-admin/fr-ca/admin_mobile_secure_communication.htm#encryption-at-rest).

Pour une protection supplémentaire, les données stockées localement sont supprimées complètement dans les cas suivants:

- Un utilisateur se déconnecte du serveur ou désinstalle l’application Tableau Mobile.
- Vous supprimez un compte utilisateur de Tableau Server ou Tableau Cloud, et l’utilisateur tente de se connecter avec Tableau Mobile.

Pour un contrôle maximum, nous vous recommandons de gérer les appareils avec un système MDM ou MAM permettant de supprimer à distance l’application Tableau Mobile ainsi que tout son contenu hors ligne.

## Désactiver les aperçus hors ligne pour un site

Par défaut, les aperçus hors ligne sont activés pour tous les sites. Les administrateurs Tableau Server peuvent désactiver les aperçus hors ligne pour des sites spécifiques, en empêchant le stockage de classeurs et de vues sur les appareils des utilisateurs. Lorsque les aperçus hors ligne sont désactivés, Tableau Mobile affiche les aperçus uniquement sous forme d’images miniatures à faible résolution, ce qui cache les détails des données.

1. Dans un navigateur Web, connectez-vous au serveur et au site en tant qu’administrateur.
2. Dans le volet de navigation, sélectionnez Paramètres.
3. Sous les paramètres pour Tableau Mobile, désélectionnez Activer les aperçus hors ligne.

**Remarque :** les utilisateurs individuels peuvent également désactiver les aperçus hors ligne dans les [paramètres de l’application](https://help.tableau.com/current/mobile/mobile-user/fr-ca/tableau_mobile_get_started.htm#Change).

## Optimiser le rendu côté client avec Tableau Server

Si vous êtes administrateur de Tableau Server, vous pouvez optimiser les performances en contrôlant le rendu des vues sur le serveur au lieu des appareils mobiles. Le choix dépend de la complexité de la vue, laquelle est déterminée par le nombre de repères, lignes, colonnes et autres. Si une vue est moins complexe, les appareils mobiles restitueront la vue plus rapidement. Si une vue est plus complexe, il est plus rapide d’envoyer une demande à Tableau Server et de tirer parti de la puissance de calcul du serveur.

En tant qu’administrateur de serveur, vous pouvez configurer le moment où le rendu côté client a lieu sur les appareils mobiles en ajustant le seuil de complexité. Par exemple, vous pouvez abaisser le seuil pour les appareils mobiles si vous remarquez que les vues s’affichent lentement sur ces appareils. Sinon, vous pouvez souhaiter augmenter le seuil afin de réduire le nombre de demandes envoyées à Tableau Server.

Par défaut, le seuil de complexité pour les appareils mobiles est de 60. Pour ajuster le seuil de complexité, entrez ce qui suit dans l’interface en ligne de commande de Tableau Services Manager:

`tsm configuration set -k vizqlserver.browser.render_threshold_mobile -v [new value]`

Par exemple, pour modifier le seuil mobile sur 40, entrez la commande suivante:

`tsm configuration set -k vizqlserver.browser.render_threshold_mobile -v 40`

Pour plus d’informations, voir ces rubriques dans l’aide de Tableau Server:

- [Configurer le rendu côté client](https://help.tableau.com/current/server/fr-ca/browser_rendering.htm)
- [Options TSM configuration set](https://help.tableau.com/current/server/fr-ca/cli_configuration-set_tsm.htm)