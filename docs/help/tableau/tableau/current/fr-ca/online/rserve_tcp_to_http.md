---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 67a1185a000456f448508ab944d1259789cee79c458371ff1c54d6c1edf6f78b
title: Migrer les connexions Rserve de TCP vers HTTP
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/rserve_tcp_to_http.md
canonical_url: https://help.tableau.com/current/online/fr-ca/rserve_tcp_to_http.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 46eddbd4d99383c2920d26d26d50ec072caef9c1a1d71405ca8af7eef6c31e36
description: Migrate Rserve analytics extension connections from TCP to HTTP to get model calculations, the Function Explorer, and higher limits.
---
[Passer au contenu principal](#main-content)

# Migrer les connexions Rserve de TCP vers HTTP

Depuis octobre 2026, vous pouvez vous connecter à Rserve via HTTP.Avant octobre 2026, Tableau communiquait avec Rserve uniquement au niveau de la couche de transport (TCP).Une connexion à Rserve via HTTP utilise l’[API Extensions d’analytique](https://tableau.github.io/analytics-extensions-api/). Elle offre les mêmes avantages que TabPy et d’autres extensions d’analytique dans Tableau :

- Accédez aux [calculs de modèle](https://help.tableau.com/current/pro/desktop/fr-ca/r_connection_manage.htm#directly-query-external-analytics-models) et à l’[explorateur de fonctions](https://help.tableau.com/current/pro/desktop/fr-ca/r_connection_manage.htm#custom-functions-explorer-for-deployed-models).
- Les requêtes simples adressées à votre extension sont jusqu’à 10 fois plus rapides.
- La limite de charge utile passe de 6 Mo à 100 Mo.
- Le délai d’expiration de la requête passe de 30 secondes à 60 minutes.

**Remarque** : Rserve via TCP n’a pas de date d’obsolescence, mais à terme, Rserve ne sera accessible que par HTTP.En migrant dès maintenant, vous bénéficiez immédiatement des avantages de Rserve via HTTP, sans avoir à intervenir ultérieurement.

La migration est un processus ponctuel :

1. [Étape 1 : Configuration d’un point de terminaison HTTP pour Rserve](#step1RserveHTTP)
2. [Étape 2 : Remplacement ou mise à jour de la connexion Rserve](#step2RserveHTTP) - Deux possibilités :
    - **Créez une nouvelle connexion HTTP Rserve**.Cette approche vous permet de conserver la connexion existante le temps de créer et de tester une nouvelle connexion Rserve.Vous devrez modifier vos classeurs un à un pour terminer la migration.
    - **Modifiez votre connexion Rserve existante pour qu’elle utilise HTTP**.Cette approche est plus rapide, mais elle met automatiquement à jour la connexion pour tous les classeurs qui l’utilisent.
3. (Facultatif) [Étape 3 : Mise à jour des connexions du classeur](#step3RserveHTTP) - Si vous choisissez de créer une nouvelle connexion HTTP Rserve, vous devrez mettre à jour tous les classeurs qui utilisent l’ancienne connexion pour qu’ils utilisent la nouvelle connexion.

Pour obtenir des informations générales sur la configuration des extensions d’analytique, consultez .[Configurer les connexions avec les extensions d’analytique](https://help.tableau.com/current/online/fr-ca/config_r_tabpy.htm)..Pour plus d’informations sur l’utilisation des extensions d’analytique dans les classeurs, consultez [Transmettre des expressions avec les extensions d’analytique](https://help.tableau.com/current/pro/desktop/fr-ca/r_connection_manage.htm) dans l’_Aide de Tableau Desktop et de la création Web_.

## Impact sur les utilisateurs

Après la migration des connexions à Rserve vers HTTP, les auteurs et les utilisateurs métier ne devraient remarquer que peu de changements, voire aucun.L’expérience analytique ne change pas, sauf que les performances pourraient être meilleures et que vous aurez accès à l’Explorateur de fonctions.Le contenu existant continuera de fonctionner une fois sa connexion mise à jour.

## Étape 1 : Configuration d’un point de terminaison HTTP pour Rserve

La migration de Rserve de TCP vers HTTP consiste à remplacer votre connexion Rserve actuelle par une connexion qui fonctionne via l’API d’extensions d’analytique.Toute méthode est acceptable si elle implémente l’API d’extensions d’analytique, notamment les points de terminaison `/info` et `/evaluate`.

Nous recommandons [RestRserve](https://restrserve.org/), la méthode décrite dans cette section.Vous pouvez également utiliser [Posit Connect](https://docs.posit.co/connect/admin/integrations/tableau/) (anciennement RStudio Connect) comme intégration de R, mais il faudra alors modifier les classeurs existants.

Pour obtenir un exemple avec RestRserve, consultez l’[Exemple - RestRserve](https://tableau.github.io/analytics-extensions-api/docs/ae_example_rserve.html "Exemple RestRserve sur GitHub") sur le site GitHub de l’API d’extensions d’analytique Tableau.

## Étape 2 : Remplacement ou mise à jour de la connexion Rserve

Les nouvelles connexions Rserve utilisent HTTP par défaut.Pour passer d’une connexion HTTP à une connexion TCP, cliquez sur Utiliser TCP ou Utiliser HTTP dans le coin supérieur droit de la boîte de dialogue de connexion Rserve.L’option changera selon le type de connexion configuré.Pour les connexions HTTP par défaut, la boîte de dialogue se présente comme suit :

![La boîte de dialogue Nouvelle connexion HTTP Rserve affiche le lien « Utiliser TCP » en haut à droite, ainsi que les champs Nom de la connexion, Nom d’hôte, Port, Nom d’utilisateur et Mot de passe.](/tableau/current/fr-ca/online/fr-ca/Img/rserve-http-connection-dialog.png)

Vous pouvez passer à une connexion HTTP Rserve de deux façons :

- **Créer une nouvelle connexion** : créez une nouvelle connexion avec Rserve comme type de connexion (qui utilisera par défaut HTTP) tout en conservant votre connexion TCP existante.
    
    Cette approche permet de créer et de tester la nouvelle connexion avec un ou plusieurs classeurs pour s’assurer qu’elle fonctionne comme prévu.Vous devez ensuite basculer chaque classeur de l’ancienne connexion à la nouvelle.Lorsque tous les classeurs ont été mis à jour pour utiliser la nouvelle connexion, vous pouvez supprimer l’ancienne connexion.
    
    Pour plus de détails, consultez [Configurer les connexions avec les extensions d’analytique](https://help.tableau.com/current/online/fr-ca/config_r_tabpy.htm#configure-analytics-extensions-settings).
    
    ou
- **Modifier la connexion existante** : modifiez la connexion Rserve existante et passez de TCP à HTTP en cliquant sur Utiliser HTTP.
    
    Cette approche vous permet d’accélérer la mise à jour de tous les classeurs en modifiant la connexion Rserve existante.Une fois la modification effectuée, tout classeur qui utilise la connexion existante basculera automatiquement à la connexion mise à jour avec HTTP.
    
    **Important** : La modification de la connexion existante fait passer immédiatement à HTTP chaque classeur qui utilise la connexion.Pour cette raison, vous devez tester votre nouveau point de terminaison HTTP dans un seul classeur avant de modifier la connexion existante.

## Étape 3 : Mise à jour des connexions du classeur

Si vous avez créé une nouvelle connexion au lieu de modifier la connexion existante, après avoir testé le fonctionnement de la nouvelle connexion HTTP, mettez à jour la connexion dans chaque classeur qui utilise l’extension d’analytique Rserve.Vous pouvez effectuer cette opération manuellement en suivant les étapes décrites dans de l’aide de Desktop et de la création Web, ou automatiser le processus en utilisant la méthode de l’API [Mettre à jour l’extension d’analytique pour le classeur](https://help.tableau.com/current/api/rest_api/fr-ca/REST/TAG/index.html#tag/Analytics-Extensions-Settings-Methods/operation/AnalyticsExtensionsService_updateWorkbookWithConnection).