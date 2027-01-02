---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8627b960ef3773b94b1894182c7a834fab6e05ffa96e9a2e286cc5db28e6a962
title: Explorer vos tableaux de bord avec Tableau Agent
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/dashboard-narratives.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/dashboard-narratives.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8b8d5fbcea5a45783447e2d7d444b1bc2007067ea120d8431e596c5e77881452
description: Create AI-generated dashboard narratives and insights with Tableau Agent (beta).
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Explorer vos tableaux de bord avec Tableau Agent

Tableau Agent dans les tableaux de bord est un assistant IA qui peut aider les utilisateurs métier à :

- Obtenir un résumé du sujet du tableau de bord
- Obtenir des insights sur les visualisations du tableau de bord
- Poser des questions approfondies en langage naturel

En tant qu’auteur de tableau de bord, vous pouvez activer ou désactiver chaque fonctionnalité au niveau du tableau de bord.Vous pouvez également configurer les insights de tableau de bord de manière à inclure ou exclure certaines feuilles de calcul, ou à vous concentrer uniquement sur certains types d’insights.

Pour l’instant, Tableau Agent dans les tableaux de bord ne peut pas vous aider à créer un tableau de bord

## Prise en main

Avant de pouvoir commencer à utiliser Tableau Agent dans les tableaux de bord, vous devez configurer quelques points.

### Configuration générale requise

