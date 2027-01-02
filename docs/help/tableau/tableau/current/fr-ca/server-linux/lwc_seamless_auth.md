---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 02d923ae8a1f6f595a04b22c12641576f4fadafdff647247a6cc8fcb66dcc184
title: Configurer les composants Web Lightning pour Tableau et l’authentification unique (SSO) avec l’authentification par jeton
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/lwc_seamless_auth.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/lwc_seamless_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 654fab4f79f067a257fee564ae1f3eff6f6544e1a034cc5bfc64266570e3f5d9
description: Configure Tableau Lightning web components and SSO with token authentication.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Configurer les composants Web Lightning pour Tableau et l’authentification unique (SSO) avec l’authentification par jeton

Les composants Web Lightning (LWC) pour Tableau permettent aux clients Salesforce de faire glisser et déposer des vues Tableau et des métriques Tableau Pulse sur les pages Lightning dans Salesforce.

- Le composant pour les vues Tableau vous permet d’ajouter des vues intégrées à partir de Tableau Cloud ou Tableau Server.
- Le composant Tableau Pulse vous permet d’ajouter des métriques Tableau Pulse intégrées à partir de Tableau Cloud.

L’authentification transparente du composant Web Lightning pour Tableau vous permet de visualiser le contenu Tableau à l’aide des jetons de confiance de l’application connectée sans avoir à vous connecter. L’authentification transparente est facultative pour le composant Web Lightning pour les vues Tableau et obligatoire pour le composant Web Lightning pour Tableau Pulse.

