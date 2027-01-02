---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ce90d1dd68b79ffea2a9e9406318972f35aefde1ca6267586a47205842793be1
title: Azure Key Vault
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/security_kms_azure.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/security_kms_azure.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 02c2790dd17271b714e28c90775f2685286cbba9052b22469caf37f99ac6a35b
description: Configure Azure Key Vault for Tableau Server encrypted extracts.
---
[Passer au contenu principal](#main-content)

# Azure Key Vault

Tableau Server dispose de trois options KMS (Key Management System, ou système de gestion de clés) pour activer le chiffrement au repos. Deux d’entre elles nécessitent les capacités Advanced Management, tandis qu’une option locale est disponible avec toutes les installations de Tableau Server.

**Important :** À compter du 16 septembre 2024, Advanced Management ne sera plus vendu en tant qu’option complémentaire indépendante. Les fonctionnalités Advanced Management sont disponibles uniquement si vous avez déjà acheté Advanced Management ou si vous achetez certaines éditions de licence : Tableau Enterprise, Tableau Cloud+ ou l’offre groupée Tableau+ (disponible pour Tableau Cloud) ou Tableau Enterprise ou Tableau Server+ (disponible pour Tableau Server).

Depuis la version 2019.3, Tableau Server a ajouté ces options KMS : 

- KMS local disponible avec toutes les installations. Pour plus d’informations, consultez [Système de gestion de clés Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/security_kms.htm).
- KMS basé sur AWS qui fait partie de Advanced Management. Pour plus de détails, consultez [Système de gestion de clés AWS](https://help.tableau.com/current/server-linux/fr-ca/security_kms_aws.htm).

Depuis la version 2021.1, Tableau Server a ajouté une autre option KMS : 

- KMS basé sur Azure qui est partie intégrante de Advanced Management. Il est décrit ci-dessous.

## Azure Key Vault pour le chiffrement au repos

Azure Key Vault est disponible comme partie intégrante d’Advanced Management dans Tableau Server depuis la version 2021.1.0. Pour plus d’informations, consultez [À propos de Tableau Advanced Management sur Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/itm_intro.htm).

Si votre entreprise déploie le chiffrement d’extrait de données au repos, vous avez la possibilité de configurer Tableau Server pour utiliser Azure Key Vault comme KMS pour le chiffrement d’extrait. Pour activer Azure Key Vault, vous devez déployer Tableau Server dans Azure. Dans le scénario Azure, Tableau Server utilise Azure Key Vault pour chiffrer la clé RMK (root master key, ou clé racine principale) pour tous les extraits chiffrés. Cependant, même lorsqu’il est configuré pour Azure Key Vault, le keystore Java Tableau Server natif et le KMS local sont toujours utilisés pour le stockage sécurisé des secrets sur Tableau Server. Azure Key Vault ne sert qu’à chiffrer la clé racine principale pour les extraits chiffrés.

![Un diagramme illustrant les différentes clés de chiffrement des données.](/tableau/current/fr-ca/server-linux/fr-ca/Img/security_kms_azure_hierarchy.png)

Hiérarchie des clés lorsque Tableau Server est configuré avec Azure Key Vault

## Configurer Azure Key Vault pour les extraits chiffrés Tableau Server

Si vous utilisez Azure Key Vault pour chiffrer la clé racine dans la hiérarchie KMS de Tableau Server, vous devez configurer Tableau Server comme décrit dans cette section.

Avant de démarrer, vérifiez que votre configuration remplit les exigences suivantes :

- Tableau Server doit être déployé dans Azure.
- Tableau Server doit être configuré avec une licence Advanced Management. Consultez [À propos de Tableau Advanced Management sur Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/itm_intro.htm).
- Vous devez avoir un contrôle administratif sur le coffre-fort de clés d’Azure où réside la clé.

### Étape 1 : Créer un coffre-fort de clés et une clé pour Tableau Server dans Azure

Les procédures suivantes sont exécutées dans le service Azure Key Vault. Les références sont incluses dans la documentation Azure.

1. Créez le coffre de clés que vous utiliserez pour Tableau Server. Consultez la rubrique [Création d’un coffre de clés](https://docs.microsoft.com/fr-ca/azure-stack/user/azure-stack-key-vault-manage-portal?view=azs-2008#create-a-key-vault) dans Azure.
2. Créez une clé dans le coffre. Consultez la rubrique [Gestion des clés et des secrets](https://docs.microsoft.com/fr-ca/azure-stack/user/azure-stack-key-vault-manage-portal?view=azs-2008) dans Azure.
    
    La clé doit être asymétrique, de type RSA, mais peut être de n’importe quelle taille (Tableau Server ne se soucie pas de la taille de la clé). Nous vous recommandons d’utiliser le principe du privilège minimum pour assurer une sécurité maximale.
    
    Tableau a besoin d’autorisations pour exécuter les opérations des commandes GET, UNWRAP KEY et WRAP KEY et nous vous recommandons de n’autoriser l’accès avec privilège minimum que pour ces opérations. Attribuez la stratégie d’accès à la machine virtuelle sur laquelle vous exécutez Tableau Server.
    
    Dans un déploiement distribué de Tableau Server, la stratégie d’accès doit être attribuée à tous les nœuds de la grappe de serveurs.

### Étape 2 : Collecter les paramètres de configuration Azure

Vous aurez besoin du nom du coffre-fort de clés et du nom de clé d’Azure.

### Étape 3 : Configurer Tableau Server pour Azure Key Vault

Exécutez la commande suivante sur Tableau Server. Cette commande redémarre le serveur :

- ```
    tsm security kms set-mode azure --vault-name "<vault name>" --key-name "<key name>"
    ```
    
    Les options `--vault-name` et `--key-name` d’une chaîne directe copie une chaîne directe de votre coffre-fort de clés Azure.
    
    Par exemple, si votre coffre-fort de clés Azure s’appelle `tabsrv-keyvault` et votre clé `tabsrv-sandbox-key01`, la commande serait la suivante :
    
    `tsm security kms set-mode azure --vault-name "tabsrv-keyvault" --key-name "tabsrv-sandbox-key01"`

### Étape 4 : Activer le chiffrement au repos

Consultez [Chiffrement des extraits au repos](security_ear.htm).

### Étape 5 : Valider l’installation

1. Exécutez la commande suivante :
    
    `[tsm security kms status](cli_security_tsm.htm#kms-status)`
    
    Les informations suivantes peuvent être retournées :
    
    - État : OK (indique que le nœud du contrôleur peut accéder au coffre de clés) :
    - Mode : Azure Key Vault
    - Nom du coffre : <key\_vault\_name>
    - Nom de la clé Azure Key Vault :<key\_name>
    - Liste des UUID disponibles pour les MEK indiquant quelle clé est active
    - Informations d’erreur si les données KMS ne sont pas accessibles
2. Affichez les fichiers journaux après avoir chiffré et déchiffré les extraits :
    
    - Publiez des extraits sur votre site et chiffrez-les. Consultez [Chiffrement des extraits au repos](security_ear.htm).
    - Accédez aux extraits avec Tableau Desktop ou avec la création Web sur un navigateur (ceci déchiffrera les extraits afin qu’ils puissent être utilisés).
    - Recherchez les chaînes `AzureKeyVaultEnvelopeAccessor` et `AzureKeyVaultEnvelope` dans les fichiers journaux vizqlserver\_node. L’emplacement par défaut des fichiers journaux est `/var/opt/tableau/tableau_server/data/tabsvc/logs/`
        
        Pour publier et actualiser des extraits associés à Azure Key Vault, effectuez une recherche dans les fichiers journaux du gestionnaire de processus en arrière-plan. Pour plus d’informations sur les fichiers journaux, consultez [Fichiers journaux et emplacement des fichiers journaux Tableau Server](logs_loc.htm).

## Dépannage de la configuration

### Configuration multinœud incorrecte

Dans une configuration multinœud d’Azure Key Vault, la commande `tsm security kms status` peut signaler un état sain (OK) même si un autre nœud du groupement est incorrectement configuré. Le contrôle d’état de KMS ne crée des rapports que sur le nœud sur lequel le processus Contrôleur d’administration Tableau Server s’exécute. Il ne rend pas compte des autres nœuds du groupement. Par défaut, le service Contrôleur d’administration Tableau Server s’exécute sur le nœud initial du groupement.

Par conséquent, si un autre nœud est incorrectement configuré si bien que Tableau Server ne peut pas accéder à la clé Azure, ces nœuds peuvent signaler des états d’erreur pour divers services, qui ne démarreront pas.

Si certains services ne démarrent pas après que vous avez défini KMS sur le mode « azure », exécutez la commande suivante pour revenir au mode local : `tsm security kms set-mode local`.

## Actualiser la clé Azure

Vous actualisez la clé Azure dans Azure. Il n’y a pas d’intervalle requis ou programmé d’actualisation de clé. Vous pouvez actualiser votre clé en créant une nouvelle version de clé dans Azure. Étant donné que le nom du coffre de clés et le nom de la clé ne changent pas, vous n’avez pas besoin de mettre à jour la configuration KMS sur Tableau Server pour les scénarios d’actualisation de clés Azure courants.

## Sauvegarde et restauration à l’aide d’Azure Key Vault

Une sauvegarde serveur peut être effectuée en mode Azure Key Vault sans configuration ni procédure supplémentaire. La sauvegarde contient des copies chiffrées des RMK et MEK. Le déchiffrement des clés nécessite l’accès et le contrôle d’Azure Key Vault.

Dans le cas d’une restauration, le serveur en cours de restauration peut être soit en mode Azure Key Vault, soit en mode KMS local. La seule exigence est que le serveur sur lequel la sauvegarde est restaurée ait accès au Azure Key Vault utilisé par la sauvegarde elle-même.