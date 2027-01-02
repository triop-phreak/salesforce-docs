---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1bbc2ff8c1554360dcd4a99bdaa2d4879225b87e4086df7016758271bff00151
title: S’inscrire et activer à partir de l’interface utilisateur
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/desktopdeploy/desktop_deploy_activate_license.md
canonical_url: https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_activate_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 009059dc7131779f9e3a4132f3cc6704e729c30281ab99505a46427585b877b8
description: Register and activate Tableau Desktop from the UI, including offline activation.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Passer au contenu principal](#main-content)

# S’inscrire et activer à partir de l’interface utilisateur

Une fois le processus d’installation terminé, l’étape suivante consiste à enregistrer et à activer votre produit.

**Remarque :** Tableau Desktop Free Edition n’a pas besoin d’être activé, mais vous serez invité à vous connecter à Tableau.com pour vous inscrire.

Vous pouvez activer votre licence en utilisant l’une des options suivantes :

- **Depuis l’interface utilisateur :** suivez les instructions à ce sujet. Vous aurez besoin de la clé produit que vous avez enregistrée précédemment. Si l’ordinateur sur lequel vous installez le produit dispose d’un accès Internet, le processus d’installation vous guide tout au long de l’activation du produit.
- **Utilisation de** Gestion des licences basée sur la connexion : si vous utilisez Tableau Server avec une clé de produit activée pour la gestion des licences basée sur la connexion, vous pouvez activer Tableau Desktop et Tableau Prep Builder en un seul clic. Pour plus d’informations, consultez [Gestion des licences basée sur la connexion](https://help.tableau.com/current/server/fr-ca/license_lblm.htm).
- **Installation hors ligne :** si vous installez le produit sur un ordinateur ne disposant pas d’un accès Internet, ou si le pare-feu ou le proxy de votre entreprise limite l’accès au site `licensing.tableau.com`, suivez les instructions supplémentaires de la section [Activer votre produit hors ligne](#offline) pour terminer le processus d’activation. Pour activer Tableau Prep Builder hors ligne, vous devez utiliser Tableau Desktop.
- **Depuis la ligne de commande :** pour les instructions, consultez [Activer Tableau Desktop et Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_automate.htm#license) et [Enregistrer Tableau Desktop et Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_automate.htm#register).
- **Activer en ligne** : si vous possédez Tableau Cloud, connectez-vous à Tableau Cloud pour activer et utiliser Tableau Desktop ou Tableau Prep Builder. Pour plus d’informations, consultez [Visite guidée de votre site Tableau Cloud](https://www.tableau.com/fr-ca/support/online-admin/license-based-management).

**Remarque** : pour déplacer ou désactiver votre clé produit, consultez [Déplacer ou désactiver des clés produit](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_move_or_deactivate.htm).[Déplacer ou désactiver des clés produit](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_move_or_deactivate.htm)

Si vous êtes un client Tableau Cloud ou un client Tableau Server activé pour LBLM (Login-based license management \[Gestion des licences basée sur la connexion\]), ou si vous avez acheté une licence Creator, suivez ces étapes.

1. Une fois le processus d’installation terminé, ouvrez Tableau Desktop. Le formulaire d’enregistrement de Tableau s’ouvre et vous pouvez enregistrer et activer votre produit.
2. Remplissez les champs du formulaire d’enregistrement puis cliquez sur Activer Tableau.
    
    ![Formulaire d’inscription à la version d’évaluation de Tableau Prep Builder.](/tableau/current/fr-ca/desktopdeploy/fr-ca/Img/OfflineActivation_ActivateDialogRegTab.png)
3. Sélectionnez l’une des options suivantes :
    
    - Utiliser Tableau gratuitement : utilisez Tableau Desktop Free Edition quand vous le souhaitez. À tout moment, vous pouvez activer une licence payante pour accéder à l’ensemble des fonctionnalités, y compris le partage et la publication.
    - Activer avec une clé produit : utilisez cette option si vous effectuez l’activation à partir de l’interface utilisateur et que vous disposez d’une clé produit.
    - Activer en se connectant à un serveur : utilisez cette option si vous utilisez Gestion des licences basée sur la connexion pour activer votre produit.
    
    ![Écran d’activation de Tableau avec des options pour l’utilisation d’une clé produit ou de connexion à un serveur](/tableau/current/fr-ca/desktopdeploy/fr-ca/Img/desktop_deploy_offline_act.png)

- **Utiliser Tableau gratuitement** : connectez-vous à Tableau ou créez un compte pour installer Tableau Desktop Free Edition.
- **Activer avec une clé produit :** si vous activez avec une clé produit, supprimez tout texte existant dans le champ Entrer la clé produit. Copiez votre clé produit (à partir de l’emplacement où vous l’avez enregistrée au cours de la procédure [Trouver votre clé de produit](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_product_key.htm)) et collez-la dans la zone de texte, puis cliquez sur Activer.
    
    ![Une page d’activation de Tableau demandant une clé produit.](/tableau/current/fr-ca/desktopdeploy/fr-ca/Img/desktop_activation_product_key.png)
    
    Un deuxième écran apparaît pour terminer le processus d’activation. Cliquez sur Continuer pour terminer le processus.
    
    ![Une coche verte confirmant l’activation réussie de Tableau.](/tableau/current/fr-ca/desktopdeploy/fr-ca/Img/desktop_activation_success.png)
    
    Étant donné que Tableau ne peut pas se connecter au site qui authentifie cette clé produit, l’activation ne peut aboutir et vous devez activer le produit hors ligne. Suivez les instructions décrites dans [Activer votre produit hors ligne](#offline) pour terminer le processus d’activation.

- **Activer en vous connectant à un serveur :** si vous activez à l’aide de Gestion des licences basée sur la connexion, entrez l’URL de votre serveur et cliquez sur Connexion.
    
    ![Le volet de connexion au serveur Tableau avec des champs pour saisir l’adresse de votre serveur et des boutons pour vous connecter ou pour annuler la connexion.](/tableau/current/fr-ca/desktopdeploy/fr-ca/Img/desktop_deploy_activate_reg.png)
    
    Connectez-vous à votre serveur, puis complétez la page d’enregistrement si nécessaire, et cliquez sur S’enregistrer.
    
    ![Une page de connexion Tableau avec des champs pour le nom d’utilisateur, le mot de passe et un bouton de connexion.](/tableau/current/fr-ca/desktopdeploy/fr-ca/Img/desktop_activate_lblm2.png)

- **Activez en vous connectant à un serveur pour Tableau Cloud** : si vous activez à l’aide de Tableau Cloud, cliquez sur Tableau Cloud.
    
    ![Le volet de connexion au serveur Tableau avec des champs pour saisir l’adresse de votre serveur et des boutons pour vous connecter ou pour annuler la connexion.](/tableau/current/fr-ca/desktopdeploy/fr-ca/Img/desktop_deploy_activate_reg.png)
    
    Connectez-vous à votre compte Tableau Cloud.
    
    ![Un écran de connexion Tableau Cloud affichant un formulaire permettant aux utilisateurs de saisir leur adresse de courriel et de se connecter.](/tableau/current/fr-ca/desktopdeploy/fr-ca/Img/desktop_deploy_activate_cloud.png)

1. Lancez Tableau Prep Builder.
2. Dans la page Activation, sélectionnez l’une des options suivantes :
    
    - Démarrer l’essai : sélectionnez cette option si vous n’avez pas de clé produit mais que vous souhaitez essayer Tableau Prep Builder.
    - Activer avec une clé produit : utilisez cette option si vous effectuez l’activation à partir de l’interface utilisateur et que vous disposez d’une clé produit.
    - Activer en se connectant à un serveur : utilisez cette option si vous utilisez Gestion des licences basée sur la connexion pour activer votre produit.
    - Acheter une licence : sélectionnez cette option pour accéder au site Web de Tableau afin d’acheter une licence.
    
    ![Le volet d’activation de Tableau Prep Builder explique comment activer le logiciel.](/tableau/current/fr-ca/desktopdeploy/fr-ca/Img/prep_activate.png)

- **Activer avec un clé produit :** si vous activez avec une clé produit, supprimez le texte existant dans le champ Entrer la clé produit, copiez votre clé produit (depuis l’emplacement où vous l’avez enregistrée lors de la procédure [Trouver votre clé de produit](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_product_key.htm)) et copiez-la dans la zone de texte, puis cliquez sur Activer.

> ![Boîte de dialogue d’activation de la clé produit Tableau Prep Builder.](/tableau/current/fr-ca/desktopdeploy/fr-ca/Img/prep_productkey.png)

> Remplissez le formulaire d’enregistrement, puis cliquez sur S’enregistrer.
> 
> ![Formulaire d’inscription à la version d’évaluation de Tableau Prep Builder.](/tableau/current/fr-ca/desktopdeploy/fr-ca/Img/OfflineActivation_ActivateDialogRegPrep.png)

- **Activer à l’aide de Gestion des licences basée sur la connexion** : si vous activez à l’aide de Gestion des licences basée sur la connexion, entrez l’URL de Tableau Server ou Tableau Cloud et cliquez sur Connexion.

> ![Écran d’activation de Tableau Prep Builder avec une invite de l’URL du serveur pour activer le produit.](/tableau/current/fr-ca/desktopdeploy/fr-ca/Img/desktop_deploy_prep_activate.png)

> Connectez-vous à votre serveur.

> ![Une page de connexion Tableau avec des champs pour le nom d’utilisateur, le mot de passe et un bouton de connexion.](/tableau/current/fr-ca/desktopdeploy/fr-ca/Img/desktop_activate_lblm2.png)
> 
> Les clients Tableau Cloud seront redirigés pour se connecter au serveur Cloud.
> 
> ![Un écran de connexion Tableau Cloud affichant un formulaire permettant aux utilisateurs de saisir leur adresse de courriel et de se connecter.](/tableau/current/fr-ca/desktopdeploy/fr-ca/Img/desktop_deploy_activate_cloud.png)

> Remplissez la page d’inscription si nécessaire, puis cliquez sur S’inscrire. Une fois votre inscription terminée, Tableau Prep Builder s’ouvre et vous pouvez commencer à préparer vos données.

> Vous découvrez Tableau Prep Builder? Essayez le [Tutoriel de prise en main](https://help.tableau.com/current/prep/fr-ca/help.htm#prep_get_started.htm) pour apprendre à créer votre premier flux.

## Activer votre produit hors ligne

**Remarque** : Les programmes d’installation Apple Silicon pour Tableau Desktop et Tableau Prep Builder ne prennent pas en charge l’activation hors ligne pour le moment. Cette fonctionnalité est prévue dans une prochaine version. Si vous devez effectuer l’activation hors ligne, utilisez les programmes d’installation compatibles Intel.

Si vous installez le produit sur un ordinateur ne disposant pas d’un accès Internet, ou si le pare-feu ou le proxy de votre entreprise limite l’accès au site `licensing.tableau.com`, vous devez effectuer les étapes ci-dessous pour activer le produit hors ligne. Vous aurez besoin d’un accès à un autre ordinateur disposant d’un accès à Internet pour effectuer toutes les étapes de cette procédure.

Si vous effectuez une mise à niveau de version et que vous avez payé vos frais de maintenance depuis votre dernière activation hors ligne (Tableau Desktop uniquement), contactez le [Service client Tableau](mailto:customerservice@tableau.com) par courriel pour obtenir une clé produit mise à jour avant de poursuivre l’activation hors ligne.

Pour activer Tableau Prep Builder hors ligne, vous aurez besoin de votre clé produit et que Tableau Desktop version 2018.1 ou version ultérieure soit installé sur le même ordinateur hors ligne.

1. Dans la boîte de dialogue Activer Tableau, cliquez sur Activer avec une clé produit.
    
    ![Écran d’activation de Tableau avec des options pour l’utilisation d’une clé produit ou de connexion à un serveur](/tableau/current/fr-ca/desktopdeploy/fr-ca/Img/desktop_deploy_offline_act.png)
2. Entrez votre clé produit , puis cliquez sur Activer.
    
    ![Un volet d’activation de Tableau. Entrez une clé produit pour activer le logiciel. Un lien vers le site de l’assistance Tableau est fourni.](/tableau/current/fr-ca/desktopdeploy/fr-ca/Img/Offline_activate_prod_key.png)
3. Tableau vous invite à enregistrer un fichier que vous pouvez utiliser pour l’activation hors ligne. Cliquez sur Enregistrer.
    
    ![Un message d’erreur d’activation de Tableau.](/tableau/current/fr-ca/desktopdeploy/fr-ca/Img/OfflineActivation_SaveDialog.png)
    
    **Remarque :** si vous effectuez le processus d’activation hors ligne en raison des restrictions du pare-feu ou du proxy, il se peut que vous ne soyez pas invité à enregistrer le fichier d’activation. Dans ce cas, déconnectez manuellement l’ordinateur du réseau puis redémarrez cette procédure afin de pouvoir être invité à enregistrer le fichier d’activation.
4. Enregistrez le fichier dans un emplacement accessible depuis un ordinateur connecté à Internet. Utilisez le nom de fichier par défaut (`offline.tlq`).
5. Cliquez sur **Quitter**.
6. À partir d’un ordinateur disposant d’un accès Internet, ouvrez un navigateur Web et consultez la page [Activation](http://www.tableau.com/fr-ca/support/activation) sur le site Web de Tableau.
7. Suivez les instructions de la page Activation hors ligne pour envoyer votre fichier `offline.tlq` et créer un fichier `activation.tlf`.
8. Enregistrez le fichier `activation.tlf`, puis copiez-le sur l’ordinateur sur lequel vous avez installé Tableau Desktop.
9. Sur l’ordinateur hors ligne, double-cliquez sur le fichier `activation.tlf` pour effectuer l’activation hors ligne.

1. Lancez Tableau Desktop.
2. Dans le menu supérieur, sélectionnez Aide > Gérer les clés produit.
3. Dans la boîte de dialogue Gérer les clés produit, cliquez sur Activer.
    
    ![Boîte de dialogue Gérer les clés produit avec le bouton Activer en surbrillance.](/tableau/current/fr-ca/desktopdeploy/fr-ca/Img/prep_offlineactivate.png)
4. Cliquez sur Activer avec une clé produit, entrez votre clé produit Tableau Prep Builder, puis cliquez sur **Activer**.
    
    ![Écran d’activation de Tableau avec des options pour l’utilisation d’une clé produit ou de connexion à un serveur](/tableau/current/fr-ca/desktopdeploy/fr-ca/Img/desktop_deploy_offline_act.png)
5. Tableau Desktop détecte que vous êtes hors ligne et affiche le message suivant. Cliquez sur Enregistrer pour créer un fichier d’activation.
    
    ![Volet d’activation hors ligne de Tableau Prep indiquant que le produit n’a pas pu être activé.](/tableau/current/fr-ca/desktopdeploy/fr-ca/Img/prep_offline_activation2.png)
6. Enregistrez le fichier sur un emplacement auquel vous pouvez accéder depuis l’ordinateur hors ligne. Utilisez le nom de fichier par défaut (`offline.tlq`).
7. À partir d’un ordinateur disposant d’un accès Internet, ouvrez un navigateur Web et consultez la page [Activation](http://www.tableau.com/fr-ca/support/activation) sur le site Web de Tableau.
8. Suivez les instructions et sélectionnez le fichier (`offline.tlq`) que vous venez de créer et téléversez-le pour créer un fichier `activation.tlf`. Vous aurez besoin de ce fichier pour activer Tableau Prep Builder.
    
    ![Étapes de résolution des problèmes d’activation hors ligne de Tableau Prep.](/tableau/current/fr-ca/desktopdeploy/fr-ca/Img/prep_offline_activation3.png)
9. Cliquez sur Téléverser le fichier d’activation. Vous devriez recevoir un message confirmant le succès du téléversement.
    
    ![Message de confirmation de l’activation hors ligne réussie de Tableau Prep.](/tableau/current/fr-ca/desktopdeploy/fr-ca/Img/prep_offline_activation4.png)
10. Dans la boîte de dialogue de confirmation, cliquez sur le lien de téléchargement du fichier d’activation afin de terminer le processus d’activation.
11. Copiez le fichier activation.tlf sur l’ordinateur où vous avez installé Tableau Prep Builder.
12. Sur l’ordinateur hors ligne, double-cliquez sur le fichier activation.tlf pour effectuer l’activation hors ligne.
13. Fermez Tableau Desktop.
14. Lancez Tableau Prep Builder. Vous serez invité à remplir le formulaire d’enregistrement pour enregistrer le produit. Si vous avez précédemment enregistré un produit Tableau, il se peut que les champs soient remplis automatiquement.