---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7e44a4eb69d85ab6caa9c8703515017a8f85177c265ef2358ec4883c98bf5466
title: Mettre à jour le certificat SAML
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/saml_update_cert.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/saml_update_cert.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fdff659722978e3aeb6cfc80591976bfc6c94ce14dbf99e31aaed192838c7505
description: Update the SAML certificate in Tableau Server for server-wide or site-specific SAML.
---
[Passer au contenu principal](#main-content)

# Mettre à jour le certificat SAML

Après avoir configuré l’authentification SAML, vous pouvez avoir besoin de mettre à jour périodiquement le certificat. Dans certains cas, vous pouvez avoir besoin de modifier le certificat en raison de changements opérationnels intervenus dans votre environnement informatique. Dans les deux cas, vous devez utiliser TSM ou la page d’authentification du site pour mettre à jour le certificat SAML qui a déjà été configuré.

Voici les étapes de mise à jour du certificat et des fichiers clés pour les implémentations SAML à l’échelle du serveur et spécifiques au site.

## Mise à jour le certificat pour SAML à l’échelle du serveur

Pour modifier ou mettre à jour le certificat (et le fichier de la clé correspondant si nécessaire) pour SAML à l’échelle du serveur, suivez les étapes ci-dessous :

1. Ouvrez TSM dans un navigateur :
    
    https://<tsm-computer-name>:8850. Pour plus d’informations, consultez [Se connecter à l’interface utilisateur Web Tableau Services Manager](https://help.tableau.com/current/server-linux/fr-ca/sign_in_tsm.htm).
2. Arrêtez Tableau Server.
    
    Vous pouvez le faire soit à partir de l’interface utilisateur web TSM, en cliquant sur Tableau Server est en cours d’exécution, et en sélectionnant Arrêter Tableau Server, soit à partir de la ligne de commande, à l’aide de la commande `[tsm stop](https://help.tableau.com/current/server-linux/fr-ca/cli_stop_tsm.htm)`.
3. Dans l’onglet Configuration, sélectionnez Identité de l’utilisateur et accès puis sélectionnez l’onglet Méthodes d’authentification.
    
    ![Paramètres d’authentification utilisateur de Tableau Services Manager](/tableau/current/fr-ca/server-linux/fr-ca/Img/tsm-ui-user-auth.png "Image")
4. Dans Méthode d’authentification, sélectionnez SAML.
5. Terminez l’étape 1 - Étape 4 de l’interface graphique pour mettre à jour le fichier de certificat SAML et échanger des métadonnées entre Tableau Server et votre fournisseur d’identités.
    
    ![Boîte de dialogue de configuration SAML.](/tableau/current/fr-ca/server-linux/fr-ca/Img/saml_config.png)
6. Cliquez sur Enregistrer les modifications en attente après avoir entré vos données de configuration.
7. Cliquez sur Modifications en attente en haut de la page :
    
    ![Barre d’outils de Tableau Server Manager indiquant que des modifications sont en attente.](/tableau/current/fr-ca/server-linux/fr-ca/Img/tsm-ui-pending-changes-btn.png)
8. Cliquez sur Appliquer les modifications et redémarrer.

Après avoir modifié le certificat, vous devez exécuter `tsm pending-changes apply` pour redémarrer les services de Tableau Server. Nous recommandons également de redémarrer tout autre service sur l’ordinateur qui utilise le certificat SAML. Si vous modifiez un certificat racine sur le système d’exploitation, vous devez redémarrer l’ordinateur.

## Mettre à jour le certificat pour SAML spécifique au site

Le certificat utilisé pour les métadonnées du site Tableau est fourni par Tableau et n’est pas configurable. Pour mettre à jour le certificat pour SAML spécifique au site, vous devez téléverser un nouveau certificat sur votre fournisseur d’identités et rééchanger les métadonnées avec Tableau Server.

1. Connectez-vous au site en tant qu’administrateur de serveur ou de site, et sélectionnez Paramètres > Authentification.
2. Sous Types d’authentification, sélectionnez Modifier la connexion pour développer.
3. Ouvrez un nouvel onglet ou une nouvelle fenêtre, et connectez-vous au compte de votre fournisseur d’identité.
4. Suivez les instructions fournies par la documentation de l’IdP pour télécverser un nouveau certificat SAML.
5. Téléchargez le nouveau fichier de métadonnées XML à fournir à Tableau Server.
6. Revenez à la page d’authentification dans Tableau Server, et à l’étape 4 de l’interface utilisateur, importez le fichier de métadonnées que vous avez téléchargé depuis l’IdP.
7. Cliquez sur le bouton Appliquer.