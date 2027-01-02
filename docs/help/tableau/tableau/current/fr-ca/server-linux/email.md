---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 92f9c457daa9551868dfd93ded6e1a3865999a9c70712d2578eb18ef13f3a057
title: Configurer la notification d’événement serveur
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/email.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/email.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3f460b2b15444d499280408311741b6accadafe9d93aefb53b42a6f994335e42
description: Configure Tableau Server event notifications for content updates and other server events.
---
[Passer au contenu principal](#main-content)

# Configurer la notification d’événement serveur

Un administrateur de Tableau Services Manager (TSM) peut configurer Tableau Server de manière à autoriser les notifications des événements suivants :

- Mises à jour de contenu
    - Échecs d’extraits (activé par défaut)
    - Vues d’abonnement pour les utilisateurs (désactivé par défaut)
- Surveillance de l’intégrité du serveur
    - Changements d’état du serveur (désactivé par défaut)
    - Rapports sur les licences Desktop (désactivé par défaut)
- Espace disque
    - Alertes par courriel si l’espace disque dépasse des seuils configurés ou demeure en-deçà de ces seuils (désactivé par défaut)
    - Enregistrement de l’historique d’utilisation (activé par défaut)

**Remarque :** vous devez configurer SMTP avant de pouvoir configurer les abonnements ou les notifications. Pour plus d’informations, consultez [Configurer les paramètres SMTP](https://help.tableau.com/current/server-linux/fr-ca/config_smtp.htm).

1. Ouvrez TSM dans un navigateur :
    
    `https://<tsm-computer-name>:8850`.
    
    Pour plus d’informations, consultez [Se connecter à l’interface utilisateur Web Tableau Services Manager](https://help.tableau.com/current/server-linux/fr-ca/sign_in_tsm.htm).
2. Cliquez sur Notificationsdans l’onglet Configuration puis cliquez sur Événements.
3. Configurez les paramètres de notification pour votre entreprise :
    
    - Mises à jour de contenu
        - Envoyer des courriels pour les échecs d’actualisation d’extrait
            
            Lorsque cette option est activée (par défaut), un administrateur de serveur peut configurer les notifications par courriel à envoyer lorsque les actualisations d’extraits échouent. Ces messages sont configurés au niveau du site, donc même si cette option est activée, les messages ne sont pas envoyés à moins que l’option Envoyer un courriel aux propriétaires des sources de données et des classeurs en cas d’échec des actualisations programmées ne soit activée pour un site (elle est activée par défaut). Pour plus d’informations, consultez [Activer la programmation d’actualisation d’extrait et la notification d’échec](https://help.tableau.com/current/server-linux/fr-ca/schedule_enable.htm).
        - Autoriser les utilisateurs à recevoir un courriel pour les vues auxquelles ils sont abonnés
            
            Lorsque cette option est activée (par défaut, elle est désactivée), un administrateur de serveur peut configurer un site de manière à envoyer un courriel d’abonnement. Ces messages courriel sont configurés au niveau du site et ne peuvent être configurés que si cette option est activée. Pour plus d’informations, consultez [Configurer un site pour les abonnements](https://help.tableau.com/current/server-linux/fr-ca/subscribe.htm).
            
            Lorsque des utilisateurs s’abonnent à un classeur ou à une vue, un instantané de la vue leur est envoyé par courriel de manière programmée afin qu’ils puissent voir les mises à jour les plus récentes sans avoir à se connecter à Tableau Server.
            
            Pour permettre aux utilisateurs de joindre des rendus PDF aux courriels de l’abonnement, sélectionnez Autoriser les utilisateurs à ajouter des pièces jointes pour les abonnements à des vues.
    - Surveillance de l’intégrité du serveur
        - Envoyer des courriels pour les événements de processus Tableau Server (exécution, panne et basculement)
            
            Tableau Server envoie un message courriel lorsque les processus du moteur de données, du stockage de fichiers, de la passerelle ou du serveur de référentiel s’arrêtent ou redémarrent, ou lorsque le nœud Tableau Server initial s’arrête ou redémarre.
            
            Si vous exécutez une installation à un seul serveur (tous les processus sur le même ordinateur), les alertes d’intégrité ne sont envoyées que lorsque Tableau Server est actif. Aucune alerte « DOWN » n’est envoyée. Si vous exécutez une installation distribuée configurée pour le basculement, une alerte DOWN signifie que l’instance active du référentiel ou du moteur de données est défaillante et l’alerte UP qui suit indique que l’instance passive (référentiel) ou la seconde instance (moteur de données) de ce processus a pris le relais.
            
            **Remarque :** Tableau Server est conçu pour s’auto-corriger. Si un service ou un processus cesse de répondre ou tombe en panne, Tableau Server tente de le redémarrer. Cette opération peut prendre entre 15 et 30 minutes. Il peut donc être contre-productif de réagir immédiatement aux alertes de service ou de processus, en particulier dans une installation avec des services redondants susceptibles de gérer des demandes pendant qu’un autre service redémarre.
        - Activer les rapports sur les licences Tableau Desktop
            
            Les rapports sur les licences sont générés dans Tableau Desktop et envoyés à Tableau Server. Lorsque cette option est activée, Tableau Server génère et affiche le rapport administratif pour les rapports de licence Desktop. Pour plus d’information sur le rapport, consultez [Utilisation des licences Tableau Desktop](https://help.tableau.com/current/server-linux/fr-ca/adminview_desktop_license_usage.htm).
        - Espace disque
            
            Activez des notifications (alertes) relatives à l’espace disque restant sur votre Tableau Server.
            
            - Envoyer des courriels lorsque l’espace disque inutilisé descend sous des seuils
                
                Vous pouvez configurer Tableau Server de manière à envoyer des alertes par courriel lorsque l’utilisation de l’espace disque sur un nœud dépasse un seuil, ou demeure en-deça du seuil. Vous pouvez également configurer la fréquence d’envoi des notifications de seuil.
                
                Vous devez définir deux seuils : le seuil d’avertissement et le seuil critique. Les seuils sont exprimés en pourcentage de l’espace disque restant. Le seuil critique doit être inférieur au seuil d’avertissement.
                
                Vous spécifiez également l’option Envoyer une alerte de dépassement de seuil tou(te)s les. Définissez la fréquence d’envoi, en minutes, des notifications d’avertissement et critiques. La valeur par défaut est de 60 minutes.
            - Enregistrer les informations sur l’utilisation de l’espace disque et les violations de seuil à utiliser dans les vues administratives personnalisées
                
                Lorsque vous configurez Tableau Server pour enregistrer l’utilisation de l’espace disque, les informations relatives à l’espace disque disponible sont enregistrées dans le référentiel et vous pouvez afficher l’historique d’utilisation à l’aide des vues administratives.
4. Cliquez sur Enregistrer les modifications en attente après avoir entré vos données de configuration.
5. Cliquez sur Modifications en attente en haut de la page :
    
    ![Barre d’outils de Tableau Server Manager indiquant que des modifications sont en attente.](/tableau/current/fr-ca/server-linux/fr-ca/Img/tsm-ui-pending-changes-btn.png)
6. Cliquez sur Appliquer les modifications et redémarrer.

Les diverses valeurs de notification décrites ci-dessus peuvent être définies individuellement à l’aide de la commande [tsm configuration set](https://help.tableau.com/current/server-linux/fr-ca/cli_configuration_tsm.htm#TSMSet). Sinon, vous pouvez créer un fichier json et transmettre toutes les valeurs de configuration en une seule opération. Les deux méthodes sont décrites dans cette section.

### Définir les valeurs de notification individuellement

Le tableau suivant montre les paires clé/valeur qui sont associées aux événements de notification décrits précédemment dans cette section. Utilisez la commande [tsm configuration set](https://help.tableau.com/current/server-linux/fr-ca/cli_configuration_tsm.htm#TSMSet) avec la syntaxe suivante pour définir une seule paire clé/valeur :

`tsm configuration set -k <config.key> -v <config_value>`

Par exemple, pour activer les notifications d’échec d’une tâche, exécutez la commande suivante :

`tsm configuration set -k backgrounder.notifications_enabled -v true`

<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 50%;"><col style="width: 25%;"></colgroup><tbody><tr><th>Option de notification</th><th>Clé</th><th>Valeur</th></tr><tr><td>Échecs d’extraits ou échecs d’exécution de flux</td><td><code>backgrounder.notifications_enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Activer l’abonnement à des vues pour l’utilisateur</td><td><code>subscriptions.enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Activer les pièces jointes PDF pour les abonnements</td><td><code>subscriptions.attachments_enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Taille maximale des pièces jointes (Mo) pour les notifications d’abonnement</td><td><code>subscriptions.max_attachment_size_megabytes</code></td><td>valeur en nombre entier, par défaut <code>150</code></td></tr><tr><td>Changement du statut du serveur</td><td><code>svcmonitor.notification.smtp.enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Rapports sur les licences</td><td><code>features.DesktopReporting</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Seuils d’espace restant&nbsp;: activer les notifications par courriel</td><td><code>storage.monitoring.email_enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Seuils d’espace restant&nbsp;: pourcentage déclenchant un avertissement</td><td><code>storage.monitoring.warning_percent</code></td><td>Valeur en nombre entier, par exemple, <code>20</code></td></tr><tr><td>Seuils d’espace restant&nbsp;: pourcentage critique</td><td><code>storage.monitoring.critical_percent</code></td><td>Valeur en nombre entier, par exemple, <code>15</code></td></tr><tr><td>Définir un intervalle d’envoi de courriel</td><td><code>storage.monitoring.email_interval_min</code></td><td>Valeur en nombre entier, en minutes, par exemple, <code>25</code></td></tr><tr><td>Enregistrer l’historique d’utilisation</td><td><code>storage.monitoring.record_history_enabled</code></td><td><code>true</code> | <code>false</code></td></tr></tbody></table>

Une fois que vous avez fini de configurer les valeurs, vous devez exécuter la commande suivante :

`tsm pending-changes apply`

Si les modifications en attente nécessitent un redémarrage du serveur, la commande `pending-changes apply` affichera une invite pour vous informer qu’un redémarrage va avoir lieu. Cette invite s’affiche même si le serveur est arrêté, mais dans ce cas, il n’y a pas de redémarrage. Vous pouvez supprimer l’invite à l’aide de l’option `--ignore-prompt`, mais cela ne modifiera pas le comportement de redémarrage. Si les modifications ne nécessitent pas de redémarrage, les modifications sont appliquées sans invite. Pour plus d’informations, consultez [tsm pending-changes apply](https://help.tableau.com/current/server-linux/fr-ca/cli_pending-changes.htm#pending-changes-apply).

### Définir toutes les valeurs de notification avec un seul fichier json

Pour effectuer tous les paramètres de notification avec une seule configuration, vous pouvez transmettre un fichier json.

Copiez et modifiez le modèle suivant pour créer un fichier pour votre configuration.

{
  "configKeys": {
    "backgrounder.notifications\_enabled": true,
    "subscriptions.enabled": true,
    "subscriptions.attachments\_enabled": true,
    "subscriptions.max\_attachment\_size\_megabytes": 150,
    "svcmonitor.notification.smtp.enabled": true,
    "features.DesktopReporting": true,
    "storage.monitoring.email\_enabled": true,
    "storage.monitoring.warning\_percent": 20,
    "storage.monitoring.critical\_percent": 15,
    "storage.monitoring.email\_interval\_min": 25,
    "storage.monitoring.record\_history\_enabled": true
  }
}

Après avoir enregistré le fichier, transmettez-le avec la commande suivante :

`[tsm settings import](https://help.tableau.com/current/server-linux/fr-ca/cli_settings_tsm.htm#TSMSet) -f <path-to-file.json>`

Pour appliquer les modifications, exécutez la commande suivante :

`tsm pending-changes apply`

Si les modifications en attente nécessitent un redémarrage du serveur, la commande `pending-changes apply` affichera une invite pour vous informer qu’un redémarrage va avoir lieu. Cette invite s’affiche même si le serveur est arrêté, mais dans ce cas, il n’y a pas de redémarrage. Vous pouvez supprimer l’invite à l’aide de l’option `--ignore-prompt`, mais cela ne modifiera pas le comportement de redémarrage. Si les modifications ne nécessitent pas de redémarrage, les modifications sont appliquées sans invite. Pour plus d’informations, consultez [tsm pending-changes apply](https://help.tableau.com/current/server-linux/fr-ca/cli_pending-changes.htm#pending-changes-apply).