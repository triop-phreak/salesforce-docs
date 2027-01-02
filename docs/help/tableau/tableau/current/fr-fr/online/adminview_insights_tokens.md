---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0342fc1d4d825a071965d810a737e7351c5ff5ecc50cbc566273efe0f932bdb9
title: Source de données Jetons
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/adminview_insights_tokens.md
canonical_url: https://help.tableau.com/current/online/fr-fr/adminview_insights_tokens.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6df9a83d5134e5184039e009851e5b11393e0a16610cae52fc107bbdfa659332
description: Build custom views from the Tokens data source to monitor PAT, refresh, and OAuth token expiration.
---
[Passer au contenu principal](#main-content)

# Source de données Jetons

Les jetons contiennent des informations relatives aux jetons utilisateur actifs et non expirés sur le site, y compris les jetons d’accès personnels (PAT), les jetons d’actualisation et les jetons OAuth. Les administrateurs de site peuvent surveiller l’utilisation et l’expiration des jetons via la source de données, en alternant les jetons essentiels selon les besoins.

Les jetons suivants sont inclus dans la source de données :

- **Base de données OAuth** - Gérez les jetons d’accès utilisés pour les connexions OAuth. Les jetons sont valides jusqu’à ce qu’un utilisateur Tableau Cloud les supprime ou qu’un fournisseur de données les révoque. Pour plus d’informations, consultez [Connexions OAuth](https://help.tableau.com/current/online/fr-fr/protected_auth.htm).
- **Client OAuth** - Gérez les jetons d’actualisation utilisés par les clients connectés, tels que Tableau Desktop et Tableau Prep. Pour plus d’informations, voir [Accéder à des sites depuis des clients connectés](https://help.tableau.com/current/online/fr-fr/to_connected_clients.htm).
- **Jetons d’accès personnels (PAT)** - Gérez les jetons d’authentification de longue durée utilisés pour vous connecter à Tableau Cloud, par exemple aux tâches et aux scripts automatisés créés avec l’API REST de Tableau. Pour plus d’informations, consultez [Jetons d’accès personnels](https://help.tableau.com/current/online/fr-fr/security_personal_access_tokens.htm).

À tout moment, les administrateurs du site peuvent rapidement révoquer un jeton en supprimant la licence d’un utilisateur détenteur du jeton indésirable, en sachant qu’il faudra créer de nouveaux jetons lorsque l’utilisateur obtient une nouvelle licence. Pour savoir comment supprimer ou révoquer des types spécifiques de jetons, suivez les liens de la section précédente.

## Créer des vues personnalisées

Si vous êtes un administrateur de site, ou qu’un accès au projet Console Administrateur vous a été accordé, vous pouvez accéder aux sources de données Console Administrateur depuis Tableau Cloud à l’aide de la création Web ou de Tableau Desktop pour créer des vues personnalisées. Pour plus d’informations sur la connexion aux sources de données Console Administrateur, consultez [Utiliser la Console Administrateur pour créer des vues personnalisées](https://help.tableau.com/current/online/fr-fr/adminview_insights.htm).

### Exemple : quand les jetons de base de données OAuth ont-ils été mis à jour pour la dernière fois ?

Utilisez les étapes suivantes pour créer une vue mesurant le moment où les jetons de base de données OAuth ont été mis à jour pour la dernière fois et la conformité de la rotation des jetons au sein d’une organisation.

1. Connectez-vous à la source de données Jetons.
2. Depuis le volet Données, faites glisser Type de jeton vers l’étagère Filtres. Cochez la case Base de données OAuth, puis cliquez sur OK.
3. Faites glisser Type de base de données, Nom d’utilisateur de la base de données et Dernière mise à jour vers l’étagère Lignes.
4. Dans l’étagère Lignes, faites un clic droit sur Dernière mise à jour et sélectionnez Date exacte dans le menu contextuel. Modifiez le champ de Continu en Discret.
5. Dans le menu supérieur, cliquez sur Analyse > Créer un champ calculé.
    
    1. Nom : Jours depuis la dernière mise à jour
    2. Calcul :
        
        ```
        ROUND(TODAY()-[Last Updated])
        ```
6. Cliquez sur OK.
7. Depuis le volet Données, faites glisser Jours depuis la dernière mise à jour vers l’étagère Lignes. Modifiez le champ de Continu en Discret.

### Exemple : quand les jetons de base de données OAuth intégrés expirent-ils ?

Pour éviter les interruptions telles que les erreurs de chargement des vues et les échecs d’actualisation d’extrait, il est important de surveiller l’expiration des jetons de base de données OAuth intégrés. Utilisez l’exemple suivant pour créer une vue qui identifie les jetons sur le point d’expirer, ce qui permet aux utilisateurs d’actualiser leurs informations d’identification de manière proactive.

**Remarque :** Tableau ne stocke pas les délais d’expiration des jetons de base de données OAuth. Pour obtenir ces informations, contactez votre administrateur de base de données afin de vérifier les détails d’expiration de chaque type de base de données.

1. Connectez-vous à la source de données Jetons.
2. Depuis le volet Données, faites glisser Type de jeton vers l’étagère Filtres. Cochez la case Base de données OAuth, puis cliquez sur OK.
3. Faites glisser Type de base de données et E-mail du propriétaire vers l’étagère Lignes.
4. Dans le menu supérieur, cliquez sur Analyse > Créer un champ calculé. Dans cet exemple, nous utilisons une base de données Snowflake avec une période d’expiration de 90 jours.
    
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
5. Dans le menu supérieur, cliquez sur Analyse > Créer un champ calculé.
    
    1. Nom : `Days Until Expiration`
    2. Calcul :
        
        DATEDIFF('day', TODAY(), \[Expires At (all tokens)\])
6. Faites glisser Jours avant expiration vers l’étagère . Modifiez le champ de Continu en Discret.
7. Faites glisser Jours avant l’expiration vers l’étagère Filtres. Sélectionnez Toutes les valeurs, en définissant le Maximum sur 14. Le filtre indique les jetons expirant dans les 14 prochains jours ou ceux déjà expirés. Ajustez le filtre selon les besoins.
8. Utilisez les valeurs obtenues pour contacter les utilisateurs dont les jetons vont bientôt expirer.

### Exemple : quels utilisateurs possèdent des PAT sur le site ?

L’exemple suivant affiche les noms et les rôles sur le site des utilisateurs qui possèdent des PAT sur le site. Vous pouvez ajuster le filtre pour d’autres types de jetons.

1. Connectez-vous aux sources de données Jetons et Utilisateurs TS.
2. Sélectionnez Données > Modifier les relations de combinaison.
3. Dans la boîte de dialogue Relations de combinaison définissez la source de données principale sur Jetons et sélectionnez la case d’option Personnalisé.
4. Cliquez sur Ajouter.
5. Dans la boîte de dialogue Ajouter/Modifier un mappage de champ, mappez E-mail du propriétaire à E-mail de l’utilisateur et cliquez sur OK > OK.
6. Depuis le volet Données, faites glisser Type de jeton vers l’étagère Filtres. Cochez la case PAT, puis cliquez sur OK.
7. Depuis le volet Données, faites glisser Nom d’utilisateur, Rôle sur le site de l’utilisateur, Expire à et Date de dernière utilisation vers l’étagère Lignes.
8. Vérifiez que E-mail de l’utilisateur est le champ de liaison dans le volet Données. Si vous voyez un lien brisé, cliquez sur l’icône à côté du nom du champ pour lier les deux sources de données.
9. Dans l’étagère Lignes, cliquez avec le bouton droit Expire à et sélectionnez Date exacte dans le menu contextuel. Modifiez le champ de Continu en Discret.
10. Répétez l’étape 7 pour Date de dernière utilisation.

## Aller plus loin avec vos données

À l’aide de Tableau Prep, vous pouvez lier la source de données Jetons à d’autres sources de données Console Administrateur sur les champs suivants pour obtenir plus de visibilité sur votre site. Si vous analysez des données de plusieurs sites Tableau Cloud, vous devez également effectuer une jointure sur « LUID du site = LUID du site ».

- Pour voir le rôle sur le site du propriétaire du jeton, liez les Jetons aux Utilisateurs TS sur « E-mail du propriétaire » = « E-mail de l’utilisateur »
- Pour voir l’appartenance au groupe du propriétaire du jeton, liez les Jetons aux Groupes sur « E-mail du propriétaire » = « E-mail de l’utilisateur »

Pour plus d’informations, consultez [Agréger, lier ou réunir des données](https://help.tableau.com/current/prep/fr-fr/prep_combine.htm) dans l’Aide utilisateur de Tableau.

## Schéma de dates

La table suivante répertorie les champs inclus dans la source de données Jetons. Chaque ligne de données correspond à une combinaison d’ID de jeton et d’e-mail du propriétaire.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Dossier</th><th>Nom du champ</th><th>Type</th><th>Description</th></tr><tr><td rowspan="5">Database</td><td>Asset Key ID</td><td>Nombre</td><td>ID de l’entrée de la base de données. S’applique aux jetons de base de données OAuth.</td></tr><tr><td>Database Type</td><td>Chaîne</td><td>Le type de base de données, par exemple Salesforce, Snowflake, etc. S’applique aux jetons de base de données OAuth.</td></tr><tr><td>Database User Name</td><td>Chaîne</td><td>Nom de l’utilisateur se connectant à la base de données. S’applique aux jetons de base de données OAuth.</td></tr><tr><td>Instance URL</td><td>Chaîne</td><td>L’URL de l’instance pour le fournisseur de données, par exemple https://login.salesforce.com. S’applique aux jetons de base de données OAuth.</td></tr><tr><td>Last Updated</td><td>Date et heure</td><td>Date et heure de la dernière modification des informations d’identification de la source de données en heure UTC. S’applique aux jetons de base de données OAuth.</td></tr><tr><td rowspan="2">Devices</td><td>Device ID</td><td>Chaîne</td><td>ID du client connecté associé au jeton. S’applique aux jetons de client OAuth.</td></tr><tr><td>Device Name</td><td>Chaîne</td><td>Nom du client connecté associé au jeton. S’applique aux jetons de client OAuth.</td></tr><tr><td rowspan="2">Site</td><td>Site LUID</td><td>Chaîne</td><td>Le LUID du site Tableau Cloud. Principalement utilisé pour référencer du contenu via l’API REST.</td></tr><tr><td>Site Name</td><td>Chaîne</td><td>Nom du site Tableau Cloud.</td></tr><tr><td rowspan="8">Token</td><td>Expires At</td><td>Date et heure</td><td>Date et heure d’expiration du jeton en heure UTC. S’applique aux jetons de client PAT et OAuth.</td></tr><tr><td>GUID</td><td>Chaîne</td><td>ID unique du jeton. S’applique aux jetons de client PAT et OAuth.</td></tr><tr><td>Issued At</td><td>Date et heure</td><td>Date et heure d’émission du jeton en heure UTC.</td></tr><tr><td>Last Used At</td><td>Date et heure</td><td>Date et heure de la dernière utilisation du jeton en heure UTC. S’applique aux jetons de client PAT et OAuth.</td></tr><tr><td>Owner Email</td><td>Chaîne</td><td>Adresse e-mail du propriétaire du jeton.</td></tr><tr><td>PAT Name</td><td>Chaîne</td><td>Nom du jeton d’accès personnel. S’applique aux PAT.</td></tr><tr><td>Token Identifier</td><td>Chaîne</td><td>Identifie de manière unique une ligne de données à l’aide du GUID pour les jetons de client PAT et OAuth et de l’ID de clé de ressource pour les jetons de base de données OAuth.</td></tr><tr><td>Token Type</td><td>Chaîne</td><td>Une valeur indiquée pour le type de jeton. Jeton d’accès personnel (PAT), client OAuth ou base de données OAuth.</td></tr><tr><td>-</td><td>Admin Insights Published At</td><td>Date et heure</td><td>Date et heure de la dernière publication de la source de données Console Administrateur en heure UTC.</td></tr></tbody></table>