---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5e28c5d96a220337453869c093f18244e6343d80033ef059620112ef23bd8034
title: Transmettre des expressions avec les extensions d’analytiques
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/r_connection_manage.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/r_connection_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3f5451ef02b137e8120e824f854c384a39d2c58dd61b691e7fa240793e9c359b
description: Configure analytics extensions and pass expressions using SCRIPT functions.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Transmettre des expressions avec les extensions d’analytiques

Depuis la version 2021.2, vous pouvez désormais créer plusieurs connexions d’extensions analytiques pour chaque site. Les versions antérieures à 2021.2 sont limitées à une seule extension d’analytique pour n’importe quel site.

Après avoir créé une connexion à une extension d’analytique, vous pouvez communiquer avec votre service externe via des champs calculés. Chaque champ calculé utilise les [Fonctions SCRIPT pour les expressions](#SCRIPT), fonctionnant comme un calcul de table.

**Important :** Depuis la version 2026.3.0, les nouvelles connexions Rserve utilisent par défaut HTTP au lieu de TCP.Les connexions Rserve via TCP pourront toujours être configurées et, si aucune date d’obsolescence n’est programmée actuellement pour les connexions TCP, elles _deviendront_ à terme obsolètes.

Une fois obsolète, toutes les connexions à Rserve nécessiteront HTTP.Nous vous recommandons de migrer vos connexions TCP Rserve existantes vers HTTP avant l’obsolescence.Si vous le faites maintenant, aucune modification supplémentaire ne sera requise lorsque TCP Rserve sera totalement obsolète.Pour savoir comment faire passer une connexion Rserve existante de TCP à HTTP, consultez Migrer les connexions Rserve de TCP à HTTP dans la documentation de [Tableau Cloud](https://help.tableau.com/current/online/fr-ca/rserve_tcp_to_http.htm) ou de Tableau Server ([Windows](https://help.tableau.com/current/server/fr-ca/rserve_tcp_to_http.htm) | [Linux](https://help.tableau.com/current/server-linux/fr-ca/rserve_tcp_to_http.htm)).

## Configurer une extension d’analytique

Tableau prend en charge les connexions à des extensions analytiques via un ensemble de fonctions SCRIPT. Avant de pouvoir transmettre des fonctions SCRIPT à votre extension d’analytique, vous devez configurer votre connexion au service.

1. Dans Tableau Desktop, cliquez sur le menu Aide, puis sélectionnez Paramètres et Performances > Gérer la connexion à l’extension d’analytique. Sélectionnez le service analytique auquel vous souhaitez vous connecter. Les connexions MATLAB sont gérées par l’API extension d’analytique.
    
    ![Une boîte de dialogue des types de connexion possibles, notamment Tabpy, Einstein Discovery, Rserve et API d’extension d’analytique](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/external_analytics_01.png)
2. Sélectionnez et configurez votre service d’analyse.
    
    <table style="width: 100%;"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td>Si vous utilisez <span class="uicontrol">Einstein Discovery</span>, sélectionnez Activer. Votre navigateur par défaut s’ouvrira, vous permettant d’autoriser la connexion à Salesforce. Après la connexion, accédez à la section <a href="#Einstein" class="xref">Einstein Discovery</a> de cette rubrique d’aide pour continuer.</td><td>Pour tous les autres services (TabPy, Matlab et Rserve), l’une des boîtes de dialogue suivantes s’affiche. Notez que, depuis la version&nbsp;2026.3.0, les connexions Rserve utilisent HTTP par défaut, mais vous donnent la possibilité d’utiliser l’ancien protocole TCP.</td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/fr-ca/Img/external_analytics_05.png" alt="Une boîte de dialogue avec un message pour se connecter à Einstein Discovery."></td><td><img src="https://help.tableau.com/current/pro/desktop/fr-ca/Img/external_analytics_04.png" alt="Gérer le formulaire de connexion aux extensions d’analytique."></td></tr></tbody></table>
3. Entrez ou sélectionnez un nom de serveur en spécifiant un domaine ou une adresse IP.
    
    Si votre serveur utilise le chiffrement SSL, sélectionnez l’option Nécessite SSL. Tableau lira les certificats installés dans le magasin de clés du système d’exploitation pour établir la connexion sécurisée.
    
    Remarque : Tableau prend uniquement en charge les certificats encodés au format PEM lors de la connexion à TabPy ou Rserve.
4. Spécifiez un port.
    - Le port 6311 est le port par défaut pour les serveurs Rserve en texte clair.
    - Le port 4912 est le port par défaut pour les serveurs Rserve chiffrés SSL.
    - Le port 9004 est le port par défaut de TabPy.
5. Cliquez sur Tester la connexion.
6. Cliquez sur Enregistrer.

Si aucune connexion ne peut être établie, un message d’erreur s’affiche. Cliquez sur Afficher les détails dans le message pour afficher les éventuelles informations de diagnostic renvoyées par le serveur.

### Configuration des extensions d’analytique dans la création Web

Lors de l'utilisation de la création Web Tableau Cloud, sélectionnez Analyse \> Extension d’analytique > Gérer la connexion....

Sélectionnez le type de connexion que vous souhaitez établir, puis remplissez les informations de connexion requises.

![la boîte de dialogue Modifier les connexions pour tabpy](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/analytics-extensions-edit-connection.png)

- Pour Tableau Server, voir « Configurer la connexion avec les extensions analytiques » ([Windows](https://help.tableau.com/current/server/fr-ca/config_r_tabpy.htm) | [Linux](https://help.tableau.com/current/server-linux/fr-ca/config_r_tabpy.htm)).

### Utilisation des extensions d’analytique dans la création Web

Pour utiliser une extension d’analytique, sélectionnez Analyse \> Extension d’analytique > Explorateur de fonctions personnalisées..., puis choisissez l’extension d’analytique que vous souhaitez utiliser pour le classeur. Vous ne pouvez utiliser qu’une seule extension d’analytique par classeur.

![La boîte de dialogue Connexions des extensions d’analytique montrant la connexion Tabpy étant sélectionnée](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/analytics-extensions-choose-connection.png)

## Fonctions SCRIPT pour les expressions

Une série de quatre fonctions SCRIPT permet de transmettre des expressions à des extensions d’analytique et d’obtenir un résultat. Ces fonctions sont les suivantes :

- `SCRIPT_BOOL`
- `SCRIPT_INT`
- `SCRIPT_REAL`
- `SCRIPT_STR`

Consultez [Fonctions SCRIPT\_](https://help.tableau.com/current/pro/desktop/fr-ca/functions_functions_tablecalculation.htm#SCRIPTfunc) pour obtenir des détails et des exemples.

Étant donné que la connexion à une extension d’analytique implique un certaine surcharge, la solution la plus efficace consiste souvent à transmettre les données toutes à la fois plutôt que comme valeurs de lignes individuelles dès que possible. Par exemple, si vous activez l’adressage sur Cellule (par exemple en cliquant sur le champ dans la vue et en choisissant Calculer dans > Cellule), Tableau envoie un appel séparé par ligne (créé par chaque repère dans la visualisation) à l’extension d’analytique. Selon la taille des données, cela peut entraîner un très grand nombre d’appels individuels.

**Remarque** : Les appels s’attendent à ce qu’une seule colonne soit retournée avec le même nombre de lignes que ce qui a été envoyé à la fonction.

Pour s’assurer que des appels efficaces sont effectués vers l’extension d’analytique, la manière la plus simple consiste à accéder à Modifier le calcul de table et à sélectionner des Dimensions spécifiques, puis à cocher la case à côté de chaque dimension pour mettre cette dimension sur l’adressage. Il en résulte un seul appel d’extension d’analytique pour l’ensemble de la visualisation. Toute dimension non cochée sera partitionnée, générant un appel distinct pour chaque membre de la visualisation. Si la visualisation comprend de nombreux repères, il peut être avantageux de sélectionner Suspendre les mises à jour automatiques lors de la sélection des dimensions pour éviter des exécutions fréquentes du calcul avant qu’il soit correctement calculé.

![](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/r_extentions_IMG.png)

## Interrogez directement des modèles d’analyse externes

Une série de quatre fonctions peut interroger directement un modèle déployé dans votre extension d’analyse. Cela peut vous éviter d’avoir à écrire de longs calculs dans une fonction de script. Collectivement, ceux-ci sont connus sous le nom de fonctions `MODEL_EXTENSION`, et tout comme les fonctions de script mentionnées ci-dessus, il existe quatre itérations :

- `MODEL_EXTENSION_BOOL`
- `MODEL_EXTENSION_INT`
- `MODEL_EXTENSION_REAL`
- `MODEL_EXTENSION_STR`

Les quatre fonctions ne diffèrent que par les valeurs qu’elles renvoient. Une fonction `MODEL_EXTENSION_BOOL` renvoie une valeur booléenne, par exemple. Pour utiliser les fonctions MODEL\_EXTENSION, vous devez disposer d’un modèle déployé dans votre service d’analyse externe, et le service d’analyse externe doit autoriser les requêtes directes de ce modèle.

Remarque : actuellement, seuls les modèles TabPy prennent en charge les fonctions MODEL\_EXTENSION.

### Parties de la fonction MODEL\_EXTENSION

![](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/r_extentions_IMG_4.png)

**A.** Le modèle que vous invoquez. Le nom du modèle doit correspondre au modèle déployé.  
**B.** Les entrées du modèle. Contactez votre administrateur pour savoir quelles entrées sont attendues par le modèle que vous utilisez.  
**C.** Les valeurs transmises de Tableau au modèle.

Consultez [Fonctions de calcul de table](https://help.tableau.com/current/pro/desktop/fr-ca/functions_functions_tablecalculation.htm) pour obtenir des détails et des exemples.

Ces fonctions SCRIPT étant des fonctions de calcul de table, les concepts d’adressage et de partitionnement s’appliquent. (Pour une explication de ces concepts, consultez [Notions de base : Adressage et partitionnement](https://help.tableau.com/current/pro/desktop/fr-ca/calculations_tablecalculations.htm#Basics).) Tableau envoie un appel à l’extension d’analytique par partition. Cela signifie que pour chaque dimension sur laquelle le calcul est partitionné, un appel sera effectué pour chaque membre de cette dimension présent dans la visualisation. Pour cette raison, il est recommandé d’inclure des dimensions dans l’adressage sauf si un partitionnement est nécessaire.

## TabPy

Python est un langage de programmation de haut niveau largement utilisé à des fins de programmation générale. En envoyant des commandes Python à une extension d’analytique, vous pouvez par exemple faire des prévisions de perte de clientèle ou exécuter des analyses des sentiments.

Tableau Python Server (TabPy) fait partie de la gamme d’options d’extension de Tableau qui est en plein développement. Pour installer TabPy, consultez cette [page GitHub](https://github.com/tableau/TabPy). Pour en savoir plus sur les possibilités de Python dans Tableau, consultez [Créer des applications d’analyse avancée avec TabPy](https://www.tableau.com/fr-ca/about/blog/2017/1/building-advanced-analytics-applications-tabpy-64916) (en anglais).

### Explorateur de fonctions personnalisées pour les modèles déployés

Les modèles déployés peuvent contenir des informations de schéma qui incluent une description, le type d’arguments qu’ils prennent, leur sortie et une documentation similaire. L’explorateur de fonctions personnalisées peut lire ce schéma et fournir une documentation ponctuelle à ceux qui utilisent le modèle.

Par exemple, un modèle déployé `translateToEnglish` peut ressembler à ceci :

"translateToEnglish": {
			"description": "Translates a given input to English",
			"type": "model",
			"version": 2,
			"dependencies": \[\],
			"target": null,
			"creation\_time": 1726765000,
			"last\_modified\_time": 1726777904,
			"schema": "{'input': {'type': 'object', 
				'properties': {'phrase': {'type': 'string', 'description': 'phrase which we would like to translate'}}, 
				'required': \['phrase'\]}, 
				'sample': {'phrase': 'Danke'}, 
				'output': {'type': 'string', 'description': 'translated phrase'}}",
		"is\_public": true

L'explorateur de fonctions personnalisées affiche ces informations et montre à l'utilisateur exactement à quoi sert le modèle et ce qui doit être mis à jour pour intégrer ses données.

![L'explorateur de fonctions personnalisées affichant la description, les entrées, les sorties et la syntaxe du modèle déployé](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/custom_function_explorer.png)

#### Utilisation de l’explorateur de fonctions personnalisées

Vous devrez peut-être effectuer certaines ou toutes ces étapes, en fonction de votre configuration :

1. Déployez un serveur TabPy. Voir l’article [Documentation de TabPy sur GitHub](https://github.com/tableau/TabPy/blob/master/docs/tabpy-tools.md#deploying-a-function) pour en savoir plus.
    - **Remarque** : L’explorateur de fonctions personnalisées nécessite TabPy version 2.12.2 ou versions ultérieures. Pour mettre à jour votre version de TabPy, consultez la [Documentation GitHub](https://github.com/tableau/fr-ca/TabPy/blob/master/docs/server-install.md).
2. Démarrez un serveur Tabpy avec un modèle déployé.
3. Dans Tableau, activez la connexion de l’extension d’analytique.
    - Dans Tableau Desktop: menu Aide > Paramètres et performances > Gérer la connexion à une extension d’analytique…
    - Sur le Web : menu Analyse > Extensions d’analytique > Explorateur de fonctions personnalisées
4. Entrez le **Nom d'hôte** et le **Port**.

Une fois que vous êtes dans un classeur avec une connexion de données et des extensions d’analytique connectées à une instance TabPy en cours d'exécution, vous pouvez utiliser l'explorateur de fonctions personnalisées :

1. Sur une feuille de calcul dont la source de données est déjà connectée, accédez au menu Analyse > Explorateur de fonctions personnalisées de l’extension d’analytique (sur le Web, Analyse > Extensions d’analytique > Explorateur de fonctions personnalisées...).
2. Sélectionnez la fonction souhaitée et cliquez sur le bouton Copier vers le presse-papiers.

- Seuls les modèles comportant le paramètre `is_public=True` apparaîtront dans la liste. Ce paramètre est faux par défaut. Les modèles où `is_public=False` peuvent toujours être utilisés comme modèles des calculs d'extension, n'apparaissent simplement pas dans l'explorateur de fonctions personnalisées.
- Si l'explorateur de fonctions personnalisées semble vide ou s'il manque un modèle déployé que vous souhaitez utiliser, vérifiez si `is_public` est défini sur True pour le modèle déployé. Voir l’article [Documentation de TabPy sur GitHub](https://github.com/tableau/TabPy/blob/master/docs/tabpy-tools.md#deploying-a-function) pour en savoir plus.
- Si un modèle déployé n'a pas de schéma, l'explorateur de fonctions personnalisées est moins utile mais l’option **Copier vers le presse-papiers** est toujours disponible.

4. Créez un nouveau calcul et, pour la fonction, collez la syntaxe copiée dans le presse-papiers.
5. Remplacez n'importe quel espace réservé **Champ de saisie** par le champ de votre source de données que vous souhaitez utiliser dans le modèle.
    - Remarquez que comme pour tous les calculs de tableau, vous devrez agréger les entrées. Pour les chaînes, MIN, MAX et ATTR sont des agrégations possibles.

Einstein Discovery

Einstein Discovery est un puissant outil analytique dans Salesforce qui utilise l’apprentissage automatique pour fournir des découvertes et des prédictions. Einstein Discovery nécessite la licence Einstein Analytics Plus, la licence Tableau CRM Plus ou la licence Einstein Predictions, qui sont disponibles pour un coût supplémentaire. Pour des informations connexes, consultez [Conditions d’accès](https://help.tableau.com/current/pro/desktop/fr-ca/einstein_discovery_predictions.htm#Requirem).

Pour plus d’informations sur Einstein Discovery, consultez [Premiers pas avec Einstein Discovery](http://pages.mail.salesforce.com/gettingstarted/analytics-cloud/einstein-data-discovery/) et [Explication, prédiction et action avec Einstein Discovery](https://help.tableau.com/current/pro/desktop/fr-ca/%3Chttp://Explain, predict, and take action with Einstein Discovery in Salesforce>) dans l’aide de Salesforce. Vous pouvez également élargir vos connaissances avec le parcours [Recueil de connaissances avec Einstein Discovery](https://trailhead.salesforce.com/fr/content/learn/trails/wave_analytics_einstein_discovery) dans [Trailhead](https://trailhead.salesforce.com/fr/home).

**Remarque :** Einstein Discovery dans Tableau est optimisé par [salesforce.com](https://www.salesforce.com/). Consultez les conditions applicables dans votre contrat avec [salesforce.com](https://www.salesforce.com/).

### Intégrer les modèles Einstein Discovery dans Tableau

Avec Tableau connecté à l’extension d’analytique Einstein Discovery, vous pouvez intégrer des prédictions directement dans des champs calculés et dans des extensions de table Tableau. Dans Salesforce, utilisez le Gestionnaire de modèles pour générer automatiquement un script de calcul de table Tableau, puis collez ce script dans un champ calculé pour l’utiliser dans un classeur Tableau. Le script de calcul de table permet d’accéder aux modèles prédictifs déployés dans Salesforce en appelant l’ID de prédiction et en transmettant les données requises pour le modèle.

**Remarque** : vous pouvez éventuellement inclure des paramètres supplémentaires dans le script qui a été généré par le Gestionnaire de modèles afin de les utiliser avec des calculs de table ou des extensions de table Tableau. Pour plus d’information, consultez la section [Ajouter des paramètres facultatifs au script généré par le Gestionnaire de modèles](#OptionalParams).

#### Intégrer une prédiction dans un calcul

1. Ouvrez votre compte Einstein Discovery Salesforce et accédez au Gestionnaire de modèle. Sélectionnez un modèle à intégrer dans Tableau. Sur l’onglet modèle, sélectionnez Modifier les paramètres \> Créer le calcul de table Tableau.
    
    ![Paramètres de prédiction pour un modèle nommé « Optimiser la livraison à temps » avec un menu contextuel développé pour révéler l’option Créer un calcul de table Tableau.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/EDpredictions_calcscript_modelmgr.png)
    
    Le Gestionnaire de modèle génère un script contenant l’ID de la définition de prédiction que vous souhaitez utiliser, les champs (variables) utilisés dans le modèle et les champs sources correspondants dans Tableau.
    
    ![Une fenêtre de calcul de table Tableau avec un extrait de code.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/EDpredictions_calcscript.png)
2. Cliquez sur Copier dans le Presse-papiers.
3. Dans un classeur Tableau, sélectionnez Analyse > Créer un champ calculé, puis collez le script généré dans l’éditeur de calcul.
    
    Remplacez les noms de champ à l’intérieur de chaque fonction ATTR ou SUM par le nom du champ correspondant dans vos données Tableau, puis enregistrez le champ calculé.
    
    ![Un extrait de code qui montre un script définissant un modèle de prédiction pour une livraison à temps.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/EDpredictions_calcfieldscript.png)
    
    Le calcul peut être utilisé comme n’importe quel autre calcul Tableau. Pour plus d’informations, consultez [Fonctions SCRIPT pour les expressions](#SCRIPT) ci-dessous.
    
    Lors de son exécution, le script envoie une demande de prédiction (avec les données d’entrée) à la définition de prédiction dans Salesforce. Einstein Discovery retourne les résultats à Tableau, où ils s’affichent dans votre feuille de calcul ou tableau de bord.

#### Intégrer une prédiction dans une extension de table Tableau

Le script généré par le Gestionnaire de modèles peut également être utilisé pour créer une extension de table Tableau. Pour utiliser un script généré par le Gestionnaire de modèles pour une extension de table, supprimez la partie SCRIPT\_REAL du script et incluez uniquement le corps de la requête mis entre accolades.

#### Ajouter des paramètres facultatifs au script généré par le Gestionnaire de modèles

Vous pouvez éventuellement inclure des paramètres supplémentaires dans le script qui a été généré par le Gestionnaire de modèles. Ces paramètres sont totalement facultatifs; le script fonctionnera avec ou sans eux. Ces paramètres facultatifs peuvent être utilisés avec un champ calculé ou avec une extension de table.

<table style="width: 100%; margin-left: 0; margin-right: auto;"><colgroup><col style="width: 20%"><col style="width: 30%"><col style="width: 50%"></colgroup><thead><tr><th>Paramètres facultatifs</th><th><p>Syntaxe</p></th><th>Description</th></tr></thead><tbody><tr><td>maxMiddleValues</td><td><code>"maxMiddleValues": integer</code></td><td><p>Spécifie le nombre de prédicteurs supérieurs à retourner dans la réponse.</p><p>Défini sur un nombre entier.</p><p>Ne peut être utilisé qu’avec les modèles de régression et de classification binaire.</p></td></tr><tr><td>maxPrescriptions</td><td><code>"maxPrescriptions": integer</code></td><td><p>Spécifie le nombre maximal d’améliorations à retourner dans la réponse.</p><p>Défini sur un nombre entier.</p><p>Ne peut être utilisé qu’avec les modèles de régression et de classification binaire.</p></td></tr><tr><td>showMultiClassProbabilities</td><td><code>"showMultiClassProbabilities": boolean</code></td><td><p>Choisissez si vous souhaitez afficher les probabilités pour un modèle de classification multi-classes.</p><p>Définissez sur vrai ou faux.</p><p>Ne s’utilise qu’avec les modèles de classification multi-classes.</p></td></tr></tbody></table>

L’exemple de script suivant montre comment vous pouvez utiliser ces paramètres facultatifs dans un script pour un champ calculé.

SCRIPT\_REAL(  
'{ "modelOrPredictionDefinitionId": "1ORB0000000HC3KOAW",  
"columns": \["Postal\_Code", "City", "Ship\_Mode", "Row\_ID", "Profit", "Category", "Sub\_Category", "Order\_Date", 
     "Quantity", "Ship\_Date", "Region", "Sales", "State", "Segment"\],  
"maxMiddleValues": 3,  
"maxPrescriptions": 5,  
"showMultiClassProbabilities": false }',  
SUM(\[Postal Code\]), ATTR(\[City\]), ATTR(\[Ship Mode\]), SUM(\[Row ID\]), SUM(\[Profit\]), ATTR(\[Category\]), ATTR(\[Sub-Category\]), 
     ATTR(\[Order Date\]), SUM(\[Quantity\]), ATTR(\[Ship Date\]), ATTR(\[Region\]), SUM(\[Sales\]), ATTR(\[State\]), ATTR(\[Segment\])  
)

![Exemple de fonction SCRIPT\_REAL avec un script pour le modèle de prédiction Einstein Discovery ajouté à un calcul Tableau en tant qu’extension d’analytique, montrant l’utilisation des paramètres facultatifs](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/EDpredictions_optionalparams.png)

L’exemple suivant montre l’utilisation de ce script avec une extension de table. Pour une extension de table, n’incluez que le script mis entre accolades. N’incluez pas la fonction et les attributs SCRIPT\_REAL en dehors des accolades.

{  
"modelOrPredictionDefinitionId": "1ORB0000000HC3KOAW",  
"columns": \["Postal\_Code", "City", "Ship\_Mode", "Row\_ID", "Profit", "Category", "Sub\_Category", "Order\_Date", 
     "Quantity", "Ship\_Date", "Region", "Sales", "State", "Segment"\],  
"maxMiddleValues": 3,  
"maxPrescriptions": 5,  
"showMultiClassProbabilities": false  
}

![Exemple de script pour le modèle de prédiction Einstein Discovery ajouté à une extension de table Tableau montrant l’utilisation des paramètres facultatifs](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/EDpredictions_optionalparams_tte_sm.png)

## Rserve

R est un langage de programmation et un environnement logiciel en source libre pour les calculs statistiques et la représentation graphique.

**Important :** Depuis la version 2026.3.0, les nouvelles connexions Rserve utilisent par défaut HTTP au lieu de TCP.Les connexions Rserve via TCP pourront toujours être configurées et, si aucune date d’obsolescence n’est programmée actuellement pour les connexions TCP, elles _deviendront_ à terme obsolètes.

Une fois obsolète, toutes les connexions à Rserve nécessiteront HTTP.Nous vous recommandons de migrer vos connexions TCP Rserve existantes vers HTTP avant l’obsolescence.Si vous le faites maintenant, aucune modification supplémentaire ne sera requise lorsque TCP Rserve sera totalement obsolète.Pour savoir comment faire passer une connexion Rserve existante de TCP à HTTP, consultez Migrer les connexions Rserve de TCP à HTTP dans la documentation de [Tableau Cloud](https://help.tableau.com/current/online/fr-ca/rserve_tcp_to_http.htm) ou de Tableau Server ([Windows](https://help.tableau.com/current/server/fr-ca/rserve_tcp_to_http.htm) | [Linux](https://help.tableau.com/current/server-linux/fr-ca/rserve_tcp_to_http.htm)).

### Mise en œuvre des connexions Rserve

Tableau Desktop peut se connecter à R par texte simple ou via un trafic chiffré SSL. Pour déterminer le type à utiliser, consultez votre administrateur système.

### Chaîne intermédiaire de certificats pour l’extension d’analytique Rserve

**Remarque :** Les utilisateurs n’ont pas besoin d’utiliser Tableau Server pour connecter Tableau Desktop à Rserve.

Vous devez installer une chaîne de certificats complète sur les ordinateurs Tableau Desktop (Windows et Mac) qui se connectent à une connexion externe Rserve via Tableau Server. Cette exigence est due à la manière dont Rserve gère la poignée de main sur les connexions sécurisées.

L’importation d’un certificat racine sur Tableau Desktop n’est pas suffisante; toute la chaîne de certificats doit être importée sur l’ordinateur client.

## MATLAB

MATLAB est un langage de haut niveau qui se connecte via l’API extension d’analytique et vous permet d’effectuer des tâches de calcul intensives plus rapidement qu’avec des langages de programmation classiques tels que C, C++ et Fortran. Vous pouvez utiliser MATLAB dans une large gamme d’applications, et notamment : traitement des signaux et des images, communications, conception de contrôle, tests et mesures, modélisation et analyse financières et biologie computationnelle. Pour savoir comment configurer votre serveur MATLAB de manière à ce qu’il travaille avec Tableau, contactez le [support MATLAB](mailto:EISupport_Tableau@mathworks.com).

Pour en savoir plus sur les possibilités de MATLAB dans Tableau, consultez [Appliquer vos modèles et algorithmes MATLAB dans Tableau](https://www.tableau.com/fr-ca/about/blog/2017/8/put-your-matlab-models-and-algorithms-work-tableau-74016) (en anglais).

## Partager un classeur nécessitant une connexion à une extension d’analytique

Vous pouvez avoir besoin d’envoyer un classeur contenant des fonctionnalités d’extension d’analytique à d’autres utilisateurs, susceptibles d’utiliser des copies différentes de Tableau Desktop sur d’autres ordinateurs. Ou bien les utilisateurs peuvent télécharger sur Tableau Server un classeur contenant des fonctionnalités d’extension d’analytique. Si vous partagez votre classeur avec un utilisateur, ce dernier doit configurer les connexions à l’extension d’analytique sur son ordinateur.

## Publier un classeur nécessitant une connexion à une extension d’analytique

- Pour Tableau Server, voir « Configurer la connexion avec les extensions analytiques » ([Windows](https://help.tableau.com/current/server/fr-ca/config_r_tabpy.htm) | [Linux](https://help.tableau.com/current/server-linux/fr-ca/config_r_tabpy.htm)).

Une fois la publication réussie, vous devez sélectionner les extensions analytiques configurées à associer au classeur.

![Un message d’avertissement qui s’affiche lorsqu’aucun connecteur n’a été choisi pour le classeur.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/R_extentions_IMG_2_500x430.png)

## Autres articles de cette section