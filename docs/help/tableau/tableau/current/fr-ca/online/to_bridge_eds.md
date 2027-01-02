---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dc05d507bdf48b4a921780106db4a87262328722a5af71aa450bf490396b9d6b
title: Utilisation de sources de données intégrées
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/to_bridge_eds.md
canonical_url: https://help.tableau.com/current/online/fr-ca/to_bridge_eds.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0559c7fe8a6548afb00d1cd4173adaf36585cf402d2d95b8246bbcd820111b59
description: Use embedded data sources with Tableau Bridge.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Utilisation de sources de données intégrées

Tableau Bridge prend en charge les sources de données intégrées et les sources de données publiées. Avec la prise en charge des sources de données intégrées, le contenu existant qui requiert Bridge peut être migré en l’état plutôt que de convertir les sources de données intégrées en sources de données publiées.

**Remarque** : Pour les connexions d’actualisation d’extraits Bridge qui contiennent des sources de données intégrées, vous pouvez combiner des données provenant de plusieurs sources. Voir [Plusieurs scénarios de connexion](https://help.tableau.com/current/online/fr-ca/to_bridge_manage.htm).

## Considérations

- Bridge peut prendre en charge jusqu’à 16 requêtes en direct par client. La prise en charge des sources de données intégrées crée un nombre supplémentaire par rapport au quota de données actualisées.
- Consultez [Capacité du site Bridge](https://help.tableau.com/current/online/fr-ca/to_bridge_site_capacity.htm) pour plus d'information sur l’impact de Tableau Bridge sur la capacité du site.
- Lorsque des données sont intégrées dans le classeur, elles sont exclusives au classeur et ne sont pas accessibles aux autres utilisateurs de Tableau Desktop. Vous pouvez définir des programmations d’actualisation d’extrait comme vous le feriez pour les sources de données que vous publiez.
- Chaque source de données intégrée a une connexion de données séparée. Les performances peuvent être affectées lors de la connexion à des données en double, par exemple si on se connecte aux mêmes données d’origine et que chaque classeur a sa propre programmation d’actualisation.
- Les tâches planifiées existantes seront acheminées vers Bridge une fois que les mappages du pool et la liste d’autorisations du réseau privé pour la source de données auront été configurés. En effet, le type de réseau pour les sources de données intégrées est déterminé par les mappages du pool et la liste d’autorisations du réseau privé.
- Une source de données publiée constitue généralement la meilleure option pour les tâches d’actualisation d’extraits de longue durée. Pour plus d’informations, consultez [Optimisation des performances d’actualisation Bridge](https://help.tableau.com/current/online/fr-ca/to_bridge_eds_performance.htm).
- Les extraits intégrés actualisés à l’aide de Tableau Bridge utilisent des requêtes en direct. L’extrait est écrit sur le serveur Tableau Cloud plutôt que sur l’ordinateur client Tableau Bridge. Par conséquent, tenez compte du délai d’expiration des requêtes en direct lorsque vous planifiez l’utilisation des extraits intégrés dans votre entreprise. Consultez [Limites de délai d’expiration](https://help.tableau.com/current/online/fr-ca/to_bridge_scale.htm#timeout).

### Limites

- Les anciennes programmations Bridge ne sont pas prises en charge.
- Le pool par défaut ne prend pas en charge les sources de données intégrées. Vous devez utiliser un pool qui a été configuré. Pour plus d’informations, consultez [Configurer le pool de clients Bridge](https://help.tableau.com/current/online/fr-ca/to_enable_bridge_live_connections.htm).
- Les connexions en direct pour les données de fichiers (tels que .cvs et .xlsx) ne sont pas prises en charge par Bridge lorsque la connexion est une source de données intégrée.
- Les actualisations d’extraits pour les fichiers de source de données intégrées sont prises en charge sur le client Bridge Windows. Vous devez utiliser un pool configuré pour les sources de données intégrées et le chemin d’accès du fichier doit utiliser le format UNC. Tableau vous recommande de limiter la taille des fichiers à 5 Go.
- Les données de fichiers ne sont pas prises en charge sur Bridge pour Linux pour les conteneurs.
- Les classeurs publiés avec l’API REST de Tableau ou les outils qui utilisent l’API (comme Content Migration Tool) ne prennent pas en charge les actualisations de données via Tableau Bridge si les sources de données sont intégrées.
    - Cette limitation concerne également les classeurs téléversés manuellement via l’option « Téléverser » directement dans l’interface Web de Tableau Cloud.
    - Pour les fichiers Excel ou plats pointant vers un chemin d’accès UNC, la publication avec l’API REST va générer l’erreur [`FAKEPATH`](https://help.salesforce.com/s/articleView?id=005232592&type=1). Cette erreur survient car le processus de publication basé sur l’API n’arrive pas à identifier correctement le chemin d’accès du fichier local ou réseau pour le client Bridge.
    - Solution : pour s’assurer que les sources de données Excel intégrées peuvent être actualisées correctement avec Tableau Bridge, vous devez publier le classeur directement depuis Tableau Desktop. Nous vous recommandons également de publier la source de données séparément sur Tableau Cloud, puis de connecter le classeur à cette source de données publiée.

### Source de données intégrée avec une connexion en direct

1. Configurez les mappages de pools pour la source de données. Pour plus d’informations, consultez [Configurer le pool de clients Bridge](https://help.tableau.com/current/online/fr-ca/to_enable_bridge_live_connections.htm).
2. Dans Tableau Desktop, définissez la connexion à la source de données sur En direct.
3. Dans la feuille de calcul, cliquez sur Server \> Publier un classeur.

![](/tableau/current/fr-ca/online/fr-ca/Img/bridge_eds_wb.png)

5. Pour afficher les sources de données intégrées dans le classeur, cliquez sur Sources de données.

![](/tableau/current/fr-ca/online/fr-ca/Img/bridge_eds_ds.png)

7. Cliquez sur Publier.

Une fois le classeur publié, il est rendu avec les sources de données qu’il contient.

### Source de données intégrée avec une connexion d’extrait

1. Configurez les mappages de pools pour la source de données. Pour plus d’informations, consultez [Configurer le pool de clients Bridge](https://help.tableau.com/current/online/fr-ca/to_enable_bridge_live_connections.htm).
2. Dans Tableau Desktop, définissez la connexion à la source de données sur Extrait.
3. Cliquez sur la feuille de calcul et dans le formulaire Enregistrer l’extrait sous, entrez un nom pour la source de données d’extrait.
4. Dans la feuille de calcul, cliquez sur Server \> Publier un classeur.

![](/tableau/current/fr-ca/online/fr-ca/Img/bridge_EDS_extract2.png)

6. (Facultatif) Dans le menu Gérer les sources de données, sélectionnez Autoriser l’accès à l’actualisation.

![](/tableau/current/fr-ca/online/fr-ca/Img/bridge_EDS_extract_access.png)

8. Cliquez sur Publier.

Une fois le classeur publié, il est rendu avec les sources de données qu’il contient.

### Modifier la source de données

En option, après avoir publié le classeur, vous pouvez modifier le type de connexion de En direct à Extrait à partir de l’onglet Sources de données ou du classeur. Vous pouvez également modifier le type de connexion d’Extrait à En direct à partir du classeur.

Pour modifier le type de connexion de En direct à Extrait depuis l’onglet Sources de données :

1. Accédez à l’onglet Source de données.
2. Dans le menu Actions, sélectionnez Extrait.

![](/tableau/current/fr-ca/online/fr-ca/Img/bridge_eds_extract.png)

Pour modifier le type de connexion de En direct à Extrait depuis le classeur :

1. Accédez à l’onglet Vue.
2. Cliquez sur Modifier le classeur.

![](/tableau/current/fr-ca/online/fr-ca/Img/bridge_eds_edit_workbook.png)

4. Cliquez sur l’onglet Source de données dans le coin inférieur gauche, puis cliquez sur Extrait dans le coin supérieur droit.
5. Cliquez sur Créer un extrait.

Lorsque la source de données d’un classeur est modifiée en Extrait, une tâche est automatiquement créée.

Pour modifier le type de connexion d’Extrait à En direct, modifiez la connexion à partir du classeur. Ne modifiez pas la source de données d’Extrait à En direct à partir de l’onglet Sources de données.

1. Accédez à l’onglet Vue.
2. Cliquez sur Modifier le classeur.

![](/tableau/current/fr-ca/online/fr-ca/Img/bridge_eds_edit_workbook.png)

4. Cliquez sur l’onglet Source de données dans le coin inférieur gauche, puis cliquez sur En direct dans le coin supérieur droit.
5. Cliquez sur Publier et actualisez la page du classeur.

### Afficher les tâches d’actualisation

Plusieurs types de tâches sont disponibles sur la page Tâches.

Pour les sources de données intégrées qui utilisent Bridge, le type de tâche est Actualisation/Création d’extrait. Pour les sources de données publiées qui utilisent le client Bridge, le type de tâche est Actualisation Bridge.

![](/tableau/current/fr-ca/online/fr-ca/Img/bridge_eds_jobs2.png)

> [!IMPORTANT]
> 
> **Remarque** : En modifiant le type de connexion du classeur publié de En direct à Extrait, une tâche planifiée est créée. Cependant, le type de tâche n’indique pas que le client Bridge a été utilisé comme source de données pour l’actualisation de la tâche planifiée ou lors de l’exécution de l’option Actualiser maintenant. Le type de tâche est Actualisation/Création d’extrait.

### Actualiser un extrait

Vous pouvez actualiser des extraits de données hébergés chez la plupart des fournisseurs de données infonuagiques directement sur Tableau Cloud.

1. Connectez-vous au site Tableau Cloud sur lequel la source de données est publiée.
2. Sur la page Sources de données, sélectionnez l’icône Plus d’actions (…) en regard de la source de données à actualiser, puis sélectionnez Actualiser les extraits dans le menu.

![](/tableau/current/fr-ca/online/fr-ca/Img/bridge_edsextract_refresh.png)

4. Cette dernière action actualise les programmations d’extraits, mais n’exécute pas l’actualisation immédiatement. Pour exécuter l’actualisation, accédez à l’onglet Actualisations d’extraits, sélectionnez l’icône Plus d’actions (…) en regard de la source de données, puis cliquez sur Exécuter maintenant.

## Autres articles de cette section