- Assurez-vous que vos sources de données et vos classeurs sont optimisés pour la consommation par l’IA.Pour en savoir plus consultez la rubrique [Meilleures pratiques pour Tableau Agent](https://help.tableau.com/current/online/fr-fr/web_author_einstein_best_practice.htm).
- Activez Tableau Agent dans les tableaux de bord pour votre site.
    
    - **Tableau Cloud** : requiert Tableau Cloud+, Tableau+ ou un site d’évaluation Tableau Cloud.Pour plus d’informations, consultez [Activer l’IA dans votre site Tableau Cloud](https://help.tableau.com/current/online/fr-fr/setup_tabAI_site_setting.htm).
    - **Tableau Server** (à partir de la version 2026.3) : actuellement en version bêta.Nécessite que vous activiez cette option et que vous disposiez de Tableau Server+.Si vous utilisez une passerelle personnalisée avec l’authentification OAuth, Tableau Agent dans les tableaux de bord n’est pas disponible.Pour plus d’informations, consultez [Activer l’IA dans votre site Tableau Server](https://help.tableau.com/current/server/fr-fr/sites_gai_server.htm).
- Accordez les autorisations de classeur Accès IA et Requête sur les données complètes aux utilisateurs de votre tableau de bord.Pour plus d’informations, consultez [Conditions préalables](https://help.tableau.com/current/pro/desktop/fr-fr/dashboard_narratives_overview.htm#prerequisites).

### Exigences du consommateur de tableaux de bord

Pour accéder à Tableau Agent dans les tableaux de bord en tant que consommateur d’un tableau de bord, vous devez remplir les conditions suivantes :

- Vous devez être sur un classeur.Les fonctionnalités de Tableau Agent dans les tableaux de bord ne sont pas disponibles pour les feuilles de calcul et les histoires.
- Vous devez être connecté à un site Tableau Cloud avec Tableau Cloud+ ou Tableau+, à un site d’évaluation de Tableau Cloud ou à un site Tableau Server (à partir de la version 2026.3) avec Tableau Server+.Tableau Agent dans les tableaux de bord doit être activé.
- Vous devez disposer des autorisations Accès à l’IA et Requêtes ur les données complètes pour chaque classeur où vous souhaitez utiliser Tableau Agent dans les tableaux de bord.Dans Tableau Cloud, à partir de la version 2026.3.1, si vous ouvrez un tableau de bord et que vous n’y avez pas accès, vous pouvez en demander l’accès (si votre administrateur a activé cette option).Un e-mail sera envoyé directement à l’auteur du classeur pour vous accorder l’accès.
- Le tableau de bord doit inclure au moins une visualisation et cette visualisation ne peut pas être vide.

**Remarque** : chaque fonctionnalité (Présentation du tableau de bord, Insights de tableau de bord et Q&R de tableau de bord) peut être activée ou désactivée par l’auteur du tableau de bord.Les fonctionnalités activées déterminent ce à quoi vous avez accès sur votre tableau de bord.

## Consommateurs de tableaux de bord

En tant que consommateur de tableaux de bord, utilisez ces fonctionnalités pour obtenir un résumé de vos tableaux de bord, obtenir des insights et approfondir l’analyse des données en posant vos propres questions.

### Présentation du tableau de bord

La fonctionnalité Présentation du tableau de bord vous aide à comprendre le sujet du tableau de bord.À la base, cette fonctionnalité répond à la question « Ce tableau de bord peut-il m’aider à répondre à ma question analytique ? ».

En général, cette fonctionnalité est plus utile pour les nouveaux utilisateurs d’un tableau de bord ou ceux qui recherchent un résumé général de son contenu.Le résumé peut changer en cas d’actualisation des données sous-jacentes.

![Un tableau de bord Tableau avec Tableau Agent ouvert et affichant un résumé de tableau de bord](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tab_gai_dashboard_overview_264.1.png)

#### Obtenir une présentation du tableau de bord

1. Dans un tableau de bord, cliquez sur l'icône Tableau Agent ![Icône Tableau Agent.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tab_gai_desktop_agent_icon.png) pour ouvrir le volet Tableau Agent, puis cliquez sur J’ai compris.
2. Dans le volet Tableau Agent, sélectionnez Obtenir une vue d’ensemble du tableau de bord.À partir de la version 2026.3.1, vous pouvez également demander une vue d’ensemble en tapant dans la zone de texte.
    
    ![Écran de bienvenue de Tableau Agent pour les consommateurs de tableaux de bord.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tab_gai_dashboards_consumer_welcome_screen_264.1.png)
3. Pour actualiser la présentation de votre tableau de bord, dans la zone de texte, cliquez sur le bouton +, puis sélectionnez Obtenir une présentation du tableau de bord depuis le menu Actions ou demandez une nouvelle présentation en tapant dans la zone de texte.
    
    ![Volet Tableau Agent affichant le menu Actions.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tab_gai_dashboard_actions_menu_264.1.png)

### Insights de tableau de bord

Les insights de tableau de bord vous aident à comprendre l’analyse d’un tableau de bord.Cette fonctionnalité examine les visualisations spécifiques du tableau de bord et fournit des insights en langage naturel à partir des données, visualisation par visualisation. Les Insights de tableau de bord sont utiles pour ceux qui cherchent à comprendre plus en profondeur l’histoire analytique du tableau de bord.Les insights peuvent changer en cas d’actualisation des données sous-jacentes.

**Remarque** : la fonctionnalité Insights de tableau de bord n’a accès qu’aux données utilisées dans le tableau de bord (les données qui sont disponibles lorsque vous téléchargez le tableau de bord).Tableau Agent ne peut pas accéder aux champs inutilisés de votre source de données et ne les inclut pas dans les insights qu’il crée.

![Un tableau de bord avec Tableau Agent ouvert affichant une liste d’insights.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tab_gai_dashboard_insights_264.1.png)

#### Obtenir des insights de tableau de bord

1. Si vous ouvrez le volet Tableau Agent pour la première fois, dans un tableau de bord, cliquez sur l'icône Tableau Agent ![Icône Tableau Agent.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tab_gai_desktop_agent_icon.png).Cliquez ensuite sur J’ai compris.
2. Sélectionnez Obtenir des insights de tableau de bord.À partir de la version 2026.3.1, vous pouvez également demander des insights en tapant dans la zone de texte.
    
    ![Écran de bienvenue de Tableau Agent pour les consommateurs de tableaux de bord.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tab_gai_dashboards_consumer_welcome_screen_264.1.png)
3. Si vous êtes sur un tableau de bord existant et que vous avez déjà demandé une vue d’ensemble du tableau de bord, effectuez l’une des opérations suivantes :
    
    - Cliquez sur le bouton +, puis sélectionnez Obtenir des insights de tableau de bord dans le menu Actions.
    - Demandez des insights de tableau de bord en tapant dans la zone de texte.
        
        ![Volet Tableau Agent affichant le menu Actions.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tab_gai_dashboard_actions_menu_264.1.png)

### Q&R de tableau de bord

La fonctionnalité Q&R de tableau de bord vous permet d’approfondir la connaissance des données de votre tableau de bord et de la source de données sous-jacente.En utilisant la zone de texte, vous pouvez poser des questions sur vos données en langage naturel.

#### Types de question pris en charge

Plusieurs actions principales sont disponibles pour Tableau Agent pour prendre en charge les demandes et les questions des utilisateurs, notamment :

- **Segmenter et analyser avec des dimensions** : « Montre-moi la répartition des admissions aux urgences par domaine et gravité du triage ».
- **Filtrer sur les dimensions ou les mesures** : « Combien de ces consultations concernaient des patients de moins de 18 ans qui ont fini par être admis ? »
- **Utiliser des dates** : « Quel était le temps d’attente moyen au cours de la première semaine de juin 2025 ? »
- **Comparer plusieurs mesures et dimensions** : « Par lieu, compare nos scores CSAT et nos temps d’attente pour mai, juin et juillet de cette année par rapport à l’année dernière. »
- **Obtenir des hypothèses basées sur les données sur la raison d’un événement** : « Qu’est-ce qui a eu un impact sur l’amélioration des scores CSAT à Meadownbrook en mai ? "
- **Explorer en détail** : « Quelle part des scores CSAT élevés provenait de quarts de travail où un chien de thérapie était présent ? »

Évitez de poser des questions sur des connaissances générales ou des facteurs extérieurs au tableau de bord.Par exemple, Tableau Agent ne serait pas en mesure de répondre avec précision à la question « Mes bénéfices sont-ils affectés par le marché des actions ? » à moins que votre source de données ne comporte des données relatives aux actions.

![Un tableau de bord Tableau avec Tableau Agent ouvert et affichant les résultats sous forme de texte et de table en réponse à une question sur les données.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tab_gai_dashboard_Q_A_264.1.png)

#### Échantillonnage des valeurs de données

Pour améliorer les réponses, Tableau Agent doit comprendre non seulement les noms des champs de votre ensemble de données, mais aussi les valeurs textuelles spécifiques contenues dans ces champs.À partir de la version 2026.3.1, lorsque vous lancez Tableau Agent, il échantillonne automatiquement vos données.

**Fonctionnement de l’échantillonnage**

1. **Analyse automatique en arrière-plan** : lorsque vous ouvrez Tableau Agent dans une session de tableau de bord, Tableau Agent commence à échantillonner les champs de texte en arrière-plan.Une fois échantillonnées, les valeurs de données sont mises en cache et réutilisées pour les sessions suivantes afin d’optimiser les performances, avec une nouvelle analyse automatique après 24 heures (ou lorsque la structure de la source de données change).
2. **Notifications d’état** : Tableau Agent affiche un indicateur en ligne pendant que l’analyse est activement en cours.Une fois l’opération terminée, cet indicateur disparaît automatiquement.
3. **Interaction immédiate** : vous n’avez pas besoin d’attendre la fin de l’échantillonnage pour poser une question.Toutefois, si vous attendez la fin de l’analyse, il se peut que vous obteniez des réponses améliorées.

**Quelles sont les données échantillonnées ?**

- **Dimensions de texte** : jusqu’à 50 dimensions de catégorie/texte par source de données.
- **Limite de valeurs** : jusqu’à 100 valeurs d’échantillon distinctes par champ de texte.
- **Champs exclus** : les champs masqués, les colonnes ID/clé (par exemple : les champs se terminant par \_id ou \_uuid), les mesures numériques et les dates sont exclus.
- **Sécurité et sécurité au niveau des lignes (RLS)** : l’échantillonnage s’exécute strictement avec vos identifiants d’utilisateur actif, ce qui garantit que la sécurité au niveau des lignes est préservée.Les valeurs non autorisées ne sont jamais échantillonnées ni exposées.

#### Filtres

À partir de la version 2026.3, Tableau Agent peut suggérer des filtres de tableau de bord pertinents, sous la forme d’une puce de filtre, comme contexte supplémentaire lorsque vous posez une question dans la zone de texte.

**Contenu d’une puce de filtre** :

- **Inclus** : filtres dotés d’une commande visible sur le tableau de bord (y compris les commandes de paramètre qui ont un impact sur un filtre de visualisation ou le pilotent) ou filtres partagés entre les feuilles de tableau de bord.
- **Exclus** : filtres locaux à la vue sans contrôle d’interface utilisateur visible ni partage entre feuilles.Cependant, les filtres locaux de la vue sont toujours transmis en arrière-plan en tant que contexte au moteur d’IA.

**Remarque** : Tableau Agent utilise tous les filtres inclus dans le tableau de bord lors de la création des vues d’ensemble ou des insights de tableau de bord.

![Volet Tableau Agent affichant la puce de filtre dans la zone de texte.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tab_gai_dashboard_qa_filter_chip.png)

- Dans la zone de texte, cliquez sur la puce de filtre pour voir la liste des filtres inclus.
- Vous pouvez remplacer les filtres contextuels du tableau de bord si votre question fait référence à un champ de cette visualisation spécifique.
- Le filtre contextuel est capturé à partir d’un instantané de l’état du classeur au moment de l’envoi de votre question et n’est pas mis à jour en direct.Si vous modifiez un filtre après avoir posé une question, mais avant d’obtenir une réponse, la réponse reflète l’état du filtre au moment de l’envoi, et la puce doit l’indiquer.
- Cliquez sur le X de la puce de filtre si vous ne souhaitez pas inclure ces filtres comme contexte pour votre demande.

#### Poser des questions sur vos données

1. Si vous ouvrez le volet Tableau Agent pour la première fois, dans un tableau de bord, cliquez sur l'icône Tableau Agent ![Icône Tableau Agent.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tab_gai_desktop_agent_icon.png).Cliquez ensuite sur J’ai compris.
2. Dans la zone de texte, entrez votre question en langage naturel.
    
    **Remarque** : l’utilisation de la fonctionnalité Q&R de tableau de bord exige que vous disposiez à la fois des autorisations Accès IA et Requête aux données complètes.À compter de la version 2026.3.1, si cette option est activée par votre administrateur, vous pouvez demander l’accès directement dans le volet Tableau Agent.Un e-mail sera automatiquement envoyé à l’auteur de votre classeur pour vous accorder l’accès.Pour plus d’informations, consultez [Autorisations](https://help.tableau.com/current/online/fr-fr/permissions.htm#DashboardAgent).

Tableau Agent renvoie une réponse sous forme de tableau ou même de visualisation (version 2026.3 et ultérieure) que vous pouvez survoler pour afficher les infobulles des repères.

![Volet Tableau Agent montrant une visualisation dans la fenêtre de réponse.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tab_gai_dashboard_qa_viz_response_264.1.png)

- Utilisez l’option Détacher ![Icône de détachement du volet Tableau Agent.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tab_gai_dashboard_qa_popout_icon.png) (version 2026.3 et ultérieure) en haut du volet Tableau Agent pour détacher le volet dans une fenêtre flottante.
    
    ![Volet Tableau Agent affiché détaché du volet dans une fenêtre flottante.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tab_gai_dashboard_qa_popout.png)
- Si la réponse prend trop de temps, vous pouvez cliquer sur l’option Arrêter la demande (version 2026.3 et ultérieure) dans la zone de texte et poser à nouveau votre question.
    
    ![Volet Tableau Agent affichant l’option Arrêter la demande dans la zone de texte.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tab_gai_dashboard_qa_stop_request.png)
- Si la réponse est incorrecte et que vous souhaitez résoudre les problèmes, vous pouvez copier les détails techniques pour les envoyer à votre administrateur.Pour plus d’informations, consultez [Dépannage des problèmes liés aux résultats de Tableau Agent](#Troubleshoot-results).

## Auteurs de tableaux de bord

**Conseil** : pour obtenir des résultats optimaux de Tableau Agent, assurez-vous que vos données sont optimisées pour la consommation par les LLM.Consultez [Améliorer la qualité des réponses pour Q&R de tableau de bord](#improve_response) et [Meilleures pratiques Tableau Agent](https://help.tableau.com/current/online/fr-fr/web_author_einstein_best_practice.htm).

Si vous êtes un auteur du tableau de bord, vous devez utiliser Tableau Agent sur un tableau de bord existant. Il ne peut pas vous aider à en créer un.Pour accéder à Tableau Agent dans les tableaux de bord, accédez à un onglet de tableau de bord dans l’environnement de création d’un classeur et cliquez sur l’icône Tableau Agent ![Icône Tableau Agent.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tab_gai_desktop_agent_icon.png) dans la barre d’outils.Le volet s’ouvre.Acceptez la décharge de responsabilité pour continuer.

Lorsque le volet Tableau Agent est ouvert sur un tableau de bord, vous disposez de plusieurs options.Vous pouvez :

- Cliquer sur un bouton pour voir la présentation ou les insights du tableau de bord
- Demandez une vue d’ensemble ou des insights (à partir de la version 2026.3.1) ou posez des questions sur vos données en utilisant la zone de texte
- Configurer les paramètres de Tableau Agent

### Activer Tableau Agent dans les tableaux de bord pour les consommateurs

Pour que les utilisateurs de votre tableau de bord puissent accéder aux fonctionnalités Présentation du tableau de bord, Insights de tableau de bord et Q&R de tableau de bord, vous devez leur accorder les autorisations Accès IA et Requête aux données complètes.Lorsque vous accordez ces autorisations à vos utilisateurs, toutes les fonctionnalités sont activées par défaut et disponibles sur le tableau de bord.

Dans Tableau Cloud, à partir de la version 2026.3.1, si l’option est activée par l’administrateur, les utilisateurs peuvent également demander l’accès directement dans le volet Tableau Agent.Lorsqu’ils cliquent sur le bouton Demander l’accès, un e-mail est automatiquement envoyé à l’auteur du tableau de bord si cette option est configurée pour votre site.Pour plus d’informations, consultez [Configurer IA dans Tableau](https://help.tableau.com/current/online/fr-fr/setup_tabAI_site_setting.htm#configure-ai-in-tableau).

Vous pouvez personnaliser les fonctionnalités de Tableau Agent par tableau de bord, en activant chacune d’elles ou en les désactivant selon les besoins.

1. Dans un tableau de bord, en mode de création, cliquez sur l’icône Tableau Agent ![Icône Tableau Agent.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tab_gai_desktop_agent_icon.png) pour ouvrir Tableau Agent.Si c’est la première fois que vous ouvrez le volet, cliquez sur J’ai compris.
2. Au bas du volet Tableau Agent, cliquez sur Configurer les paramètres.
    
    ![Volet Tableau Agent affichant le message de bienvenue et deux boutons Obtenir une présentation du tableau de bord et Obtenir des insights sur le tableau de bord.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tab_gai_dashboard_welcome_screen_auth_264.1.png)
3. Pour chaque fonctionnalité, sélectionnez le bouton bascule en regard de Afficher sur ce tableau de bord.
    
    ![Volet Configurer les paramètres de Tableau Agent lorsqu’il est ouvert depuis un tableau de bord.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tab_gai_dashboard_configure_settings_264.1.png)

### Améliorer la qualité des réponses pour Q&R de tableau de bord

_Pris en charge dans Tableau Cloud (Tableau Cloud+ ou Tableau+) à partir de la version 2026.2.6_

Pour aider Tableau Agent à fournir des réponses plus précises et spécifiques à votre organisation lors des Q&R de tableau de bord, vous pouvez configurer des préférences d’entreprise et organiser les métadonnées des sources de données disponibles pour l’agent.

Les préférences d’entreprise vous permettent de fournir des règles, des instructions ou des comportements par défaut pour aider Tableau Agent à répondre à des questions spécifiques à votre entreprise sur vos sources de données (par exemple « les produits sont en stock lorsque quantity\_on\_hand est positif » ou « définir l’année fiscale comme année par défaut »).Les préférences d’entreprise expliquent comment une entreprise utilise les données.

Les préférences d’entreprise s’appliquent au niveau du classeur.Lorsque vous chargez des préférences d’entreprise dans un classeur, Tableau Agent se réfère au document des préférences d’entreprise pour tout tableau de bord associé à ce classeur.

**Remarque** : à compter de la version 2026.3.1, vous pouvez charger les préférences d’entreprise au niveau du classeur, afficher les erreurs et modifier directement dans votre classeur les préférences d’entreprise au niveau du classeur.

#### Niveaux de préférences d’entreprise

À partir de la version 2026.3, Tableau Agent dans les tableaux de bord peut s’intégrer à Tableau Knowledge pour ingérer des préférences d’entreprise globales.Tableau Knowledge est une solution de gestion des connaissances d’entreprise qui aide les agents d’IA à comprendre les données et le contexte métier de votre organisation en connectant le contenu de Tableau Cloud et les connaissances sur l’entreprise dans des graphes de connaissances en direct.Pour plus d’informations, consultez [À propos de Tableau Knowledge](https://help.tableau.com/current/online/fr-fr/tableau_knowledge_about.htm).

**Remarque** : pour que Tableau Agent dans les tableaux de bord puisse ingérer les préférences d’entreprise globales définies dans Tableau Knowledge, vous devez activer Tableau Knowledge dans les paramètres du site.Tableau Knowledge est disponible uniquement dans Tableau Cloud.Pour plus d’informations, consultez [Activer l’IA dans votre site Tableau Cloud](https://help.tableau.com/current/online/fr-fr/setup_tabAI_site_setting.htm).

Les préférences d’entreprise peuvent être appliquées soit au niveau global (via Tableau Knowledge), soit au niveau du classeur :

**Préférences d’entreprise globales** (Tableau Knowledge) :

- Elles sont créées et gérées directement dans Tableau Knowledge afin de s’appliquer à l’ensemble d’un graphe de connaissances.
- Tableau Agent utilise les préférences d’entreprise globales lors du processus de traitement et de réponse aux demandes des utilisateurs si le classeur est inclus en tant que nœud dans le graphe de connaissances et que ce graphique est le graphique par défaut.
    
    Les préférences globales définies dans Tableau Knowledge sont utilisées par Tableau Agent pour acheminer et exécuter les requêtes, mais ne s’affichent pas lors de la récupération ou de la consultation de la liste des préférences d’entreprise au niveau du classeur dans Tableau.

**Préférences d’entreprise au niveau du classeur** :

- Elles sont chargées directement dans un classeur spécifique depuis Tableau Agent dans les Paramètres de configuration de tableau Agent pour les tableaux de bord.
- Tableau Agent utilise ces préférences lorsqu’il répond à des requêtes dans les tableaux de bord de ce classeur.
- Les préférences d’entreprise du classeur sont visibles et accessibles lorsque vous demandez ou gérez la liste des préférences dans les paramètres du classeur.
- Lorsque vous chargez des préférences d’entreprise dans un classeur, Tableau Agent se réfère au document des préférences d’entreprise pour tout tableau de bord associé à ce classeur.
- Si votre site utilise Tableau Knowledge, Tableau Knowledge ingère automatiquement les préférences d’entreprise au niveau du classeur lorsque le classeur est publié et les inclut dans le nœud du classeur s’il est inclus dans le graphe de connaissances.

#### Exigences relatives au fichier de préférences d’entreprise

**Remarque** : pour charger un fichier de préférences d’entreprise, vous devez disposer des autorisations d’accès à l’IA sur le classeur et des autorisations d’écriture/modification pour le classeur sous-jacent ou la source de données publiée (PDS).

Lors de la création d’un fichier de préférences d’entreprise, vérifiez qu’il répond aux exigences suivantes :

- **Formats de fichier** : les types de fichiers pris en charge sont les fichiers texte (.txt) et les fichiers Markdown (.md).
    
    **Remarque** : Tableau Knowledge est également capable de charger des documents globaux aux formats .pdf et .docx, ainsi que des fichiers CSV.
- **Structure** : commencez chaque élément de préférence sur une nouvelle ligne débutant par #.Tableau Agent lit cet élément de ligne comme en-tête.Tout le texte qui suit l’en-tête jusqu’au # suivant est traité comme faisant partie de cette préférence et compte comme une seule préférence.
- **Limite d’éléments** : prend en charge jusqu’à 50 préférences (ou jusqu’à 8 000 caractères).
    
    **Remarque** : la limite de 8 000 caractères commence à partir du premier en-tête de préférence valide et inclut les espaces (préambule exclu).Si un fichier dépasse 8 000 caractères, les préférences sont chargées dans l’ordre jusqu’à cette limite.De plus, la taille totale du fichier (y compris les pages préliminaires) ne peut pas dépasser 500 Ko.
- **En-tête de métadonnées** (facultatif) : vous pouvez inclure un bloc front-matter YAML entre trois tirets (---) en haut du fichier pour décrire l’utilisation.Ce bloc est enregistré dans le fichier, mais ignoré par Tableau Agent.

Pour vous aider à créer un fichier de préférences d’entreprise, vous pouvez télécharger un exemple de fichier et l’utiliser comme modèle, en remplaçant le contenu suggéré par votre propre contenu.

![Exemple de fichier Markdown présentant des exemples de préférences d’entreprise utilisés par Tableau Agent dans Q&R de tableau de bord.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tab_gai_dashboard_business_preferences_sample.png)

#### Conseils relatifs à la création de préférences d’entreprise

Suivez ces recommandations lors de la création de votre document de préférences d’entreprise :

- **Soyez concis** : rédigez des instructions concises et simples pour éviter de dérouter l’agent.
- **Incluez des connaissances propres à l’entreprise** : définissez des règles spécifiques au domaine, une terminologie unique ou des métriques personnalisées (par exemple, « définir l’année par défaut sur l’année fiscale »).
- **Soyez explicite et précis** : décrivez clairement la logique unique du domaine.Faites référence aux noms exacts des champs et précisez comment s’appliquent les calculs afin que Tableau Agent n’ait pas à deviner votre schéma ou votre modèle sémantique.
- **Éviter les conflits** : la création de préférences d’entreprise au niveau du classeur qui entrent en conflit avec les préférences d’entreprise globales définies dans Tableau Knowledge peut être source de confusion pour l’agent.
- **Évitez les ambiguïtés**  : éliminez les règles en double ou qui se recoupent.Rendez chaque élément distinct afin que Tableau Agent puisse les appliquer de manière cohérente.
- **Décomposez les instructions complexes** : divisez la logique complexe ou à plusieurs étapes en préférences individuelles sous forme de puces afin d’améliorer la précision des réponses

Pour plus de conseils et de meilleures pratiques, consultez « Créer des préférences d’entreprise » dans [Meilleures pratiques Tableau Agent](https://help.tableau.com/current/online/fr-fr/web_author_einstein_best_practice.htm#create-business-preferences).

#### Considérations et limitations

- Publiez le classeur pour enregistrer le document de préférences d’entreprise chargé dans vos paramètres de configuration.Si le nœud du classeur existe également dans Tableau Knowledge, les préférences d’entreprise au niveau du classeur y sont également mises à jour.Les fichiers chargés ne sont pas enregistrés lorsque vous fermez un brouillon.
- Si vous publiez une nouvelle mise à jour sur Tableau Cloud depuis Tableau Desktop, le fichier de préférences d’entreprise sera supprimé.Téléchargez d’abord le fichier de préférences d’entreprise avant de publier des mises à jour, puis chargez-le à nouveau.
- Les fonctions Annuler et Rétablir ne sont actuellement pas prises en charge.Si vous chargez le mauvais fichier, vous ne pouvez pas utiliser Annuler pour revenir à l’état précédent.Vous devrez annuler votre session de modification et la rouvrir pour charger un fichier différent.
- Les documents de préférences d’entreprise ne s’appliquent actuellement qu’à la fonctionnalité Q&R de tableau de bord.

#### Charger ou gérer les préférences d’entreprise

1. Dans un tableau de bord, en mode de création, cliquez sur l’icône Tableau Agent ![Icône Tableau Agent.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tab_gai_desktop_agent_icon.png) pour ouvrir Tableau Agent.Si c’est la première fois que vous ouvrez le volet, cliquez sur J’ai compris.
2. Au bas du volet Tableau Agent, cliquez sur Configurer les paramètres.
3. Sous Q&R de tableau de bord, vérifiez que le paramètre Afficher sur ce tableau de bord est activé.
    
    ![Volet de configuration des paramètres de Tableau Agent affichant les options de configuration Q&R de tableau de bord pour les préférences d’entreprise.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tab_gai_dashboard_business_preferences_config_264.1.png)
4. Sous Configurer les préférences d’entreprise, cliquez sur Modifier.
5. Dans la boîte de dialogue Préférences d’entreprise du classeur, effectuez l’une des opérations suivantes :
    
    - **Télécharger un exemple** : cliquez sur la flèche déroulante à côté de Charger un fichier, puis sélectionnez Télécharger un exemple pour obtenir un modèle montrant comment structurer votre fichier de préférences.
    - **Charger un fichier** : sélectionnez Charger un fichier, sélectionnez votre fichier .txt ou .md, puis cliquez sur Ouvrir.
    - **Télécharger un fichier** : cliquez sur la flèche déroulante à côté de Charger un fichier, puis sélectionnez Télécharger le fichier.
    - **Remplacer un fichier existant** : cliquez sur Charger un fichier pour remplacer le fichier existant.
    - **Supprimer les préférences d’entreprise** : cliquez sur l’icône de suppression pour supprimer le fichier de préférences chargé.
        
        ![Boîte de dialogue des préférences d’entreprise du classeur affichant les préférences d’entreprise chargées avec des erreurs.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tab_gai_dashboard_business_preferences_config_errors_264.1.png)
6. Publiez votre tableau de bord pour enregistrer votre fichier chargé dans le classeur.

### Configurer les paramètres des insights

Pour modifier les paramètres par défaut des insights de tableau de bord, cliquez sur Configurer les paramètres en bas du volet pour ouvrir le volet Configurer.

**Feuille de calcul**

La zone Visualisations incluses répertorie toutes les feuilles de calcul du tableau de bord.Désélectionnez la case correspondant aux visualisations que la fonctionnalité Insights de tableau de bord ne doit pas prendre en compte.

![Volet de configuration de l’agent de tableau de bord Tableau Agent affichant la section des visualisations incluses.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tab_gai_dashboard_narratives_config_included_visualizations.png)

**Types d’insight**

Tableau Agent prend en charge plusieurs types d’insight.Si Tableau Pulse est activé sur le site Tableau Cloud, des types d’insight supplémentaires seront disponibles.Tous les types d’insight ne seront pas évalués pour toutes les visualisations.Par exemple, les comparaisons temporelles ne seront pas disponibles sauf s’il y a une dimension de date continue.

La zone Types d’insight répertorie l’analyse descriptive que Tableau Agent recherche dans chaque visualisation. Si vous ne souhaitez pas qu’un insight spécifique soit inclus dans la sortie, décochez la case correspondant à ce type d’insight.Si vous désélectionnez une case, l’évaluation de ce type d’insight est désactivée pour l’ensemble du tableau de bord.Vous ne pouvez pas configurer les types d’insight pour une visualisation spécifique.

![Volet de configuration des narrations du tableau de bord Tableau Agent affichant les types d’insight inclus.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tab_gai_dashboard_narratives_config_included_insights.png)

Pour plus de détails sur ce que fait chaque type d’insight, cliquez sur l’icône d’information dans l’interface utilisateur ou consultez la section « Insights de tableau de bord » dans [Tableau Agent dans les tableaux de bord](https://help.tableau.com/current/pro/desktop/fr-fr/dashboard_narratives_overview.htm).

### Tester votre sortie

En tant qu’auteur de tableau de bord, vous pouvez utiliser Tableau Agent dans les tableaux de bord lorsque vous êtes dans l’environnement de création.Cette fonction peut être utile pour vérifier qu’un tableau de bord présente l’analyse que vous attendez et contient une histoire claire des données.

Si vous prévoyez d’activer cette fonctionnalité pour votre public, il est également important de tester la sortie afin de vous assurer que tout se présente comme prévu.

## Conseils pour obtenir des résultats optimaux

- Utilisez la liste de contrôle [Meilleures pratiques de Tableau Agent](https://help.tableau.com/current/online/fr-fr/web_author_einstein_best_practice.htm) pour vérifier que votre source de données, vos classeurs et votre tableau de bord sont optimisés pour Tableau Agent.
- Chargez les préférences d’entreprise pour améliorer la qualité des réponses pour les Q&R de tableau de bord.
- Évitez les noms de champs en double.Des noms de champs en double ou trop similaires peuvent être sources de confusion pour Tableau Agent, qui ne saura pas quel champ interroger.Assurez-vous que les noms de champs sont uniques, distincts et descriptifs.
- Évitez les tableaux de bord trop complexes.Privilégiez une conception avec grille simple.Par exemple, si un grand nombre d’objets flottants se chevauchent, Tableau Agent risque de ne pas comprendre efficacement la disposition de votre tableau de bord.
- Donnez un titre à toutes les visualisations.Tableau Agent s’efforce d’interpréter ce qu’il voit, mais il est préférable d’être explicite.
- Dates relatives : Tableau Agent gère les plages de dates spécifiques de manière plus fiable que les termes de dates relatives (comme « dernier trimestre » ou « cette année »).Par exemple, lorsque vous posez une question, utilisez « Afficher les ventes du 1er avril 2026 au 30 juin 2026 » ou « Filtrer sur T2 2026 ».
- Les graphiques créés en manipulant les données sous-jacentes peuvent envoyer des informations trompeuses au LLM.Pour réduire l’impact sur les consommateurs de tableaux de bord, envisagez de ne pas inclure les graphiques créés avec des modifications spécifiques aux graphiques.
    - Par exemple, les graphiques en cascade sont créés à l’aide d’un type de repère de Gantt avec une mesure négative pour que la barre ait la longueur correcte.Le LLM reçoit la mesure négative et interprète donc mal la direction du repère.

## Restez aux commandes

Comme pour toute IA, il est important d’examiner les résultats renvoyés par Tableau Agent.Tableau Agent fait de son mieux pour comprendre vos données, mais il peut arriver qu’il se trompe.Lorsque vous examinez les insights, vérifiez toujours l’exactitude des résultats.N’oubliez pas que c’est vous qui connaissez vos données.

Si Tableau Agent interprète incorrectement les données, vous pouvez essayer d’obtenir à nouveau des insights.Vous pouvez également émettre un avis à tout moment sur les résultats à l’aide des boutons pouce vers le haut ou pouce vers le bas qui s’affichent avec chaque réponse de Tableau Agent.

![Tableau Agent affichant des icône cliquables de pouce vers le haut/pouce vers le bas pour vous permettre de faire part de vos commentaires sur la réponse de l’agent.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tab_gai_dashboard_feedback_264.1.png)

### Dépannage des problèmes liés aux résultats de Tableau Agent

Parfois, quand Tableau Agent se trompe, un retour d’information peut ne pas suffire.Si vous avez besoin d’aide pour déterminer ce qui n’a pas fonctionné, à partir de la version 2026.3.1, Tableau Agent vous permet de rassembler facilement tous les détails techniques dont vous pourriez avoir besoin pour résoudre le problème avec votre administrateur ou un agent d’assistance Tableau.

1. Au bas de la réponse que vous souhaitez dépanner, cliquez sur l’icône Copier les détails![Icône « Copier les détails » de Tableau Agent dans les tableaux de bord pour copier l’ID de trace d’une réponse de conversation.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tab_gai_dashboard_copy_details_troubleshooting_icon.png) pour ouvrir la fenêtre contextuelle Copier les détails.
2. Cliquez sur Copier les détails.Cette option copie l’ID de trace de la session.L’ID de trace peut aider Tableau à résoudre le problème.
    
    **Remarque** : aucun message de confirmation n’indique que vous avez copié l’ID de trace, mais il sera bien présent lorsque vous le collerez dans votre document.
    
    ![Fenêtre contextuelle « Copier les détails » de Tableau Agent dans les tableaux de bord pour vous permettre de copier l’ID de suivi d’une conversation.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tab_gai_dashboard_copy_details_troubleshooting_popover.png)
3. Collez l’ID de trace dans votre document.

## Limitations de Tableau Agent dans les tableaux de bord

Tableau Agent dans les tableaux de bord présente les limitations suivantes :

- **Mesures inter-niveaux** : il n’est pas possible de comparer les mesures de différents niveaux de détail (par exemple, comparaison des montants d’emprunts locaux directement par rapport à une moyenne globale).
- **Utilisation des paramètres** : la transmission de valeurs de paramètre dans des requêtes n’est pas prise en charge actuellement.
- **Formats des années fiscales** : les dates fiscales définies ne sont pas automatiquement détectées via les propriétés de date standard.
    - _Solution de contournement_ : créez un champ calculé en utilisant un décalage de date, puis masquez le champ d’origine ou ajoutez une description détaillée (par exemple « _Champ de date du calendrier fiscal pour la comptabilisation du chiffre d’affaires_ »).
- **Filtrage des noms** : les requêtes spécifiques telles que « les clients dont le nom est \[X\] » échoueront.
    - _Solution de contournement_ : interrogez à l’aide de « commençant par... » ou séparez les noms complets en des champs distincts Prénom du client et Nom du client.
- **Connexions virtuelles** : actuellement, Tableau Agent ne comprend pas les noms de champs lorsqu’une source de données utilise une connexion virtuelle.Au lieu de cela, fieldNames est renvoyé sous forme de LUID, ce qui conduit Tableau Agent à sélectionner les mauvais champs.
- **Filtres utilisateur** : Tableau Agent respecte les filtres utilisateur appliqués au niveau de la source de données, mais si les filtres utilisateur sont appliqués au niveau du classeur ou de la vue, pour garantir la sécurité et la gouvernance au niveau des lignes, Tableau Agent dans les tableaux de bord ne répondra à aucune question.
- **Personnalisation (« Mes Données ») :** Tableau Agent n’a pas de concept de l’identité de l’utilisateur actuel.Il ne pourra pas répondre à la question « À combien s’élève le montant de mes ventes ? ».
    
    - _Solution de contournement_ : indiquez explicitement l’utilisateur (par exemple, « À combien s’élève le montant des ventes pour commercial = Pierre Martin ? »).
- **Préférences d’entreprise** : les préférences d’entreprise ne sont pas prises en charge dans le volet Paramètres de configuration de Tableau Desktop.Si vous publiez un classeur à l’aide de Desktop et que le classeur publié existant sur Tableau Cloud comporte des préférences d’entreprise, la nouvelle version publiée depuis Desktop remplace et supprime les préférences d’entreprise existantes.
    
    - _Solution de contournement_ : utilisez la modification sur le Web, ou avant de publier sur Tableau Cloud, téléchargez les préférences d’entreprise, puis chargez-les à nouveau.
- **Tableau Desktop** : Tableau Agent dans les tableaux de bord n’est pas disponible en cas de connexion à Tableau Server.Vous pouvez configurer les paramètres de Tableau Agent dans les tableaux de bord lorsque vous êtes connecté à un site Tableau Cloud avec Tableau Cloud+ ou Tableau+, ou à un site d’évaluation Tableau Cloud sur lequel Tableau Agent dans les tableaux de bord est activé.Les fonctionnalités de Tableau Agent dans les tableaux de bord permettant d’obtenir une vue d’ensemble et des insights ou de poser des questions à l’aide de Q&R de tableau de bord ne sont pas prises en charge.