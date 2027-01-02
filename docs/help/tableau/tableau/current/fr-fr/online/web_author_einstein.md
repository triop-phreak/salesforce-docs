---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: be03c1112ab5cc62232f2318209e0d62f0ba57fbf68c45d6fcee30e18857ec82
title: Explorer vos données avec Tableau Agent
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/web_author_einstein.md
canonical_url: https://help.tableau.com/current/online/fr-fr/web_author_einstein.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dc5cc32dbcd4f13e62b5a8daefdfd9f8e3b7dad6c34e2c6343aa9dd2c85c227b
description: Explore your data with the generative AI Tableau Agent.
products:
  - Data Cloud
---
[Passer au contenu principal](#main-content)

# Explorer vos données avec Tableau Agent

> [!WARNING]
> 
> Depuis le 14 octobre 2025, Data Cloud a été rebaptisé « Data 360 ». Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

Tableau Agent est une fonctionnalité d’IA générative qui vous aide à explorer vos données, créer des visualisations et découvrir des insights à l’aide d’un assistant conversationnel. Connectez-vous à un classeur ou à une source de données et utilisez le langage naturel pour effectuer une analyse visuelle. Utilisez Tableau Agent et l’interface utilisateur de Tableau conjointement pour accéder à des insights plus rapidement. Avec Tableau Agent, vous ne resterez plus les yeux fixés sur une page blanche.

Dans l’expérience de création Tableau, vous pouvez ouvrir le volet de conversation Tableau Agent dans une feuille de calcul. Tableau Agent vous assiste dans des tâches telles que :

- **Démarrage de votre analyse** : Tableau Agent peut suggérer des questions analytiques basées sur vos données
- **Création d’une visualisation** : « Combien de films d’action chaque réalisateur a-t-il réalisés ? »
- **Choix du type de graphique le plus adapté pour une analyse** : « Me montrer la répartition des notes des élèves »
- **Analyse de séries chronologiques** : « Quel mois a connu la plus forte croissance du nombre de donateurs par rapport au mois précédent ? »
- **Création de champs calculés** : « Créer un champ qui calcule la différence entre les dates d’ouverture et de clôture du dossier et arrondir aux semaines »
- **Explication de calculs** : « Expliquer le calcul Nombre de jours réels avant expédition »
- **Filtrage et tri de données** : « Considérer uniquement l’eau salée et me montrer les poissons adaptés aux petits aquariums »

Tableau Agent crée des visualisations basées sur vos données, tout comme Montre-moi dans Tableau. Les types de graphiques actuellement pris en charge par Tableau Agent incluent :

- Texte
- Carte de densité
- Barre
- Barre empilée
- Ligne
- Double ligne
- Zone
- Gantt
- Boîte à moustaches
- Nuage de points
- Histogramme
- Carte avec symboles
- Carte pleine
- Arborescence
- Secteur
- Puce
- Bulle

Pour plus d’informations sur les types de graphiques Tableau, consultez [Choisir le type de graphique adapté à vos données](https://help.tableau.com/current/pro/desktop/fr-frs/what_chart_example.htm).

**Remarque** : pour utiliser cette fonctionnalité, vous devez être connecté à un site Tableau Cloud sur lequel Tableau+ et IA dans Tableau sont activés dans vos paramètres de site. Si vous n’avez pas Tableau+, mais que vous souhaitez essayer les fonctionnalités de Tableau Agent, vous pouvez vous inscrire à une version d’évaluation gratuite de Tableau Cloud qui inclut désormais les fonctionnalités de Tableau Agent. Pour démarrer votre version d’évaluation, remplissez ce [formulaire](https://www.tableau.com/fr-fr/products/trial) ou contactez votre responsable de compte. Pour plus d’informations sur l’évaluation gratuite ou la configuration d’IA dans Tableau, consultez [Activer l’IA dans Tableau pour votre site](https://help.tableau.com/current/online/fr-fr/setup_tabAI_site_setting.htm).  
  
Depuis la version 2025.3, vous pouvez également utiliser Tableau Agent si vous êtes connecté à un site Tableau Server sur lequel la fonctionnalité IA dans Tableau est activée. Pour plus d’informations, consultez [Activer l’IA dans votre site Tableau Server](https://help.tableau.com/current/server/fr-fr/sites_gai_server.htm).  

## Tableau Agent et la confiance

Tableau Agent dans Tableau Cloud repose sur la [couche de confiance Einstein](https://help.tableau.com/current/tableau/fr-fr/tableau_gai_einstein_trust_layer.htm) et hérite de toutes ses fonctionnalités de sécurité, gouvernance et confiance. Lorsque vous interagissez avec Tableau Agent, ni vos données ni vos conversations envoyées au modèle de langage de grande taille (LLM, ou Large Language Model) ne sont enregistrées dans le LLM, et aucune donnée client n’est jamais utilisée pour entraîner le modèle.

Tableau Agent fonctionne uniquement avec les sources de données auxquelles votre classeur est connecté. Il ne connaît aucune autre source de données Tableau, il ne peut donc pas suggérer de contenu pertinent, ni répondre à des questions de traçabilité des données ou encore des questions de connaissances générales. Les stratégies définies par l’utilisateur pour la sécurité au niveau des lignes et des colonnes sont respectées. Les données auxquelles un utilisateur a accès lors de l’utilisation de Tableau Agent sont conformes à toutes les stratégies de sécurité en vigueur au niveau des lignes ou des colonnes.

Lorsque vous ouvrez Tableau Agent pour la première fois, il indexe vos données afin de comprendre le contexte. Tableau Agent peut ainsi renvoyer des résultats pertinents en fonction de vos questions et de votre source de données. Les informations indexées comprennent les métadonnées des champs, telles que les légendes des champs, les descriptions des champs à partir des commentaires (les 150 premiers caractères) dans Tableau Desktop ou Tableau Catalog, les rôles des données et les types de données. Il échantillonne également jusqu’à 1 000 valeurs de champ uniques si le type de données est une chaîne (texte).

Tableau Agent utilise la légende ou l’alias du champ, et non le nom du champ d’origine. Par exemple, si vous renommez « Hôte » en « Propriétaire », Tableau Agent reconnaîtra « Propriétaire », mais ne reconnaîtra pas nécessairement « Hôte ». De même, si vous [créez un alias](https://help.tableau.com/current/pro/desktop/fr-fr/datafields_fieldproperties_aliases_ex1editing.htm) tel que « Breakout » pour « SessionType1 », il reconnaîtra « Breakout » mais pas « SessionType ». Tableau Agent peut indexer les descriptions de champs incluses dans des commentaires. Pour plus d’informations sur l’ajout de commentaires, consultez [Ajouter des commentaires par défaut pour des champs spécifiques](https://help.tableau.com/current/pro/desktop/fr-fr/datafields_fieldproperties.htm?#add-default-comments-for-specific-fields).

La couche de confiance Einstein peut être utilisée pour masquer les données à caractère personnel (PII), en utilisant le masquage des données basé sur un modèle, avant qu’elles ne soient envoyées au LLM. À l’aide de techniques de machine learning et de correspondance de modèles, les données à caractère personnel dans les invites sont remplacées par des jetons génériques, puis affichées avec les valeurs d’origine dans la réponse. Pour plus d’informations sur la configuration du masquage des données, consultez [Sélection des données à masquer](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_select.htm&type=5) ou [Masquage des données de grand modèle de langue](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_data.htm&type=5) dans l’aide de Salesforce.

Pour une couche de protection supplémentaire, la couche de confiance Einstein garantit qu’après avoir traité l’invite et la réponse, le LLM oublie à la fois l’un et l’autre.

Si vous l’utilisez dans Tableau Server (à partir de la version 2025.3), Tableau Agent ne s’appuie pas sur la couche de confiance Einstein. Au lieu de cela, vous vous connectez directement à votre fournisseur de modèles de langage de grande taille. Pour plus d’informations, consultez [IA dans Tableau et la confiance](https://help.tableau.com/current/tableau/fr-fr/tableau_gai_einstein_trust.htm).

## Considérations sur la facturation de Tableau Agent

**Remarque** : à compter d’octobre 2025, la fonctionnalité IA dans Tableau ne consomme plus de crédits Requêtes Einstein pour l’utilisation de l’IA.D’autres services, tels que les services Data 360, peuvent, quant à eux, continuer à consommer d’autres types de crédits.Les crédits Data 360 incluent les crédits de services de données et les crédits Flex.Le type et le nombre de crédits consommés varient en fonction du modèle de crédit que vous avez choisi pour votre organisation Salesforce.Pour plus d’informations, consultez [FAQ sur les mises à jour de la grille tarifaire des requêtes Einstein et des crédits flexibles](https://help.salesforce.com/s/articleView?id=005197697&type=1) et [Considérations relatives à la facturation pour l’audit et les commentaires](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) dans le Centre d’aide de Salesforce.

Lorsque vous utilisez les fonctionnalités d’IA générative en étant connecté à Tableau Cloud, elles peuvent consommer des crédits Data 360 si vous utilisez la fonctionnalité Collecte et stockage des données Einstein (également appelée Piste d’audit) dans le cadre de votre configuration d’IA dans Tableau.Pour plus d’informations, consultez [Utilisation d’IA dans Tableau](https://help.tableau.com/current/tableau/fr-fr/tableau_gai_usage.htm).

Vous pouvez afficher votre consommation de crédits dans votre organisation Salesforce à l’aide de tableaux de bord prédéfinis et du portefeuille numérique. Vous pouvez aussi vous connecter à vos données Data 360 depuis Tableau et créer des visualisations à l’aide des données des tables du portefeuille numérique. Pour plus d’informations, consultez [Afficher la consommation de crédits](https://help.tableau.com/current/tableau/fr-fr/tableau_gai_usage_view.htm).

## Prise en main de Tableau Agent

**Remarque** : Tableau Agent n’est pas pris en charge si vous utilisez une organisation Salesforce Government Cloud.

Tableau Agent est disponible via un nouveau volet de conversation dans l’environnement de création Web lorsque la fonctionnalité IA dans Tableau est activée pour votre site. Dans Tableau Cloud, vous pouvez choisir de l’activer pour un seul groupe d’utilisateurs ou pour tous les utilisateurs de votre site. Pour plus d’informations, consultez [Configurer IA dans Tableau](https://help.tableau.com/current/online/fr-fr/setup_tabAI_site_setting.htm#configure-ai-in-tableau).

Utilisez Tableau Agent dans :

- Tableau Cloud (nécessite Tableau+)
- Tableau Server (à partir de la version 2025.3)
- Tableau Desktop (à partir de la version 2025.1) lorsqu’il est connecté à un site Tableau Cloud ou Tableau Server avec activation d’IA dans Tableau pour la création Web

Dans Tableau Cloud, vous devez également disposer du rôle sur le site Creator ou Explorer pour utiliser cette fonctionnalité.

Tableau Agent est désormais également disponible pour les tableaux de bord. Grâce à cette fonctionnalité, Tableau Agent peut :

- examiner vos tableaux de bord et générer rapidement un résumé qui décrit le sujet du tableau de bord aux consommateurs du tableau.
- Créer des insights basés sur les graphiques du tableau de bord
- Aider à approfondir l’analyse de vos données en posant des questions en langage naturel
    
    Pour plus d’informations, consultez [Tableau Agent dans les tableaux de bord](https://help.tableau.com/current/pro/fr-fr/dashboard_narratives_overview.htm).

À compter de la version 2025.1, Tableau Agent prend en charge l’anglais (en\_US) et un sous-ensemble d’autres langues. Si vous avez configuré votre site Cloud, votre site Server ou votre application Tableau Desktop sur une langue qui n’est pas prise en charge, les réponses de Tableau Agent seront en anglais (en\_US). Pour plus d’informations sur les langues prises en charge, voir [Langues et paramètres régionaux pris en charge par IA dans Tableau](https://help.tableau.com/current/tableau/fr-fr/tableau_gai_einstein_trust.htm#supported_lingual).

Commencez par créer un nouveau classeur ou ouvrez un classeur existant. Pour les nouveaux classeurs, vous commencez par vous connecter à vos données. Pour des résultats plus rapides, nous vous recommandons d’utiliser Tableau Agent avec des extraits. Toutefois, vous pouvez également utiliser Tableau Agent avec des connexions à une base de données en direct et des fichiers téléchargés présentant les types de fichiers suivants :

- .hyper
- .csv
- .txt
- .xlsx

Tableau Agent ne prend pas en charge les cubes. De plus, si vous utilisez la fusion des données, Tableau Agent ne peut être utilisé qu’avec la source de données principale.

### Lancer Tableau Agent

Pour ouvrir le volet de conversation de Tableau Agent, procédez comme suit :

1. Sélectionnez l’icône Tableau Agent dans la barre d’outils à côté de Montre-moi.
    
    ![Une feuille de calcul Tableau vide avec le bouton Tableau Agent en surbrillance](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_einstein_icon_webauth.png)
2. Lorsque le volet s’ouvre, cliquez sur J’ai compris pour confirmer que vous avez pris connaissance de la clause de non-responsabilité et démarrez.
    
    ![Une feuille de calcul vierge avec le volet de conversation Tableau Agent ouvert affichant un texte de clause de non-responsabilité et un bouton J’ai compris](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_einstein_gotit.png)

### Créer et modifier une visualisation

Tableau Agent n’est pas un chatbot ouvert‌. Il fonctionne uniquement au sein de votre ensemble de données et ne peut effectuer qu’un ensemble spécifique d’actions autour de l’analyse et de la création de visualisations. Pour comprendre vos données, Tableau Agent commence par indexer l’ensemble de données auquel vous êtes connecté. Si vous êtes connecté à plusieurs ensembles de données, il utilisera l’ensemble de données sélectionné qui s’affiche dans le volet Données. Tableau Agent fonctionne uniquement avec la source de données principale dans une fusion des données.

**Remarque** : si vous passez à une autre source de données pendant que Tableau Agent est en train de traiter votre demande, cela peut provoquer une erreur. Attendez que Tableau Agent réponde avant de modifier les sources de données, puis effectuez une nouvelle demande en utilisant cette source de données.

L’indexation analyse les noms de champs, les types de données (tels que les champs de date, de texte ou de nombres) et 1000 échantillons de valeurs de champ uniques pour se faire une idée du type de données contenues dans ce champ. La réindexation a lieu périodiquement en cas de modification, par exemple si vous renommez un champ ou créez un nouveau champ calculé.

Une fois l’indexation terminée, Tableau Agent vous suggère quelques questions à poser sur vos données pour vous aider à démarrer. Vous pouvez aussi saisir vos propres questions dans la zone de texte en utilisant le langage naturel pour décrire vos attentes.

![Une feuille de calcul montrant une visualisation créée par Tableau Agent. Le volet de conversation est ouvert et affiche les questions en surbrillance.](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_einstein_web_auth_questions.png)

Une fois que Tableau Agent a créé la visualisation, vous pouvez interagir avec elle et la modifier, tout comme si un analyste avait créé et partagé une visualisation avec vous. Posez d’autres questions à Tableau Agent pour parcourir et explorer vos données en profondeur, utilisez des Suggestions qui vous inspireront des questions à poser, ou prenez les rênes et poursuivez votre analyse par vous-même directement dans l’interface Tableau.

Si la visualisation créée par Tableau Agent ne correspond pas à vos attentes, vous pouvez soit fournir des informations supplémentaires en saisissant les éléments souhaités dans la zone de texte, soit sélectionner le bouton Réessayer avec Tableau Agent ![Bouton avec une flèche courbe pour regénérer les questions suggérées](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_einstein_retry_button.png). Tableau Agent interrogera alors à nouveau le LLM et fournira une nouvelle réponse à votre demande.

### Utiliser les suggestions pour démarrer votre analyse

Que vous soyez confronté à une page blanche ou plus avancé dans votre analyse, Tableau Agent peut vous aider en vous suggérant des questions à poser pour approfondir l’analyse de vos données. Avant de commencer, sélectionnez le bouton Suggestions et Tableau Agent créera trois questions que vous pourriez poser en partant de votre source de données. Pour voir plus de questions, sélectionnez Réessayer avec Tableau Agent ![Bouton avec une flèche courbe pour regénérer les questions suggérées](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_einstein_retry_button.png).

Sélectionnez une question et Tableau Agent créera la visualisation correspondante pour vous.

![Un espace de travail vierge avec le volet Tableau Agent ouvert affichant le bouton Suggestions.](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_blank_slate.png)

Utilisez des suggestions pour approfondir votre analyse lorsque vous interagissez avec les visualisations créées par Tableau Agent.

De plus, à partir de la version 2025.1, lorsque vous utilisez Tableau Agent pour créer ou modifier un calcul et accepter le calcul, Tableau Agent propose des suggestions sur l’utilisation possible du calcul dans votre analyse.

Au bas de la réponse de confirmation de Tableau Agent, sélectionnez le bouton Suggestions et Tableau Agent vous suggérera quelques actions à entreprendre pour découvrir plus d’insights sur vos données. Dans ce cas, le bouton Suggestions est converti en un bouton Recréer afin que vous puissiez revenir en arrière et recréer la visualisation précédente si nécessaire.

Sélectionnez simplement une option pour appliquer l’action suggérée à votre visualisation. Si vous n’aimez pas ces suggestions, sélectionnez simplement Réessayer avec Tableau Agent ![Bouton avec une flèche courbe pour regénérer les questions suggérées](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_einstein_retry_button.png) pour voir plus d’options.

![Une visualisation avec le volet Tableau Agent ouvert, affichant des suggestions pour les prochaines étapes de l’analyse. ](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_viz_suggestions.png)

### Créer des calculs

Créer des calculs dans Tableau peut parfois s’avérer difficile. Si vous découvrez Tableau, vous ne connaissez peut-être pas la syntaxe adéquate à utiliser et vous ne savez pas comment formater correctement votre calcul. Tableau Agent peut prendre en charge le gros du travail à votre place, vous permettant de rester dans le flux de votre analyse.

Demandez simplement à Tableau Agent de vous aider à créer un calcul en décrivant votre objectif en langage naturel. Tableau Agent effectue les opérations suivantes :

- Ouvre l’éditeur de calcul
- Ajoute la syntaxe suggérée
- Nomme le calcul
- Fournit une explication du calcul dans le volet Tableau Agent pour vous aider à évaluer son exactitude et à développer vos compétences

Vérifiez le calcul, modifiez-le si nécessaire et acceptez-le. Tableau Agent ajoute le nouveau champ calculé au volet Données où il est prêt à être utilisé dans votre analyse.

Vous pouvez demander de l’aide de deux manières pour les calculs :

1. **Dans le volet de conversation** : demandez à Tableau Agent de créer des calculs pour vous dans le cadre du flux de votre conversation. Décrivez simplement votre calcul en langage naturel et Tableau Agent s’occupe du reste.
    
    ![Une feuille de calcul avec un graphique à barres et la boîte de dialogue de l’éditeur de calcul s’ouvrent, affichant un calcul créé par Tableau Agent.](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_einstein_calc.png)
2. **Dans l’Éditeur de calcul** : ouvrez l’Éditeur de calcul et sélectionnez l’icône Tableau Agent ![Icône Tableau Agent](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_desktop_agent_icon.png). S’il n’est pas déjà ouvert, le volet de conversation s’ouvre alors. Si le volet de conversation est ouvert, entrez simplement la description de votre calcul dans la zone de texte et Tableau Agent ajoutera la syntaxe suggérée directement dans l’Éditeur de calcul ouvert.
    
    ![Boîte de dialogue Éditeur de calcul avec l’icône Einstein en surbrillance](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_einstein_calc_editor.png)

#### Conseils relatifs à la création de calculs

Pour obtenir des résultats optimaux lorsque vous demandez à Tableau Agent de vous aider à créer un calcul. Soyez précis. Si votre objectif est de demander à Tableau Agent d’écrire un calcul pour vous, utilisez ce langage spécifique, par exemple « Créer un calcul… », « Écrire un calcul… », « Créer un champ calculé… » ou simplement « Calculer… »

Il est également important d’éviter d’être trop générique. Par exemple, au lieu de dire « Identifier mes produits les plus rentables », essayez « Calculer le taux de profit par nom de produit ».

Cela aide Tableau Agent à comprendre à la fois votre intention (créer un calcul) et quelle signification vous donnez aux champs que vous souhaitez calculer.

#### Description du calcul

Il est tout aussi important de comprendre ce que fait un calcul que de le créer lui-même. Tableau Agent peut vous aider dans ce processus.

Qu’il s’agisse d’un calcul créé par Tableau Agent pour vous ou d’un calcul existant dans votre ensemble de données, vous pouvez demander à Tableau Agent de vous l’expliquer. Par exemple : « Expliquer le calcul Nombre de jours ouvrables entre la commande et l’expédition ».

Non seulement cette fonctionnalité vous permet de vérifier que le calcul fait ce dont vous avez besoin, mais vous aide également à développer vos compétences en champs calculés dans votre analyse Tableau.

![Volet de conversation de Tableau Agent affichant la description du calcul.](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_einstein_calc_description_extended.png)

#### Modification de calculs

Vous pouvez modifier à tout moment les calculs créés pour vous par Tableau Agent. Vous pouvez modifier manuellement le calcul ou demander à Tableau Agent de vous aider.

Pour modifier un calcul, procédez comme suit :

1. Dans le volet de conversation, recherchez le calcul que vous souhaitez modifier.
2. Cliquez sur Modifier.
3. Effectuez manuellement vos modifications dans l’Éditeur de calcul et cliquez sur OK ou décrivez les modifications que vous souhaitez apporter dans le volet de conversation de Tableau Agent et laissez Tableau Agent effectuer les modifications pour vous.
    
    ![Une visualisation montrant un graphique à barres avec l’éditeur de calcul et le volet de conversation Tableau Agent ouverts. Dans le volet de conversation, le bouton Modifier est mis en surbrillance.](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_einstein_calc_edit.png)

Pour demander à Tableau Agent de mettre à jour un calcul existant dans le volet Données, commencez par ouvrir le calcul dans l’Éditeur de calcul.

1. Faites un clic droit (ou Cmd+clic sur MacOS) sur le champ dans le volet Données.
2. Sélectionnez Modifier…
3. Effectuez manuellement vos modifications dans l’Éditeur de calcul et cliquez sur OK ou décrivez les modifications que vous souhaitez apporter dans le volet de conversation de Tableau Agent et laissez Tableau Agent effectuer les modifications pour vous.

#### Limitations en matière de calcul

Lors de la création de calculs à l’aide de Tableau Agent, les fonctionnalités suivantes ne sont pas encore prises en charge :

- Lors de la création d’un calcul, Tableau Agent n’est pas encore en mesure de poser des questions de clarification. Soyez plus précis ou procédez par itération, par exemple en spécifiant « utiliser les majuscules appropriées pour le champ FIRST NAME » s’il y a plus d’un champ dont le nom comporte le mot « name ».
- Les calculs disponibles peuvent varier selon le type de connexion. Par exemple, certaines fonctions de date telles que [DATEPARSE](https://help.tableau.com/current/pro/desktop/fr-fr/functions_functions_date.htm#dateparse) ne sont prises en charge que par des extraits de données et un sous-ensemble de connecteurs possibles.
    
    Si votre demande implique une fonction qui n’est pas prise en charge par votre connexion de données en direct, Tableau Agent peut créer le calcul pour vous, mais il sera dans un état d’erreur. Pour utiliser le calcul, vous devez d’abord extraire un extrait de votre source de données. Dans certains cas, vous pouvez demander des fonctions alternatives, par exemple utiliser DATE au lieu de DATEPARSE. Pour plus d’informations sur ces alternatives, consultez la [documentation relative aux fonctions](https://help.tableau.com/current/pro/desktop/fr-fr/functions_all_categories.htm).
- Tableau Agent ne peut pas créer un calcul, puis l’utiliser automatiquement dans la visualisation. Vous devez en effet procéder en deux étapes. Demandez le calcul et ajoutez-le au volet Données. Ensuite, demandez la visualisation et référencez le nouveau champ calculé par son nom.

### Utilisation de filtres

Vous pouvez demander à Tableau Agent de filtrer votre visualisation en utilisant le langage naturel. Bien que Tableau Agent fasse de son mieux pour comprendre votre demande et vous renvoyer une solution, il arrive qu’il ait besoin de votre aide pour vous apporter la réponse que vous recherchez. Par exemple, si vous avez des champs à cardinalité élevée, à savoir des champs comportant de nombreuses valeurs, Tableau Agent peut vous demander de sélectionner les valeurs souhaitées.

Dans ce type de cas, vous pouvez sélectionner Ajouter un filtre dans le volet Tableau Agent. Tableau Agent ouvre alors la boîte de dialogue Filtre pour vous. Sélectionnez simplement les valeurs souhaitées, puis sélectionnez OK pour ajouter votre filtre à la visualisation.

![Un espace de travail de visualisation avec le volet Tableau Agent décrivant comment ajouter un filtre et une boîte de dialogue de filtre ouverte.](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_einstein_filter.png)

### Historique des conversations et recréation de visualisations

Vous interagissez avec Tableau Agent dans le volet de conversation. C’est là que Tableau Agent propose des suggestions d’analyse et conserve l’historique de vos conversations pour cette session. Si vous posez une nouvelle question, la visualisation elle-même se met à jour, mais le volet de conversation conserve un historique de toutes vos demandes et des réponses de Tableau Agent.

Il comporte également des éléments interactifs tels que le bouton Réessayer avec Tableau Agent ![Bouton avec une flèche courbe pour regénérer les questions suggérées](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_einstein_retry_button.png) pour demander à Tableau Agent d’interroger à nouveau le LLM avec la même requête et de créer une autre version de la visualisation, ou le bouton Recréer ![Bouton Recréer](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_recreate_button.png) pour revenir à une précédente visualisation sans interroger le LLM et en conservant les mêmes résultats.

Si vous fermez et rouvrez le volet de conversation alors que vous êtes toujours dans la même session, l’historique de vos conversations est conservé. Si vous fermez votre classeur, la conversation avec Tableau Agent est effacée. L’historique des conversations n’est pas enregistré et n’apparaît pas la prochaine fois que vous ouvrez le classeur publié ou enregistré.

Tableau Agent est une expérience feuille par feuille. Il n’y a pas de connaissance des autres feuilles de calcul de votre classeur et les conversations ne peuvent pas être partagées entre des feuilles de calcul. Si vous passez à une nouvelle feuille, une nouvelle conversation démarre.

Si vous souhaitez que Tableau Agent oublie le contexte de vos actions jusqu’à présent, créez une nouvelle feuille afin qu’il n’y ait pas d’historique dans le volet de conversation.

## Conseils pour obtenir des résultats optimaux de Tableau Agent

Tableau Agent fait de son mieux pour comprendre votre intention et vos données. Mais il est encore en cours d’apprentissage. Utilisez les conseils suivants pour aider Tableau Agent à fonctionner de manière optimale et à vous fournir d’excellents résultats.

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><th>Conseil</th><th>Problème</th><th>Solution</th></tr><tr><td><b>Utilisez des données propres</b></td><td>Les données désordonnées sont difficiles à analyser et Tableau Agent ne sait pas nettoyer ni préparer vos données à votre place.</td><td><ul><li><p>Utilisez des <a href="https://help.tableau.com/current/pro/desktop/fr-fr/datasource_recommended.htm" target="_blank">sources de données certifiées</a>. Plus la qualité des données est élevée, meilleurs seront les résultats renvoyés par Tableau Agent.</p></li><li><p>Nettoyez et préparez vos données désordonnées avant l’analyse.</p></li><li><p>Assurez-vous que les noms de champs sont descriptifs et uniques.</p></li></ul></td></tr><tr><td><b>Masquez les champs non pertinents</b></td><td>Des champs qui portent le même nom dans votre ensemble de données peuvent être sources de confusion pour Tableau Agent.</td><td>Masquez les champs dont vous n’avez pas besoin et Tableau Agent n’utilisera pas ces champs masqués.</td></tr><tr><td><b>Attention aux synonymes</b></td><td>Tableau Agent est capable de comprendre les synonymes courants. Par exemple, il saurait que les «&nbsp;titres&nbsp;» et «&nbsp;films&nbsp;» peuvent s’appliquer à un champ appelé «&nbsp;films&nbsp;». Par contre, il ne connaît aucune terminologie ou acronyme spécifique à votre entreprise que vous pouvez éventuellement utiliser.</td><td>Reportez-vous aux champs spécifiques qui vous intéressent pour aider Tableau Agent à être plus précis.</td></tr><tr><td><b>Formulez explicitement votre intention</b></td><td>Tableau Agent fait de son mieux pour déduire votre intention, mais il peut arriver que sa compréhension ne soit pas correcte.</td><td>Si vous souhaitez que Tableau Agent génère une visualisation, utilisez des indices dans votre requête tels que «&nbsp;montre-moi&nbsp;», «&nbsp;créer une visualisation&nbsp;», «&nbsp;créer un graphique à barres&nbsp;». Ou si vous souhaitez que Tableau Agent crée un calcul, commencez par exemple votre requête par la phrase «&nbsp;Créer un calcul qui...&nbsp;»</td></tr><tr><td><b>Précisez comment évaluer «&nbsp;top&nbsp;»</b></td><td>Les requêtes telles que «&nbsp;top products&nbsp;», «&nbsp;best salespeople&nbsp;», «&nbsp;highest quarter&nbsp;» peuvent être ambiguës pour Tableau Agent et il se peut qu’il ne sache pas comment évaluer à quoi correspond «&nbsp;top&nbsp;», «&nbsp;best&nbsp;» ou « highest&nbsp;» (principaux, meilleurs, les plus élevés).</td><td>Indiquez comment «&nbsp;top&nbsp;» doit être mesuré et affiché. Par exemple, vous pouvez demander à Tableau Agent de vous montrer les «&nbsp;top 10&nbsp;products based on profit&nbsp;» (10&nbsp;principaux produits en fonction du profit) ou les «&nbsp;top 3&nbsp;products based on sales volume&nbsp;» (3&nbsp;principaux produits en fonction du volume des ventes).</td></tr><tr><td><b>Utilisez un langage spécifique dans vos demandes</b></td><td>Tableau Agent peut analyser votre source de données à la recherche des noms de champs et des données de ces champs, mais il ne comprend pas vraiment les données comme le ferait un humain.</td><td>Plus votre demande est descriptive, plus Tableau Agent est en mesure de fournir une visualisation pertinente. Si vous savez que vos données doivent être évaluées avec une agrégation MÉDIANE au lieu de MOYENNE, précisez-le.</td></tr><tr><td><b>Décomposez les tâches complexes</b></td><td>Tableau Agent ne peut pas mettre à jour le modèle de données ni générer une visualisation en une seule étape.</td><td><p>Décomposez vos tâches en différentes parties et répétez le processus. Par exemple&nbsp;:</p><ul><li><p>&lt; Tâche&nbsp;1&gt; «&nbsp;Créer un calcul appelé profit&nbsp;»</p></li><li><p>&lt; Tâche&nbsp;2&gt;&nbsp;«&nbsp;Montrer l’évolution du profit au fil du temps&nbsp;»</p></li></ul></td></tr><tr><td><b>Posez uniquement des questions sur vos données</b></td><td>Tableau Agent n’est pas un chatbot à usage général. Il ne peut pas répondre à des questions consultatives telles que «&nbsp;comment dois-je analyser mes données&nbsp;?&nbsp;» ou des questions générales telles que «&nbsp;quelle race de chat est le meilleur animal de compagnie&nbsp;?&nbsp;»</td><td>Posez des questions ciblées sur l’analyse de vos données puis répétez le processus et approfondissez les résultats de la visualisation.</td></tr></tbody></table>

## Ajoutez la touche humaine

Comme pour toute IA, il est important d’examiner les résultats renvoyés par Tableau Agent. tableau Agent fera de son mieux pour comprendre vos données et votre intention lorsqu’il pose des questions, mais il se peut qu’il ne réussisse pas toujours.

Par exemple, Tableau Agent essaie de choisir une valeur par défaut pour des éléments tels que la granularité des dates (telle que l’année, le mois ou le jour) ou l’agrégation (telle que la médiane ou la moyenne). Si vous connaissez l’agrégation souhaitée, mieux vaut la préciser dans votre demande.

Si Tableau Agent se trompe, vous pouvez soit reformuler votre demande et clarifier votre objectif, soit interagir directement avec la visualisation. Après tout, vous êtes dans l’environnement de création standard et avez accès à toutes les fonctionnalités de Tableau.

Vous pouvez également émettre un avis à tout moment sur les résultats à l’aide des boutons pouce vers le haut ou pouce vers le bas qui s’affichent avec chaque réponse de Tableau Agent.

![Volet de conversation Tableau Agent affichant les boutons de commentaires en surbrillance](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_feedback1.png)

Si vous cliquez sur l’option « pouce vers le bas », ajoutez des commentaires qui contribueront à améliorer les réponses de Tableau Agent.

![Boîte de dialogue affichant les options de commentaires de Tableau Agent](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_feedback2.png)

## Limitations de Tableau Agent

Tableau fournit des outils puissants pour l’analyste humain, et il en va de même pour Tableau Agent. La fonction IA dans Tableau n’est pas destinée à remplacer les analystes et les explorateurs de données. Elle est là pour vous donner un coup de main. Votre participation au processus est cruciale.

### Types d’analyses

Tableau Agent ne peut pas encore gérer les questions consultatives du type « Comment dois-je analyser mes données ? » ou « Y a-t-il une saisonnalité dans ces données ? ». Au lieu de cela, vous devez spécifier ce que vous souhaitez voir, par exemple « Quelles sont mes ventes au fil du temps ? »

### Fonctionnalités non prises en charge

Tableau Agent n’a pas accès à toutes les fonctionnalités de création de Tableau - pour l’instant. Il est actuellement disponible dans la création Web et Tableau Desktop (à partir de la version 2025.1) si vous êtes connecté à un site Tableau Cloud sur lequel Tableau+ et IA dans Tableau sont activés dans les paramètres du site, ou si vous êtes connecté à un site Tableau Server (à partir de la version 2025.1) avec activation d’IA dans Tableau.

À l’heure actuelle, Tableau Agent n’est pas en mesure de :

- Choisir une source de données pour vous ou effectuer une modélisation des données (telle que la création de jointures ou de relations)
- Modifier les types de données, les rôles de champ ou les noms de légende
- Mettre en forme une visualisation, par exemple ajouter des champs aux propriétés de la fiche Repères, par exemple des détails ou des infobulles.
- Ajouter des lignes de référence
- Organiser ou personnaliser les champs à l’aide de groupes, d’ensembles ou de paramètres
- Créer de l’interactivité avec des éléments tels que des contrôles de filtre, des paramètres et des actions
- Créer des tableaux de bord
- Analyser de grands ensembles de données. Tableau Agent sera moins performant si votre ensemble de données comporte des centaines ou des milliers de champs, surtout s’ils portent le même nom. Si vous essayez de filtrer des champs à cardinalité élevée (plusieurs valeurs distinctes pour un seul champ), Tableau Agent peut avoir besoin que vous effectuiez manuellement vos opérations de filtrage.
- Bloquer l’actualisation de l’indexation après des modifications du modèle de données
- Prendre en charge toutes les langues. Tableau Agent prend en charge l’anglais (en\_US) et un sous-ensemble d’autres langues. Si les noms et valeurs des champs de votre source de données ne sont pas dans la même langue que vos paramètres de langue utilisateur ou ne sont pas identiques à la langue dans laquelle vous interagissez avec Tableau Agent, utilisez le nom et les valeurs exacts du champ dans vos demandes. Pour plus d’informations sur les langues actuellement prises en charge par Tableau Agent, consultez [Langues et paramètres régionaux pris en charge par IA dans Tableau](https://help.tableau.com/current/tableau/fr-fr/tableau_gai_einstein_trust.htm#supported_lingual).

## Autres articles de cette section