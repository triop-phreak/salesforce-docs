---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4f5b4ba003ff447b9bb7f942dc7185909879dc8d55fde59dc7bb47747bb28527
title: Configurer les composants Web Lightning Tableau et l’authentification unique (SSO) avec l’authentification par jeton
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/lwc_seamless_auth.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/lwc_seamless_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8172e7060dfcce202896b9358b76ce1b84509c216c5a57dfda56a31768f0c057
description: Configure Tableau Lightning web components and SSO with token authentication.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Configurer les composants Web Lightning Tableau et l’authentification unique (SSO) avec l’authentification par jeton

Les composants Web Lightning (LWC) Tableau permettent aux clients Salesforce de faire glisser des vues Tableau et des métriques Tableau Pulse et de les déposer sur les pages Salesforce Lightning.

- Le composant pour les vues Tableau vous permet d’ajouter des vues intégrées depuis Tableau Cloud ou Tableau Server.
- Le composant Tableau Pulse vous permet d’ajouter des métriques Tableau Pulse intégrées depuis Tableau Cloud.

L’authentification transparente du composant Web Lightning Tableau vous permet d’afficher le contenu Tableau à l’aide de jetons approuvés d’applications connectées sans vous connecter. L’authentification transparente est facultative pour un composant Web Lightning pour les vues Tableau et requise pour un composant Web Lightning Tableau Pulse.

