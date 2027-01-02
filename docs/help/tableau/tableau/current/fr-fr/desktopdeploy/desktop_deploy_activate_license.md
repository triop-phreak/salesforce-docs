---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 647d152a5753d564b23b357c0e8846c6f0d50d642e5725823350e9478f715570
title: Inscription et activation à partir de l’interface utilisateur
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/desktopdeploy/desktop_deploy_activate_license.md
canonical_url: https://help.tableau.com/current/desktopdeploy/fr-fr/desktop_deploy_activate_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 23ac576cd222eb9fd79db19b46f9271eec04d0871701c1cde8a2b8022a36f5da
description: Register and activate Tableau Desktop from the UI, including offline activation.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Passer au contenu principal](#main-content)

# Inscription et activation à partir de l’interface utilisateur

Une fois le processus d’installation terminé, l’étape suivante consiste à enregistrer et à activer votre produit.

**Remarque :** Tableau Desktop Free Edition n’a pas besoin d’être activé, mais vous serez invité à vous connecter à Tableau.com pour vous enregistrer.

Vous pouvez activer votre licence en utilisant l’une des options suivantes :

- **Depuis l’interface utilisateur** : suivez les instructions à ce sujet. Vous aurez besoin de la clé produit que vous avez enregistrée précédemment. Si l’ordinateur sur lequel vous installez le produit dispose d’un accès Internet, le processus d’installation vous guide tout au long de l’activation du produit.
- **Utilisation de** Gestion des licences basée sur la connexion : si vous utilisez Tableau Server avec une clé produit compatible avec la gestion des licences basée sur la connexion, vous pouvez activer Tableau Desktop et Tableau Prep Builder en un seul clic. Pour plus d’informations, consultez [Gestion des licences basée sur la connexion](https://help.tableau.com/current/server/fr-fr/license_lblm.htm).
- **Installation hors ligne** : si vous installez le produit sur un ordinateur ne disposant pas d’un accès Internet, ou si le pare-feu ou le proxy de votre entreprise limite l’accès au site `licensing.tableau.com`, suivez les instructions supplémentaires de la section [Activation de votre produit hors ligne](#offline) pour terminer le processus d’activation. Pour activer Tableau Prep Builder hors ligne, vous devez utiliser Tableau Desktop.
- **Depuis la ligne de commande** : pour les instructions, consultez [Activation de Tableau Desktop et Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/fr-fr/desktop_deploy_automate.htm#license) et [Enregistrement de Tableau Desktop et Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/fr-fr/desktop_deploy_automate.htm#register).
- **Activation en ligne** : si vous avez Tableau Cloud, connectez-vous à Tableau Cloud pour activer et utiliser Tableau Desktop ou Tableau Prep Builder. Pour plus d’informations, consultez [Activer votre site Tableau Cloud](https://www.tableau.com/fr-fr/support/online-admin/license-based-management).

**Remarque** : pour déplacer ou désactiver votre clé produit, consultez [Déplacer ou désactiver des clés produit](https://help.tableau.com/current/desktopdeploy/fr-fr/desktop_deploy_move_or_deactivate.htm).[Déplacer ou désactiver des clés produit](https://help.tableau.com/current/desktopdeploy/fr-fr/desktop_deploy_move_or_deactivate.htm)

Si vous êtes un client Tableau Cloud ou un client Tableau Server compatible avec la gestion des licences basée sur la connexion, ou si vous avez acheté une licence Creator, suivez ces étapes.

1. Une fois le processus d’installation terminé, ouvrez Tableau Desktop. Le formulaire d’enregistrement de Tableau s’ouvre et vous pouvez enregistrer et activer votre produit.
2. Remplissez les champs du formulaire d’enregistrement puis cliquez sur Activer Tableau.
    
    ![Formulaire d’inscription à la version d’évaluation de Tableau Prep Builder.](/tableau/current/fr-fr/desktopdeploy/fr-fr/Img/OfflineActivation_ActivateDialogRegTab.png)
3. Sélectionnez l’une des options suivantes :
    
    - Utiliser Tableau gratuitement : utilisez Tableau Desktop Free Edition quand vous le souhaitez. Activez une licence payante à tout moment pour accéder à l’ensemble des fonctionnalités, y compris le partage et la publication.
    - Activer avec une clé produit : utilisez cette option si vous effectuez l’activation à partir de l’interface utilisateur et que vous disposez d’une clé produit.
    - Activer en se connectant à un serveur : utilisez cette option si vous utilisez Gestion des licences basée sur la connexion pour activer votre produit.
    
    ![Écran d’activation de Tableau avec options d’utilisation d’une clé produit ou de connexion à un serveur](/tableau/current/fr-fr/desktopdeploy/fr-fr/Img/desktop_deploy_offline_act.png)

- **Utiliser Tableau gratuitement** : connectez-vous à votre compte Tableau ou créez-en un pour installer Tableau Desktop Free Edition.
- **Activation avec une clé produit** : si vous effectuez l’activation avec une clé produit, supprimez tout texte existant dans le champ Entrez la clé produit. Copiez votre clé produit (depuis l’emplacement où vous l’avez enregistrée dans la procédure [Trouver votre clé produit](https://help.tableau.com/current/desktopdeploy/fr-fr/desktop_deploy_product_key.htm)) et copiez-la dans la zone de texte, puis cliquez sur Activer.
    
    ![Une page d’activation de Tableau demandant une clé produit.](/tableau/current/fr-fr/desktopdeploy/fr-fr/Img/desktop_activation_product_key.png)
    
    Un second écran apparaît pour terminer le processus d’activation. Cliquez sur Continuer pour terminer le processus.
    
    ![Une coche verte confirmant l’activation réussie de Tableau.](/tableau/current/fr-fr/desktopdeploy/fr-fr/Img/desktop_activation_success.png)
    
    Étant donné que Tableau ne peut pas se connecter au site qui authentifie cette clé produit, l’activation ne peut aboutir et vous devez activer le produit hors ligne. Suivez les instructions décrites dans [Activation de votre produit hors ligne](#offline) pour terminer le processus d’activation.

- **Activation par connexion à un serveur** : si vous effectuez l’activation à l’aide de Gestion des licences basée sur la connexion, entrez l’URL de votre serveur et cliquez sur Connexion.
    
    ![La fenêtre de connexion au serveur Tableau avec des champs pour saisir l’adresse de votre serveur et des boutons de connexion ou d’annulation.](/tableau/current/fr-fr/desktopdeploy/fr-fr/Img/desktop_deploy_activate_reg.png)
    
    Connectez-vous à votre serveur, puis complétez la page d’enregistrement si nécessaire, et cliquez sur S’enregistrer.
    
    ![Une page de connexion Tableau comportant des champs pour le nom d’utilisateur, le mot de passe et un bouton de connexion.](/tableau/current/fr-fr/desktopdeploy/fr-fr/Img/desktop_activate_lblm2.png)

- **Activation par connectant à un serveur pour Tableau Cloud** : si vous effectuez l’activation à l’aide de Tableau Cloud, cliquez sur Tableau Cloud.
    
    ![La fenêtre de connexion au serveur Tableau avec des champs pour saisir l’adresse de votre serveur et des boutons de connexion ou d’annulation.](/tableau/current/fr-fr/desktopdeploy/fr-fr/Img/desktop_deploy_activate_reg.png)
    
    Connectez-vous à votre compte Tableau Cloud.
    
    ![Un écran de connexion à Tableau Cloud affichant un formulaire permettant aux utilisateurs de saisir leur adresse e-mail et de se connecter.](/tableau/current/fr-fr/desktopdeploy/fr-fr/Img/desktop_deploy_activate_cloud.png)

1. Lancez Tableau Prep Builder.
2. Dans la page Activation, sélectionnez l’une des options suivantes :
    
    - Démarrer l’essai : sélectionnez cette option si vous n’avez pas de clé produit mais que vous souhaitez essayer Tableau Prep Builder.
    - Activer avec une clé produit : utilisez cette option si vous effectuez l’activation à partir de l’interface utilisateur et que vous disposez d’une clé produit.
    - Activer en se connectant à un serveur : utilisez cette option si vous utilisez Gestion des licences basée sur la connexion pour activer votre produit.
    - Acheter une licence : sélectionnez cette option pour accéder au site Web de Tableau afin d’acheter une licence.
    
    ![La fenêtre d’activation de Tableau Prep Builder explique comment activer le logiciel.](/tableau/current/fr-fr/desktopdeploy/fr-fr/Img/prep_activate.png)

- **Activation avec une clé produit** : si vous effectuez l’activation avec une clé produit, supprimez le texte existant dans le champ Entrer la clé produit, copiez votre clé produit (depuis l’emplacement où vous l’avez enregistrée dans la procédure [Trouver votre clé produit](https://help.tableau.com/current/desktopdeploy/fr-fr/desktop_deploy_product_key.htm)) et copiez-la dans la zone de texte, puis cliquez sur Activer.

> ![Boîte de dialogue d’activation de la clé produit Tableau Prep Builder.](/tableau/current/fr-fr/desktopdeploy/fr-fr/Img/prep_productkey.png)

> Remplissez le formulaire d’enregistrement, puis cliquez sur S’enregistrer.
> 
> ![Formulaire d’inscription à la version d’évaluation de Tableau Prep Builder.](/tableau/current/fr-fr/desktopdeploy/fr-fr/Img/OfflineActivation_ActivateDialogRegPrep.png)

- **Activation à l’aide de Gestion des licences basée sur la connexion** : si vous effectuez l’activation à l’aide de Gestion des licences basée sur la connexion, entrez l’URL de Tableau Server ou Tableau Cloud et cliquez sur Connexion.

> ![Écran d’activation de Tableau Prep Builder avec une invite pour l’URL du serveur permettant d’activer le produit.](/tableau/current/fr-fr/desktopdeploy/fr-fr/Img/desktop_deploy_prep_activate.png)

> Connectez-vous à votre serveur.

> ![Une page de connexion Tableau comportant des champs pour le nom d’utilisateur, le mot de passe et un bouton de connexion.](/tableau/current/fr-fr/desktopdeploy/fr-fr/Img/desktop_activate_lblm2.png)
> 
> Les clients de Tableau Cloud seront redirigés vers la connexion au serveur Cloud.
> 
> ![Un écran de connexion à Tableau Cloud affichant un formulaire permettant aux utilisateurs de saisir leur adresse e-mail et de se connecter.](/tableau/current/fr-fr/desktopdeploy/fr-fr/Img/desktop_deploy_activate_cloud.png)

> Remplissez la page d’inscription si nécessaire, puis cliquez sur S’enregistrer. Une fois votre inscription terminée, Tableau Prep Builder s’ouvre et vous pouvez commencer à préparer vos données.

> Vous découvrez Tableau Prep Builder ? Essayez le [Didacticiel de prise en main](https://help.tableau.com/current/prep/fr-fr/help.htm#prep_get_started.htm) pour apprendre à créer votre premier flux.

## Activation de votre produit hors ligne

**Remarque :** les programmes d’installation Apple Silicon pour Tableau Desktop et Tableau Prep Builder ne prennent actuellement pas en charge l’activation hors ligne. Cette fonctionnalité est prévue pour une prochaine version. Si vous devez activer hors ligne, utilisez les programmes d’installation basés sur Intel.

Si vous installez le produit sur un ordinateur ne disposant pas d’un accès Internet, ou si le pare-feu ou le proxy de votre entreprise limite l’accès au site `licensing.tableau.com`, vous devez effectuer les étapes ci-dessous pour activer le produit hors ligne. Vous aurez besoin d’un accès à un autre ordinateur disposant d’un accès à Internet pour effectuer toutes les étapes de cette procédure.

Si vous mettez à niveau des versions et que vous avez payé pour bénéficier de la maintenance depuis votre dernière activation hors ligne (Tableau Desktop uniquement), contactez le [service client Tableau](mailto:customerservice@tableau.com) par e-mail pour obtenir une clé produit mise à jour avant de passer à l’activation hors ligne.

Pour activer Tableau Prep Builder hors ligne, vous aurez besoin de votre clé produit et de Tableau Desktop version 2018.1 ou ultérieure installée sur le même ordinateur hors ligne.

1. Dans la boîte de dialogue Activer Tableau, cliquez sur Activer avec une clé produit.
    
    ![Écran d’activation de Tableau avec options d’utilisation d’une clé produit ou de connexion à un serveur](/tableau/current/fr-fr/desktopdeploy/fr-fr/Img/desktop_deploy_offline_act.png)
2. Entrez votre clé produit, puis cliquez sur Activer.
    
    ![Une fenêtre d’activation de Tableau. Entrez une clé produit pour activer le logiciel. Un lien vers le site d’assistance Tableau est fourni.](/tableau/current/fr-fr/desktopdeploy/fr-fr/Img/Offline_activate_prod_key.png)
3. Tableau vous invite à enregistrer un fichier que vous pouvez utiliser pour l’activation hors ligne. Cliquez sur Enregistrer.
    
    ![Un message d’erreur d’activation de Tableau.](/tableau/current/fr-fr/desktopdeploy/fr-fr/Img/OfflineActivation_SaveDialog.png)
    
    **Remarque :** si vous effectuez le processus d’activation hors ligne en raison des restrictions du pare-feu ou du proxy, il se peut que vous ne soyez pas invité à enregistrer le fichier d’activation. Dans ce cas, déconnectez manuellement l’ordinateur du réseau puis redémarrez cette procédure afin de pouvoir être invité à enregistrer le fichier d’activation.
4. Enregistrez le fichier dans un emplacement accessible depuis un ordinateur connecté à Internet. Utilisez le nom de fichier par défaut (`offline.tlq`).
5. Cliquez sur **Quitter**.
6. À partir d’un ordinateur disposant d’un accès Internet, ouvrez un navigateur Web et consultez la page [Activation](http://www.tableau.com/fr-fr/support/activation) sur le site Web de Tableau.
7. Suivez les instructions de la page Activation hors ligne pour envoyer votre fichier `offline.tlq` et créer un fichier `activation.tlf`.
8. Enregistrez le fichier `activation.tlf` puis copiez-le sur l’ordinateur où vous avez installé Tableau Desktop.
9. Sur l’ordinateur hors ligne, double-cliquez sur le fichier `activation.tlf` pour effectuer l’activation hors ligne.

1. Lancez Tableau Desktop.
2. Dans le menu supérieur, sélectionnez Aide > Gérer les clés produit.
3. Dans la boîte de dialogue Gérer les clés produit, cliquez sur Activer.
    
    ![Boîte de dialogue Gérer les clés produit avec le bouton Activer en surbrillance.](/tableau/current/fr-fr/desktopdeploy/fr-fr/Img/prep_offlineactivate.png)
4. Cliquez sur Activer avec une clé produit, entrez votre clé produit Tableau Prep Builder puis cliquez sur **Activer**.
    
    ![Écran d’activation de Tableau avec options d’utilisation d’une clé produit ou de connexion à un serveur](/tableau/current/fr-fr/desktopdeploy/fr-fr/Img/desktop_deploy_offline_act.png)
5. Tableau Desktop détecte que vous êtes hors ligne et affiche le message suivant. Cliquez sur Enregistrer pour créer un fichier d’activation.
    
    ![Fenêtre d’activation hors ligne de Tableau Prep indiquant que le produit n’a pas pu être activé.](/tableau/current/fr-fr/desktopdeploy/fr-fr/Img/prep_offline_activation2.png)
6. Enregistrez le fichier sur un emplacement auquel vous pouvez accéder depuis l’ordinateur hors ligne. Utilisez le nom de fichier par défaut (`offline.tlq`).
7. À partir d’un ordinateur disposant d’un accès Internet, ouvrez un navigateur Web et consultez la page [Activation](http://www.tableau.com/fr-fr/support/activation) sur le site Web de Tableau.
8. Suivez les instructions et sélectionnez le fichier (`offline.tlq`) que vous venez de créer et téléchargez-le pour créer un fichier `activation.tlf`. Vous aurez besoin de ce fichier pour activer Tableau Prep Builder.
    
    ![Étapes de dépannage de l’activation de Tableau Prep hors ligne.](/tableau/current/fr-fr/desktopdeploy/fr-fr/Img/prep_offline_activation3.png)
9. Cliquez sur Télécharger le fichier d’activation. Vous devriez recevoir un message confirmant le succès du téléchargement.
    
    ![Message de confirmation d’activation réussie de Tableau Prep hors ligne.](/tableau/current/fr-fr/desktopdeploy/fr-fr/Img/prep_offline_activation4.png)
10. Dans la boîte de dialogue de confirmation, cliquez sur le lien de téléchargement du fichier d’activation afin de terminer le processus d’activation.
11. Copiez le fichier activation.tlf sur l’ordinateur où vous avez installé Tableau Prep Builder.
12. Sur l’ordinateur hors ligne, double-cliquez sur le fichier activation.tlf pour effectuer l’activation hors ligne.
13. Fermez Tableau Desktop.
14. Lancez Tableau Prep Builder. Vous serez invité à remplir le formulaire d’enregistrement pour enregistrer le produit. Si vous avez précédemment enregistré un produit Tableau, il se peut que les champs soient remplis automatiquement.