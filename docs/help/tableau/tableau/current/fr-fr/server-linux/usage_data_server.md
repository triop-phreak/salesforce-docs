---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c8e96113a9e8fa7c23e85a77679a121d665ab05dec944c217340363eac0364e
title: Données d’utilisation du serveur
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/usage_data_server.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/usage_data_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9ca5760a97735a9a93d36f7560ae370dede4060837e0a78d0778f9237339d1f1
description: Control whether Tableau Server usage data is sent to Tableau.
---
[Passer au contenu principal](#main-content)

# Données d’utilisation du serveur

L’administrateur de Tableau Server peut contrôler si les données d’utilisation de Tableau Server sont envoyées ou non à Tableau. Par défaut, cette option est activée et peut être désactivée lors de l’installation initiale ou après l’installation de Tableau Server, en utilisant l’interface utilisateur Web ou la ligne de commande TSM : Pour plus de détails sur ces données d’utilisation, voir [Tableau Product Usage Data](http://tableau.com/derived-data).

En plus des données sur l’utilisation des produits, les produits Tableau envoient des données de base sur les produits à Tableau. Ces données sont envoyées que vous ayez ou non désactivé l’envoi de données d’utilisation du produit. Vous pouvez désactiver l’envoi de données de base sur les produits séparément. Pour plus d’informations, consultez [Données de base sur les produits](https://help.tableau.com/current/server-linux/fr-fr/usage_data_basic_product_data.htm).

## Désactiver le partage des données d’utilisation

Vous pouvez désactiver le partage des données d’utilisation lorsque vous installez Tableau Server, ou à tout moment après l’installation.

### Désactiver le partage des données d’utilisation lors de l’installation

Pour désactiver le partage des données d’utilisation avec Tableau lors de l’installation de Tableau Server, décochez l’option lors de la configuration initiale du serveur. Pour plus d’informations, consultez [Données d’utilisation du produit](https://help.tableau.com/current/server-linux/fr-fr/config_general.htm#product_data).

### Désactiver le partage des données d’utilisation après l’installation

1. Ouvrez TSM dans un navigateur :
    
    https://<tsm-computer-name>:8850. Pour plus d’informations, consultez [Se connecter à l’interface utilisateur Web Tableau Services Manager](https://help.tableau.com/current/server-linux/fr-fr/sign_in_tsm.htm).
2. Cliquez sur l’onglet Maintenance.
3. Sous Autres tâches de maintenance, dans Données d’utilisation du serveur, désélectionnez Envoyer des données d’utilisation pour améliorer les fonctionnalités de Tableau:
    
    ![Message de données d’utilisation du produit demandant l’autorisation de collecter des informations sur votre utilisation des fonctionnalités.](/tableau/current/fr-fr/server-linux/fr-fr/Img/tsm-ui-server-usage.png)
4. Une fois que vous avez terminé, cliquez sur Modifications en attente, puis cliquez sur Appliquer les modifications et redémarrer.

Si vous ne voulez pas partager les données d’utilisation du produit, désactivez l’option en utilisant cette commande de configuration tsm :

tsm configuration set -k shareproductusagedata.enabled -v false

tsm pending-changes apply

Si les modifications en attente nécessitent un redémarrage du serveur, la commande `pending-changes apply` affichera une invite pour vous informer qu’un redémarrage va avoir lieu. Cette invite s’affiche même si le serveur est arrêté, mais dans ce cas, il n’y a pas de redémarrage. Vous pouvez supprimer l’invite à l’aide de l’option `--ignore-prompt`, mais cela ne modifiera pas le comportement de redémarrage. Si les modifications ne nécessitent pas de redémarrage, les modifications sont appliquées sans invite. Pour plus d’informations, consultez [tsm pending-changes apply](https://help.tableau.com/current/server-linux/fr-fr/cli_pending-changes.htm#pending-changes-apply).

## Autres articles de cette section