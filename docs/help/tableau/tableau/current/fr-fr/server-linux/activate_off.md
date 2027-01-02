---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 46fd4950f49af3cd68e888595e8abfb39334a2a7f5ff63b4696f1643ce343d05
title: Activer Tableau Server hors ligne
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/activate_off.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/activate_off.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6761a713522973dfc91614fc6d903ce3def756a8855329b472acb655eff6d222
description: Activate Tableau Server on an offline computer by generating and uploading a product key request file.
---
[Passer au contenu principal](#main-content)

# Activer Tableau Server hors ligne

Lorsque vous installez Tableau Server, vous devez activer au moins une clé produit, mais nous vous recommandons d’activer toutes les licences Tableau Server trouvées sur le portail client Tableau. Ceci active le serveur et spécifie le nombre de niveaux de licence que vous pouvez attribuer aux utilisateurs. Pour les activations hors ligne sur Tableau Server avec ATR, vous pouvez utiliser soit l’ID d’activation hors ligne, soit le nom de la clé produit figurant dans le champ ID d’activation hors ligne sur le Portail client de Tableau. Pour plus d’informations sur la recherche de la clé correcte, consultez l’article de la Base de connaissances [Trouver la clé correcte à activer sur Tableau Server](https://help.salesforce.com/s/articleView?id=001464376&type=1).

Il se peut aussi que vous deviez occasionnellement activer des licences après l’installation de Tableau Server, par exemple si vous ajoutez de la capacité à votre serveur, ou si vous obtenez une nouvelle clé produit. Si vous n’avez pas votre clé produit, vous pouvez l’obtenir auprès de l’[Espace client Tableau](http://myaccount.tableau.com/).

**Remarque :** l’activation d’une clé produit après le démarrage de Tableau Server nécessitera de redémarrer Tableau Server pour que les modifications prennent effet.

Dans la plupart des cas, vous pouvez activer votre clé directement à partir de Tableau Server, soit pendant l’installation, soit ultérieurement, à l’aide de la page Licences de Tableau Services Manager (TSM), mais vous pouvez ne pas y être autorisé dans certaines circonstances, par exemple si votre ordinateur n’est pas connecté à Internet ou si un pare-feu restreint l’accès en dehors de votre intranet. Dans ces cas, vous devez effectuer une activation hors ligne.

Tableau Server dans un conteneur prend en charge l’activation de licences à l’aide du service ATR du serveur uniquement. L’activation hors ligne n’est pas prise en charge.

### Activation hors ligne et gestion des licences basée sur la connexion (LBLM)

Depuis Tableau Server version 2023.1.0, l’activation hors ligne est prise en charge pour LBLM lorsque votre serveur est configuré pour utiliser le service Authorization-to-Run (ATR). Vous pouvez uniquement configurer Tableau Server pour utiliser le service ATR lors d’une nouvelle installation. Les clients qui effectuent une mise à niveau avec des installations de serveur existantes doivent installer une nouvelle instance de Tableau Server version 2023.1.0 ou ultérieure, puis restaurer une sauvegarde de leur installation existante sur cette nouvelle instance.

Pour plus d’informations sur ce processus, consultez [Utiliser une approche Bleu/Vert pour la mise à niveau de Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/server-upgrade-blue-green.htm).

Pour plus d’informations sur le service ATR, consultez [Activer Tableau Server à l’aide du service ATR (Authorization-To-Run)](https://help.tableau.com/current/server-linux/fr-fr/atr_service.htm).

### Activation hors ligne et licences par souscription actualisables (USL)

L’activation hors ligne des licences par souscription actualisables nécessite des étapes spéciales. Pour plus de détails, voir [Activation d’USL dans des environnements hors ligne ou déconnectés](https://help.tableau.com/current/server-linux/fr-fr/license_usl.htm#USLActivatingOffline).

Vous pouvez être amené à effectuer une activation hors ligne dans deux cas :

- Activation hors ligne pendant l’installation : permet d’effectuer une activation hors ligne lorsque vous installez Tableau Server.
- Activation hors ligne des licences après l’installation : permet d’effectuer une activation hors ligne après l’installation et l’exécution de votre serveur.

## Vue d’ensemble de l’activation hors ligne

L’activation hors ligne de Tableau Server dépend de votre méthode d’activation (avec ou sans le service ATR, Authorization-To-Run).

**Remarque** : lorsque vous utilisez le service ATR et activez une licence USL pour Tableau Server, vous pouvez utiliser soit le **nom de la clé** produit, soit **l’identifiant d’activation hors ligne**. Nous vous recommandons d’utiliser le nom de la clé parce que vous n’avez pas besoin de déterminer l’identifiant d’activation hors ligne.

L’activation hors ligne _sans_ ATR implique les étapes suivantes :

1. Générez un fichier de demande d’activation hors ligne.
2. Copiez le fichier d’activation hors ligne sur un ordinateur ayant accès à Internet.
3. Chargez le fichier de demande d’activation hors ligne sur le [site Web d’activation de Tableau](https://www.tableau.com/fr-fr/support/activation).
4. Téléchargez le fichier de réponse d’activation hors ligne résultant depuis le site Web . Vous utiliserez ce fichier pour activer Tableau Server

### Modifications du nom du fichier d’activation hors ligne

Depuis Tableau Server version 2023.1, le système de licence de Tableau prend en charge deux technologies de licence sous-jacentes. D’un point de vue administratif, la seule différence de configuration entre les deux systèmes réside dans les types de fichiers générés et consommés pour l’activation hors ligne. La technologie de licence est déterminée lors de l’installation initiale de Tableau Server et ne peut pas être modifiée après l’installation.  
  
Nous appelons FlexNet la version héritée (et toujours prise en charge) de la technologie de licence. La dernière version de la technologie est appelée ATR. Pour plus d’informations, consultez [Activer Tableau Server à l’aide du service ATR (Authorization-To-Run)](https://help.tableau.com/current/server-linux/fr-fr/atr_service.htm). Le tableau suivant décrit la nomenclature des noms de fichiers pour chaque technologie. Le tableau inclut également la référence générique.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 33%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th>Nom de fichier générique</th><th>Noms de fichiers ATR du serveur</th><th>Nom de fichier FlexNet</th></tr><tr><td>OfflineActivationRequest</td><td>OfflineActivationRequestFile_aaaaMMjj.hhmmss.json</td><td>TableauOfflineActivationRequest.tlq</td></tr><tr><td>OfflineActivationResponse</td><td>OfflineActivationLicensingAtrs.zip</td><td>activation.tlf</td></tr></tbody></table>

**Remarque :** étant donné que cette documentation prend en charge plusieurs versions de Tableau Server, nous utiliserons les références de noms de fichiers génériques (OfflineActivationRequest et OfflineActivationResponse) pour le reste de cette rubrique. Vous pouvez identifier la technologie de licence utilisée par votre installation Tableau Server selon le type de fichier généré dans les étapes qui suivent.

Si vous essayez d’activer votre clé produit depuis la page Licences TSM et que vous voyez une boîte de dialogue indiquant que l’activation en ligne n’est pas disponible, vous pouvez activer la clé hors ligne. Le processus d’activation hors ligne doit être effectué une fois pour chaque clé produit.

1. Cliquez sur Activer la licence hors ligne.
    
    ![Une boîte de dialogue indiquant que l’activation en ligne n’est pas disponible et proposant des méthodes de dépannage.](/tableau/current/fr-fr/server-linux/fr-fr/Img/server_setup_offline_activate02.png)
2. Créez un fichier de demande d’activation hors ligne (OfflineActivationRequest) pour la clé produit.
    
    Créez un fichier OfflineActivationRequest que vous chargerez sur le site Web d’activation de Tableau. Si votre clé produit n’est pas pré-remplie dans le formulaire, entrez votre clé et cliquez sur Créer un fichier hors ligne pour générer un fichier OfflineActivationRequest sur l’ordinateur local.
    
    ![Créer, charger et envoyer un fichier hors ligne.](/tableau/current/fr-fr/server-linux/fr-fr/Img/server_setup_offline_activate04.png)
    
    Copiez le fichier OfflineActivationRequest sur un ordinateur ayant accès à Internet. Vous devez charger ce fichier sur le site Web d’activation Tableau pour générer un fichier de réponse d’activation.
3. Chargez et envoyez le fichier OfflineActivationRequest.
    
    Vous allez charger le fichier OfflineActivationRequest et l’envoyer sur le site d’activation de Tableau. Cette action génère automatiquement un fichier de réponse d’activation (OfflineActivationResponse) que vous pouvez télécharger et copier à nouveau sur l’ordinateur Tableau Server.
    
    1. Sur l’ordinateur où vous avez copié le fichier OfflineActivationRequest, ouvrez un navigateur et accédez à [http://www.tableau.com/fr-fr/support/activation](http://www.tableau.com/fr-fr/support/activation) pour ouvrir la page d’activation de l’assistance Tableau.
    2. Dans la page Activation hors ligne, cliquez sur Choisir un fichier pour sélectionner le fichier OfflineActivationRequest.
    3. Cliquez sur Charger le fichier d’activation pour envoyer le fichier au site Web d’activation de Tableau.
    4. Cliquez sur le lien `here` pour télécharger le fichier OfflineActivationResponse sur votre ordinateur.
        
        ![Message de réussite de l’activation hors ligne.](/tableau/current/fr-fr/server-linux/fr-fr/Img/server_setup_offline_activate08.png)
    5. Copiez le fichier OfflineActivationResponse sur l’ordinateur où Tableau Server est installé.
4. Chargez le fichier OfflineActivationResponse.
    
    Sur l’ordinateur de Tableau Server, cliquez sur Charger le fichier d’activation pour charger le fichier OfflineActivationResponse sur Tableau Server. Lorsque vous effectuez cette opération avec succès, le bouton Activer une clé produit est activé.
    
    ![Un formulaire qui vous guide pour le chargement d’un fichier d’activation.](/tableau/current/fr-fr/server-linux/fr-fr/Img/server_setup_offline_activate09.png)
5. Cliquez sur Activer une clé produit pour terminer l’activation hors ligne.
6. (Ignorez cette étape si vous installez Tableau Server pour la première fois.) 
    
    Redémarrez Tableau Server pour que les modifications de licence prennent effet.

### Étape 1. Connectez-vous à Tableau Services Manager

Pour pouvoir continuer, vous devez vous connecter à Tableau Services Manager (TSM). Pour vous connecter à TSM, exécutez la commande suivante :

`[tsm login](https://help.tableau.com/current/server-linux/fr-fr/cli_login.htm) -u <username>`

#### Que faire si je n’arrive pas à me connecter ?

Le compte que vous utilisez pour configurer le reste de l’installation doit appartenir au groupe `tsmadmin` qui a été créé pendant l’initialisation. Pour afficher les comptes utilisateur du groupe `tsmadmin`, exécutez la commande suivante :

`grep tsmadmin /etc/group`

Si le compte utilisateur n’est pas dans le groupe, exécutez la commande suivante pour ajouter l’utilisateur au groupe `tsmadmin` :

`sudo usermod -G tsmadmin -a <username>`

Après avoir ajouté l’utilisateur au groupe `tsmadmin`, exécutez la commande `tsm login`.

### Étape 2. Générez un fichier de demande d’activation hors ligne

1. Sur le nœud initial, ouvrez une session de terminal.
2. Saisissez cette commande pour obtenir votre fichier d’activation hors ligne : 
    
    `tsm licenses get-offline-activation-file -k <product-key> -o <target-directory>`
    
    Vous pouvez obtenir votre clé produit depuis le [Portail client de Tableau](http://customer.tableau.com). Le répertoire cible doit déjà exister. Pour identifier la clé à utiliser dans le cadre d’une activation hors ligne, consultez l’article de la Base de connaissances [Trouver la clé correcte à activer sur Tableau Server](https://help.salesforce.com/s/articleView?id=001464376&type=1).
    
    **Remarque** : lorsque vous utilisez le service ATR et activez une licence USL pour Tableau Server, vous pouvez utiliser soit le **nom de la clé** produit, soit **l’identifiant d’activation hors ligne**. Nous vous recommandons d’utiliser le nom de la clé parce que vous n’avez pas besoin de déterminer l’identifiant d’activation hors ligne.
3. Copiez le fichier d’activation hors ligne (OfflineActivationRequest) depuis le répertoire cible vers un ordinateur disposant d’un accès Internet.

### Étape 3. Téléchargez la demande d’activation hors ligne sur le site Web d’activation de Tableau

1. Sur l’ordinateur ayant accès à Internet, allez à la page [Activations de produits](http://www.tableau.com/fr-fr/support/drivers/activation) Tableau.
2. Suivez les instructions pour télécharger votre fichier OfflineActivationRequest.
    
    Un fichier de réponse d’activation est créé (OfflineActivationResponse).
3. Téléchargez le fichier OfflineActivationResponse depuis le site Web d’activation de Tableau.

### Étape 4. Initialisez ou activez votre licence

1. Copiez le fichier d’OfflineActivationResponse dans un emplacement accessible depuis l’ordinateur Tableau Server.
2. Exécutez la commande suivante : 
    
    tsm licenses activate -f <path-and-activation-file> 
    
    **Remarque :** lorsque vous utilisez ATR pour activer Tableau Server, `<path-and-activation-file>` doit pointer vers le fichier compressé OfflineActivationResponse `.zip`. Ne décompressez pas le fichier OfflineActivationResponse avant d’exécuter cette commande.
3. (Ignorez cette étape si vous installez Tableau Server pour la première fois.) 
    
    Redémarrez Tableau Server pour que les modifications de licences prennent effet : 
    
    tsm restart
4. (facultatif) Pour vérifier que toutes les licences sont activées, vous pouvez exécuter cette commande :
    
    tsm licenses list
    
    Si vous avez effectué les étapes ci-dessus, vous devriez voir un message de réussite :
    
    Activation successful.
    
    Tableau Server est activé. Si vous avez besoin d’une aide supplémentaire, contactez le [support technique de Tableau](http://www.tableau.com/fr-fr/support/request).