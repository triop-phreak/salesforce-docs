---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: daf156fe364dd9a49fae59c7775c3272b7291d6844c221cb0c8c2a477ce59f18
title: Ajouter de la capacité à Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/capacity_add.md
canonical_url: https://help.tableau.com/current/server/fr-ca/capacity_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0889eb36b59cc880ecd787668a6d6790ce0cc26fc14661949dcb14db8ed0e10c
description: Add user or core capacity to Tableau Server by activating a new product key with existing keys.
---
[Passer au contenu principal](#main-content)

# Ajouter de la capacité à Tableau Server

Vous pouvez avoir besoin d’ajouter de la capacité à votre installation Tableau Server pour pouvoir augmenter le nombre d’utilisateurs (si vous avez une licence basée sur les utilisateurs) ou le nombre de cœurs (si vous avez une licence basée sur les cœurs).

Tableau vous fournira une nouvelle clé produit qui ajoute de la capacité à votre installation Tableau Server existante. Vous devez activer cette clé et l’utiliser avec votre ou vos clé(s) produit(s) existante(s) pour obtenir la capacité combinée pour laquelle vous disposez de la licence. Chaque fonctionnalité (par exemple, « Gestion des données ») et type de licence (par exemple, « Explorer ») nécessite une clé. pour plus d’informations sur la relation entre les clés et les licences, consultez la [tsm licenses list](https://help.tableau.com/current/server/fr-ca/cli_licenses_tsm.htm#TSMLicenseList).

Suivez la procédure ci-dessous pour ajouter une clé produit à Tableau Server.

Si Tableau Server n’est pas connecté à Internet, vous devez effectuer une activation hors ligne. Consultez [Activer Tableau Server hors ligne](https://help.tableau.com/current/server/fr-ca/activate_off.htm).

**Remarque :** si vous avez effectué une mise à niveau vers Tableau Server version 2021.1 ou supérieure, vous n’avez plus besoin de redémarrer Tableau Server lorsque vous ajoutez de la capacité. Pour plus d’informations, consultez [Licences zéro temps d’arrêt](https://help.tableau.com/current/server/fr-ca/license_zero_downtime.htm).

1. Si l’ordinateur sur lequel vous exécutez Tableau Server a été configuré pour se connecter à Internet par un serveur proxy de transfert, suivez la procédure décrite dans la rubrique [Configurer les opérations de clé produit avec un proxy de transfert](https://help.tableau.com/current/server/fr-ca/activate_proxy.htm) avant de continuer.
2. Ouvrez TSM dans un navigateur :
    
    `https://<tsm-computer-name>:8850`
3. Cliquez sur Licences dans l’onglet Configuration puis cliquez sur Activer la licence :
    
    ![Page de configuration des licences qui affiche une liste de licences Tableau Server et leur date d’expiration.](/tableau/current/fr-ca/server/fr-ca/Img/licensing.png)
4. Entrez ou collez votre nouvelle clé produit, puis cliquez sur **Activer :**
    
    ![Fenêtre contextuelle d’activation de licence avec un champ permettant de saisir une clé produit Tableau Server à 20 chiffres.](/tableau/current/fr-ca/server/fr-ca/Img/license-activate02_tsm.png)
5. Après avoir activé la licence, vous serez peut-être invité à vous inscrire auprès de Tableau. Dans la page S’enregistrer, entrez votre information dans les champs et cliquez sur S’enregistrer.
    
    ![Étape d’enregistrement de l’assistant d’activation de Tableau Server, avec des champs obligatoires où renseigner les coordonnées, les informations sur l’entreprise et les détails concernant la région.](/tableau/current/fr-ca/server/fr-ca/Img/install_02_register.png)

1. Si l’ordinateur sur lequel vous exécutez Tableau Server a été configuré pour se connecter à Internet par un serveur proxy de transfert, suivez la procédure décrite dans la rubrique [Configurer les opérations de clé produit avec un proxy de transfert](https://help.tableau.com/current/server/fr-ca/activate_proxy.htm) avant de continuer.
2. Copiez la clé produit sur votre ordinateur personnel.
3. Exécutez la commande suivante :
    
    `tsm licenses activate --license-key <license key>`
4. Après avoir activé la licence, vous devrez peut-être enregistrer Tableau Server. Pour cela, créez un fichier d’enregistrement puis transmettez-le en tant qu’option avec la commande `tsm register`.
    
    1. Générez un modèle que vous pouvez modifier en exécutant la commande suivante :
        
        `tsm register --template > /path/to/<registration_file>.json`
    2. Modifiez le fichier de modèle pour créer votre fichier d’enregistrement terminé.
        
        Voici un exemple de fichier d’enregistrement au format requis :
        
        {
         "zip" : "97403",
         "country" : "USA",
         "city" : "Springfield",
         "last\_name" : "Simpson",
         "industry" : "Energy",
         "eula" : "yes",
         "title" : "Safety Inspection Engineer",
         "phone" : "5558675309",
         "company" : "Example",
         "state" : "OR",
         "department" : "Engineering",
         "first\_name" : "Homer",
         "email" : "homer@example.com"
        }
    3. Après avoir enregistré les modifications apportées au fichier, transmettez-le avec l’option `--file` pour enregistrer Tableau Server :
        
        `tsm register --file /path/to/<registration_file>.json`
        
        Par exemple :
        
        `tsm register --file C:\Users\mwatson\Documents\tableau-reg-file.json`