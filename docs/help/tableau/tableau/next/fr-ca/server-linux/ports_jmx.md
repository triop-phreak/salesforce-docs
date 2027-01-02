---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 19596b35062f722f698d6337f37c4b1d584bc70e71f9d852d93dd41200677ba5
title: Activer les ports JMX
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/ports_jmx.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/ports_jmx.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ff1138a5411b659487ae77dc1eadad4356aa128d68072cc1389b86b1e9a6b23
description: Enable the JMX ports on Tableau Server for monitoring and troubleshooting.
---
[Passer au contenu principal](#main-content)

# Activer les ports JMX

Pour vous aider à résoudre un problème sur Tableau Server, le support technique Tableau peut vous demander d’activer les ports JMX. Ces ports peuvent être utiles pour la surveillance et la résolution des problèmes, généralement avec un outil comme JConsole. Dans les versions 2022.1 et ultérieures, les ports JMX peuvent être activés en toute sécurité et c’est la méthode recommandée. Dans les versions antérieures à la version 2022.1, vous ne pouvez activer que les ports non sécurisés.

## Activer les ports JMX sécurisés

À partir de la version 2022.1 de Tableau Server, vous pouvez activer les ports JMX en toute sécurité. Cette procédure explique comment activer le JMX sécurisé. Pour activer JMX dans les versions antérieures, consultez [Activer les ports JMX non sécurisés](#EnableUnsecureJMX) ci-dessous.

Pour activer les ports JMX sécurisés sur Tableau Server :

1. Connectez-vous en tant qu’utilisateur disposant d’un accès `sudo` à l’ordinateur sur lequel TSM est installé.
2. Exécutez cette commande :
    
    tsm maintenance jmx enable
    
    La commande a plusieurs options que vous pouvez fournir lors de son exécution. Si vous ne fournissez aucune option lorsque vous exécutez la commande, vous serez invité à choisir des options en fonction des réponses que vous donnez.
    
    Par exemple :
    
    C:\\Windows\\system32>tsm maintenance jmx enable
    We do not recommend you enable JMX unsecured on a production environment. Would you like to enable security features for JMX?
    (y/n): y
    JMX access is readonly by default. Would you like to add readwrite access?
    (y/n): n
    Would you like to enable SSL?
    (y/n): y
    Would you like to require client authentication (mTLS)?
    (y/n): n
    Enabling JMX with the specified settings. This will perform a server restart. Do you want to continue?
    (y/n): y
    Starting enable JMX asynchronous job.
    
    Pour plus d’informations sur la commande et ses options, consultez [tsm maintenance jmx enable](https://help.tableau.com/v0.0/server-linux/fr-ca/cli_maintenance_tsm.htm#jmx_enable).

Activer les ports JMX non sécurisés

Pour les versions de Tableau Server antérieures à la version 2022.1.0, si vous activez les ports JMX, ils ne peuvent être activés que non sécurisés.

**Important :** l’activation des ports JMX peut entraîner des risques de sécurité. Nous vous recommandons fortement d’utiliser JMX sécurisé. Si vous n’avez pas de version de Tableau Server qui le prend en charge, soyez conscient du risque et atténuez-le en limitant l’accès aux ports JMX au plus petit nombre de clients qui soit pratique pour votre scénario. Vous limitez en général l’accès en utilisant des règles de pare-feu de l’hôte, un périphérique de sécurité externe ou des règles de routage.

Pour activer les ports JMX non sécurisés sur Tableau Server :

1. [Arrêtez le serveur.](https://help.tableau.com/v0.0/server-linux/fr-ca/cli_stop_tsm.htm#stop)
2. Entrez la commande suivante :
    
    ```
    tsm configuration set -k service.jmx_enabled -v true
    ```
3. Appliquez les modifications en attente :
    
    ```
    tsm pending-changes apply
    ```
    
    Si les modifications en attente nécessitent un redémarrage du serveur, la commande `pending-changes apply` affichera une invite pour vous informer qu’un redémarrage va avoir lieu. Cette invite s’affiche même si le serveur est arrêté, mais dans ce cas, il n’y a pas de redémarrage. Vous pouvez supprimer l’invite à l’aide de l’option `--ignore-prompt`, mais cela ne modifiera pas le comportement de redémarrage. Si les modifications ne nécessitent pas de redémarrage, les modifications sont appliquées sans invite. Pour plus d’informations, consultez [tsm pending-changes apply](https://help.tableau.com/v0.0/server-linux/fr-ca/cli_pending-changes.htm#pending-changes-apply).
4. Redémarrez le service de coordination et le contrôleur d’administration TSM (en tant que compte système _tableau_) :
    
    `sudo su -l tableau -c "systemctl --user restart appzookeeper_0.service"`
    
    `sudo su -l tableau -c "systemctl --user restart tabadmincontroller_0.service"`
    
    Le redémarrage de tabadmincontroller peut demander quelques minutes. Si vous tentez d’appliquer les modifications en attente à l’étape suivante avant que le contrôleur ait entièrement redémarré, TSM ne pourra pas se connecter au contrôleur. Vous pouvez vérifier que le contrôleur est en cours d’exécution en utilisant la commande `tsm status -v`. Le contrôleur d’administration de Tableau Server devrait afficher l’état « en cours d’exécution ».
5. [Démarrez le serveur](https://help.tableau.com/v0.0/server-linux/fr-ca/cli_start_tsm.htm#start).

## Détermination des ports JMX

Par défaut, les ports JMX sont affectés de manière dynamique, dans une plage de ports disponibles. Pour plus d’informations sur le mode d’affectation des ports et la manière de remplacer le mappage dynamique, consultez [Ports de Tableau Services Manager](https://help.tableau.com/v0.0/server-linux/fr-ca/ports.htm).