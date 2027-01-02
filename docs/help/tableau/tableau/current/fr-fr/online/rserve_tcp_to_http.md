---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0554170d4f495b08310aa9443df466c55234d2c661fb015313a2f138e3804498
title: Migration des connexions Rserve de TCP vers HTTP
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/rserve_tcp_to_http.md
canonical_url: https://help.tableau.com/current/online/fr-fr/rserve_tcp_to_http.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8d8e989b124a23723211d13a3e9a6b96f20910f95be4e0226f92e363daba2eed
description: Migrate Rserve analytics extension connections from TCP to HTTP to get model calculations, the Function Explorer, and higher limits.
---
[Passer au contenu principal](#main-content)

# Migration des connexions Rserve de TCP vers HTTP

Dès octobre 2026, vous pouvez vous connecter à Rserve via HTTP.Avant octobre 2026, Tableau communiquait avec Rserve uniquement au niveau de la couche transport (TCP).Une connexion Rserve via HTTP utilise l’[API Extensions analytiques](https://tableau.github.io/analytics-extensions-api/) et présente donc les mêmes avantages que TabPy et d’autres extensions analytiques dans Tableau :

- Accédez aux sections [Calculs du modèle](https://help.tableau.com/current/pro/desktop/fr-fr/r_connection_manage.htm#directly-query-external-analytics-models) et [Explorateur de fonctions personnalisées](https://help.tableau.com/current/pro/desktop/fr-fr/r_connection_manage.htm#custom-functions-explorer-for-deployed-models).
- Les demandes simples envoyées à votre extension sont jusqu’à 10 fois plus rapides.
- La limite de charge utile passe de 6 Mo à 100 Mo.
- Le délai d’expiration de la demande passe de 30 secondes à 60 minutes.

**Remarque** : Rserve via TCP n’a pas de date d’obsolescence, mais à terme, Rserve ne sera disponible que via HTTP.Si vous migrez dès maintenant, vous bénéficiez immédiatement des avantages de Rserve via HTTP et vous n’aurez pas besoin d’intervenir ultérieurement.

La migration est un processus ponctuel :

1. [Étape 1 : Configurer un point de terminaison HTTP pour Rserve](#step1RserveHTTP)
2. [Étape 2 : Remplacer ou mettre à jour la connexion Rserve](#step2RserveHTTP) - Au choix :
    - **Créer une nouvelle connexion HTTP à Rserve**.Cette approche vous permet de laisser la connexion existante telle quelle pendant que vous créez et testez une nouvelle connexion Rserve.Vous devrez modifier vos classeurs un par un pour terminer la migration.
    - **Modifier votre connexion Rserve existante afin qu’elle utilise HTTP**.Cette approche est plus rapide, mais met automatiquement à jour la connexion pour tous les classeurs qui l’utilisent.
3. (Facultatif) [Étape 3 : Mettre à jour les connexions aux classeurs](#step3RserveHTTP) - Si vous choisissez de créer une nouvelle connexion HTTP à Rserve, vous devrez mettre à jour tous les classeurs utilisant l’ancienne connexion afin qu’ils utilisent la nouvelle connexion.

Pour des informations générales sur la configuration des extensions analytiques, consultez .[Configurer les connexions avec les extensions analytiques](https://help.tableau.com/current/online/fr-fr/config_r_tabpy.htm)..Pour plus d’informations sur l’utilisation des extensions analytiques dans les classeurs, consultez [Transmettre des expressions avec les extensions analytiques](https://help.tableau.com/current/pro/desktop/fr-fr/r_connection_manage.htm) dans l’_Aide de Tableau Desktop et de la création Web_.

## Impact sur les utilisateurs

Une fois les connexions Rserve migrées vers HTTP, l’impact devrait être faible ou nul pour les auteurs et les utilisateurs métier.L’expérience analytique ne change pas, à l’exception de performances potentiellement plus rapides et de l’accès à l’Explorateur de fonctions.Le contenu existant continuera de fonctionner après la mise à jour de sa connexion.

## Étape 1 : Configurer un point de terminaison HTTP pour Rserve

Pour migrer Rserve de TCP vers HTTP, remplacez votre connexion Rserve existante par une connexion qui fonctionne via l’API Extensions analytiques.Vous pouvez utiliser n’importe quelle méthode, tant qu’elle implémente l’API Extensions analytiques, en particulier les points de terminaison `/info` et `/evaluate`.

Nous recommandons [RestRserve](https://restrserve.org/), qui est la méthode décrite dans cette section.Sinon, vous pouvez utiliser [Posit Connect](https://docs.posit.co/connect/admin/integrations/tableau/) (précédemment RStudio Connect) comme intégration du langage R, mais cette méthode nécessite de modifier les classeurs existants.

Pour un exemple d’utilisation de RestRserve, consultez [Example - RestRserve](https://tableau.github.io/analytics-extensions-api/docs/ae_example_rserve.html "Exemple RestRserve sur GitHub") sur le site GitHub de l’API Tableau Analytics Extensions.

## Étape 2 : Remplacer ou mettre à jour la connexion Rserve

Les nouvelles connexions Rserve utilisent HTTP par défaut.Pour basculer une connexion entre HTTP et TCP, cliquez sur Utiliser TCP ou Utiliser HTTP dans le coin supérieur droit de la boîte de dialogue de connexion Rserve.L’option change selon le type de connexion configuré.Pour les connexions HTTP par défaut, la boîte de dialogue se présente comme suit :

![Boîte de dialogue Nouvelle connexion HTTP à Rserve avec le lien Utiliser TCP dans le coin supérieur droit et des champs pour le nom de la connexion, le nom d’hôte, le port, le nom d’utilisateur et le mot de passe.](/tableau/current/fr-fr/online/fr-fr/Img/rserve-http-connection-dialog.png)

Basculez vers une connexion HTTP Rserve de l’une des deux manières suivantes :

- **Créer une nouvelle connexion** : créez une nouvelle connexion avec Rserve comme type de connexion (qui utilisera HTTP par défaut) tout en conservant votre connexion TCP existante.
    
    Cette approche vous permet de créer et de tester la nouvelle connexion avec un ou plusieurs classeurs pour vous assurer qu’elle fonctionne comme prévu.Vous devez ensuite basculer chaque classeur de l’ancienne connexion vers la nouvelle.Une fois que tous les classeurs sont mis à jour pour utiliser la nouvelle connexion, vous pouvez supprimer l’ancienne connexion.
    
    Pour plus de détails, consultez [Configurer les connexions avec les extensions analytiques](https://help.tableau.com/current/online/fr-fr/config_r_tabpy.htm#configure-analytics-extensions-settings).
    
    ou
- **Modifier la connexion sur place** : modifiez la connexion Rserve existante et passez de TCP à HTTP en cliquant sur Utiliser HTTP.
    
    Cette approche vous permet de mettre rapidement à jour tous les classeurs en modifiant la connexion Rserve existante.Une fois la modification effectuée, tout classeur utilisant la connexion existante basculera automatiquement sur la connexion mise à jour avec HTTP.
    
    **Important** : la modification de la connexion sur place bascule immédiatement chaque classeur utilisant la connexion vers HTTP.C’est pourquoi il est recommandé de tester votre nouveau point de terminaison HTTP à l’aide d’un seul classeur avant de modifier la connexion existante.

## Étape 3 : Mettre à jour les connexions aux classeurs

Si vous avez créé une nouvelle connexion au lieu de modifier la connexion existante, après avoir testé la nouvelle connexion HTTP pour vérifier qu’elle fonctionne, mettez à jour la connexion dans chaque classeur qui utilise l’extension analytique Rserve.Vous pouvez soit procéder manuellement en suivant les étapes de dans l’Aide de Desktop et de la création Web, soit automatiser le processus à l’aide de la méthode d’API [Mettre à jour l’extension analytique pour le classeur](https://help.tableau.com/current/api/rest_api/fr-fr/REST/TAG/index.html#tag/Analytics-Extensions-Settings-Methods/operation/AnalyticsExtensionsService_updateWorkbookWithConnection).