> [!IMPORTANT]
> 
>  :  
> • Les applications [Salesforce Console](https://help.salesforce.com/s/articleView?id=sf.console2_about.htm&type=5) ne prennent pas en charge l’utilisation des composants Web Lightning pour Tableau.  
> • Les pages d’enregistrement des cas ne prennent pas en charge l’utilisation des composants Web Lightning pour Tableau avec les courriels Chatter.

## Ajouter une URL de confiance

Ajoutez la vue Tableau ou l’URL Pulse que vous souhaitez ajouter à votre page Lightning en tant qu’URL de confiance.

1. Depuis votre application Salesforce, sélectionnez l’icône en forme d’engrenage dans le coin supérieur droit, puis sélectionnez Installation.
2. Dans le volet de navigation de gauche, entrez « URL de confiance » dans la barre de recherche Recherche rapide.
3. Sélectionnez la page des paramètres URL de confiance.
4. Sélectionnez Nouvelle URL de confiance.
5. Entrez un Nom d’API et une URL en suivant les instructions sur la page des paramètres. **Remarque** : L’URL doit commencer par https://
6. Pour Contexte CSP, sélectionnez Tous.
7. Pour Directives CSP, cochez toutes les cases.
8. Sélectionnez Enregistrer.

## Activer l’authentification transparente pour les composants Web Lightning pour Tableau

Les composants Web Lightning pour les vues Tableau et pour Tableau Pulse sont disponibles dans le générateur d’application Lightning sans aucune configuration. Cependant, le composant Web Lightning pour Tableau Pulse nécessite une authentification par jeton pour fonctionner.

### Configurer les paramètres Salesforce

Les étapes suivantes ne doivent être effectuées qu’une seule fois par un administrateur Salesforce :

1. Depuis votre application Salesforce, sélectionnez l’icône en forme d’engrenage dans le coin supérieur droit, puis sélectionnez Installation.
2. Dans le volet de navigation de gauche, entrez « Tableau » dans la barre de recherche Recherche rapide.
3. Sélectionnez la page des paramètres Intégration de Tableau .
4. Cochez la case pour Activer l’authentification unique basée sur un jeton.
    
    **Remarque** : Cette case doit être cochée pour configurer le composant Web Lightning pour Tableau Pulse. Pour le composant Web Lightning pour les vues Tableau, vous pouvez choisir de ne pas configurer l’authentification par jeton et de vous connecter manuellement lors du chargement du composant.  
      
    Pour utiliser le composant Web Lightning pour les vues Tableau sur Tableau Mobile, vous devez activer l’authentification par jeton et configurer l’authentification transparente.
5. Pour le champ Sélectionner l’identité de l’utilisateur Tableau, définissez un champ utilisateur au niveau de l’entreprise afin d’authentifier l’utilisateur dans Tableau. Vous devez sélectionner le champ utilisateur Salesforce qui correspond au nom d’utilisateur Tableau. La liste déroulante affiche la valeur du champ pour l’utilisateur actuel, ou une valeur nulle si aucune valeur n’est définie. Si aucun des champs utilisateur ne correspond au nom d’utilisateur Tableau, sélectionnez un champ vide (par exemple, ID de fédération ou un champ personnalisé). Ensuite, remplissez le nom d’utilisateur Tableau de vos utilisateurs dans le champ vide.
    
    **Remarque** : La configuration du champ Identité de l’utilisateur Tableau s’applique à tous les utilisateurs et n’a pas besoin d’être définie individuellement.
6. Enregistrez vos modifications.
7. Si vous êtes l’administrateur Tableau, gardez l’onglet Intégration de Tableau des paramètres Salesforce ouvert pendant que vous configurez les paramètres Tableau dans la section suivante. Si vous n’êtes pas l’administrateur, partagez l’URL de l’émetteur et l’URI JWKS avec votre administrateur Tableau.

> [!TIP]
> 
> **Conseil** : La configuration du champ Identité de l’utilisateur Tableau s’applique à tous les utilisateurs et n’a pas besoin d’être définie individuellement.

### Configurer les paramètres Tableau

Dans un onglet, accédez à la page des paramètres Intégration de Tableau de votre entreprise Salesforce. Dans un autre onglet, accédez à votre site Tableau et suivez les instructions ci-après pour configurer l’application connectée.

Pour Tableau Server, suivez les étapes ci-après :

1. Connectez-vous à l’interface Web de Tableau Services Manager (TSM) en tant qu’administrateur Tableau Server.
2. Accédez à Identité de l’utilisateur et accès, puis sélectionnez l’onglet Serveur d’autorisation.
3. Cochez la case Activer l’accès OAuth pour le contenu intégré.
4. Entrez l’URL de l’émetteur et l’URI JWKS, disponibles sur la page des paramètres Intégration de Tableau de l’entreprise Salesforce. Utilisez le bouton Copier de la page des paramètres de l’entreprise Salesforce pour copier la valeur de l’URL de l’émetteur, puis collez-la dans l’interface Web de TSM. Répétez ce processus pour la valeur URI JWKS.

**Remarque** : Le champ URI JWKS est indiqué comme facultatif dans l’interface Web de TSM, mais cette valeur est requise dans le cadre de l’authentification transparente LWC de Tableau. Tableau Server doit pouvoir atteindre l’URI JWKS pour le bon déroulement de l’authentification transparente.

6. Sélectionnez Enregistrer les modifications en attente.
7. Dans le coin supérieur droit de la page, sélectionnez Modifications en attente, puis sélectionnez Appliquer les modifications et redémarrer pour arrêter et redémarrer Tableau Server.

Pour plus d’information, consultez [Enregistrer votre EAS auprès de Tableau Server](https://help.tableau.com/current/server/fr-ca/connected_apps_eas.htm#step-2-register-your-eas-with--tableau-server).

Pour Tableau Cloud, suivez les étapes ci-après :

1. Ouvrez la page Paramètres de Tableau, puis choisissez l’onglet Applications connectées.
2. Dans la liste déroulante Nouvelle application connectée, sélectionnez Authentification Oauth 2.0.
3. Dans la boîte de dialogue Créer une application connectée, entrez l’URL de l’émetteur et l’URI JWKS, disponibles sur la page des paramètres Intégration des vues Tableau de l’entreprise Salesforce. Utilisez le bouton Copier de la page des paramètres de l’entreprise Salesforce pour copier la valeur de l’URL de l’émetteur, puis collez-la dans la page des paramètres de Tableau. Répétez ce processus pour la valeur URI JWKS.

> [!IMPORTANT]
> 
> **Important :** La boîte de dialogue Créer une application connectée indique que le champ URI JWKS est facultatif, mais cette valeur est requise dans le cadre de l’authentification transparente LWC de Tableau.

5. Cochez la case Activer l’application connectée.
6. Sélectionnez Créer.

**Remarque :** L’application connectée est désignée Serveur d’autorisation externe.

Pour plus d’information, consultez [Enregistrer votre EAS auprès de Tableau Cloud](https://help.tableau.com/current/online/fr-ca/connected_apps_eas.htm?_gl=1*1rfpjn7*_ga*NDAxMzE5Mi4xNjg5ODczMzE5*_ga_8YLN0SNXVS*TmVlZHMgR1RNIENvbmZpZ3VyYXRpb24uMi4xLjE2ODk4ODkwMDAuMC4wLjA.#step-2-register-your-eas-with--tableau-cloud).

Si vous souhaitez créer un mappage d’hôte pour ce site, ne fermez pas l’onglet Applications connectées. Vous pouvez utiliser l’URL de cette page et le bouton Copier l’ID de site pour remplir les champs de mappage d’hôte dans la section suivante.

## Autoriser la capture des attributs utilisateur (Tableau Cloud uniquement)

Pour optimiser les [fonctions d’attributs utilisateur](https://help.tableau.com/current/online/fr-ca/lwc_uaf.htm) avec les composants Web Lightning pour Tableau, vous devez activer l’accès dans les flux de travail d’authentification.

1. Ouvrez la page Paramètres de Tableau, puis choisissez l’onglet Authentification.
2. Accédez à la section Contrôler l’accès des utilisateurs dans les flux de travail d’authentification.
3. Cochez la case pour Activer la capture des attributs utilisateur dans les flux de travail d’authentification.

## Configurer ou modifier le mappage d’hôte

Lors de la configuration du composant Web Lightning pour Tableau, il est important de comprendre comment fonctionnent le mappage d’hôte et les identifiants de site, ainsi que l’impact des options d’authentification sur la configuration.

Le mappage d’hôte est facultatif, mais constitue une fonctionnalité utile pour les nouveaux utilisateurs, car elle leur évite de saisir un identifiant de site dans le panneau du composant. En substance, cette fonction mappe un site Tableau spécifique à son identifiant de site correspondant. Ainsi, lorsqu’un utilisateur intègre une vue à partir d’un site avec un mappage d’hôte existant, il n’a pas besoin d’entrer manuellement l’identifiant de site. Lorsque le mappage d’hôte et un identifiant de site sont spécifiés, le mappage d’hôte prime.

Pour l’authentification :

- **L’authentification à l’échelle du serveur Tableau** ne devrait pas ajouter automatiquement un identifiant de site.
- **L’authentification à l’échelle du site Tableau** devrait ajouter un identifiant de site pour garantir un accès approprié.

Suivez ces étapes pour créer ou modifier un mappage d’hôte.

### Créer un nouveau mappage d’hôte

1. Depuis votre application Salesforce, sélectionnez l’icône en forme d’engrenage dans le coin supérieur droit, puis sélectionnez Installation.
2. Dans le volet de navigation de gauche, entrez « Tableau » dans la barre de recherche Recherche rapide.
3. Sélectionnez la page des paramètres Intégration de Tableau .
4. Dans la section Mappage d’hôte Tableau, sélectionnez Créer un nouveau.
5. Remplissez les détails du mappage d’hôte :
    
    1. **URL de site Tableau** : entrez une URL pour le site Tableau que vous souhaitez mapper. L’URL doit contenir le nom de site, sauf s’il s’agit d’une installation sur site utilisant le site par défaut.
        
        Les URL de sites Tableau doivent avoir l’un des formats suivants :
        
        - `https://<CloudPOD>.online.tableau.com/#/site/SITENAME/`
        - `https://<CloudPOD>.online.tableau.com/#/site/SITENAME/Home`
        - `https://<CloudPOD>.online.tableau.com/#/site/SITESAML/connectedApplications`
    2. **ID de site Tableau** : entrez un identifiant de site pour le site Tableau que vous souhaitez mapper. Vous pouvez utiliser le bouton Copier l’ID de site sur la page des paramètres Applications connectées ou sur la boîte de dialogue Partager.
    3. **Type d’hôte du site Tableau** : sélectionnez Tableau Cloud, Tableau Server (EAS au niveau du site) ou Tableau Server (EAS à l’échelle du serveur).
    
    **Remarque** : Si vous souhaitez créer un mappage d’hôte pour ce site, ne fermez pas l’onglet Applications connectées. Vous pouvez utiliser l’URL de cette page et le bouton Copier l’ID de site pour remplir les champs de mappage d’hôte dans la section suivante.
6. Sélectionnez Enregistrer. Pour revenir à la page des paramètres Intégration de Tableau sans enregistrer, sélectionnez Annuler.

### Modifier un mappage d’hôte

**Remarque** : Si vous avez enregistré des mappages d’hôtes antérieurs à la version 254.10, vous devez mettre à jour le type d’hôte Tableau. Pour plus d’informations et pour les instructions de correction, consultez [Mettre à jour le type d’hôte pour les mappages d’hôtes Tableau enregistrés](#Update).

Vous pouvez mettre à jour l’ID de site et le type d’hôte pour un mappage existant. Si vous devez modifier l’URL du site, supprimez le mappage existant, puis créez-en un nouveau avec la bonne URL.

1. Dans la page des paramètres Intégration de Tableau de l’application Salesforce, sélectionnez Modifier à côté d’un mappage d’hôte existant.
2. Modifiez les champs ID de site Tableau ou Type d’hôte de site Tableau selon vos besoins.
3. Sélectionnez Enregistrer. Pour revenir à la page des paramètres Intégration de Tableau sans enregistrer, sélectionnez Annuler.

## Créer des définitions de revendications d’attributs utilisateur

Vous pouvez optimiser les fonctions d’attribut utilisateur (UAF) avec vos composants Web Lightning pour les vues Tableau et pour Tableau Pulse afin d’afficher les données spécifiques en fonction des attributs de l’utilisateur qui consulte une visualisation. Pour plus d’informations, consultez [Optimiser les fonctions d’attributs utilisateur (UAF) avec les composants Web Lightning pour Tableau](https://help.tableau.com/current/online/fr-ca/lwc_uaf.htm).

## Ajouter des composants Web Lightning pour Tableau à une page Lightning à l’aide du générateur d’application Lightning

Les composants Web Lightning pour Tableau sont accessibles uniquement sur les pages d’application, d’accueil et d’enregistrements Lightning. Pour en savoir plus sur les types de pages Lightning et l’utilisation du générateur d’applications Lightning, consultez la section Générateur d’applications Lightning dans l’aide de Salesforce.

**Remarque :** Les pages d’enregistrement des cas ne prennent pas en charge l’utilisation des composants Web Lightning pour Tableau avec les courriels Chatter.

Pour ajouter un composant Web Lightning pour les vues Tableau ou un composant Web Lightning pour Tableau Pulse à une page Lightning existante, procédez comme suit :

1. Accédez à la page Lightning que vous souhaitez modifier.
2. Sélectionnez l’icône en forme d’engrenage en haut à droite.
3. Sélectionnez la page Modifier.
4. Passez à la section **Ajouter un composant Web Lightning pour Tableau à une page Lightning** ci-dessous.

Pour ajouter un composant Web Lightning pour les vues Tableau ou un composant Web Lightning pour Tableau Pulse à une nouvelle page Lightning, procédez comme suit :

1. Depuis votre application Salesforce, sélectionnez l’icône en forme d’engrenage dans le coin supérieur droit, puis sélectionnez Installation.
2. Dans le volet de navigation de gauche, tapez « Générateur d’applications Lightning » dans la barre de recherche Recherche rapide.
3. Sélectionnez la page de configuration du Générateur d’applications Lightning.
4. Sélectionnez Nouveau.
5. Sélectionnez le type de page que vous souhaitez créer. Les composants Web Lightning pour Tableau sont accessibles sur les pages d’application, d’accueil et d’enregistrements.
6. Sélectionnez Suivant.
7. Entrez un nom et sélectionnez une disposition pour la nouvelle page, puis sélectionnez Terminé.

### Ajouter un composant Web Lightning pour Tableau à une page Lightning

1. Dans la liste Composants à gauche de la page, faites glisser et déposez le composant pour les vues Tableau ou pour Tableau Pulse sur la page.
2. Configurer le composant Web Lightning :
    - [Configurer un composant Web Lightning pour les vues Tableau](https://help.tableau.com/current/online/fr-ca/lwc_tableau_view.htm)
    - [Configurer un composant Web Lightning pour Tableau Pulse](https://help.tableau.com/current/online/fr-ca/lwc_tableau_pulse.htm)

### Enregistrer et activer la page

1. Après avoir ajouté et configuré un composant Web Lightning pour les vues Tableau ou pour Tableau Pulse, sélectionnez Enregistrer.
2. Si vous avez créé une nouvelle page, il vous sera demandé d’activer la page afin qu’elle soit visible par les utilisateurs. Sélectionnez Activer.
3. Sous l’onglet Paramètres de page de la page Activation, entrez un nom, choisissez une icône et sélectionnez votre préférence d’affichage.
4. (Facultatif) Sous l’onglet Lightning Experience de la page Activation, vous pouvez ajouter la page à diverses applications Lightning Experience.
5. (Facultatif) Sous l’onglet Navigation de Tableau Mobile de la page Activation, vous pouvez ajouter la page au menu de navigation de Tableau Mobile.
6. Sélectionnez Enregistrer.

## Composant Web Lightning modulable de Tableau

Le composant Web Lightning de Tableau est désormais modulable, ce qui permet de l’intégrer dans des composants Web Lightning personnalisés et des mises en page plus flexibles.

Cette fonctionnalité permet aux développeurs d’intégrer des visualisations Tableau à des expériences plus vastes et personnalisées dans Salesforce, au lieu de les cantonner à un emplacement isolé sur une page. Le composant peut être utilisé dans d’autres composants Web Lightning et rendu dynamiquement en fonction de la logique de l’application.

Lorsque vous utilisez le composant Web Lightning de Tableau dans un contexte modulable, vérifiez que toutes les configurations requises pour une authentification transparente sont toujours en place, notamment :

- Configuration des applications connectées
- URL de confiance
- Paramètres d’authentification du JWT
- Configuration du mappage d’hôte et de la fonction d’attribut utilisateur (UAF)

L’utilisation modulable suit les mêmes modèles d’authentification et d’accès aux données qu’une utilisation standard.

## Intégrer plusieurs vues Tableau

Vous pouvez intégrer plusieurs vues Tableau sur une page Salesforce Lightning, à condition que toutes les vues proviennent du même site. Tableau ne prend en charge qu’une seule session, et cette session est spécifique au site. La dernière session accordée efface la précédente.

Pour intégrer des vues Tableau provenant de plusieurs sites, vous devez créer une page Lightning distincte, spécifique à chaque site.

## Authentification unique des composants Web Lightning pour Tableau Mobile

**Remarque :** Les composants Web Lightning pour les vues Tableau et pour Tableau Pulse sont disponibles sur iOS 17.2.1.

Observez les bonnes pratiques ci-après afin d’éviter les problèmes pour les utilisateurs mobiles :

- Type de page Lightning : les utilisateurs mobiles peuvent accéder aux pages d’application et aux pages d’enregistrements, mais pas aux pages d’accueil.  
    
    **Remarque :** Les pages d’enregistrements doivent être associées à un type d’enregistrement spécifique.
- Si vous utilisez la même page pour les utilisateurs d’ordinateurs de bureau et de téléphones mobiles, sélectionnez Activation pour vérifier que la page Lightning est définie comme valeur par défaut de l’organisation pour les formats d’ordinateurs de bureau et de téléphones.
- Envisagez de créer des pages Lightning distinctes pour les ordinateurs de bureau et les téléphones portables afin d’offrir une expérience visuelle personnalisée. La hauteur du composant Vue Tableau est fixe et ne s’adapte pas dynamiquement aux différentes tailles d’écran.
- Pour ajouter une barre de défilement à une vue, sélectionnez Afficher la barre d’outils dans le volet Propriétés du composant Vue Tableau.
- Pour le type Page d’application, sélectionnez Activation, puis sélectionnez l’onglet Lightning Experience. Ajoutez votre page à la liste LightningBolt pour faciliter la recherche de la page sur téléphone mobile.
- Sur le téléphone mobile, iOS bloque le trafic inter-sites par défaut. Ouvrez les paramètres de votre téléphone mobile, sélectionnez Paramètres Salesforce, puis activez Autoriser le suivi inter-sites. Pour plus d’information, consultez [Activer le suivi inter-sites](https://help.salesforce.com/s/articleView?id=sf.branded_apps_cross_site_tracking.htm&type=5).

## Résolution des problèmes d’authentification unique du composant Web Lightning Tableau avec jeton

### Mise à jour du type d’hôte pour les mappages d’hôtes Tableau enregistrés

Si vous avez enregistré des mappages d’hôtes antérieurs à la version 254.10, vous devez mettre à jour le type d’hôte Tableau.

1. Sur la page des paramètres Intégration Tableau, vérifiez que vos mappages d’hôtes enregistrés possèdent l’un des types d’hôtes Tableau suivants : Tableau Cloud, Tableau Server (EAS à l’échelle du serveur), ou Tableau Server (EAS au niveau du site).
2. Si le mappage possède un autre type d’hôte Tableau (par exemple, TABLEAU\_CLOUD ou TABLEAU\_SERVER), sélectionnez Modifier pour modifier le mappage de l’hôte.
3. Sur la page Modifier le mappage d’hôte Tableau, sélectionnez le paramètre approprié dans la liste déroulante Type d’hôte du site Tableau, puis sélectionnez Enregistrer.
4. Répétez les étapes 1 à 3 pour tous les mappages enregistrés, si nécessaire.

### Vérifier la configuration de Salesforce et Tableau

1. Vérifiez que les valeurs de l’URL de l’émetteur et de l’URI JWKS correspondent dans les paramètres Salesforce et Tableau et que l’URI JWKS se termine par un identifiant ou un code.
    
    - Pour Tableau Cloud, ouvrez la page Intégration de Tableau des Paramètres Salesforce dans un seul onglet. Dans un autre onglet, ouvrez l’onglet Applications connectées des paramètres Tableau. Dans l’onglet Applications connectées, sélectionnez Serveur d’autorisation externe, puis sélectionnez Modifier. Vérifiez que les valeurs de l’URL de l’émetteur et de l’URI JWKS correspondent et que l’URI JWKS se termine par un identifiant ou un code.
    - Pour Tableau Server, ouvrez la page Intégration de Tableau des Paramètres Salesforce dans un seul onglet. Ensuite, connectez-vous à l’interface Web de Tableau Services Manager (TSM), accédez à Identité de l’utilisateur et accès, puis ouvrez l’onglet Serveur d’autorisation.
2. Vérifier le mappage d’hôte : si vous avez enregistré un mappage d’hôte, vérifiez que l’ID de site et le type d’hôte sont corrects.

### Vérifier le jeton JWT

Dans l’éditeur de propriétés du composant Web Lightning pour les vues Tableau, sélectionnez Mode débogage pour vérifier que le jeton JWT fonctionne comme prévu.

1. Ouvrez les fichiers journaux de la console et copiez le jeton.
2. Accédez au site Web [jwt.io](https://jwt.io/) et collez le jeton dans le champ Codé.
3. Vérifiez les éléments suivants :

- L’objet (« obj ») correspond au nom d’utilisateur Tableau.
- Pour Tableau Cloud et Tableau Server (EAS au niveau du site), le public (« pub ») est « tableau : {site ID} ».  
    Pour Tableau Server (EAS à l’échelle du serveur), le public (« pub ») est « tableau ».
- La portée (« pté ») inclut à la fois « tableau:views:embed » et « tableau:insights:embed ».
- Le serveur EAS émetteur (« émet ») est exact.

### Vérifier l’activation de la page

Il arrive qu’un utilisateur crée une page Lightning, mais qu’elle ne soit ni activée ni attribuée nulle part, de sorte qu’elle est introuvable par les utilisateurs. Sélectionnez Activation pour vérifier que la page Lightning est définie comme valeur par défaut de l’organisation pour les formats prévus.

> [!TIP]
> 
> **Conseil :** Lors du débogage, il convient de faire glisser et déposer un composant de texte enrichi sur votre page. Ajoutez une brève description du type de page et de l’URL de la vue que vous essayez d’intégrer. Cela permet de faire en sorte que la page visualisée par l’utilisateur final est bien celle que l’administrateur est en train de modifier.

### Confirmer que le composant Web Lightning pour les vues Tableau fonctionne sans authentification transparente (composant Web Lightning pour les vues Tableau uniquement)

1. Dans le volet Vue Tableau de votre page Lightning, décochez la case Activer l’authentification unique, puis enregistrez les modifications.
2. Pour Tableau Server, vérifiez que le champ ID de site est vide.
3. Si vous êtes connecté à Tableau dans un autre onglet, déconnectez-vous. Vérifiez que la navigation vers l’URL de la vue vous redirige vers la page de connexion de Tableau. Ne vous connectez-pas.
4. Accédez à la page Lightning. Un bouton Se connecter à Tableau sera visible sur le composant Web Lightning pour les vues Tableau.
5. Sélectionnez Se connecter à Tableau, puis entrez vos identifiants de connexion à Tableau.  
    **Remarque :** Si la vue ne se charge pas, cela indique un problème plus global d’authentification à Tableau.

### Erreur : la version du composant Web Lightning n’est plus prise en charge (composant Web Lightning pour les vues Tableau uniquement)

Pour résoudre cette erreur, procédez comme suit :

1. Dans la liste des composants, recherchez « Tableau », faites ensuite glisser-déposer le composant Vue Tableau sur la page.
2. Copiez toutes les propriétés du volet Vue Tableau de l’ancien composant vers le nouveau composant.
3. Sélectionnez l’icône de suppression sur l’ancien composant.

### Erreur : Pour activer le composant Web Lightning pour Tableau Pulse, veuillez contacter votre administrateur Salesforce pour configurer l’authentification transparente pour Tableau (composant Web Lightning pour Tableau Pulse uniquement)

Pour résoudre cette erreur, suivez les étapes décrites sur cette page pour **Activer l’authentification transparente pour les composants Web Lightning pour Tableau**.

## Voir également

[Dépanner les applications connectées](https://help.tableau.com/current/online/fr-ca/connected_apps_troubleshoot.htm#)

[Enregistrer EAS de manière à activer l’authentification unique pour le contenu intégré](https://help.tableau.com/current/server/fr-ca/connected_apps_eas.htm)