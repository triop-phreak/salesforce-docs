---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 229513aee72f5a6a374db961f2f2a53427f3f5380f32b745ff48aff97560c959
title: Activer Tableau Server à l’aide du service Authorize to Run
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/atr_service.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/atr_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 60627297c63163111a90efdfc35eff7539a17e496d8bfea191d53e846d22d9c3
description: Activate Tableau Server in any environment using the Authorization-To-Run (ATR) service leases.
---
[Passer au contenu principal](#main-content)

# Activer Tableau Server à l’aide du service Authorize to Run

Vous pouvez utiliser le service ATR pour activer Tableau Server déployé dans des environnements sur place, nuagiques, conteneurs ou virtuels sans manquer d’activations de licence. Le service ATR offre cette possibilité en fournissant des baux à court terme d’une durée configurable (durée du service ATR) qui lient la licence à l’appareil jusqu’à ce que la date d’expiration de la clé produit soit atteinte. ATR gère le suivi de la capacité d’activation de sorte qu’en cas de modification matérielle sous-jacente, les erreurs d’activation maximales ne se produisent pas. Cette option est recommandée pour toutes les installations de Tableau Server.

Si vous activez Tableau Server en ligne (c’est le cas par défaut), Tableau Server se connecte à différents sites Internet pour l’octroi de licences. Pour plus d’informations, consultez [Communication avec Internet](https://help.tableau.com/current/server-linux/fr-ca/plan_network.htm).

Si vous activez Tableau Server hors ligne, vous pouvez toujours utiliser le service ATR pour l’activer, mais de légères différences existent dans le fonctionnement de la durée du service ATR avec les activations hors ligne. Pour plus d’information, consultez [Durée du service ATR pour les activations hors ligne](#ATR2).

Nous vous recommandons d’utiliser le service Autorize to Run (ATR) du serveur pour simplifier l’octroi de licences de serveur. Si vous choisissez de ne pas utiliser Server ATR, vous utiliserez l’ancienne technologie d’octroi de licences qui n’offre pas les capacités de gestion dynamique de Server ATR.

Le type d’activation que vous allez sélectionner sera permanent pour cette installation de Tableau Server. Si vous souhaitez le modifier ultérieurement, vous devrez sauvegarder, supprimer, puis réinstaller Tableau Server.

## Fonctionnement de Tableau Server ATR

Lorsque le service ATR est activé, Tableau Server communique périodiquement avec un service Authorize to Run (ATR) hébergé par Tableau pour vérifier que Tableau est autorisé à s’exécuter, en fonction de sa licence et de la durée de la fenêtre d’autorisation (durée ou bail ATR). Tant que cette communication fonctionne, Tableau s’exécute sans incidence pour l’utilisateur.

Lorsque Tableau Server est activé hors ligne et que ATR est activé, Tableau Server ne peut pas communiquer périodiquement avec le service ATR pour vérifier que Tableau est autorisé à s’exécuter. En revanche, Tableau Server effectue un suivi interne de la durée du service ATR à partir de la première activation hors ligne de la clé produit.

### Durée du service ATR

Par défaut, une instance de Tableau Server se voit attribuer un bail (durée) ATR de 5 jours pour joindre avec succès le service ATR à des fins de vérification. Il faut donc comprendre qu’après la première autorisation, Tableau Server peut être utilisé pendant 5 jours sans connexion réseau avant que l’activation n’expire. Des tentatives de contrôles d’autorisation sont régulièrement effectuées entre Tableau Server et le service ATR, et chaque fois qu’un contrôle réussit, l’autorisation ATR est réinitialisée à sa pleine durée.

La fréquence des contrôles d’autorisation varie et dépend de la durée du service ATR :

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td><b>Durée du service ATR</b></td><td><b>Fréquence des contrôles d’autorisation</b></td></tr><tr><td>&lt;&nbsp;4&nbsp;heures</td><td>toutes les 15&nbsp;minutes</td></tr><tr><td>&lt;&nbsp;24&nbsp;heures</td><td>toutes les 1&nbsp;heure</td></tr><tr><td>&lt;&nbsp;7&nbsp;jours</td><td>toutes les 12&nbsp;heures</td></tr><tr><td>&gt;&nbsp;7&nbsp;jours</td><td>toutes les 24&nbsp;heures</td></tr></tbody></table>

Par exemple : Si la durée du service ATR est de 48 heures, Tableau Server communique avec le service ATR toutes les 12 heures pour effectuer un contrôle d’autorisation et la durée du service ATR sera réinitialisée à 48 heures après chaque contrôle d’autorisation réussi. La durée du service ATR commence alors un compte à rebours à 0 jusqu’au prochain contrôle d’autorisation. Si la machine Tableau Server cesse de fonctionner ou s’il n’y a pas d’accès à Internet, Tableau Server ne pourra plus communiquer avec le service ATR. Dans ce cas, la durée du service ATR ne sera pas réinitialisée à 48 heures et continuera le décompte jusqu’à 0. Si Tableau Server n’est pas démarré ou ne peut pas communiquer avec le service ATR avant que la durée du service ATR n’atteigne 0, la licence va expirer et vous devrez l’activer à nouveau.

**Remarque :** Vous devez garder votre Tableau Server en cours d’exécution autant que possible. Si Tableau Server n’arrive pas à effectuer un contrôle d’autorisation pendant la durée ATR, le service ATR récupère le bail de licence et vous devrez alors réactiver votre licence.

Pour afficher la durée ATR, voir [tsm licenses atr-configuration get](https://help.tableau.com/current/server-linux/fr-ca/cli_licenses_tsm.htm#TSMAtr-configuration-get).

## Définir ou modifier la durée du service ATR du serveur

Lorsque vous utilisez le service ATR du serveur pour activer Tableau Server, vous pouvez modifier la durée du service ATR et utiliser un paramètre différent de la valeur par défaut de 432 000 secondes (5 jours). Si vous créez un serveur de test ou une machine virtuelle (VM) qui aura une courte durée de vie, vous voudrez peut-être raccourcir la durée du service ATR. De même, si vous avez un serveur que vous prévoyez de conserver pendant une longue période, vous souhaiterez peut-être allonger la durée du service.

La réduction de la durée ATR lorsque vous démarrez fréquemment des machines virtuelles récentes permet aux machines virtuelles d’ancienne génération de libérer leur capacité, qui pourra être utilisée par les machines virtuelles récentes. En revanche, l’augmentation de la durée ATR rallonge les cycles de renouvellement, mais ne permet pas de libérer la capacité aussi souvent.

Pour modifier la durée du service ATR, utilisez la commande `tsm licenses atr-configuration set –duration <value_in_seconds>`. Pour plus d’informations, consultez [tsm licenses atr-configuration set](https://help.tableau.com/current/server-linux/fr-ca/cli_licenses_tsm.htm#TSMAtr-configuration-set).

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><tbody><tr><th><b>Durée du service ATR en quelques secondes</b></th><th><b>Minimum</b></th><th><b>Maximum</b></th><th><b>Par défaut</b></th></tr><tr><td><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> (conteneur)</td><td>3&nbsp;600 (1 heure)</td><td>2&nbsp;593&nbsp;000 (30 jours)</td><td>14&nbsp;400 (4 heures)</td></tr><tr><td><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> (non-conteneur)</td><td>3&nbsp;600 (1 heure)</td><td>7&nbsp;776&nbsp;000 (90&nbsp;jours)</td><td>432&nbsp;000 (5 jours)</td></tr></tbody></table>

##### Tableau Server sur Linux

Pour définir la durée du service ATR et démarrer manuellement le Service d’activation, exécutez les commandes suivantes :

1. Sur le nœud initial, ouvrez une session du terminal puis utilisez les commandes suivantes :
    
    1. `tsm licenses atr-configuration set -–duration <value_in_seconds>`
    2. `tsm pending-changes apply`
    3. `sudo su -l tableau`
    4. `systemctl --user stop activationservice_0`
    5. `systemctl --user start activationservice_0`
2. Vérifiez que le Service d’activation est en cours d’exécution à l’aide de la commande `tsm status -v`. Le Service d’activation de Tableau Server devrait afficher l’état « en cours d’exécution ». Si le Service d’activation n’est pas démarré, exécutez :
    
    `systemctl --user restart activationservice_0`

##### Tableau Server dans un conteneur

Pour définir la durée du service ATR et démarrer manuellement le Service d’activation, exécutez les commandes suivantes :

1. Sur le nœud initial, ouvrez une session du terminal puis utilisez les commandes suivantes :
    
    1. `tsm licenses atr-configuration set -–duration <value_in_seconds>`
    2. `tsm pending-changes apply`
    3. `sudo su -l tableau`
    4. `supervisorctl -c /var/opt/tableau/tableau_server/supervisord/supervisord.conf stop activationservice_0`
    5. `supervisorctl -c /var/opt/tableau/tableau_server/supervisord/supervisord.conf start activationservice_0`
2. Vérifiez que le Service d’activation est en cours d’exécution à l’aide de la commande `tsm status -v`. Le Service d’activation de Tableau Server devrait afficher l’état « en cours d’exécution ». Si le Service d’activation n’est pas démarré, exécutez :
    
    `supervisorctl restart activationservice_0`

**Remarque :** Pour Tableau Server exécuté dans un conteneur, les valeurs Début TTL et Fin TTL reflètent le bail actuel utilisé par Tableau Server . Les baux de conteneurs de moins d’une journée sont actualisés toutes les heures, mais les baux plus longs peuvent prendre jusqu’à 24 heures pour se renouveler.

## Durée du service ATR pour les activations hors ligne

Lorsque Tableau Server est activé hors ligne, la durée ATR est fixée à un an à compter du jour d’activation hors ligne de la clé produit ou de la date de renouvellement de la clé produit, selon la première éventualité. Lorsque la durée ATR atteint la date définie, la clé produit est désactivée. Tableau ne pouvant pas communiquer avec le service ATR dans des environnements hors ligne, aucun contrôle d’autorisation ne sera effectué.

Si vous utilisez la commande `tsm licenses atr-configuration get` pour afficher la durée du service ATR pour les activations hors ligne, le résultat sera `0`, ce qui est attendu. Pour afficher la durée du service ATR pour les activations hors ligne, utilisez plutôt la commande `ATRDiag -product "Tableau Server"`. Pour plus d’informations, consultez [Référence de ligne de commande ATRDiag.exe](https://help.tableau.com/current/server-linux/fr-ca/atrdiag.htm). Parmi les sorties, la date `TTL End` correspond à la date à laquelle la durée du service ATR se termine.

### Mise à jour de la durée ATR dans les environnements hors ligne

Étant donné que les contrôles d'autorisation ne sont pas possibles dans un environnement hors ligne, la durée ATR est définie sur une valeur fixe comme décrit ci-dessus. Pour éviter les temps d’arrêt imprévus de Tableau Server, tenez compte de la durée ATR de votre installation et prévoyez de mettre à jour la durée ATR avant son expiration. La réalisation de cette opération dépend de si votre clé est USL ou non USL :

- **Clés USL :** Si vous avez une clé USL, suivez les instructions décrites ici : [Mises à jour du droit de licence hors ligne de la clé produit USL](https://help.tableau.com/current/server-linux/fr-ca/license_usl.htm#USL).
- **Clés non USL :** Si vous disposez d’une clé non USL, l’activation hors ligne avec le service ATR n’est pas prise en charge. Il faut alors procéder manuellement. Pour plus d’informations, consultez l’article de la base de connaissances [Tableau Server 2023.1+ : Désactivation de licence hors ligne avec ATR non disponible](https://help.salesforce.com/s/articleView?id=001534333&type=1).

## Déplacer une clé produit Server ATR vers une autre instance de Tableau Server

Si vous souhaitez arrêter d’utiliser votre clé produit sur une instance Tableau Server existante et l’utiliser sur une nouvelle installation de Tableau Server, vous pouvez déplacer votre clé produit Server ATR. Vous souhaiterez peut-être déplacer des clés produits dans les cas suivants :

- Basculement entre les environnements de développement ou de pré-production.
- Déplacement de Tableau Server sur un matériel mis à niveau.
- Déplacement de Tableau Server sur une infrastructure dans le nuage.
- Utiliser une instance Tableau Server éphémère, par exemple une machine virtuelle ou un conteneur.

## Désactiver une clé produit pour la réutiliser sur une autre instance Tableau Server

### Désactiver une clé produit dans la version 2021.4 et les versions ultérieures

Vous pouvez supprimer des clés produit qui ont été activées à l’aide du service ATR du serveur lorsque vous souhaitez récupérer des capacités de licence d’une installation Tableau Server et les utiliser sur une autre. Pour plus d’informations sur la récupération d’une clé de produit, consultez [Désactiver une clé produit](https://help.tableau.com/current/server-linux/fr-ca/license_deactivate.htm) .

### Désactiver une clé produit dans la version 2021.3 et les versions antérieures

Lorsque le service ATR est utilisé pour activer une licence Tableau Server, vous ne pouvez pas désactiver manuellement la licence. Vous pouvez avoir une installation de production et deux installations hors production par licence. Si vous avez des activations inutilisées sur une licence, vous pouvez activer la même licence sur une autre instance Tableau Server. Si vous n’avez plus d’activations, vous pouvez toujours activer la licence après l’expiration du bail ATR en procédant comme suit :

1. Empêchez l’instance Tableau Server existante d’actualiser son activation louée. Vous pouvez utiliser l’une des méthodes suivantes dans ce cas :
    
    - Fermer votre Tableau Server existant.
    - Désinstaller l’instance Tableau Server existante.
    - Déconnecter l’instance Tableau Server existante d’Internet en débranchant le câble Ethernet ou en déconnectant le Wi-Fi.
2. Après l’expiration du bail ATR, vous pouvez réutiliser la licence sur un autre Tableau Server.
3. Sur le nouvel ordinateur, installez Tableau Server.
    
    Lorsque vous y êtes invité, activez Tableau Server en utilisant la même licence.