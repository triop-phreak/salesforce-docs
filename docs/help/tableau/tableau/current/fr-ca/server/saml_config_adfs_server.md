---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1088cf6030739fb945239c46e633a502433621956850e628e13baa96713e3213
title: Configurer SAML avec AD FS sur Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/saml_config_adfs_server.md
canonical_url: https://help.tableau.com/current/server/fr-ca/saml_config_adfs_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 79a38cb3e5b2b4aa2bb5081093f10a38be64282e8cbad0e9eb9d1fc42a3aba36
description: Configure AD FS as a SAML identity provider for Tableau Server.
---
[Passer au contenu principal](#main-content)

# Configurer SAML avec AD FS sur Tableau Server

Vous pouvez configurer Active Directory Federation Services (AD FS) en tant que fournisseur d’identité SAML et ajouter Tableau Server à vos applications d’authentification unique prises en charge. Lorsque vous intégrez AD FS avec SAML et Tableau Server, vos utilisateurs peuvent se connecter à Tableau Server en utilisant leurs identifiants réseau standard.

## Conditions préalables

Avant que vous puissiez configurer Tableau Server et SAML avec AD FS, votre environnement doit se présenter ainsi :

- Serveur exécutant Microsoft Windows Server 2008 R2 (ou ultérieur) avec AD FS 2.0 (ou ultérieur) et IIS installés.
- Nous vous recommandons de sécuriser votre serveur AD FS (par exemple, en utilisant un proxy inverse). Lorsque votre serveur AD FS est accessible en dehors de votre pare-feu, Tableau peut rediriger les utilisateurs vers la page de connexion hébergée par AD FS.
- Certificat SSL chiffré à l’aide du chiffrement SHA-2 (256 ou 512 bits) et répondant aux exigences supplémentaires énumérées dans les sections suivantes :
    
    - [Exigences relatives aux certificats SSL](https://help.tableau.com/current/server/fr-ca/ssl_config.htm#cert-req)
    - [Conditions liées au certificat et au fournisseur d’identité (IdP)](https://help.tableau.com/current/server/fr-ca/saml_requ.htm#Certific) SAML

## Étape 1 : Vérifier la connexion SSL à AD FS

AD FS nécessite une connexion SSL. Si vous ne l’avez pas encore fait, effectuez les étapes décrites dans [Configurer SSL pour le trafic HTTP externe vers et depuis Tableau Server](https://help.tableau.com/current/server/fr-ca/ssl_config.htm), en utilisant un certificat répondant aux exigences spécifiées ci-dessus.

Alternativement, si Tableau Server est configuré pour fonctionner avec un proxy inverse ou un équilibreur de charge sur lequel SSL est terminé (communément appelé déchargement de SSL), alors vous n’avez pas besoin de configurer SSL externe.

## Étape 2 : Configurer SAML sur Tableau Server

Effectuez les étapes décrites dans [Configurer SAML à l’échelle du serveur](https://help.tableau.com/current/server/fr-ca/config_saml.htm) en téléchargeant les métadonnées Tableau Server dans un fichier XML. À ce stade, revenez ici et passez à la section suivante.

## Étape 3 : Configurer AD FS pour accepter les demandes de connexion de Tableau Server

**Remarque :** Cette procédure concerne une application tierce et est susceptible de modification à notre insu.

La configuration d’AD FS de manière à accepter les demandes de connexion Tableau Server est un processus à plusieurs étapes qui commence par l’importation du fichier de métadonnées XML Tableau Server dans AD FS.

1. Effectuez l’une des opérations suivantes pour ouvrir l’**Assistant Ajout d’approbation de partie de confiance :**

Windows Server 2008 R2 :

1. Sélectionnez **Menu Démarrer** \> **Outils d’administration**\> **AD FS 2.0**.
2. Dans **AD FS 2.0**, sous **Relations d’approbation**, faites un clic droit sur le dossier **Approbations de partie de confiance**, puis cliquez sur **Ajouter l’approbation de partie de confiance**.

Windows Server 2012 R2 :

1. Ouvrez **Gestionnaire de serveur**, puis dans le menu **Outils**, cliquez sur **Gestion AD FS**.
2. Dans **Gestion AD FS**, dans le menu **Action**, cliquez sur **Ajouter l’approbation de partie de confiance**.

6. Dans la boîte **Assistant Ajout d’approbation de partie de confiance**, cliquez sur **Démarrer**.
7. Dans la page **Sélectionner une source de données**, sélectionnez **Importer les données concernant la partie de confiance à partir d’un fichier**, puis cliquez sur **Parcourir** pour rechercher le fichier de métadonnées XML Tableau Server. Par défaut ce fichier est appelé **samlspmetadata.xml**.
8. Cliquez sur **Suivant**, et dans la page **Spécifier un nom d’affichage**, entrez un nom et une description pour l’approbation de la partie de confiance dans les zones **Nom d’affichage** et **Remarques**.
9. Cliquez sur Suivant pour ignorer la page **Configurer l’authentification multifacteur maintenant**.
10. Cliquez sur Suivant pour ignorer la page **Choisir les règles d’autorisation d’émission**.
11. Cliquez sur Suivant pour ignorer la page **Prêt à ajouter l’approbation**.
12. Dans la page **Terminer**, sélectionnez la case à cocher **Ouvrir la boîte de dialogue Modifier les règles de revendication pour cette approbation de partie de confiance lorsque l’assistant se ferme**, puis cliquez sur **Fermer**.

Ensuite, vous utiliserez la boîte de dialogue **Modifier les règles de revendication** pour ajouter une règle vérifiant que les assertions envoyées par AD FS correspondent aux assertions attendues par Tableau Server. Tableau Server a besoin d’une adresse de courriel au minimum. Cependant, en ajoutant le nom et le prénom en plus de l’adresse de courriel, vous garantissez que les noms d’utilisateur affichés dans Tableau Server sont identiques à ceux de votre compte AD.

1. Dans la boîte de dialogue Modifier les règles de revendication, cliquez sur **Ajouter une règle**.
2. Dans la page **Choisir le type de règle**, pour **Modèle de règle de revendication**, sélectionnez **Envoyer les attributs LDAP en tant que revendications**, puis cliquez sur **Suivant**.
3. Dans la page **Configurer une règle de revendication**, dans **Nom de la règle de revendication**, donnez à la règle un nom qui vous paraît logique.
4. Dans **Magasin d’attributs**, sélectionnez **Active Directory**, terminez le mappage comme indiqué ci-dessous, puis cliquez sur **Terminer**.

Le mappage est sensible à la casse et nécessite une orthographe exacte, vérifiez donc votre saisie par deux fois. Le tableau ci-dessous montre les attributs communs et les mappages de revendications. Vérifiez les attributs avec votre configuration Active Directory spécifique.

<table class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Attribut LDAP</th><th>Type de revendication envoyée</th></tr><tr><td>Nom-Compte-SAM</td><td>ID de nom</td></tr><tr><td>Nom-Compte-SAM</td><td>username</td></tr><tr><td>Prénom</td><td>Prénom</td></tr><tr><td>Surnom</td><td>Nom</td></tr></tbody></table>

Si vous exécutez AD FS 2016 ou une version ultérieure, vous devez alors ajouter une règle pour passer en revue toutes les valeurs de revendication. Si vous utilisez une ancienne version d’AD FS, passez à la procédure suivante pour exporter les métadonnées AD FS.

1. Cliquez sur **Ajouter une règle**.
2. Sous **Modèle de règle de revendication,** sélectionnez **Transférer ou Filtrer une revendication entrante**.
3. Sous **Nom de la règle de revendication**, saisissez Windows.
4. Dans la fenêtre contextuelle **Modifier la règle - Windows :**
    - Sous **Type de revendication entrante**, sélectionnez **Nom du compte Windows**.
    - Sélectionnez **Transférer toutes les valeurs de revendication**.
    - Cliquez sur **OK**.

Vous allez maintenant exporter les métadonnées AD FS que vous importerez ultérieurement dans Tableau Server. Vous allez également vous assurer que les métadonnées sont correctement configurées et encodées pour Tableau Server, et vérifier les exigences AD FS pour votre configuration SAML.

1. Exportez les métadonnées AD FS Federation dans un fichier XML, puis téléchargez le fichier depuis **https://_<nom du serveur adfs>_/federationmetadata/2007-06/FederationMetadata.xml**.
2. Ouvrez le fichier de métadonnées dans un éditeur de texte tel que Sublime Text ou Notepad++, et vérifiez qu’il est correctement encodé comme UTF-8 sans BOM.
    
    Si le fichier affiche un autre type d’encodage, enregistrez-le à partir de l’éditeur de texte avec l’encodage correct.
3. Vérifiez que AD FS utilise l’authentification basée sur les formulaires. Les connexions se faisant dans une fenêtre du navigateur, vous devez utiliser AD FS pour activer ce type d’authentification par défaut.
    
    Modifiez **c :\\inetpub\\adfs\\ls\\web.config**, recherchez la balise **,** et déplacez la ligne pour qu’elle apparaisse en premier dans la liste. Enregistrez le fichier pour que IIS puisse automatiquement le recharger.
    
    **Remarque :** si vous ne voyez pas le fichier **c :\\inetpub\\adfs\\ls\\web.config**, IIS n’est pas installé ni configuré sur votre serveur AD FS.
4. (Facultatif) Cette étape est uniquement requise si AD FS est configuré en tant que IdP pour SAML spécifique à un site. Cette étape n’est pas requise si AD FS est configuré en tant que IDP pour SAML à l’échelle du serveur.
    
    Configurez un autre identificateur de partie de confiance AD FS. Cela permet à votre système de contourner n’importe quel problème AD FS avec une déconnexion SAML.
    
    Effectuez l’une des actions suivantes :
    
    Windows Server 2008 R2 :
    
    1. Dans **AD FS 2.0**, faites un clic droit sur la partie de confiance que vous avez précédemment créée pour Tableau Server, et cliquez sur **Propriétés**.
    2. Sur l’onglet **Identificateurs**, dans la zone **Identificateur de la partie de confiance**, entrez **https://<tableauservername>/public/sp/metadata** puis cliquez sur **Ajouter**.
    
    Windows Server 2012 R2 :
    
    1. Dans **Gestion AD FS**, dans la liste **Approbations de partie de confiance**, faites un clic droit sur la partie de confiance que vous avez précédemment créée pour Tableau Server, et cliquez sur **Propriétés**.
    2. Sur l’onglet **Identificateurs**, dans la zone **Identificateur de la partie de confiance**, entrez **https://<tableauservername/public/sp/metadata** puis cliquez sur **Ajouter**.
    
    **Remarque :** AD FS peut être utilisé avec Tableau Server pour une seule partie se fiant à la même instance. AD FS ne peut pas être utilisé pour plusieurs parties se fiant à la même instance, par exemple, plusieurs sites SAML de site ou plusieurs configurations SAML de serveur et de site.

## Étape 4 : Fournir les métadonnées AD FS à Tableau Server

1. Revenez à l’interface utilisateur Web TSM et accédez à l’onglet Configuration > Identité de l’utilisateur et accès > Méthode d’authentification.
2. À l’étape 4 de la procédure de configuration SAML, entrez l’emplacement du fichier XML que vous avez exporté depuis AD FS, et sélectionnez Téléverser.
    
    ![Capture d’écran mettant en évidence la zone de l’interface utilisateur TSM où vous téléversez les métadonnées du fournisseur d’identités SAML](/tableau/current/fr-ca/server/fr-ca/Img/saml_config_upload_idp_metadata.png)
3. Effectuez les étapes restantes (faire correspondre les assertions et spécifier le type d’accès au client) comme indiqué dans [Configurer SAML à l’échelle du serveur](https://help.tableau.com/current/server/fr-ca/config_saml.htm).
4. Enregistrez et appliquez les modifications.
5. Effectuez les étapes suivantes si ce n’est pas la première fois que vous configurez SAML :
    
    1. Arrêtez Tableau Server, ouvrez l’interface en ligne de commande TSM et exécutez les commandes suivantes :
        
        `tsm configuration set -k wgserver.saml.sha256 -v true`
        
        `tsm authentication saml configure -a -1`
    2. Appliquez les modifications :
        
        `tsm pending-changes apply`
        
        Si les modifications en attente nécessitent un redémarrage du serveur, la commande `pending-changes apply` affichera une invite pour vous informer qu’un redémarrage va avoir lieu. Cette invite s’affiche même si le serveur est arrêté, mais dans ce cas, il n’y a pas de redémarrage. Vous pouvez supprimer l’invite à l’aide de l’option `--ignore-prompt`, mais cela ne modifiera pas le comportement de redémarrage. Si les modifications ne nécessitent pas de redémarrage, les modifications sont appliquées sans invite. Pour plus d’informations, consultez [tsm pending-changes apply](https://help.tableau.com/current/server/fr-ca/cli_pending-changes.htm#pending-changes-apply).