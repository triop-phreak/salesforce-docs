---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e61fcbae27a3749598894ff5c4e2f96e6af6f0894fcf51a157a15e5556a42bfd
title: Déploiement automatique d’une seule instance Tableau Server sur Alibaba Cloud
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/ts_alibaba_single_server.md
canonical_url: https://help.tableau.com/current/server/fr-ca/ts_alibaba_single_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 29e245766868299926f543f741c2d2a43b424c19fddf5d21a96f8c8fcf0c885a
description: Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Déploiement automatique d’une seule instance Tableau Server sur Alibaba Cloud

## Ceci est un contenu archivé

Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour.

Pour consulter le dernier contenu de déploiement de Tableau Server, consultez le et la section [Déployer](https://help.tableau.com/current/server/fr-ca/install.htm) de l’aide de Tableau Server.

Pour les clients qui ont accès, nous recommandons Tableau Cloud. Pour en savoir plus, consultez :

- [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/emg_intro.htm)
- [Version d’évaluation de Tableau Cloud pour administrateur](https://help.tableau.com/current/server-linux/fr-ca/install.htm)
- [Tableau Cloud : Premiers pas pour l’administrateur](https://www.tableau.com/fr-ca/learn/get-started/online-admin)

## Introduction

Vous pouvez installer et exécuter Tableau Server sur une instance Elastic Compute Service (ECS) d’Alibaba Cloud. Effectuez les tâches suivantes pour installer et configurer Tableau Server sur une instance ECS.

## Étape 1 : Configuration d’un VPC

Créez un nuage privé virtuel (VPC) où vous lancerez votre instance ECS et installerez Tableau Server. Vous créerez également un commutateur virtuel (VSwitch), qui facilite les communications entre vos instances ECS.

1. Connectez-vous à la [Console Alibaba Cloud](https://account.alibabacloud.com/login/login.htm) (https://account.alibabacloud.com/login/login.htm).
2. Sur le tableau de bord Alibaba Cloud, sous **Réseau**, cliquez sur **Nuage virtuel privé**.
3. Dans la liste déroulante Région, sélectionnez la région où vous souhaitez créer des ressources.
4. Dans la console **VPC**, cliquez sur **Créer un VPC**.
5. Sur la page **Créer un VPC**, procédez comme suit :
    
    1. **Nom :** Entrez un nom (128 caractères maximum) pour votre NVP.
    2. **Bloc CIDR IPv4 :** Choisissez une plage CIDR IPv4 privée.
        
        **Remarque :** la plage CIDR IPv4 ne peut pas être modifiée après la création du VPC.
    3. **Description :** Entrez une description (256 caractères maximum) pour décrire votre NVP.
6. Sous VSwitch, spécifiez ce qui suit :
    
    1. **Nom :** Entrez un nom (128 caractères maximum) pour le commutateur virtuel (VSwitch).
    2. **Zone :** Sélectionnez une zone de disponibilité.
    3. **Bloc IPv4 CIDR** Choisissez une plage IPV4 CIDR privée.
    4. **Description :** Entrez une description (jusqu’à 256 caractères) pour décrire votre VSwitch.
7. Une fois que vous avez terminé, vérifiez vos sélections, puis cliquez sur **OK**.

## Étape 2 : Création d’un groupe de sécurité

Créez un groupe de sécurité à utiliser avec votre instance ECS. Le groupe de sécurité est un pare-feu virtuel qui autorise ou refuse l’accès à votre instance ECS depuis Internet.

1. Sur le tableau de bord Alibaba Cloud, sous **Produits et services**, cliquez sur **Elastic Compute Service**.
2. Dans la page **Elastic Compute Service**, sous Réseau et sécurité, cliquez sur **Groupes de sécurité**.
3. Dans la page Groupes de sécurité, cliquez sur Créer un groupe de sécurité.
4. Sur la page **Créer un groupe de sécurité**, procédez comme suit :
    
    1. **Modèle :** Choisissez Web Server Windows.
    2. **Nom du groupe de sécurité :** Entrez un nom (128 caractères maximum) pour votre groupe de sécurité.
    3. **Description :** Entrez une description (256 caractères maximum) pour décrire votre groupe de sécurité.
    4. **Type de réseau :** Sélectionnez NVP.
    5. **VPC :** Sélectionnez le VPC que vous avez créé précédemment.
    6. **Balise :** Saisissez une paire clé/valeur pour baliser le groupe de sécurité afin de faciliter la recherche/filtrage ultérieurement.
5. Cliquez sur **OK**, puis dans la boîte de dialogue Remarques, cliquez sur Créer des règles maintenant.
6. Pour chacun des ports répertoriés dans l’onglet Entrée, cliquez sur Modifier, puis dans le champ Objets d’autorisation, modifiez la plage d’adresses IP pour qu’elle corresponde à votre réseau afin que seul le trafic de votre réseau puisse se connecter à votre instance ECS.

## Étape 3 : Configuration d’une instance ECS

Créez une instance ECS sur laquelle vous installerez Tableau Server.

1. Sur le tableau de bord Alibaba Cloud, sous **Produits et services**, cliquez sur **Elastic Compute Service**.
2. Dans la page **Elastic Compute Service**, cliquez sur **Instances**.
3. Dans la page **Instances**, cliquez sur Créer une instance.
4. Sur la page Elastic Compute Service (ECS), cliquez sur Personnaliser.
5. Dans Méthode de facturation, cliquez sur Abonnement.
6. Dans Région, sélectionnez la région et la zone de disponibilité où vous avez créé votre VPC.
7. Dans Type d’instance, sélectionnez Génération actuelle, sélectionnez X86-Architecture, puis dans la liste des instances, sélectionnez ecs.g5.4xlarge.
    
    **Remarque :** certains types d’instances peuvent ne pas être disponibles dans toutes les régions.
8. Dans Image, sélectionnez Image publique et dans la liste des systèmes d’exploitation, sélectionnez Windows Server et l’une des versions prises en charge, par exemple, 2012 R2 Data Center Edition 64bit English Edition.
9. Dans Stockage, sous Disque système, sélectionnez SSD Cloud Disk, puis paramétrez la taille sur 50 Go.
10. Sous Disque de données, cliquez sur Ajouter un disque, sélectionnez SSD Cloud Disk, puis paramétrez la taille sur 100 Go.
11. Dans Durée, choisissez la durée pour laquelle vous souhaitez louer l’instance, puis cliquez sur Suivant : Mise en réseau.
12. Dans Réseau, sélectionnez le VPC et le VSwitch que vous avez créés précédemment.
13. Dans Groupe de sécurité, sélectionnez le groupe de sécurité que vous avez créé précédemment.
14. Cliquez sur Suivant : Configurations système et spécifiez le mot de passe administrateur et le nom de l’instance.
15. Cliquez sur Suivant : Regroupement, spécifiez des balises ou des ensembles de déploiement, puis cliquez sur Suivant : Aperçu.
16. Passez en revue vos sélections, passez en revue les Conditions d’utilisation du service, puis cliquez sur **Créer une commande**.

## Étape 4 : Connexion à votre instance ECS

Après avoir créé votre instance ECS, vous devez vous y connecter et la préparer pour installer Tableau Server. Pour plus d’informations sur la connexion à une instance ECS, consultez [Connexion à des instances](https://www.alibabacloud.com/help/doc-detail/71529.htm) sur le site Web d’Alibaba.

1. Sur le tableau de bord Alibaba Cloud, sous **Produits et services**, cliquez sur **Elastic Compute Service**.
2. Dans la page **Elastic Compute Service**, cliquez sur **Instances**.
3. Dans la liste des instances, sélectionnez votre instance, puis cliquez sur **Connexion**.
4. À l’invite, saisissez le mot de passe de votre NVP.
5. Entrez le nom d’utilisateur et le mot de passe Microsoft Windows, puis appuyez sur Entrée.

## Étape 5 : Installation de Tableau Server sur votre instance ECS

L’installation de Tableau Server sur une instance ECS est similaire à l’installation sur un autre serveur.

1. Copiez le programme d’installation de Tableau Server sur votre VM en effectuant l’une des opérations suivantes :
    
    - **Télécharger le programme d’installation directement**. Pendant que vous êtes connecté à la VM, ouvrez un navigateur, accédez à la [Page de téléchargement Tableau Server](http://www.tableau.com/fr-ca/products/server/download), et téléchargez la version 64 bits de Tableau Server.
        
        **Remarque :** la configuration de sécurité améliorée par défaut sur Windows Server exige que la sécurité Internet Explorer soit toujours définie sur Élevée pour la zone Internet et ne puisse pas être modifiée pour cette zone. De ce fait, lorsque vous accédez à des sites publics avec Internet Explorer, vous devez ajouter ces sites à la liste des sites fiables.
    - **Copier le programme d’installation sur la VM**. Si vous avez déjà une copie du programme d’installation de Tableau Server sur votre ordinateur, copiez-le sur la VM. Créez un dossier sur la VM, là où vous souhaitez placer le programme d’installation. Depuis votre ordinateur, téléversez le fichier d’installation de Tableau Server (par exemple, TableauServer-64bit-10.5.exe) sur l’instance.
2. Exécutez le programme d’installation de Tableau Server sur la VM sur laquelle démarrer le processus d’installation du serveur. Le processus d’installation fonctionne de la même manière que sur tout autre serveur. Pour plus d’informations, consultez [Installer et configurer Tableau Server](https://help.tableau.com/current/server/fr-ca/install_config_top.htm).

## Étape 6 : Accès à Tableau Server depuis un navigateur distant

Assurez-vous que les utilisateurs peuvent accéder à l’instance Alibaba Cloud ECS où vous avez installé Tableau Server.

1. Dans la console Elastic Compute Services, cliquez sur **Instances**, sélectionnez votre instance dans la liste, puis trouvez l’adresse IP externe.
2. Sur un autre ordinateur (pas sur l’instance), ouvrez un navigateur.
3. Dans le navigateur, saisissez l’adresse IP externe de Tableau Server que vous avez installé sur l’instance. Par exemple, `http://13.64.47.61`.
4. Connectez-vous à l’aide des informations d’identification de l’utilisateur administrateur que vous avez créé à la fin du processus d’installation. Lorsque vous êtes connecté, vous voyez la page Contenu de Tableau Server.

## Étape 7 : Publication de données vers Tableau Server sur votre instance ECS

Une fois que vous avez configuré Tableau Server sur une instance ECS, les utilisateurs de votre entreprise peuvent publier des classeurs et des sources de données sur le serveur. Le processus fonctionne de la même manière que si Tableau Server était installé sur site, sauf que les utilisateurs doivent s’authentifier sur le serveur s’exécutant sur l’instance ECS.

Avant d’autoriser les utilisateurs à publier, assurez-vous que chaque utilisateur a été créé avec le rôle sur le site Publicateur dans Tableau Server et que les utilisateurs disposent des autorisations Publicateur. Pour plus d’informations, consultez [Ajouter des utilisateurs à Tableau Server](https://help.tableau.com/current/server/fr-ca/users_add.htm).

Pour publier des classeurs et des sources de données sur Tableau Server, les utilisateurs doivent se connecter au serveur en utilisant l’adresse IP du serveur de nuage avec les identifiants qui leur ont été affectés. Pour plus d’informations, consultez [Comment publier des classeurs sur Tableau Server](https://help.tableau.com/current/pro/desktop/fr-ca/help.htm).

## Étape 8 : Gestion des licences Tableau Server

Vous n’avez pas besoin de gérer votre licence Tableau Server si vous éteignez votre instance ECS sur la console Alibaba Cloud ou depuis l’instance elle-même. Lorsque vous [arrêtez une instance](https://www.alibabacloud.com/help/doc-detail/25441.htm) à l’aide de la console ECS, l’instance peut toujours faire l’objet de frais.

La suppression d’une instance entraîne l’annulation de l’allocation de toutes ses ressources, y compris le stockage externe. Vous pouvez supprimer votre instance lorsque vous n’en avez plus besoin. Désactivez toujours votre licence Tableau Server avant d’éteindre et de supprimer votre instance.

Avant de supprimer votre instance, faites les opérations suivantes :

1. Connectez-vous à votre instance.
2. Créez une sauvegarde de Tableau Server, puis copiez le fichier `.tsbak` sur un autre emplacement tel que le [service de stockage d’objets Alibaba Cloud](https://www.alibabacloud.com/help/doc-detail/31817.htm), qui sera accessible une fois que l’instance ne sera plus disponible. Pour plus d’informations, consultez [Effectuer une sauvegarde et une restauration complètes de Tableau Server](https://help.tableau.com/current/server/fr-ca/backup_restore.htm).
3. Utilisez la commande [tsm licenses deactivate](https://help.tableau.com/current/server-linux/fr-ca/cli_licenses_tsm.htm#TSMDeactivate) pour désactiver votre clé produit Tableau Server. Vous pouvez maintenant éteindre et supprimer votre VM.