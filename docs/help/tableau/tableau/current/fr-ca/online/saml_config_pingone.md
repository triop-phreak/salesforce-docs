---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c606a4bae59ca1b5afda615cbe6bd33eb7e3ffca7dd40d4ba7848304070a675
title: Configuration de SAML avec PingOne
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/saml_config_pingone.md
canonical_url: https://help.tableau.com/current/online/fr-ca/saml_config_pingone.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 039cc200dcbf875078da5797c8efb176e9439044eab6bdf2c35ca3450ef6982a
description: Configure PingOne as a SAML identity provider for Tableau Cloud or TCM.
---
[Passer au contenu principal](#main-content)

# Configuration de SAML avec PingOne

Si vous utilisez PingOne comme votre fournisseur d’identité SAML (IdP), vous pouvez utiliser les informations de cette rubrique pour configurer l’authentification SAML pour Tableau Cloud ou Tableau Cloud Manager (TCM).

**Remarques :** 

- cette procédure concerne une application tierce et est susceptible de modification à notre insu. Si la procédure décrite ici ne correspond pas aux écrans affichés dans votre compte IdP, vous pouvez utiliser la [procédure de configuration SAML](https://help.tableau.com/current/online/fr-ca/saml_config_site.htm#SAML) générique ainsi que la documentation de l’IdP.
- Depuis février 2022, l’authentification multifacteur (MFA) via votre fournisseur d’identité (IdP) SAML SSO est une exigence de Tableau.
- L’ordre des étapes de configuration du fournisseur d’identité peut être différent de ce qui apparaît dans Tableau.

## Étape 1 : Prise en main

Dans Tableau Cloud, procédez comme suit :

1. Connectez-vous à votre site Tableau Cloud en tant qu’administrateur de site, et sélectionnez Paramètres > Authentification.
2. Sur l’onglet Authentification, cliquez sur le bouton Nouvelle configuration, sélectionnez SAML dans la liste déroulante Authentification, puis entrez un nom pour la configuration.
    
    ![Capture d’écran des paramètres d’authentification du site Tableau Cloud -- page nouvelle configuration](/tableau/current/fr-ca/online/fr-ca/Img/saml_config_site3.png)
    
    **Remarque :** Il est impossible de renommer les configurations créées avant janvier 2025 (Tableau 2024.3).

Dans TCM, procédez autrement comme suit :

1. Connectez-vous à TCM en tant qu’administrateur de nuage, et sélectionnez Paramètres > Authentification.
2. Cochez la case Activer une méthode d’authentification supplémentaire et sélectionnez SAML à partir du menu déroulant Authentification.
3. Cliquez sur la flèche déroulante Configuration (obligatoire).

Dans PingOne, procédez comme suit :

**Remarque :** Pour TCM, vous utilisez « l’application Tableau Cloud » dans le fournisseur d’identité pour configurer l’authentification TCM.

1. Ouvrez un nouvel onglet ou une nouvelle fenêtre de navigateur, connectez-vous à votre compte PingOne, puis cliquez sur l’onglet Applications.
2. Dans le Catalogue d’applications, recherchez et sélectionnez Tableau Cloud.
3. Cliquez sur le bouton Installation, le bouton Enregistrer et publier, puis cliquez sur le lien Télécharger à côté de Métadonnées SAML et enregistrez le fichier de métadonnées SAML PingOne sur votre ordinateur.
    
    ![](/tableau/current/fr-ca/online/fr-ca/Img/saml_config_pingone3.png)

## Étape 2 : Configurer SAML dans Tableau Cloud ou TCM

Procédez comme suit après avoir téléchargé le fichier de métadonnées SAML depuis PingOne, comme décrit dans la section ci-dessus.

**Pour Tableau Cloud**

1. Retournez à Tableau Cloud, dans la page Nouvelle configuration, sous 2\. Téléverser les métadonnées vers Tableau, cliquez sur le bouton Choisir un fichier et accédez au fichier de métadonnées SAML que vous avez téléchargé depuis votre compte PingOne.
2. Passer à l’étape 3 : Mapper les attributs, et terminez les étapes restantes comme décrit.
3. À l’étape 4\. Choisir la valeur par défaut pour les vues intégrées, vous pouvez éventuellement sélectionner la manière dont les utilisateurs s’authentifient auprès des vues intégrées.
4. Cliquez sur le bouton Enregistrer et continuer.
5. À l’étape 5\. Obtenir les métadonnées de Tableau Cloud, cliquez sur le bouton Exporter les métadonnées et enregistrez le fichier de métadonnées sur votre ordinateur.
    
    Par défaut, le nom de fichier est **saml\_sp\_metadata.xml**.

**Pour TCM**

1. Retournez à TCM, à la page Authentification, sous 2\. Téléverser les métadonnées vers Tableau, cliquez sur le bouton Choisir un fichier et accédez au fichier de métadonnées SAML que vous avez téléchargé depuis votre compte PingOne.
2. Passer à l’étape 3 : Associer les assertions, et terminez les étapes restantes comme décrit.
3. Cliquez sur le bouton Enregistrer et continuer.
4. À l’étape 4\. Obtenir les métadonnées de Tableau Cloud, cliquez sur le bouton Exporter les métadonnées et enregistrez le fichier de métadonnées sur votre ordinateur.
    
    Par défaut, le nom de fichier est **saml\_sp\_metadata.xml**.

## Étape 3. Configurer « l’application Tableau Cloud » dans votre fournisseur d’identité

**Remarque :** Pour TCM, vous utilisez « l’application Tableau Cloud » dans le fournisseur d’identité pour configurer l’authentification TCM.

1. Retournez à votre compte PingOne, dans l’application Tableau Cloud, accédez à Installation.
2. Dans la page 1\. Instructions SSO, cliquez sur Passer à l’étape suivante.
3. À la page 2\. Configuration de votre connexion, pour Téléverser les métadonnées, cliquez sur Sélectionner un fichier, puis téléversez le fichier de métadonnées Tableau Cloud ou TCM que vous avez enregistré depuis Tableau Cloud ou TCM.
4. Cliquez sur Continuer jusqu’à l’étape suivante.

Lorsque vous importez des métadonnées Tableau Cloud ou TCM en tant que composant de la configuration PingOneSAML, le certificat intégré dans les métadonnées ne s’applique pas à la définition d’application du fournisseur d’identité. Cette opération peut entraîner l’erreur suivante lorsque des personnes se déconnectent du site SAML :

_Il semble que le certificat de signature n’ait pas été configuré._

### Configuration du certificat PingOne

Pour résoudre l’erreur de déconnexion, vous pouvez télécharger le certificat sur Tableau Cloud ou TCM, le convertir du code DER au code Base-64, puis le téléverser sur PingOne.

Les étapes de conversion du certificat sont spécifiques à Windows.

Dans Tableau Cloud, procédez comme suit :

1. Retournez à Tableau Cloud, vérifiez que SAML est sélectionné et que vous êtes sur la page Nouvelle configuration.
2. À l’étape 5\. Copier les métadonnées Tableau Cloud, pour Méthode 2 : Copier les métadonnées et télécharger le certificat, cliquez sur le bouton Télécharger le certificate et enregistrez le fichier .cer sur votre ordinateur.
    
    ![](/tableau/current/fr-ca/online/fr-ca/Img/saml_config_pingone5.png)

Dans TCM, procédez autrement comme suit :

1. Retournez à TCM, vérifiez que SAML est sélectionné et que vous êtes sur la page Authentification.
2. À l’étape 4\. Copier les métadonnées Tableau Cloud, pour Méthode 2 : Copier les métadonnées et télécharger le certificat, cliquez sur le bouton Télécharger le certificate et enregistrez le fichier .cer sur votre ordinateur.
    
    ![](/tableau/current/fr-ca/online/fr-ca/Img/saml_config_pingone5.png)

Sur votre ordinateur, procédez comme suit :

1. Double-cliquez sur le fichier .cer que vous avez téléchargé, puis cliquez sur Ouvrir.
2. Dans la boîte de dialogue Certificat, sélectionnez l’onglet Détails et cliquez sur Copier sur le fichier.
3. Dans l’assistant d’exportation de certificat, suivez la procédure suivante :
    
    1. Cliquez sur Suivant dans l’écran d’ouverture, puis sélectionnez Base-64 encoded X.590 (.CER).
    2. Cliquez sur Suivant, et spécifiez le nom et l’emplacement du fichier que vous importez.
    3. Cliquez sur Suivant, vérifiez les informations récapitulatives, puis cliquez sur Terminer.

Dans PingOne, procédez comme suit :

1. Dans votre compte PingOne, revenez aux pages de configuration d’application pour Tableau Cloud ou TCM.
2. Dans Étape 2. Configurer votre connexion, pour Certificat de vérification, cliquez sur Choisir un fichier, et téléversez le nouveau fichier .cer que vous avez créé.
    
    ![](/tableau/current/fr-ca/online/fr-ca/Img/saml_config_pingone6.png)

## Étape 4 : Tester la configuration SAML

Dans PingOne, procédez comme suit :

- Ajoutez un exemple d’utilisateur à PingOne et attribuez-le à l’application Tableau Cloud ou TCM.

Dans Tableau Cloud, procédez comme suit :

1. Ajoutez cet utilisateur PingOne à Tableau Cloud pour tester la configuration SAML.
    
    - Pour ajouter des utilisateurs dans Tableau Cloud, consultez la rubrique [Ajouter des utilisateurs à un site](https://help.tableau.com/current/online/fr-ca/sites_addusers.htm).
    - Pour ajouter des utilisateurs dans TCM, consultez la rubrique [Gérer les utilisateurs avec Tableau Cloud Manager](https://help.tableau.com/current/online/fr-ca/cloud_manager_users.htm).
2. Effectuez l’_une_ des actions suivantes :
    
    - Dans Tableau Cloud, sous 7\. Tester la configuration, cliquez sur le bouton Tester la configuration.
    - Dans TCM, à la page Authentification, sous 6\. Tester la configuration, cliquez sur le bouton Tester la configuration.

Nous vous recommandons fortement de tester la configuration SAML pour éviter tout scénario de verrouillage. Tester la connexion permet de s’assurer que vous avez configuré SAML correctement avant de modifier le type d’authentification de vos utilisateurs vers SAML. Pour tester la configuration avec succès, assurez-vous qu’il existe au moins un utilisateur avec lequel vous pouvez vous connecter et qui est déjà mis en service dans le fournisseur d’identité et ajouté à votre Tableau Cloud ou TCM avec le type d’authentification SAML configuré.

## Étape 5 : Ajouter des utilisateurs à un site Tableau Cloud compatible SAML ou un TCM

Procédez comme suit pour ajouter des utilisateurs supplémentaires à votre site. La procédure décrite dans cette section est effectuée sur la page Utilisateurs de Tableau Cloud ou de TCM.

1. Une fois les étapes ci-dessus terminées, dans le volet de gauche, accédez à la page Utilisateurs.
2. Suivez la procédure décrite dans :
    
    - la rubrique [Ajouter des utilisateurs à un site](https://help.tableau.com/current/online/fr-ca/sites_addusers.htm) pour Tableau Cloud
    - la rubrique [Gérer les utilisateurs avec Tableau Cloud Manager](https://help.tableau.com/current/online/fr-ca/cloud_manager_users.htm) pour TCM