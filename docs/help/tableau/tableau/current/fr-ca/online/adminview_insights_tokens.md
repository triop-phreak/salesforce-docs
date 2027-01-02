---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 48ce9ed17a5f6bb6d14ca4405a8ef9980c8f284d52950defcf699279fc2b1ffb
title: Source de données Jetons
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/adminview_insights_tokens.md
canonical_url: https://help.tableau.com/current/online/fr-ca/adminview_insights_tokens.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2695a6befd2000ef5ea22a55f29bc10af08e1d97d2d4d8407d07c74ff473c0d4
description: Build custom views from the Tokens data source to monitor PAT, refresh, and OAuth token expiration.
---
[Passer au contenu principal](#main-content)

# Source de données Jetons

Les jetons contiennent des informations sur les jetons utilisateur actifs et non expirés sur le site, y compris les jetons d’accès personnels (PAT), les jetons d’actualisation et les jetons OAuth. Les administrateurs de site peuvent surveiller l’utilisation et l’expiration des jetons via la source de données, en alternant les jetons essentiels selon les besoins.

Les jetons suivants sont inclus dans la source de données :

- **Base de données Oauth** – Gérer les jetons d’accès utilisés pour les connexions OAuth. Les jetons sont valides jusqu’à ce qu’un utilisateur Tableau Cloud les supprime ou qu’un fournisseur de données les révoque. Pour plus d’informations, consultez [Connexions OAuth](https://help.tableau.com/current/online/fr-ca/protected_auth.htm).
- **Client Oauth** – Gérer les jetons d’actualisation utilisés par les clients connectés, comme Tableau Desktop et Tableau Prep. Pour en savoir plus, consultez [Accéder à des sites depuis des clients connectés](https://help.tableau.com/current/online/fr-ca/to_connected_clients.htm).
- **Jetons d’accès personnels (PAT)** – Gérer les jetons d’authentification de longue durée utilisés pour se connecter à Tableau Cloud, comme les scripts et les tâches automatisés créés avec l’API REST de Tableau. Pour plus d’informations, consultez [Jetons d’accès personnels](https://help.tableau.com/current/online/fr-ca/security_personal_access_tokens.htm).

À tout moment, les administrateurs du site peuvent rapidement révoquer un jeton en supprimant la licence de l’utilisateur qui possède le jeton indésirable. De nouveaux jetons doivent toutefois être créés lorsque l’utilisateur obtient une nouvelle licence. Pour connaître les étapes de suppression ou de révocation de types spécifiques de jetons, suivez les liens de la section précédente.

## Créer des vues personnalisées

Si vous êtes un administrateur de site ou qu’un accès au projet Admin Insights vous a été accordé, vous pouvez accéder aux sources de données Admin Insights directement depuis Tableau Cloud à l’aide de la création Web ou de Tableau Desktop pour créer des vues personnalisées. Pour plus d’informations sur la connexion aux sources de données Admin Insights, consultez [Utiliser Admin Insights pour créer des vues personnalisées](https://help.tableau.com/current/online/fr-ca/adminview_insights.htm).

### Exemple : Quand les jetons de base de données OAuth ont-ils été mis à jour pour la dernière fois?

Procédez comme suit pour créer une vue qui mesure quand les jetons de base de données OAuth ont été mis à jour pour la dernière fois et la conformité de la rotation des jetons au sein d’une organisation.

1. Connectez-vous à la source de données Jetons.
2. Dans le volet Données, faites glisser le champ Token Type vers l’étagère Filtres. Cochez la case Base de données OAuth, et cliquez sur OK.
3. Faites glisser Database Type, Database User Name et Last Updated vers l’étagère Lignes.
4. Sur l’étagère Lignes, cliquez avec le bouton droit sur Dernière mise à jour et sélectionnez Date exacte dans le menu contextuel. Modifiez le champ de continu à discret.
5. Dans le menu, cliquez sur Analyse > Créer un champ calculé.
    
    1. Nom : Jours depuis la dernière mise à jour de produits
    2. Calcul :
        
        ```
        ROUND(TODAY()-[Last Updated])
        ```
6. Cliquez sur OK.
7. Depuis le volet Données, faites glisser Jours depuis la dernière mise à jour vers l’étagère Lignes. Modifiez le champ de continu à discret.

### Exemple : Quand les jetons de base de données OAuth intégrés expirent-ils?

Pour éviter les interruptions causées par des erreurs de chargement des vues et des échecs des actualisations d’extraits, il est important de surveiller l’expiration des jetons de base de données OAuth intégrés. Procédez comme suit pour créer une vue qui identifie les jetons sur le point d’expirer et ainsi permettre aux utilisateurs d’actualiser leurs identifiants proactivement.

**Remarque :** Tableau ne stocke pas les délais d’expiration des jetons de base de données OAuth. Pour obtenir ces informations, contactez votre administrateur de base de données pour vérifier les informations d’expiration pour chaque type de base de données.

1. Connectez-vous à la source de données Jetons.
2. Dans le volet Données, faites glisser le champ Token Type vers l’étagère Filtres. Cochez la case Base de données OAuth, et cliquez sur OK.
3. Faites glisser Database Type et Owner Email vers l’étagère Lignes.
4. Dans le menu, cliquez sur Analyse > Créer un champ calculé. Dans cet exemple, nous utilisons une base de données Snowflake avec une période d’expiration de 90 jours.
    
    1. Nom : `Expires At (all tokens)`
    2. Calcul :
        
        IF \[Token Type\] = 'OAuth Database'  
        THEN  
        IF \[Database Type\] = 'snowflake'  
        THEN DATEADD('day', 90, \[Last Updated\])  
        // add conditions for other database types here //  
        ELSE NULL  
        END  
        ELSE \[Expires At\]  
        END
5. Dans le menu, cliquez sur Analyse > Créer un champ calculé.
    
    1. Nom : `Days Until Expiration`
    2. Calcul :
        
        DATEDIFF('day', TODAY(), \[Expires At (all tokens)\])
6. Faites glisser Jours avant l’expiration vers l’étagère Lignes. Modifiez le champ de continu à discret.
7. Faites glisser Jours avant l’expiration vers l’étagère Filtres. Sélectionnez Toutes les valeurs, et définissez le maximum à 14. Cela filtre les jetons expirant dans les 14 prochains jours ou ceux déjà expirés. Ajustez, si nécessaire.
8. Utilisez les valeurs affichées pour contacter les utilisateurs dont les jetons vont bientôt expirer.

### Exemple : Quels utilisateurs possèdent des jetons d’accès personnel sur le site?

L’exemple suivant affiche les noms et les rôles sur le site des utilisateurs qui possèdent des jetons d’accès personnel sur le site. Vous pouvez ajuster le filtre pour d’autres types de jetons.

1. Connectez-vous aux sources de données Jtons et Utilisateurs TS.
2. Sélectionnez Données > Modifier les relations de combinaison.
3. Dans la boîte de dialogue Relations de combinaison, définissez la source de données principale sur Jetons, puis cochez la case d’option Personnaliser.
4. Cliquez sur Ajouter.
5. Dans la boîte de dialogue Ajouter/Modifier un mappage de champ, mappez le champ Owner Email au champ User Email et cliquez sur OK > OK.
6. Dans le volet Données, faites glisser le champ Token Type vers l’étagère Filtres. Cochez la case PAT, et cliquez sur OK.
7. Depuis le volet Données, faites glisser User Name, User Site Role, Expires At et Last Used At vers l’étagère Lignes.
8. Vérifiez que User Email est le champ de liaison dans le volet Données. Si vous voyez un lien brisé, cliquez sur l’icône à côté du nom du champ pour relier les deux sources de données.
9. Sur l’étagère Lignes, cliquez avec le bouton droit sur Expires At et sélectionnez Date exacte dans le menu contextuel. Modifiez le champ de continu à discret.
10. Répétez l’étape 7 pour Last Used At.

## Mieux exploiter vos données

À l’aide de Tableau Prep, vous pouvez lier la source de données Jetons à d’autres sources de données Admin Insights sur les champs suivants pour accroître la visibilité de votre site. Si vous analysez des données de plusieurs sites Tableau Cloud, vous devez également effectuer une jointure selon la condition « Site LUID = Site LUID ».

- Pour voir le rôle du propriétaire du jeton sur le site, liez Jetons à Utilisateurs TS lorsque « Owner Email » = « User Email »
- Pour voir l’adhésion de groupe du propriétaire du jeton, liez Jetons à Groupes lorsque « Owner Email » = « User Email »

Pour plus d’informations, consultez [Agréger, lier ou réunir des données](https://help.tableau.com/current/prep/fr-ca/prep_combine.htm) dans l’Aide de Tableau Prep.

## Schéma de données

Le tableau suivant répertorie les champs inclus dans la source de données Jetons. Chaque ligne de données correspond à une combinaison d’identifiant de jeton et de courriel du propriétaire.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Dossier</th><th>Nom du champ</th><th>Type</th><th>Description</th></tr><tr><td rowspan="5">Database</td><td>Asset Key ID</td><td>Numérique</td><td>ID de l’entrée de base de données. S’applique aux jetons de la base de données OAuth.</td></tr><tr><td>Database Type</td><td>Chaîne</td><td>Le type de base de données, par exemple Salesforce, Snowflake,&nbsp;etc. S’applique aux jetons de la base de données OAuth.</td></tr><tr><td>Database User Name</td><td>Chaîne</td><td>Le nom de l’utilisateur qui se connecte à la base de données. S’applique aux jetons de la base de données OAuth.</td></tr><tr><td>Instance URL</td><td>Chaîne</td><td>L’URL de l’instance pour le fournisseur de données, par exemple, https://login.salesforce.com. S’applique aux jetons de la base de données OAuth.</td></tr><tr><td>Last Updated</td><td>Date-heure</td><td>Date et heure de la dernière modification des informations d’identification de la source de données, en UTC. S’applique aux jetons de la base de données OAuth.</td></tr><tr><td rowspan="2">Devices</td><td>Device ID</td><td>Chaîne</td><td>ID du client connecté associé au jeton. S’applique aux jetons du client OAuth.</td></tr><tr><td>Device Name</td><td>Chaîne</td><td>Nom du client connecté associé au jeton. S’applique aux jetons du client OAuth.</td></tr><tr><td rowspan="2">Site</td><td>Site LUID</td><td>Chaîne</td><td>Le LUID du site Tableau Cloud. Principalement utilisé pour référencer du contenu via l’API REST.</td></tr><tr><td>Site Name</td><td>Chaîne</td><td>Le nom du site Tableau Cloud.</td></tr><tr><td rowspan="8">Token</td><td>Expires At</td><td>Date-heure</td><td>Date et heure d’expiration du jeton, en UTC. S’applique aux jetons d’accès personnel et du client OAuth.</td></tr><tr><td>GUID</td><td>Chaîne</td><td>ID unique du jeton. S’applique aux jetons d’accès personnel et du client OAuth.</td></tr><tr><td>Issued At</td><td>Date-heure</td><td>Date et heure d’émission du jeton, en UTC.</td></tr><tr><td>Last Used At</td><td>Date-heure</td><td>Date et heure de la dernière utilisation du jeton, en UTC. S’applique aux jetons d’accès personnel et du client OAuth.</td></tr><tr><td>Owner Email</td><td>Chaîne</td><td>Adresse de courriel du propriétaire du jeton.</td></tr><tr><td>PAT Name</td><td>Chaîne</td><td>Le nom du jeton d’accès personnel. S’applique aux jetons d’accès personnel.</td></tr><tr><td>Token Identifier</td><td>Chaîne</td><td>Identifie précisément une ligne de données à l’aide du GUID pour les jetons d’accès personnel et les jetons du client OAuth, et de l’ID de clé d’actif pour les jetons de base de données OAuth.</td></tr><tr><td>Token Type</td><td>Chaîne</td><td>Une valeur énumérée pour le type de jeton. Un jeton d’accès personnel (PAT), un client OAuth ou une base de données OAuth.</td></tr><tr><td>-</td><td>Admin Insights Published At</td><td>Date-heure</td><td>Date et heure de la dernière publication de la source de données Admin Insights, en UTC.</td></tr></tbody></table>