---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c8104455e69c031013fec358ce7fde46e221d6b75be33edd189a09d0c98f4c73
title: Activer une notification en cas d’échec de l’actualisation
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/to_refresh_enable_emails.md
canonical_url: https://help.tableau.com/current/online/fr-fr/to_refresh_enable_emails.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 300028e397c242a2b47655aa5b414d6a68102ecd3245b99d253bfe480b8cbfce
description: Enable refresh failure notification emails for content owners.
---
[Passer au contenu principal](#main-content)

# Notifier les propriétaires en cas d’échec de l’actualisation d’extrait

Une actualisation d’extrait programmée peut échouer pour diverses raisons, telles que des informations d’identification intégrées ou un chemin obsolète(s). Pour les actualisations programmées s’exécutant directement depuis Tableau Cloud, après cinq échecs consécutifs dune actualisation, Tableau Cloud suspend la programmation jusqu’à ce qu’un administrateur de site ou le propriétaire de la source de données prenne une mesure pour résoudre le problème.

Un administrateur de site peut activer Tableau Cloud de manière à envoyer un e-mail au propriétaire d’une source de données en cas d’échec de l’actualisation d’extrait programmée. Si le propriétaire ne souhaite pas recevoir ces e-mails pour une source de données précise, il peut modifier les réglages de son compte.

Le courrier électronique contient les informations suivantes :

- Nom du classeur ou de l’extrait.
- La date et l’heure de la dernière actualisation réussie. Ou, si la dernière actualisation a eu lieu il y a plus de 14 jours, le courrier électronique affiche « pas dans les _N_ derniers jours. »
- Nombre d’échecs consécutifs de l’actualisation.
- Une action suggérée pour résoudre la raison de l’échec, tel que la mise à jour des informations d’identification intégrées ou du chemin de fichier, et un lien vers Tableau Cloud pour prendre des dispositions.

La réception d’un e-mail relatif aux sources de données actualisées par Tableau Bridge présente quelques différences. Pour plus d’informations, consultez [Différences pour les actualisations Tableau Bridge](#sync) plus loin dans cette rubrique.

## Activer les e-mails d’échec de l’actualisation

En tant qu’administrateur de site, vous avez la possibilité d’activer (ou de désactiver) les e-mails d’échec de l’actualisation pour votre site en suivant la procédure ci-dessous.

1. Connectez-vous à Tableau Cloud en tant qu’administrateur de site et cliquez sur Paramètres.
2. Sous Gérer les notifications, cochez ou décochez les cases pour autoriser ou désactiver les notifications pour tous les utilisateurs de votre site.

Si vous activez les e-mails d’échec de l’actualisation, les utilisateurs individuels peuvent choisir de ne pas recevoir ces e-mails dans les paramètres de leur compte individuel.

## E-mails d’échec de l’actualisation pour le contenu appartenant à d’autres personnes

**Remarque :** cette option n’est pas disponible pour les sources de données publiées créées ou actualisées à partir de Bridge.

Par défaut, seuls les propriétaires de contenu reçoivent des notifications en cas de problème lors de l’actualisation d’un extrait. Toutefois, les utilisateurs peuvent toutefois choisir de recevoir des notifications en cas d’échec d’une actualisation d’extrait.

Pour activer les notifications par e-mail en cas d’échec d’un extrait, l’utilisateur doit ouvrir le menu contextuel (**...**) dans le tableau de bord de l’extrait, sélectionner Notification d’échec de création d’extrait et sélectionner **Oui** pour recevoir les notifications, ou **Non** pour arrêter les notifications.

![Menu contenant une notification d’échec de création d’extrait](/tableau/current/fr-fr/online/fr-fr/Img/extract_failure_notify_menu.png "menu contextuel")

**Remarque** : si l’utilisateur actuel est propriétaire de l’extrait, l’option d'activation ou de désactivation des notifications d’échec n’est pas disponible dans le menu contextuel.

## Différences pour les actualisations Tableau Bridge

Lorsqu'une source de données est actualisée via Tableau Bridge, les notifications envoyées varient. Pour plus d’informations, consultez [Gérer les alertes pour Tableau Bridge](https://help.tableau.com/current/online/fr-fr/to_bridge_alerts.htm).