> [!IMPORTANT]
> 
>  :  
> • Les applications [Console Salesforce](https://help.salesforce.com/s/articleView?id=sf.console2_about.htm&type=5) ne prennent pas en charge l’utilisation des composants Web Lightning Tableau .  
> • Les pages d’enregistrement de cas ne prennent pas en charge l’utilisation des composants Web Lightning Tableau avec la messagerie Chatter.

## Ajouter une URL de confiance

Lorsque vous souhaitez ajouter une URL de vue Tableau ou Tableau Pulse à votre page Lightning, vous devez le faire en tant qu’URL de confiance.

1. Depuis votre application Salesforce, sélectionnez la roue dentée dans le coin supérieur droit, puis sélectionnez Installation.
2. Dans le volet de navigation de gauche, entrez « URL de confiance » dans la barre de recherche Recherche rapide.
3. Sélectionnez la page de paramètres URL de confiance.
4. Sélectionnez Nouvelle URL de confiance.
5. Entrez les valeurs Nom de l’API et URL en suivant les instructions de la page Paramètres. **Remarque :** L’URL doit commencer par https://
6. Pour Contexte CSP, sélectionnez Tous.
7. Pour Directives CSP, cochez toutes les cases.
8. Sélectionnez Enregistrer.

## Activer l’authentification transparente pour les composants Web Lightning Tableau

Les composants Web Lightning pour les vues Tableau et Tableau Pulse sont disponibles dans Lightning App Builder sans nécessiter aucune configuration. Par contre, le composant Web Lightning Tableau Pulse a besoin d’une authentification par jeton pour fonctionner.

### Configurer les paramètres Salesforce

Les étapes suivantes ne doivent être effectuées qu’une seule fois par un administrateur Salesforce :

1. Depuis votre application Salesforce, sélectionnez la roue dentée dans le coin supérieur droit, puis sélectionnez Installation.
2. Dans le volet de navigation de gauche, entrez « Tableau » dans la barre de recherche Recherche rapide.
3. Sélectionnez la page de paramètres Intégration de Tableau.
4. Cochez la case Activer l’authentification unique basée sur un jeton.
    
    **Remarque** : cette case doit être cochée pour que vous puissiez configurer le composant Web Lightning Tableau Pulse. Dans le cas d’un composant Web Lightning pour les vues Tableau, vous pouvez choisir de ne pas configurer l’authentification par jeton et, au lieu de cela, vous connecter manuellement lors du chargement du composant.  
      
    Pour utiliser un composant Web Lightning pour les vues Tableau sur mobile, vous devez activer l’authentification basée sur les jetons et configurer une authentification transparente.
5. Dans Sélectionner le champ Identité de l’utilisateur Tableau, définissez un champ utilisateur au niveau de l’organisation pour authentifier l’utilisateur dans Tableau. Vous devez sélectionner le champ d’utilisateur Salesforce qui correspond au nom d’utilisateur Tableau. La liste déroulante affiche la valeur du champ pour l’utilisateur actuel, ou une valeur null si aucune valeur n’est définie. Si aucun des champs d’utilisateur ne correspond au nom d’utilisateur Tableau, sélectionnez un champ vide (par exemple, ID de fédération ou un champ personnalisé). Ensuite, remplissez le champ vide avec le nom d’utilisateur Tableau de vos utilisateurs.
    
    **Remarque** : le paramètre du champ Identité de l’utilisateur Tableau s’applique à tous les utilisateurs et n’a pas besoin d’être défini individuellement.
6. Enregistrez vos modifications.
7. Si vous êtes l’administrateur de Tableau, gardez l’onglet des paramètres Salesforce Intégration de Tableau ouvert pendant que vous configurez les paramètres Tableau dans la section suivante. Si vous n’êtes pas l’administrateur, partagez l’URL du problème et l’URI JWKS avec votre administrateur Tableau.

> [!TIP]
> 
> **Conseil**  : le paramètre du champ Identité de l’utilisateur Tableau s’applique à tous les utilisateurs et n’a pas besoin d’être défini individuellement.

### Configurer les paramètres Tableau

Dans un onglet, ouvrez la page des paramètres d’intégration de Tableau dans votre org Salesforce. Dans un autre onglet, accédez à votre site Tableau et suivez ces instructions pour configurer l’application connectée.

Pour Tableau Server, suivez ces étapes :

1. En tant qu’administrateur Tableau Server, connectez-vous à l’interface Web Tableau Services Manager (TSM).
2. Accédez à Identité de l’utilisateur et accès, puis sélectionnez l’onglet Serveur d’autorisations.
3. Cochez la case Activer l’accès OAuth pour le contenu intégré.
4. Entrez les paramètres URL du problème et URI JWKS, que vous trouverez dans la page des paramètres d’intégration de Tableau de l’org Salesforce. Utilisez le bouton Copier dans cette même page pour copier la valeur de l’URL de l’émetteur, puis collez-la dans l’interface Web TSM. Répétez ce processus pour la valeur URI JWKS.

**Remarque** : le champ URI JWKS est marqué comme facultatif dans l’interface Web TSM, mais cette valeur est requise pour utiliser l’authentification transparente avec le composant Web Lightning Tableau. Tableau Server doit pouvoir atteindre l’URI JWKS pour que l’authentification transparente réussisse.

6. Sélectionnez Enregistrer les modifications en attente.
7. Sélectionnez Modifications en attente en haut à droite de la page, puis Appliquer les modifications et redémarrer pour arrêter et redémarrer Tableau Server.

Pour plus d’informations, consultez [Enregistrer votre EAS avec Tableau Server](https://help.tableau.com/current/server/fr-fr/connected_apps_eas.htm#step-2-register-your-eas-with--tableau-server).

Pour Tableau Cloud, suivez ces étapes :

1. Ouvrez la page Paramètres de Tableau, puis choisissez l’onglet Applications connectées.
2. Dans la liste déroulante Nouvelle application connectée, sélectionnez OAuth 2.0 Trust.
3. Dans la boîte de dialogue Créer une application connectée, entrez les paramètres URL du problème et URI JWKS, que vous trouverez dans la page des paramètres d’intégration de Tableau de l’org Salesforce. Utilisez le bouton Copier dans la page des paramètres de l’org Salesforce pour copier la valeur de l’URL de l’émetteur, puis collez-la dans la page des paramètres de Tableau. Répétez ce processus pour la valeur URI JWKS.

> [!IMPORTANT]
> 
> **Important :** la boîte de dialogue Créer une application connectée indique que le champ URI JWKS est facultatif, mais cette valeur est requise pour utiliser l’authentification transparente avec le composant Web Lightning Tableau.

5. Cochez la case Activer l’application connectée.
6. Sélectionnez Créer.

**Remarque :** l’application connectée s’appelle Serveur d’autorisation externe.

Pour plus d’informations, consultez [Enregistrer votre EAS avec Tableau Cloud](https://help.tableau.com/current/online/fr-fr/connected_apps_eas.htm?_gl=1*1rfpjn7*_ga*NDAxMzE5Mi4xNjg5ODczMzE5*_ga_8YLN0SNXVS*TmVlZHMgR1RNIENvbmZpZ3VyYXRpb24uMi4xLjE2ODk4ODkwMDAuMC4wLjA.#step-2-register-your-eas-with--tableau-cloud).

Si vous souhaitez créer un mappage d’hôtes pour ce site, laissez l’onglet Applications connectées ouvert. Vous pouvez utiliser l’URL de cette page et le bouton Copier l’ID du site pour remplir les champs de mappage d’hôtes dans la section suivante.

## Autoriser la capture des attributs utilisateur (Tableau Cloud uniquement)

Pour tirer parti des [fonctions d’attributs utilisateur](https://help.tableau.com/current/online/fr-fr/lwc_uaf.htm) avec les composants Web Lightning Tableau, vous devez activer l’accès dans les workflows d’authentification.

1. Ouvrez la page Paramètres de Tableau, puis choisissez l’onglet Authentification.
2. Accédez à la section Contrôler l’accès des utilisateurs dans les workflows d’authentification.
3. Cochez la case Activer la capture des attributs utilisateur dans les workflows d’authentification.

## Configurer ou modifier le mappage d’hôtes

Lors de la configuration du composant Web Lightning pour Tableau, il est important de comprendre le fonctionnement du mappage d’hôte et des ID de site, ainsi que la manière dont les options d’authentification affectent la configuration.

Le mappage d’hôte est facultatif, mais constitue une fonctionnalité utile pour les nouveaux utilisateurs, car elle permet aux utilisateurs d’éviter la saisie d’un ID de site dans le volet du composant. En résumé, cette option mappe un site Tableau spécifique à son ID de site correspondant. Ainsi, lorsqu’un utilisateur intègre une vue à partir d’un site avec un mappage d’hôte existant, il n’a pas besoin d’entrer manuellement l’ID de site. Lorsque le mappage d’hôte et un ID de site sont tous deux spécifiés, le mappage d’hôte est prioritaire.

Pour l’authentification :

- **L’authentification à l’échelle du serveur Tableau** ne doit pas ajouter automatiquement un ID de site.
- **L’authentification à l’échelle du site Tableau** doit ajouter un ID de site pour garantir un accès approprié.

Suivez ces étapes pour créer ou modifier un mappage d’hôtes.

### Créer un nouveau mappage d’hôtes

1. Depuis votre application Salesforce, sélectionnez la roue dentée dans le coin supérieur droit, puis sélectionnez Installation.
2. Dans le volet de navigation de gauche, entrez « Tableau » dans la barre de recherche Recherche rapide.
3. Sélectionnez la page de paramètres Intégration de Tableau.
4. Dans la section Mappage des hôtes Tableau, sélectionnez Créer nouveau.
5. Remplissez les détails du mappage d’hôtes :
    
    1. **URL du site Tableau** : saisissez une URL pour le site Tableau que vous souhaitez mapper. L’URL doit contenir le nom du site, sauf s’il s’agit d’une installation sur site utilisant le site par défaut.
        
        Les URL du site Tableau peuvent ressembler à l’une des URL suivantes :
        
        - `https://<CloudPOD>.online.tableau.com/#/site/SITENAME/`
        - `https://<CloudPOD>.online.tableau.com/#/site/SITENAME/Home`
        - `https://<CloudPOD>.online.tableau.com/#/site/SITESAML/connectedApplications`
    2. **ID du site Tableau** : saisissez l’ID du site Tableau que vous souhaitez mapper. Vous pouvez utiliser le bouton Copier l’ID du site dans la page des paramètres de l’application connectée ou dans la boîte de dialogue Partager.
    3. **Type d’hôte du site Tableau** : sélectionnez Tableau Cloud, Tableau Server (EAS au niveau du site) ou Tableau Server (EAS à l’échelle du serveur).
    
    **Remarque** : si vous souhaitez créer un mappage d’hôtes pour ce site, laissez l’onglet Applications connectées ouvert. Vous pouvez utiliser l’URL de cette page et le bouton Copier l’ID du site pour remplir les champs de mappage d’hôtes dans la section suivante.
6. Sélectionnez Enregistrer. Sinon, si vous souhaitez revenir à la page des paramètres d’intégration de Tableau sans enregistrer, sélectionnez Annuler.

### Modifier un mappage d’hôtes

**Remarque** : si vous avez enregistré des mappages d’hôtes antérieurs à la version 254.10, vous devez mettre à jour le type d’hôte Tableau. Pour plus d’informations et pour des instructions de correction, consultez [Mettre à jour le type d’hôte pour les mappages d’hôtes Tableau enregistrés](#Update).

Vous pouvez mettre à jour l’ID de site et le type d’hôte pour un mappage existant. Si vous devez modifier l’URL du site, supprimez le mappage existant, puis créez-en un nouveau avec l’URL correcte.

1. Dans la page des paramètres d’intégration de Tableau dans l’application Salesforce, sélectionnez Modifier en regard d’un mappage d’hôtes existant.
2. Modifiez les champs ID de site Tableau ou Type d’hôte du site Tableau selon vos besoins.
3. Sélectionnez Enregistrer. Sinon, si vous souhaitez revenir à la page des paramètres d’intégration de Tableau sans enregistrer, sélectionnez Annuler.

## Créer des définitions de revendications d’attributs utilisateur

Les fonctions d’attribut utilisateur (UAF) avec vos composants Web Lightning (LWC) pour les vues Tableau et Pulse sont utiles pour faire apparaître des données spécifiques en fonction des attributs de l’utilisateur qui consulte une visualisation. Pour plus d’informations, consultez [Utiliser les fonctions d’attributs utilisateur (UAF) avec les composants Web Lightning Tableau](https://help.tableau.com/current/online/fr-fr/lwc_uaf.htm).

## Ajouter des composants Web Lightning Tableau à une page Lightning à l’aide du Générateur d’application Lightning

Les composants Web Lightning Tableau sont disponibles uniquement dans les pages Application, Accueil et Enregistrement de Lightning. Pour plus d’informations sur les types de pages de Lightning et l’utilisation du Générateur d’application Lightning, consultez l’article consacré au Générateur d’application Lightning dans l’aide de Salesforce.

**Remarque :** les pages d’enregistrement de cas ne prennent pas en charge l’utilisation des composants Web Lightning Tableau avec la messagerie Chatter.

Pour ajouter un composant Web Lightning pour les vues Tableau ou Tableau Pulse à une page Lightning existante, procédez comme suit :

1. Accédez à la page Lightning que vous souhaitez modifier.
2. Sélectionnez l’icône de roue dentée en haut à droite.
3. Sélectionnez Modifier la page.
4. Passez à la section **Ajouter un composant Web Lightning Tableau à une page Lightning** ci-dessous.

Pour ajouter un composant Web Lightning pour les vues Tableau ou Tableau Pulse à une nouvelle page Lightning, procédez comme suit :

1. Depuis votre application Salesforce, sélectionnez la roue dentée dans le coin supérieur droit, puis sélectionnez Installation.
2. Dans le panneau de navigation gauche, entrez « Générateur d’application Lightning » dans la barre de recherche Recherche rapide.
3. Sélectionnez la page d’installation Générateur d’application Lightning.
4. Sélectionnez Nouveau.
5. Sélectionnez le type de page que vous souhaitez créer. Les composants Web Lightning Tableau sont disponibles dans les pages Application, Accueil et Enregistrement.
6. Sélectionnez Suivant.
7. Entrez un nom et sélectionnez une mise en page pour la nouvelle page, puis sélectionnez Terminé.

### Ajouter un composant Web Lightning Tableau à une page Lightning

1. Dans la liste Composants sur le côté gauche de la page, faites glisser le composant pour les vues Tableau ou Tableau Pulse et déposez-le sur la page.
2. Configurer le composant Web Lightning :
    - [Configurer un composant Web Lightning pour les vues Tableau](https://help.tableau.com/current/online/fr-fr/lwc_tableau_view.htm)
    - [Configurer un composant Web Lightning Tableau Pulse](https://help.tableau.com/current/online/fr-fr/lwc_tableau_pulse.htm)

### Enregistrer et activer la page

1. Lorsque vous avez fini d’ajouter et de configurer un composant Web Lightning pour les vues Tableau ou Tableau Pulse, sélectionnez Enregistrer.
2. Si vous avez créé une nouvelle page, vous êtes invité à l’activer pour qu’elle soit visible par les utilisateurs. Sélectionnez Activer.
3. Dans l’onglet Paramètres des pages de la page Activation, saisissez un nom, choisissez une icône et sélectionnez votre préférence de visibilité.
4. (Facultatif) Dans l’onglet Lightning Experience de la page Activation, vous pouvez ajouter la page à diverses applications Lightning Experience.
5. (Facultatif) : Dans l’onglet Navigation mobile de la page Activation, vous pouvez ajouter la page au menu de navigation mobile.
6. Sélectionnez Enregistrer.

## Composant Tableau Lightning Web composable

Le composant Web Tableau Lightning est désormais composable, ce qui lui permet d’être intégré dans des composants Web Lightning personnalisés et des mises en page plus flexibles.

Les développeurs peuvent ainsi intégrer des visualisations Tableau dans le cadre d’expériences plus vastes et personnalisées dans Salesforce, plutôt que d’être limités à un placement autonome sur une page. Le composant peut être utilisé dans d’autres composants Web Lightning et faire l’objet d’un rendu dynamique en fonction de la logique de l’application.

Lorsque vous utilisez le composant Web Lightning pour Tableau dans un contexte composable, assurez-vous que toutes les configurations requises pour une authentification transparente sont toujours en place, y compris :

- Configuration de l’application connectée
- URL de confiance
- Paramètres d’authentification JWT
- Mappage d’hôte et configuration de la fonction d’attribut utilisateur (UAF)

L’utilisation composable suit les mêmes modèles d’authentification et d’accès aux données que l’utilisation standard.

## Intégrer plusieurs vues Tableau

Vous pouvez intégrer plusieurs vues Tableau sur une page Salesforce Lightning à condition que toutes les vues proviennent du même site. Tableau ne prend en charge qu’une seule session, et cette session est spécifique au site. La session accordée la plus récemment effacera la précédente.

Pour intégrer des vues Tableau de plusieurs sites, vous devez créer une page Lightning distincte, spécifique au site.

## Authentification unique de composant Web Lightning Tableau pour les utilisateurs mobiles

**Remarque :** les composants Web Lightning pour les vues Tableau et Tableau Pulse sont disponibles sur iOS 17.2.1 et versions ultérieures.

Tenez compte des meilleures pratiques suivantes afin d’éviter les problèmes pour les utilisateurs mobiles :

- Type de page Lightning : les utilisateurs mobiles peuvent accéder aux pages d’application et aux pages d’enregistrements, mais pas aux pages d’accueil.  
    
    **Remarque :** les pages d’enregistrements doivent être associées à un type d’enregistrement spécifique.
- Si vous utilisez la même page pour les utilisateurs de bureau et mobiles, sélectionnez Activation pour vérifier que la page Lightning est définie comme valeur par défaut de l’organisation, à la fois pour les facteurs de forme Ordinateur de bureau et Téléphone.
- Envisagez de créer des pages Lightning distinctes pour ordinateur de bureau et mobile afin d’offrir une expérience visuelle personnalisée. La hauteur du composant Vue Tableau est fixe et ne s’ajustera pas dynamiquement aux différentes tailles d’écran.
- Pour ajouter une barre de défilement à une vue, sélectionnez Afficher la barre d’outils dans le volet Propriétés du composant Vue Tableau.
- Pour le type Page d’application, sélectionnez Activation, puis sélectionnez l’onglet Expérience Lightning. Ajoutez votre page à la liste LightningBolt pour la rendre plus facile à trouver sur un mobile.
- Sur un mobile, iOS bloque le trafic intersite par défaut. Ouvrez les paramètres de votre mobile, sélectionnez Paramètres Salesforce, puis activez Autoriser le suivi intersite. Pour plus d’informations, consultez [Activation du suivi intersite](https://help.salesforce.com/s/articleView?id=sf.branded_apps_cross_site_tracking.htm&type=5).

## Résolution des problèmes SSO avec authentification par jeton dans les composants Web Lightning Tableau

### Mettre à jour le type d’hôte pour les mappages d’hôtes Tableau enregistrés

Si vous avez enregistré des mappages d’hôtes antérieurs à la version 254.10, vous devez mettre à jour le type d’hôte Tableau.

1. Dans la page Intégration de Tableau des paramètres, vérifiez que vos mappages d’hôtes enregistrés présentent l’un des types d’hôtes Tableau suivants : Tableau Cloud, Tableau Server (EAS à l’échelle du serveur) ou Tableau Server (EAS au niveau du site).
2. Si le mappage présente un autre type d’hôte Tableau (par exemple, TABLEAU\_CLOUD ou TABLEAU\_SERVER), sélectionnez Modifier pour modifier le mappage d’hôtes.
3. Dans la page de modification du mappage d’hôtes Tableau, sélectionnez le paramètre approprié dans la liste déroulante des types d’hôtes de site Tableau, puis sélectionnez Enregistrer.
4. Répétez les étapes 1 à 3 pour tous les mappages enregistrés, selon les besoins.

### Vérifier la configuration Salesforce et Tableau

1. Vérifiez que les valeurs URL de l’émetteur et URI JWKS correspondent à la fois dans les paramètres Salesforce et Tableau et que l’URI JWKS se termine par id/keys.
    
    - Pour Tableau Cloud, ouvrez la page d’intégration de Tableau des paramètres Salesforce dans un onglet. Dans un autre onglet, ouvrez l’onglet Applications connectées des paramètres de Tableau. Dans l’onglet Applications connectées, sélectionnez Serveur d’autorisation externe, puis sélectionnez Modifier. Vérifiez que les valeurs URL de l’émetteur et URI JWKS correspondent et que l’URI JWKS se termine par id/keys.
    - Pour Tableau Server, ouvrez la page d’intégration de Tableau des paramètres Salesforce dans un onglet. Ensuite, connectez-vous à l’interface Web de Tableau Services Manager (TSM), accédez à Identité de l’utilisateur et accès, puis ouvrez l’onglet Serveur d’autorisations.
2. Vérifier le mappage d’hôtes : si vous avez enregistré un mappage d’hôtes, vérifiez que l’ID de site et le type d’hôte sont corrects.

### Vérifier le jeton JWT

Dans l’éditeur de propriétés du composant Web Lightning pour les vues Tableau, sélectionnez le Mode débogage pour vérifier que le jeton JWT fonctionne comme prévu.

1. Ouvrez les journaux de la console et copiez le jeton.
2. Allez au site Web [jwt.io](https://jwt.io/) et collez le jeton dans le champ Encoded.
3. Vérifiez les éléments suivants :

- L’objet (« sub ») correspond au nom d’utilisateur Tableau.
- Pour Tableau Cloud et Tableau Server (EAS au niveau du site), l’audience (« aud ») est « tableau: {site ID} ».  
    Pour Tableau Server (EAS à l’échelle du serveur), l’audience (« aud ») est « tableau ».
- La portée (« scp ») inclut à la fois « tableau:views:embed » et « tableau:insights:embed ».
- Le serveur EAS émetteur (« iss ») est précis.

### Vérifier l’activation de la page

Parfois, un utilisateur crée une page Lightning, mais celle-ci n’a pas été activée ou attribuée où que ce soit, si bien que les utilisateurs ne peuvent pas la trouver. Sélectionnez Activation pour vérifier que la page Lightning est définie comme valeur par défaut de l’org pour les facteurs de forme prévus.

> [!TIP]
> 
> **Conseil :** lors du débogage, il est utile de glisser-déposer un composant Rich Text sur votre page. Ajoutez une brève description du type de page et de l’URL de vue que vous essayez d’intégrer. Vous êtes ainsi certains que la page consultée par l’utilisateur final est la page que l’administrateur est en train de modifier.

### Vérifier que le composant Web Lightning pour les vues Tableau fonctionne sans l’authentification transparente (LWC pour les vues Tableau uniquement)

1. Dans le volet Vue Tableau de votre page Lightning, désélectionnez la case Activer l’authentification unique, puis enregistrez les modifications.
2. Pour Tableau Server, vérifiez que le champ ID de site est vide.
3. Si vous êtes connecté à Tableau dans un autre onglet, déconnectez-vous. Assurez-vous que la navigation vers l’URL d’affichage vous redirige vers la page de connexion à Tableau. Ne vous connectez pas.
4. Accédez à la page Lightning. Le composant Web Lightning pour les vues Tableau doit afficher un bouton Connexion à Tableau.
5. Sélectionnez Connexion à Tableau, puis saisissez vos informations d’identification Tableau pour vous connecter.  
    **Remarque :** si la vue ne se charge pas, cela signale un problème plus large au-delà de l’authentification transparente.

### Erreur : la version du composant Web Lightning n’est plus prise en charge (LWC pour les vues Tableau uniquement)

Pour résoudre ce problème, procédez comme suit :

1. Dans la liste des composants, recherchez « Tableau » et faites glisser un nouveau composant Vue Tableau sur la page.
2. Copiez toutes les propriétés du volet Vue Tableau de l’ancien composant vers le nouveau composant.
3. Sélectionnez l’icône de suppression sur l’ancien composant.

### Erreur : si vous souhaitez activer le composant Web Lightning Tableau Pulse, veuillez contacter votre administrateur Salesforce pour configurer l’authentification transparente pour Tableau (composant Web Lightning Tableau Pulse uniquement)

Pour résoudre cette erreur, suivez les étapes de cette page pour **activer l’authentification transparente pour les composants Web Lightning Tableau**.

## Consultez également

[Résoudre les problèmes des applications connectées](https://help.tableau.com/current/online/fr-fr/connected_apps_troubleshoot.htm#)

[Enregistrer EAS pour activer l’authentification unique pour le contenu intégré](https://help.tableau.com/current/server/fr-fr/connected_apps_eas.htm)