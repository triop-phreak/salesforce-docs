---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 78964f697158eeafaa52ddb0ec7c345baf717bcbb10e91d18bfa363862adbc47
title: Snowflake
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/examples_snowflake.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/examples_snowflake.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f0c0e2cca4d2266d11871feb61e68ff49879fa85d2c32241a7a5d51ba3a3c753
description: Connect Tableau to a Snowflake data warehouse and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Passer au contenu principal](#main-content)

# Snowflake

Cet article décrit comment connecter Tableau à un entrepôt de données Snowflake et configurer la source de données.

## Notes d’utilisation : Authentification par paire de clés avec Snowflake

- Pour prendre en charge l’authentification par paire de clés avec Snowflake, vous devez installer un pilote ODBC depuis Snowflake (version 3.4.0 ou plus récente).
- L’authentification par paire de clés est disponible pour Tableau Desktop, Tableau Prep et Tableau Cloud à partir de la version 2024.3, et dans la version 2025.1 de Tableau Server.
- Vos informations d’identification enregistrées doivent correspondre parfaitement (y compris le rôle) pour que l’option « nom d’utilisateur spécifique » soit disponible lors de la publication d’un classeur avec une connexion Snowflake OAuth intégrée à Tableau Server. Si vous développez un classeur avec une connexion qui inclut un rôle, mais que les informations d’identification enregistrées sur Tableau Server n’incluent pas ce rôle, l’option « nom d’utilisateur spécifique » ne sera pas disponible.
- La publication et la modification de classeurs et de sources de données avec l’authentification par paire de clés Snowflake n’est pas prise en charge dans la création Web. Vous devez utiliser Tableau Desktop pour créer et modifier les classeurs ou les sources de données, qui pourront ensuite être publiés sur votre site.

**Remarque :** Snowflake a retiré l’utilisation de l’authentification à facteur unique (nom d’utilisateur et mot de passe) depuis mai 2025.  
\- Plus d’informations sont disponibles ici : [Snowflake exigera une MFA plus tôt que prévu](https://docs.snowflake.com/en/user-guide/security-mfa-rollout#requiring-mfa-ahead-of-schedule "Lien vers la documentation utilisateur de Snowflake concernant la MFA").  
\- Consultez cet article de la base de connaissances Tableau pour prendre les mesures nécessaires et garantir la continuité de vos connexions Snowflake dans Tableau : [Snowflake : Obsolescence de l’authentification à facteur unique](https://help.salesforce.com/s/articleView?id=004810953&type=1 "lien vers l’article de la base de connaissances ")

**Important :** Dans certains scénarios, une erreur peut s’afficher :  
\[Snowflake\]\[Assistance\] (40470) Erreur de conversion au niveau de la colonne... valeur numérique hors plage. Code d’erreur : A3E43C3B  
\- Consultez cet article de la base de connaissances Tableau pour prendre les mesures nécessaires et garantir la continuité de vos connexions Snowflake dans Tableau : [Snowflake : Obsolescence de l’authentification à facteur unique](https://help.salesforce.com/s/articleView?id=004810953&type=1 "lien vers l’article de la base de connaissances ")

## Avant de commencer

Avant de commencer, rassemblez les informations de connexion suivantes :

- Nom du serveur auquel vous souhaitez vous connecter
- Méthode d’authentification :
    
    - **OAuth :** utilisez cette méthode si vous souhaitez activer la fédération à partir d’un fournisseur d’identité.
    - **Identifiants client OAuth** : utilisez un ID client et un secret client pour autoriser les cas d’utilisation de type machine à machine. Pour plus d’informations sur les identifiants client Snowflake, consultez [Configurer OAuth externe pour Snowflake : flux d’identifiants client](https://help.tableau.com/current/pro/desktop/fr-ca/config_oauth_snowflake_client_creds.htm). **Remarque :** Cette option a été ajoutée dans la version 2026.2.
    - **Nom d’utilisateur et mot de passe :** utilisez cette méthode si vous souhaitez stocker les informations d’identification de l’utilisateur dans Snowflake.
    - **Nom d’utilisateur et mot de passe Okta** : Utilisez cette méthode si vous prévoyez d’utiliser Okta pour gérer votre authentification.
    - Authentification par paire de clés : utilisez des identifiants pour paires de clés publiques et privées pour renforcer la sécurité de vos connexions.
    - Jeton d’accès par programme : consultez les [Conditions préalables](https://docs.snowflake.com/fr-ca/user-guide/programmatic-access-tokens#prerequisites "Conditions préalables de Snowflake pour l’utilisation de jetons d’accès par programme comme méthode d’authentification") de Snowflake pour vérifier que le compte Snowflake que vous utilisez satisfait à toutes les exigences documentées pour l’utilisation des jetons d’accès par programme. Pour plus d’informations sur la création d’un jeton d’accès par programme Snowflake, consultez [Générer un jeton d’accès par programme](https://docs.snowflake.com/en/user-guide/programmatic-access-tokens#generating-a-programmatic-access-token "Création d’un jeton d’accès par programme dans Snowflake").

- Des identifiants de connexion sont requis pour la méthode d’authentification choisie.
    
    **Remarque** : Si vous utilisez l’authentification par paire de clés, vous devez utiliser OpenSSL version 3.x ou plus récente pour créer les clés.
- (Facultatif) Expression SQL initial à exécuter à chaque connexion de Tableau.
- (Facultatif) Tous les paramètres de pilote personnalisés ou une nouvelle taille VARCHAR par défaut à utiliser avec cette connexion.

**Remarque** : Pour utiliser Tableau Cloud ou Tableau Server avec l’authentification par paire de clés, vous devez également sauvegarder les identifiants dans Tableau Cloud ou Tableau Server avant de pouvoir publier des classeurs à partager. Pour plus d’informations, consultez [Configurer Tableau pour l’authentification par paire de clés Snowflake](https://help.tableau.com/current/pro/desktop/fr-ca/snowflake_key_pair_auth.htm).

### Pilote requis

Ce connecteur nécessite un pilote pour communiquer avec la base de données. Si le pilote n’est pas installé sur votre ordinateur, Tableau affiche une message d’erreur dans la boîte de dialogue de connexion avec un lien vers la page [Téléchargement de pilotes](https://www.tableau.com/fr-ca/support/drivers) où vous trouverez des liens vers les pilotes et des instructions d’installation.

**Remarque :** Pour prendre en charge l’authentification par paire de clés avec Snowflake, vous devez installer un pilote ODBC depuis Snowflake (version 3.4.0 ou plus récente).

## Établir la connexion et configurer la source des données

Après avoir sélectionné Snowflake comme connexion, une boîte de dialogue s’affiche avec trois onglets. Utilisez l’onglet Général pour sélectionner le serveur, l’entrepôt et le type d’authentification. Vous pouvez utiliser l’onglet SQL initial pour exécuter éventuellement une commande SQL au début de chaque connexion. Pour plus d’informations, consultez [Exécuter SQL initial](https://help.tableau.com/current/pro/desktop/fr-ca/connect_basic_initialsql.htm). Enfin, vous pouvez utiliser l’onglet Avancé pour ajouter éventuellement des paramètres de pilote personnalisés et une taille VARCHAR par défaut.

Pour plus d’informations sur la configuration d’OAuth pour les connexions entre Tableau et Snowflake, consultez [Configurer OAuth pour les connexions Snowflake](https://help.tableau.com/current/pro/desktop/fr-ca/snowflake_oauth.htm) et [OAuth externe pour Snowflake](https://help.tableau.com/current/pro/desktop/fr-ca/snowflake_oauth_idp.htm)..

### Connecter Tableau à vos données

1. Sur l’écran Connexion, sous À un serveur, sélectionnez Plus, puis sélectionnez Snowflake.
2. Sur l’onglet Général, entrez le nom du serveur auquel vous souhaitez vous connecter.
3. (Facultatif) Entrez le Rôle et l’Entrepôt.
4. Sélectionnez la méthode d’authentification à utiliser : Se connecter avec OAuth, Nom d’utilisateur et mot de passe, Nom d’utilisateur et mot de passe Okta ou Se connecter à l’aide d’une paire de clés.
5. (Facultatif) Sélectionnez SQL initial si vous souhaitez exécuter une commande SQL au début de chaque connexion. Pour plus d’informations, consultez [Exécuter SQL initial](https://help.tableau.com/current/pro/desktop/fr-ca/connect_basic_initialsql.htm).
6. (Facultatif) Pour Tableau Desktop et Server, entrez tous les paramètres personnalisés sur l’onglet Avancé que vous souhaitez utiliser pour cette connexion. (Non disponible sur Tableau Cloud)
7. Suivez les étapes de connexion pour la méthode d’authentification sélectionnée :
    - Se connecter avec OAuth :
        
        1. Cliquez sur Se connecter.
        2. Dans la page Web qui s’ouvre, connectez-vous à Snowflake en saisissant votre Nom d’utilisateur et votre Mot de passe et en sélectionnant Connexion. Sinon, sélectionnez Authentification unique si Snowflake est configuré pour prendre en charge SSO.
        3. Cliquez sur OK pour confirmer l’autorisation d’accéder à vos données Snowflake.
    - Connectez-vous avec les identifiants client OAuth (cette option est disponible depuis la version 2026.2) :
        
        1. Entrez l’ID client comme Nom d’utilisateur et le secret client comme Mot de passe.
        2. Entrez l’URL de demande de jeton OAuth et l’Étendue OAuth (dans la plupart des cas, ces champs sont obligatoires).
        3. Cliquez sur Se connecter.
    - Nom d’utilisateur et mot de passe :
        
        1. Entrez le nom d’utilisateur et le mot de passe en option.
        2. Cliquez sur Se connecter.
    - Nom d’utilisateur et mot de passe (à l’aide d’un jeton d’accès par programme) :
        
        1. Entrez le nom d’utilisateur associé au jeton et la chaîne du jeton dans le champ Mot de passe.
        2. Cliquez sur Se connecter.
    - Nom d’utilisateur et mot de passe Okta :
        
        1. Entrez le nom d’utilisateur et le mot de passe en option.
        2. Entrez le fournisseur d’identités SAML en option (l’URL de votre serveur Okta).
        3. Cliquez sur Se connecter.
    - Se connecter à l’aide d’une paire de clés :
        
        1. Dans Serveur, entrez l’adresse du serveur Snowflake.
        2. Entrez l’Entrepôt et éventuellement le Rôle.
        3. Dans Authentification, sélectionnez Se connecter à l’aide d’une paire de clés.
        4. Entrez le Nom d’utilisateur associé à ces clés.
        5. Dans Fichier de la clé privée, accédez au fichier .p8 contenant votre clé privée.
        6. (Facultatif) Entrez le Mot de passe du fichier de la clé privée s’il est protégé par un mot de passe.
8. Ensuite, suivez les instructions décrites dans la section Configurer la source de données.

Si Tableau ne parvient pas à établir la connexion, vérifiez que vos informations d’identification sont correctes. Si la connexion n’aboutit toujours pas, cela signifie que votre ordinateur ne parvient pas à localiser le serveur. Contactez votre administrateur réseau ou votre administrateur de base de données pour une aide supplémentaire.

### Délai d’expiration du jeton d’accès : Valider systématiquement le TDC du jeton d’accès

Le jeton d’accès de Snowflake expire au bout de 10 minutes. Dans certains processus d’actualisation d’extrait, de nouvelles connexions sont établies plus tard dans la tâche lorsque le jeton d’accès a expiré. Pour résoudre ce problème, nous avons ajouté une nouvelle fonctionnalité qui est activée par défaut à partir de Tableau 2024.2. Pour activer cette fonctionnalité dans les versions antérieures, vous pouvez utiliser le TDC suivant.

```
<connection-customization class='snowflake' enabled='true' version='10.0'>    <vendor name='snowflake' />    <driver name='snowflake' />    <customizations>        <customization name='CAP_OAUTH_VALIDATE_ALWAYS' value='yes'/>    </customizations></connection-customization>
```

Ce TDC peut être utilisé avec Tableau Desktop ou Tableau Server en l’incluant dans le dossier des sources de données du référentiel Tableau. Pour Tableau Cloud, vous pouvez utiliser Bridge et configurer un TDC personnalisé en vous connectant via celui-ci. Pour plus d’informations, consultez [Personnalisation et optimisation d’une connexion](https://help.tableau.com/current/pro/desktop/fr-ca/connect_customize.htm).

**Remarque :** Les TDC intégrés ne prennent pas en charge les flux.

### Personnaliser la connexion à l’aide des paramètres du pilote

Vous pouvez modifier la connexion établie avec le connecteur Snowflake en ajoutant les paramètres du pilote à la chaîne de connexion dans l’onglet Avancé.

**Remarque :** vous ne pouvez pas modifier les paramètres du pilote que Tableau génère ; vous pouvez seulement ajouter des paramètres.

Par exemple, cette syntaxe spécifie un serveur proxy à utiliser lorsque les valeurs `no_proxy` ne sont pas remplies ainsi que les noms d’hôte autorisés à contourner le serveur proxy :

Proxy=http://proxyserver.company:80;no\_proxy=.trustedserver.com;

Pour un autre exemple de paramètres de pilote personnalisés, consultez [Utiliser un proxy pour Snowflake](#Use).

Vous pouvez également entrer une autre taille pour VARCHAR dans le champ Taille VARCHAR par défaut (octets). Pour plus de détails sur l’utilisation de ce champ et les impacts sur les performances, consultez la documentation ODBC de Snowflake.

**Remarque :** si vous souhaitez une personnalisation sans l’intégrer dans la source de données, vous pouvez configurer les paramètres dans le registre sous Windows (seuls les paramètres marqués comme « Paramètres de configuration » sont disponibles). Pour plus de détails sur les paramètres du pilote, consultez [Paramètres de configuration et de connexion du pilote ODBC](https://docs.snowflake.com/en/user-guide/odbc-parameters.html) sur le site Web Snowflake.

### Configurer la source de données

Sur la page Source de données, procédez comme suit :

1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de la source de données à déduire à quelle source de données se connecter.
2. Dans la liste déroulante Entrepôt, sélectionnez l’entrepôt ou utilisez la zone de texte pour rechercher un entrepôt par nom.
    
    **Remarque :** si vous laissez cette zone vide et vous ne sélectionnez pas d’entrepôt, Tableau utilise votre entrepôt virtuel Snowflake par défaut.
    
    Pour en savoir plus, consultez [Entrepôts virtuels par défaut dans Snowflake](#Default).
3. Dans la liste déroulante Base de données, sélectionnez une base de données ou utilisez la zone de texte pour rechercher une base de données par son nom.
4. Dans la liste déroulante Schéma, sélectionnez un schéma ou utilisez la zone de texte pour rechercher un schéma par son nom.
5. Sous Table, sélectionnez une table ou utilisez la zone de texte pour rechercher une table par son nom.
6. Faites glisser une table vers l’espace de travail, puis sélectionnez l’onglet de la feuille pour démarrer votre analyse.

**Remarque** : Si vous publiez vos classeurs lorsque vous utilisez l’authentification par paire de clés, assurez-vous de sélectionner le type d’authentification approprié dans la section **Gérer les sources de données** du volet **Publier le classeur**.

## Connexion sur un Mac

Si vous utilisez Tableau Desktop sur un Mac, lorsque vous entrez le nom du serveur auquel vous connecter, utilisez un nom de domaine totalement qualifié, par exemple mydb.test.ourdomain.lan, plutôt qu’un nom de domaine relatif tel que mydb ou mydb.test.

Vous pouvez sinon ajouter le domaine à la liste des Domaines de recherche pour l’ordinateur Mac. De cette manière, lorsque vous vous connectez, vous n’avez qu’à fournir le nom du serveur. Pour actualiser la liste des domaines de recherche, accédez à Préférences Système > Réseau > Avancé, puis ouvrez l’onglet DNS.

## Entrepôts virtuels par défaut dans Snowflake

Lorsque vous créez une source de données Snowflake, vous créez à la fois un entrepôt Snowflake (pour les ressources informatiques) et des bases de données Snowflake (pour la ressource de données). Les entrepôts et les bases de données ont besoin d’autorisations pour y accéder. Vous pouvez utiliser différents entrepôts pour accéder à la même base de données, en fonction de la puissance de calcul dont vous avez besoin, en supposant que vous avez des autorisations pour chaque entrepôt et base de données.

Lorsque vous créez une source de données, vous avez la possibilité de choisir un entrepôt dans une liste déroulante. Si vous laissez cette zone vide et vous ne sélectionnez pas un entrepôt, Tableau utilise votre entrepôt virtuel Snowflake par défaut. Si vous publiez par la suite cette source de données ou ce classeur, lorsqu’un utilisateur se connecte, Tableau utilisera l’entrepôt virtuel Snowflake par défaut de cette personne.

Chaque utilisateur doit se voir attribuer un entrepôt par défaut afin que Tableau puisse l’utiliser par défaut pour ouvrir un classeur à partir d’une source de données Snowflake.

## Utiliser un proxy pour Snowflake

Vous pouvez vous connecter à Snowflake depuis Tableau via un proxy. Si vous utilisez la version 2019.4 de Tableau ou une version ultérieure, vous pouvez configurer cette option avec la boîte de dialogue du connecteur en tapant les paramètres requis dans l’onglet **Avancé**.

Par exemple :

`proxy=http://proxyserver.company:80`

Pour plus d’informations sur les paramètres que vous devez utiliser, consultez la [documentation Snowflake](https://docs.snowflake.net/manuals/user-guide/odbc-parameters.html).

**Remarque :** Tableau n’utilise pas de DSN pour se connecter à Snowflake. Vous pouvez donc ignorer les instructions contenues dans la documentation Snowflake sur l’utilisation d’un DSN.

Si vous utilisez une version de Tableau antérieure à 2019.4, vous pouvez configurer cette option en entrant les paramètres dans un fichier TDC à l’aide de la commande `odbc-connect-string-extras`.

Par exemple :

Copier

```
<connection-customization class='snowflake' enabled='true' version='19.1'>        <vendor name='snowflake' />            <driver name='snowflake' />                <customizations>                <customization name='odbc-connect-string-extras' value='proxy=http://proxyserver.company:80' />                </customizations></connection-customization>
```

Pour plus d’informations, consultez [Personnaliser la chaîne de connexion pour un connecteur natif](https://help.tableau.com/current/pro/desktop/fr-ca/connect_string_custom.htm).

## Résolution des problèmes

Une bonne ressource est le guide [Meilleures pratiques d’utilisation de Tableau avec Snowflake](https://resources.snowflake.com/ebooks/best-practices-for-using-tableau-with-snowflake) sur le site Web de Snowflake (inscription requise).

### Performances et taille de recherche

Pour obtenir les meilleures performances, en particulier pour les extraits, Tableau doit déterminer une taille de recherche optimale. Cette amélioration est possible en définissant des limites sur les champs de longueur variable.

En outre, Tableau continue d’ajouter des améliorations de performances au niveau de la taille de recherche pour les connexions Snowflake, depuis Tableau Desktop et Tableau Server, version 2024.3, et dans Tableau Cloud à partir de la version 2025.1.

#### Déterminer la taille de recherche actuelle

La taille de recherche utilisée est enregistrée dans les journaux tabprotosrv. Tabprotosrv est le processus de bac à sable du pilote. En voici un exemple :

ODBCRowsetSource::ODBCRowsetSource : Tentative de définition de la taille de recherche des lignes à 4 128 lignes, soit 254 octets par ligne

#### Limites de longueur de champ variable

Si vous utilisez des champs VARCHAR ou VARBINARY non délimités, le pilote renvoie un champ dont la taille est définie sur 16 MB. Tableau alloue alors de la mémoire en fonction de la longueur maximale déclarée, et non de la taille réelle des données. Par conséquent, Tableau utilise une petite taille de recherche pour ne pas dépasser les limites de mémoire, ce qui provoque des problèmes importants de performance et de mémoire.

Vous pouvez résoudre ce problème de plusieurs manières :

- Ajoutez une limite à la définition de la colonne dans la base de données, telle que VARCHAR(256), ou enveloppez la table dans une vue qui remplit la même fonctionnalité.
- Lors de la connexion à Snowflake dans Tableau Desktop, utilisez le champ « Taille VARCHAR par défaut (octets) » sous l’onglet Avancé . Ce champ a été renommé à partir de « Taille VARCHAR maximale » dans Tableau 2024.3, mais il remplit la même fonctionnalité. Il définit le `default_varchar_size parameter` pour le pilote ODBC, ce qui limitera la taille du champ renvoyé à Tableau. Pour plus d’informations, consultez [Configuration ODBC et paramètres de connexion](https://docs.snowflake.com/en/developer-guide/odbc/odbc-parameters "lien externe vers la documentation Snowflake") dans la documentation de Snowflake.

### Erreur : \[Snowflake\]\[Assistance\] (40470) Erreur de conversion au niveau de la colonne... valeur numérique hors plage. Code d’erreur : A3E43C3B

Cette erreur a été ajoutée pour alerter les clients lorsqu’une source de données Snowflake comporte un champ de données de type `NUMERIC` contenant une valeur numérique qui se situe en dehors de la plage autorisée de `Number (Whole)` prise en charge par Tableau.

Dans les connexions Snowflake avec Tableau, les champs de données de type `NUMERIC` sont récupérés en tant que champs `SQL_C_SBIGINT` lorsque `Number (Whole)` est utilisé. Les valeurs de la plage `Number (Whole)` s’étendent de `-9,223,372,036,854,775,808` à `9,223,372,036,854,775,807`. Les types de données `NUMERIC` ont une précision maximale de 38 chiffres.

Pour résoudre ce problème, remplacez le type de données `Number (Whole)` du ou des champ(s) problématique(s) par `Number (Decimal)` ou `String`.

- Avec l’aide de votre administrateur de base de données, identifiez le champ susceptible de contenir une valeur dépassant la plage autorisée.
- Vous pouvez également remplacer un par un tous les types de données `Number (Whole)` de votre connexion de données par `Number (Decimal)` ou `String` jusqu’à ce que l’erreur ne s’affiche plus.

Pour plus d’informations sur la modification des type de données des champs dans Tableau, consultez [Types de données](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_typesandroles_datatypes.htm "Modifier les types de champs dans Tableau").

### Erreur : PROGRAMMATIC\_ACCESS\_TOKEN NO 390422 INCOMING\_REQUEST\_BLOCKED

Lorsque vous ouvrez du contenu qui se connecte à Snowflake avec un jeton d’accès programmatique intégré, cette erreur indique que l’adresse IP du client ne figure pas sur la liste d’autorisations.

Pour résoudre ce problème, assurez-vous que l’adresse IP du client mentionnée dans le message d’erreur est ajoutée à la liste d’autorisations Snowflake. Pour plus d’informations, consultez la documentation Snowflake sur [l’utilisation de jetons d’accès programmatique pour l’authentification](https://docs.snowflake.com/en/user-guide/programmatic-access-tokens#label-pat-prerequisites-network).

## Foire aux questions

J’ai une erreur « Ce champ XXX n’existe pas ». Que dois-je faire?

Cette erreur apparaît lorsque vous utilisez un champ de calcul, l’ajoutez à la feuille de calcul et remplacez la source de données par les données Snowflake (CustomSQL).

Utilisez la fonction **Remplacer les références de champ** pour résoudre l’erreur. Pour plus d’informations sur le remplacement des références de champ, reportez-vous à la rubrique [Remplacer les références de champ](https://help.tableau.com/current/pro/desktop/fr-ca/howto_connect.htm).

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-ca/design_and_analyze.htm) – Lancez votre analyse de données.

## Autres articles de cette section