---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6484d61eb9ae69a81945f50a8a484eddfb260e46d36f77466b3f3bdcb8d728da
title: Explorer vos données avec Tableau Agent
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/web_author_einstein.md
canonical_url: https://help.tableau.com/current/online/fr-ca/web_author_einstein.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e3a7ff333bf67621d4d4bf5d3e1ac6fca63c873ff6887a0762db9122ffef8e51
description: Explore your data with the generative AI Tableau Agent.
products:
  - Data Cloud
---
[Passer au contenu principal](#main-content)

# Explorer vos données avec Tableau Agent

> [!WARNING]
> 
> Le 14 octobre 2025, Data Cloud a été rebaptisé Data 360. Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

Tableau Agent est une fonctionnalité d’IA générative qui vous aide à explorer vos données, à créer des visualisations et à extraire des aperçus à l’aide d’un assistant conversationnel. Connectez-vous à un classeur ou à une source de données et effectuer des analyses visuelles en utilisant le langage naturel. Utilisez Tableau Agent conjointement avec l’interface utilisateur de Tableau pour obtenir des aperçus plus rapidement. Avec Tableau Agent, il n’est plus nécessaire de plonger dans l’inconnu.

Dans l’expérience de création de Tableau, vous pouvez ouvrir le volet de conversation Tableau Agent dans une feuille de calcul. Tableau Agent peut vous assister pour certaines tâches comme :

- **Accélérer vos analyses** : Tableau Agent peut suggérer des questions analytiques basées sur vos données.
- **Créer une visualisation** : « Combien de films d’action ont été réalisés par chaque réalisateur? »
- **Choisir le meilleur type de graphique pour une analyse** : « Montrez-moi la répartition des notes des élèves »
- **Effectuer une analyse dans le temps** : « Quel est le mois où le nombre de donateurs a le plus augmenté par rapport au mois précédent? »
- **Créer des champs calculés** : « Créer un champ qui calcule la différence entre les dates d’ouverture et de clôture d’un dossier et l’arrondir aux semaines »
- **Expliquer les calculs** : « Expliquer le calcul des Jours effectifs avant l’expédition »
- **Filtrer et trier les données** : « Ne considérez que les eaux salées et montrez-moi les poissons avec les plus petites palettes d’aquarium »

Tableau Agent crée des visualisations basées sur vos données, tout comme Montrez-moi dans Tableau. Voici les types de graphiques que Tableau Agent peut prendre en charge présentement :

- Texte
- Carte de densité
- Barre
- Barre empilée
- Ligne
- Ligne double
- Zone
- Diagramme de Gantt
- Boîte à moustaches
- Nuage de points
- Histogramme
- Carte synthétique
- Carte remplie
- Carte proportionnelle
- Secteurs
- Puce
- Bulle

Pour plus d’informations sur les types de graphiques Tableau, consultez [Choisir le bon type de graphique pour vos données](https://help.tableau.com/current/pro/desktop/fr-ca/what_chart_example.htm).

**Remarque** : Pour utiliser cette fonctionnalité, vous devez être connecté à un site Tableau Cloud sur lesquels Tableau+ et IA dans Tableau sont activés dans vos paramètres de site. Si vous n’avez pas Tableau+, mais que vous souhaitez essayer les fonctionnalités de Tableau Agent, vous pouvez vous inscrire à un essai gratuit de Tableau Cloud qui inclut désormais les fonctionnalités de Tableau Agent. Pour démarrer votre essai, remplissez ce [formulaire](https://www.tableau.com/fr-ca/products/trial), ou contactez votre responsable de compte. Pour plus d’informations sur votre essai gratuit ou sur la configuration de l’IA dans Tableau, consultez [Activer l’IA dans Tableau pour votre site](https://help.tableau.com/current/online/fr-ca/setup_tabAI_site_setting.htm).  
  
À partir de la version 2025.3, vous pouvez également utiliser Tableau Agent si vous êtes connecté à un site Tableau Server sur lequel l’IA dans Tableau est activée. Pour plus d’informations, consultez [Activer l’IA sur votre site Tableau Server.](https://help.tableau.com/current/server/fr-ca/sites_gai_server.htm)  

## Tableau Agent et la confiance

Tableau Agent dans Tableau Cloud repose sur la [couche de confiance Einstein](https://help.tableau.com/current/tableau/fr-ca/tableau_gai_einstein_trust_layer.htm) et hérite de toutes ses fonctionnalités de sécurité, de gouvernance et de confiance. Lorsque vous interagissez avec Tableau Agent, ni vos données ni vos conversations envoyées au grand modèle de langage (GML) ne sont sauvegardées dans le GML. En outre, aucune donnée client n’est utilisée pour entraîner le modèle.

Tableau Agent n’utilise que les sources de données auxquelles votre classeur est connecté. Il ignore les autres sources de données Tableau. Par conséquent, il ne peut pas suggérer de contenu pertinent, répondre aux questions sur le lignage des données ou répondre aux questions de culture générale. Les stratégies définies par l’utilisateur pour la sécurité au niveau des lignes et des colonnes sont respectées. Les données auxquelles un utilisateur a accès lorsqu’il utilise Tableau Agent respectent toutes les stratégies de sécurité au niveau des lignes ou des colonnes que vous avez mises en place.

Lorsque vous ouvrez Tableau Agent pour la première fois, il indexe vos données pour comprendre le contexte. Cette action lui permet de produire des résultats pertinents en fonction de vos questions et de votre source de données. Les informations indexées comprennent les métadonnées des champs, comme les sous-titres des champs, leurs descriptions issues des commentaires (premiers 150 caractères) dans Tableau Desktop ou de Tableau Catalog, les rôles des données et les types de données. Il échantillonne également jusqu’à 1 000 valeurs de champ uniques si le type de données est une chaîne (texte).

Tableau Agent utilise le sous-titre ou l’alias du champ, et non le nom d’origine du champ. Par exemple, si vous renommez « Hôte » en « Propriétaire », Tableau Agent reconnaîtra « Propriétaire » mais ne reconnaîtra pas nécessairement « Hôte ». De même, si vous [créez un alias](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_fieldproperties_aliases_ex1editing.htm) tel que « PetitsGroupes » pour « TypeSession1 », il reconnaîtra « PetitsGroupes » mais pas « TypeSession ». Tableau Agent peut indexer les descriptions de champs incluses dans des commentaires. Pour plus d’informations sur l’ajout de commentaires, consultez [Ajouter des commentaires par défaut pour des champs spécifiques](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_fieldproperties.htm?#add-default-comments-for-specific-fields).

La Couche de confiance Einstein peut être utilisée pour masquer les données personnelles identifiables (DPI) avant qu’elles ne soient envoyées au GML à l’aide du masquage des données basé sur des modèles. À l’aide de techniques d’apprentissage automatique et de filtrage par motif, les DPI dans les invites sont remplacées par des jetons génériques, puis démasquées avec les valeurs d’origine dans la réponse. Pour plus d’informations sur la configuration du masquage des données, consultez [Selectionner les données à masquer](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_select.htm&type=5) ou [Masquage des données dans les grands modèles de langage](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_data.htm&type=5) (en anglais) dans l’aide de Salesforce.

Pour une couche de protection supplémentaire, la Couche de confiance Einstein garantit qu'une fois que l’invite et la réponse ont été traitées par le GML, celui-ci ne retient ni l’invite ni la réponse.

Dans Tableau Server (version 2025.3 et versions ultérieures), Tableau Agent n’utilise pas la couche de confiance Einstein. Au lieu de cela, vous serez directement connecté à votre fournisseur de grands modèles de langage. Pour plus d’informations, consultez [IA dans Tableau et confiance](https://help.tableau.com/current/tableau/fr-ca/tableau_gai_einstein_trust.htm).

## Éléments à prendre en compte pour la facturation de Tableau Agent

**Remarque** : Depuis octobre 2025, l’IA dans Tableau ne consomme plus de crédits Einstein Request pour son utilisation de l’IA. D’autres services, comme les services Data 360, peuvent néanmoins consommer d’autres types de crédits. Les crédits Data 360 incluent les crédits Data Service et les crédits Flex. Le type et le nombre de crédits consommés varient en fonction du modèle de crédit que vous avez choisi pour votre organisation Salesforce. Pour plus d’informations, consultez [FAQ sur les mises à jour de la fiche de tarification des requêtes Einstein et des crédits Flex](https://help.salesforce.com/s/articleView?id=005197697&type=1) et [Considérations relatives à la facturation pour l’audit et les commentaires](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) dans le Centre d’aide de Salesforce.

Lorsque vous utilisez les fonctionnalités de l’IA générative et que vous êtes connecté à Tableau Cloud, celles-ci peuvent consommer des crédits Data 360 si vous utilisez la fonctionnalité de collecte et de stockage des données Einstein (également appelée piste d’audit) dans le cadre de votre configuration de l’IA dans Tableau. Pour plus d’informations, consultez [Utilisation de l’IA dans Tableau](https://help.tableau.com/current/tableau/fr-ca/tableau_gai_usage.htm).

Vous pouvez suivre votre consommation de crédits dans votre organisation Salesforce à l’aide de tableaux de bord prédéfinis et du portefeuille numérique. Vous pouvez aussi vous connecter à vos données Data 360 à partir de Tableau et créer des visualisations à l’aide des données issues des tables du portefeuille numérique. Pour plus d’informations, consultez [Afficher la consommation de crédits](https://help.tableau.com/current/tableau/fr-ca/tableau_gai_usage_view.htm).

## Prise en main de Tableau Agent

**Remarque** : Tableau Agent n’est pas pris en charge si vous utilisez une organisation Salesforce Government Cloud.

Tableau Agent est accessible via un volet de conversation dans l’environnement de création Web lorsque l’IA dans Tableau est activé pour votre site. Dans Tableau Cloud, vous pouvez choisir de l’activer pour un seul groupe d’utilisateurs ou pour tous les utilisateurs de votre site. Pour plus d’informations, consultez [Configurer l’IA dans Tableau](https://help.tableau.com/current/online/fr-ca/setup_tabAI_site_setting.htm#configure-ai-in-tableau).

Utilisez Tableau Agent dans :

- Tableau Cloud (nécessite Tableau+)
- Tableau Server (version 2025.3 et versions ultérieures)
- Tableau Desktop (version 2025.1 et versions ultérieures) lors de la connexion à un site Tableau Cloud ou Tableau Server avec l’IA dans Tableau activée pour la création Web

Dans Tableau Cloud, vous devez également avoir le rôle sur le site Creator ou Explorer pour utiliser cette fonctionnalité.

Désormais, Tableau Agent est également disponible pour les tableaux de bord. Cette fonctionnalité permet à Tableau Agent de :

- Analyser vos tableaux de bord et générer rapidement un résumé pour indiquer aux utilisateurs finaux d’un tableau de bord en quoi ce dernier consiste
- Créer des connaissances basées sur les graphiques du tableau de bord
- Vous aider à approfondir vos données en posant des questions en langage naturel
    
    Pour plus d’informations, consultez [Tableau Agent dans les tableaux de bord](https://help.tableau.com/current/pro/fr-ca/dashboard_narratives_overview.htm).

À partir de la version 2025.1, Tableau Agent prend en charge l’anglais (en\_US) et un sous-ensemble d’autres langues. Si votre site Cloud, votre site Server ou votre application Tableau Desktop est défini sur une langue non prise en charge, les réponses de Tableau Agent seront en anglais (en\_US). Pour plus d’informations sur les langues prises en charge, consultez [Langues et paramètres régionaux pris en charge par l’IA dans Tableau](https://help.tableau.com/current/tableau/fr-ca/tableau_gai_einstein_trust.htm#supported_language).

Commencez par créer un nouveau classeur ou ouvrez un classeur existant. Pour les nouveaux classeurs, commencez par vous connecter à vos données. Pour des résultats plus rapides, nous vous recommandons d’utiliser Tableau Agent avec des extraits. Toutefois, vous pouvez également utiliser Tableau Agent avec des connexions de base de données en direct et des fichiers téléversés avec les types de fichiers suivants :

- .hyper
- .csv
- .txt
- .xlsx

Tableau Agent ne prend pas en charge les sources de données multidimensionnelles. De plus, si vous utilisez la fusion des données, Tableau Agent ne peut être utilisé qu’avec la source de données principale.

### Lancez Tableau Agent

Pour ouvrir le volet de conversation de Tableau Agent, procédez comme suit :

1. Dans la barre d’outils à côté de Montrez-moi, sélectionnez l’icône Tableau Agent.
    
    ![Une feuille de calcul Tableau vierge avec le bouton Tableau Agent en surbrillance](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_einstein_icon_webauth.png)
2. Lorsque le volet s’ouvre, sélectionnez J’ai compris pour prendre acte de l’avis de non-responsabilité et faire vos premiers pas.
    
    ![Une feuille de calcul vierge avec le volet de conversation de Tableau Agent s’ouvrent et affichent un texte de avis de non-responsabilité et un bouton J’ai compris.](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_einstein_gotit.png)

### Créer et modifier une visualisation

Tableau Agent n’est pas un agent conversationnel évolutif. Il ne fonctionne que dans votre ensemble de données et exécute un ensemble d’actions précises axées sur l’analyse et la création de visualisations. Pour comprendre vos données, Tableau Agent commence par indexer l’ensemble de données auquel vous êtes connecté. Si vous êtes connecté à plusieurs ensembles de données, il utilise l’ensemble de données sélectionné affiché dans le volet Données. Tableau Agent fonctionne uniquement avec la source de données principale dans une fusion de données.

**Remarque** : Si vous passez à une autre source de données pendant que Tableau Agent traite votre demande, cela peut provoquer une erreur. Attendez la réponse de Tableau Agent avant de modifier les sources de données; puis faites une nouvelle demande en utilisant cette source de données.

L’indexation analyse les noms des champs, les types de données (comme les champs de date, de texte ou de nombres) et échantillonne 1 000 valeurs uniques d’un champ afin d’avoir une idée du type de données qu’il contient. Une réindexation est effectuée périodiquement lorsqu’une modification est apportée, par exemple en renommant un champ ou en créant un nouveau champ calculé.

Une fois l’indexation terminée, Tableau Agent vous suggère quelques questions que vous pouvez poser sur vos données pour vous aider à démarrer. Vous pouvez aussi saisir vos propres questions dans la zone de texte en utilisant un langage naturel pour décrire ce que vous voulez.

![Une feuille de calcul montrant une visualisation créée par Tableau Agent. Le volet de conversation est ouvert et affiche les questions en surbrillance.](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_einstein_web_auth_questions.png)

Une fois la visualisation créée par Tableau Agent, vous pouvez interagir avec elle et la modifier, comme si un analyste avait créé et partagé une visualisation avec vous. Posez d’autres questions avec Tableau Agent pour itérer et explorer davantage vos données, utilisez les Suggestions pour découvrir d’autres idées sur les questions à poser, ou prenez les commandes et poursuivez votre analyse tout seul directement dans l’interface Tableau.

Si la visualisation créée par Tableau Agent ne correspond pas à vos attentes, vous pouvez soit fournir des informations supplémentaires en saisissant ce que vous voulez dans la zone de texte, soit essayer de sélectionner Réessayer avec Tableau Agent ![Bouton avec une flèche courbe pour régénérer les questions suggérées](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_einstein_retry_button.png) et Tableau Agent interrogera à nouveau le GML et fournira une nouvelle réponse à votre demande.

### Utiliser des suggestions pour démarrer votre analyse

Que vous soyez confronté à une page blanche ou que vous soyez plus avancé dans votre analyse, Tableau Agent peut vous aider en vous suggérant des questions que vous pouvez poser pour approfondir vos données. Avant de commencer, sélectionnez le bouton Suggestions et Tableau Agent créera trois questions que vous pourriez poser en fonction de votre source de données. Pour voir plus de questions, sélectionnez Réessayer avec Tableau Agent ![Bouton avec une flèche courbe pour régénérer les questions suggérées](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_einstein_retry_button.png).

Sélectionnez une question et Tableau Agent crée la visualisation correspondante pour vous.

![Un espace de travail vierge avec le volet Tableau Agent ouvert affichant le bouton Suggestions.](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_blank_slate.png)

Utilisez des suggestions pour approfondir votre analyse lorsque vous interagissez avec les visualisations créées par Tableau Agent.

De plus, à partir de la version 2025.1, lorsque vous utilisez Tableau Agent pour créer ou modifier un calcul et que vous acceptez le calcul, Tableau Agent propose des suggestions pour savoir comment utiliser le calcul dans votre analyse.

Au bas de la réponse de confirmation de Tableau Agent, sélectionnez le bouton Suggestions et Tableau Agent vous suggérera quelques actions que vous pourriez entreprendre pour découvrir plus d’aperçus sur vos données. Lorsque vous faites cela, le bouton Suggestions est converti en un bouton Recréer pour que vous puissiez revenir en arrière et recréer la visualisation précédente si nécessaire.

Sélectionnez simplement une option pour appliquer l’action suggérée à votre visualisation. Si vous n’aimez pas ces suggestions, il suffit de sélectionner Réessayer avec Tableau Agent ![Bouton avec une flèche courbe pour régénérer les questions suggérées](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_einstein_retry_button.png) pour voir plus d’options.

![Une visualisation avec le volet Tableau Agent ouvert, affichant des suggestions pour les prochaines étapes d’analyse. ](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_viz_suggestions.png)

### Créer des calculs

La création de calculs dans Tableau peut parfois être difficile. Si vous débutez dans Tableau, vous ne savez peut-être pas quelle syntaxe utiliser ou comment mettre en forme correctement vos calculs. Tableau Agent peut faire le gros du travail pour vous sans vous faire perdre le fil de vos analyses.

Il suffit de demander à Tableau Agent de vous aider à créer un calcul en utilisant le langage naturel pour décrire ce que vous aimeriez faire. Tableau Agent effectue ce qui suit :

- Ouvre l’éditeur de calcul
- Ajoute la syntaxe suggérée
- Nomme le calcul
- Fournit une explication du calcul dans le volet Tableau Agent pour vous aider à évaluer sa précision et à vous perfectionner

Vérifiez le calcul, modifiez-le si nécessaire et acceptez-le. Tableau Agent ajoute le nouveau champ calculé au volet Données pour pouvoir l’utiliser dans votre analyse.

Vous pouvez obtenir de l’aide sur les calculs en procédant des deux manières :

1. **Dans le volet de conversation** : Demandez à Tableau Agent de créer des calculs pour vous dans le cadre de votre conversation. Décrivez simplement votre calcul dans un langage naturel et Tableau Agent se charge du reste.
    
    ![Une feuille de calcul avec un graphique à barres et la boîte de dialogue de l’éditeur de calcul s’ouvrent, affichant un calcul créé par Tableau Agent.](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_einstein_calc.png)
2. **Dans l’éditeur de calcul** : Ouvrez l’éditeur de calcul et sélectionnez l’icône Tableau Agent![Icône Tableau Agent](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_desktop_agent_icon.png). Cette action ouvre le volet de conversation s’il ne l’est pas déjà. Si le volet de conversation est ouvert, saisissez simplement la description de votre calcul dans la zone de texte, et Tableau Agent ajoute la syntaxe suggérée directement dans l’éditeur de calcul ouvert.
    
    ![La boîte de dialogue Éditeur de calcul avec l’icône Einstein en surbrillance](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_einstein_calc_editor.png)

#### Conseils pour créer des calculs

Pour optimiser les résultats obtenus lorsque vous demandez à Tableau Agent de vous aider à créer un calcul, soyez précis. Si votre objectif est de demander à Tableau Agent d’écrire un calcul pour vous, utilisez ce langage spécifique. Par exemple, « Créer un calcul… », « Écrire un calcul… », « Créer un champ calculé… » ou simplement « Calculer… »

Il est également important de ne pas utiliser des termes trop génériques. Par exemple, au lieu de dire « Identifier mes produits les plus rentables », essayez « Calculer le taux de rentabilité par nom de produit ».

Cela permet à Tableau Agent de comprendre à la fois votre intention (de créer un calcul) et ce que vous entendez par les champs que vous souhaitez calculer.

#### Descriptions des calculs

Il est tout aussi important de comprendre ce que fait un calcul que de créer le calcul lui-même. Tableau Agent peut vous aider dans ce processus.

Qu’il s’agisse d’un calcul que Tableau Agent a créé pour vous ou d’un calcul existant dans votre ensemble de données, vous pouvez demander à Tableau Agent de vous l’expliquer. Par exemple, « Expliquez le nombre de jours ouvrables entre la date de commande et la date d’expédition ».

Cette fonctionnalité vous permet non seulement de vérifier que le calcul fait ce dont vous avez besoin, mais aussi d’améliorer votre maîtrise de l’utilisation des champs calculés dans vos analyses Tableau.

![Volet de conversation de Tableau Agent affichant la description du calcul.](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_einstein_calc_description_extended.png)

#### Modifier les calculs

Vous pouvez modifier à tout moment n’importe quel calcul créé pour vous par Tableau Agent. Vous pouvez modifier manuellement le calcul ou demander à Tableau Agent de vous aider.

Pour modifier un calcul, procédez comme suit :

1. Dans le volet de conversation, recherchez le calcul que vous souhaitez modifier.
2. Cliquez sur Modifier.
3. Effectuez vos modifications manuellement dans l’éditeur de calcul et cliquez sur OK ou décrivez les modifications que vous souhaitez apporter dans le volet de conversation de Tableau Agent et laissez Tableau Agent effectuer les modifications pour vous.
    
    ![Une visualisation sur laquelle apparaît un graphique à barres avec l’éditeur de calcul et le volet de conversation de Tableau Agent s’ouvrent. Dans le volet de conversation, le bouton Modifier est mis en surbrillance.](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_einstein_calc_edit.png)

Pour demander à Tableau Agent de mettre à jour un calcul existant dans le volet Données, ouvrez d’abord le calcul dans l’éditeur de calcul.

1. Faites un clic droit ou appuyez sur Cmd+Clic (MacOS) dans le champ du volet Données.
2. Sélectionnez Modifier…
3. Effectuez vos modifications manuellement dans l’éditeur de calcul et cliquez sur OK ou décrivez les modifications que vous souhaitez apporter dans le volet de conversation de Tableau Agent et laissez Tableau Agent effectuer les modifications pour vous.

#### Limites des calculs

Lorsque vous créez des calculs à l’aide de Tableau Agent, les fonctionnalités suivantes ne sont pas encore prises en charge :

- Lors de la création d’un calcul, Tableau Agent ne peut pas encore demander des clarifications. Vous devrez peut-être être précis ou procéder par itération, par exemple en spécifiant « remplacer le champ PRÉNOM par les majuscules appropriées » s’il existe plusieurs champs dont le nom contient le mot « nom ».
- Les calculs disponibles peuvent varier selon le type de connexion. Par exemple, certaines fonctions de date telles que [DATEPARSE](https://help.tableau.com/current/pro/desktop/fr-ca/functions_functions_date.htm#dateparse) ne sont pris en charge que par des extraits de données et un sous-ensemble de connecteurs possibles.
    
    Si votre demande implique une fonction qui n’est pas prise en charge par votre connexion de données en direct, Tableau Agent peut créer le calcul pour vous, mais il sera dans un état d’erreur. Pour utiliser le calcul, vous devez d’abord prendre un extrait de votre source de données. Dans certains cas, il peut y avoir des fonctions alternatives que vous pouvez demander, comme l'utilisation de DATE au lieu de DATEPARSE. Pour plus d’informations sur ces alternatifs, consultez la [documentation sur les fonctions](https://help.tableau.com/current/pro/desktop/fr-ca/functions_all_categories.htm).
- Tableau Agent ne peut pas créer un calcul et l’utiliser ensuite automatiquement dans la visualisation. Cela devrait plutôt se faire en deux étapes. Demandez le calcul et ajoutez-le au volet Données; demandez la visualisation et référencez le nouveau champ calculé par son nom.

### Travailler avec des filtres

Vous pouvez demander à Tableau Agent de filtrer votre visualisation en utilisant le langage naturel. Bien que Tableau Agent fasse de son mieux pour comprendre votre demande et vous renvoyer une solution, il peut parfois avoir besoin de votre aide pour vous renvoyer la réponse que vous cherchez. Par exemple, si vous avez des champs à cardinalité élevée ou des champs avec beaucoup de valeurs, Tableau Agent peut vous demander de sélectionner les valeurs souhaitées.

Dans des cas comme celui-ci, vous pouvez sélectionner Ajouter un filtre dans le volet Tableau Agent, et Tableau Agent ouvre la boîte de dialogue Filtre pour vous. Sélectionnez simplement les valeurs souhaitées et sélectionnez OK pour ajouter votre filtre à la visualisation.

![Un espace de travail de visualisation avec le volet Tableau Agent décrivant comment ajouter un filtre et une boîte de dialogue Filtre ouverte.](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_einstein_filter.png)

### Historique des conversations et recréation de visualisations

Vous interagissez avec Tableau Agent dans le volet de conversation. C’est dans ce volet que Tableau Agent vous propose des suggestions d’analyse et conserve l’historique des conversations pour cette session. Si vous posez une nouvelle question, la visualisation elle-même est mise à jour, mais le volet de conversation conserve un historique de toutes vos demandes et des réponses de Tableau Agent.

Il comporte également des éléments interactifs comme Réessayer avec Tableau Agent ![Bouton avec une flèche courbe pour régénérer les questions suggérées](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_einstein_retry_button.png) pour que Tableau Agent interroge à nouveau le GML avec la même requête et crée une autre version de la visualisation, ou Recréer ![Bouton Recréer](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_recreate_button.png) pour retourner à une visualisation précédente sans interroger le GML, en conservant les mêmes résultats.

Si vous fermez et rouvrez le volet de conversation tout en étant dans la même session, l’historique de vos conversations ne disparaît pas. Si vous fermez votre classeur, la conversation avec Tableau Agent est effacée. L’historique des conversations n’est pas sauvegardé et n’apparaîtra pas la prochaine fois que vous ouvrirez le classeur publié ou enregistré.

Tableau Agent n’utilise qu’une seule feuille à la fois. Il ignore les autres feuilles de calcul de votre classeur et ne partage pas les conversations entre les différentes feuilles de calcul. Si vous passez à une nouvelle feuille, une nouvelle conversation démarre.

Si vous souhaitez que Tableau Agent fasse abstraction de tout ce que vous avez fait jusqu’à présent, créez une nouvelle feuille de manière à supprimer l’historique dans le volet de conversation.

## Conseils pour optimiser les résultats obtenus avec Tableau Agent

Tableau Agent s’efforce de comprendre votre intention et vos données. Mais il est encore en phase d’amélioration. Appliquez les conseils suivants pour aider Tableau Agent à faire du mieux qu’il peut pour vous fournir d’excellents résultats.

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><th>Conseil</th><th>Problème</th><th>Solution</th></tr><tr><td><b>Utiliser des données propres</b></td><td>Les données désordonnées sont difficiles à analyser et Tableau Agent ne saura pas comment nettoyer et préparer vos données pour vous.</td><td><ul><li><p>Utiliser des <a href="https://help.tableau.com/current/pro/desktop/fr-ca/datasource_recommended.htm" target="_blank">sources de données certifiées</a>. Plus la qualité des données est élevée, meilleurs sont les résultats que Tableau Agent peut fournir.</p></li><li><p>Nettoyez et préparez vos données désordonnées avant l’analyse.</p></li><li><p>Veillez à ce que les noms des champs soient descriptifs et uniques.</p></li></ul></td></tr><tr><td><b>Masquer les champs sans intérêt</b></td><td>Les champs portant le même nom dans votre ensemble de données peuvent être une source de confusion pour Tableau Agent.</td><td>Masquez les champs dont vous n’avez pas besoin et Tableau Agent n’utilisera pas ces champs masqués.</td></tr><tr><td><b>Attention aux synonymes</b></td><td>Tableau Agent maîtrise parfaitement les synonymes courants. Par exemple, il saura que les termes «&nbsp;titres&nbsp;» et «&nbsp;films&nbsp;» peuvent s’appliquer à un champ appelé «&nbsp;films&nbsp;». Cependant, il ne connaît pas la terminologie ni les acronymes propres à votre entreprise que vous utilisez peut-être.</td><td>Reportez-vous aux champs spécifiques qui vous intéressent pour améliorer la précision de Tableau Agent.</td></tr><tr><td><b>Exprimer explicitement votre intention</b></td><td>Tableau Agent s’efforce de déduire votre intention, mais il n’y parvient pas toujours.</td><td>Si vous souhaitez que Tableau Agent génère une visualisation, utilisez des indices dans votre demande comme «&nbsp;montrez-moi&nbsp;», «&nbsp;créer une visualisation&nbsp;», «&nbsp;créer un graphique à barres&nbsp;». Sinon, si vous souhaitez que Tableau Agent crée un calcul, commencez votre demande par la phrase «&nbsp;Créer un calcul qui...&nbsp;»</td></tr><tr><td><b>Préciser comment évaluer le terme «&nbsp;phare&nbsp;»</b></td><td>Des demandes comme «&nbsp;les produits phares&nbsp;», «&nbsp;les meilleurs vendeurs&nbsp;», «&nbsp;le résultat trimestriel le plus élevé&nbsp;» peuvent être ambiguës pour Tableau Agent, qui peut ne pas savoir comment évaluer «&nbsp;phare&nbsp;», «&nbsp;meilleur&nbsp;» ou «&nbsp;le plus élevé&nbsp;».</td><td>Indiquez comment «&nbsp;phare&nbsp;» doit être mesuré et affiché. Par exemple, essayez de demander à Tableau Agent de vous montrer les «&nbsp;10&nbsp;produits phares en fonction du profit&nbsp;» ou les «&nbsp;3&nbsp;produits phares en fonction du volume des ventes&nbsp;».</td></tr><tr><td><b>Utiliser une terminologie précise dans vos demandes</b></td><td>Tableau Agent peut analyser votre source de données pour identifier les noms de champs et leur contenu, mais il ne comprend pas réellement les données comme un humain le ferait.</td><td>Plus vous précisez bien votre demande, mieux Tableau Agent pourra vous fournir une visualisation pertinente. Si vous savez que vos données doivent être évaluées avec une agrégation MÉDIANE au lieu de MOYENNE, précisez-le.</td></tr><tr><td><b>Décomposer les tâches complexes</b></td><td>Tableau Agent ne peut pas mettre à jour le modèle de données et générer une visualisation en une seule étape.</td><td><p>Décomposez vos tâches en plusieurs parties et procédez par itération. Par exemple&nbsp;:</p><ul><li><p>&lt;Tâche&nbsp;1&gt; «&nbsp;Créer un calcul appelé profit&nbsp;»</p></li><li><p>&lt;Tâche&nbsp;2&gt; «&nbsp;Montrez-moi comment le profit a varié au fil du temps&nbsp;»</p></li></ul></td></tr><tr><td><b>Poser uniquement des questions sur vos données</b></td><td>Tableau Agent n’est pas un agent conversationnel polyvalent. Il ne peut pas répondre aux demandes de consultations comme «&nbsp;comment dois-je analyser mes données?&nbsp;» ou aux questions générales comme «&nbsp;quelles races de chats constituent les meilleurs animaux domestiques?&nbsp;»</td><td>Posez des questions ciblées sur l’analyse de vos données puis itérez et approfondissez les résultats de la visualisation.</td></tr></tbody></table>

## Soyez un être humain dûment informé

Comme pour toute IA, il est important d’examiner les résultats que vous obtenez lorsque vous utilisez Tableau Agent. Tableau Agent s’efforce de comprendre vos données et votre intention lorsqu’il pose des questions, mais il n’y parvient pas toujours.

Par exemple, Tableau Agent tente de choisir une valeur par défaut, notamment pour la granularité de date (année, mois ou jour) ou pour l’agrégation (médiane ou moyenne). Si vous connaissez l’agrégation souhaitée, il est préférable de la spécifier dans votre demande.

Si Tableau Agent se trompe, vous pouvez reformuler votre demande et préciser ce que vous voulez, ou interagir directement avec la visualisation. Après tout, vous êtes dans l’environnement de création standard et vous avez accès à toutes les fonctionnalités de Tableau.

Vous pouvez également donner votre avis sur les résultats à tout moment en utilisant les boutons pouce en haut ou pouce en bas qui s’affichent avec chaque réponse de Tableau Agent.

![Volet de conversation d’Einstein Copilot affichant les boutons de commentaires en surbrillance](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_feedback1.png)

Si vous cliquez sur l’option « pouce en bas », ajoutez d’autres commentaires afin d’améliorer les réponses de Tableau Agent.

![Boîte de dialogue affichant les options de commentaires d’Einstein Copilot](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_feedback2.png)

## Limitations de Tableau Agent

Tableau fournit des outils puissants pour l’analyste humain, et Tableau Agent ne fait pas exception. L’IA dans Tableau n’est pas destiné à remplacer les analystes et les explorateurs de données, mais à vous donner un coup de pouce. Votre participation au processus est déterminante.

### Types d’analyses

Tableau Agent ne prend pas encore en charge les demandes de consultations comme « comment dois-je analyser mes données? » ou « Ces données présentent-elles une saisonnalité? ». Vous devez plutôt préciser ce que vous souhaitez obtenir, par exemple « Quelles sont mes ventes au fil du temps? »

### Fonctionnalités non prises en charge

Tableau Agent n’a pas encore accès à toutes les fonctionnalités de création de Tableau. Il est disponible actuellement dans la création Web et dans Tableau Desktop (depuis la version 2025.1) si vous êtes connecté à un site Tableau Cloud sur lequel Tableau+ et l’IA dans Tableau sont activés dans les paramètres du site, ou si vous êtes connecté à un site Tableau Server (version 2025.3 et versions ultérieures) sur lequel l’IA dans Tableau est activée.

Voici certaines choses que Tableau Agent n’est présentement pas en mesure de faire :

- Choisir une source de données pour vous ou effectuer une modélisation des données (comme la création de jointures ou de relations);
- Modifier les types de données, les rôles des champs ou les noms des sous-titres;
- Mettre en forme une visualisation, par exemple, en ajoutant des champs aux propriétés de la fiche Repères. Par exemple, des détails ou des infobulles.
- Ajouter des lignes de référence;
- Organiser ou personnaliser les champs à l’aide de groupes, d’ensembles ou de paramètres;
- Créer de l’interactivité avec des éléments tels que des contrôles de filtre, des paramètres et des actions;
- Créer des tableaux de bord;
- Analyser de grands ensembles de données. De plus, Tableau Agent risque de ne pas fonctionner si votre ensemble de données contient des centaines ou des milliers de champs, surtout s’ils portent le même nom. Si vous tentez de filtrer des champs à cardinalité élevée (plusieurs valeurs distinctes pour un seul champ), Tableau Agent peut vous demander d’effectuer manuellement vos opérations de filtrage.
- L’indexation des blocs est actualisée après les modifications du modèle de données
- Prend en charge toutes les langues. Tableau Agent prend en charge l’anglais (en\_US) et un sous-ensemble d’autres langues. Si les noms et les valeurs des champs de votre source de données s’affichent dans une langue différente de celle des paramètres de langue de votre utilisateur ou diffèrent de la langue dans laquelle vous interagissez avec l’Agent, utilisez le nom et les valeurs exacts du champ dans vos demandes. Pour plus d’informations sur les langues actuellement prises en charge par Tableau Agent, consultez [Langues et paramètres régionaux pris en charge par l’IA dans Tableau](https://help.tableau.com/current/tableau/fr-ca/tableau_gai_einstein_trust.htm#supported_language).

## Autres articles de cette section