---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 28abed8083ba86b57c8d1a438c87b444b2afb5b43bd501fc532f4a9c60fb5c7b
title: Explorer vos tableaux de bord avec Tableau Agent
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/dashboard-narratives.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/dashboard-narratives.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e35cf9c2a3ad6435b14b8eda342a6518c0bd6149400608c86fe27219c1d0d1db
description: Create AI-generated dashboard narratives and insights with Tableau Agent (beta).
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Explorer vos tableaux de bord avec Tableau Agent

Tableau Agent dans les tableaux de bord est un assistant d’IA capable d’aider les utilisateurs métier à :

- Obtenir un résumé du contenu du tableau de bord;
- Obtenir des connaissances sur les visualisations du tableau de bord;
- Poser des questions approfondies en langage naturel;

En tant qu’auteur de tableau de bord, vous pouvez activer ou désactiver chaque fonctionnalité au niveau du tableau de bord. Vous pouvez également configurer les connaissances du tableau de bord de manière à inclure ou à exclure certaines feuilles de calcul, ou à vous concentrer uniquement sur certains types de connaissances.

Pour le moment, Tableau Agent dans les tableaux de bord ne peut pas vous aider à créer un tableau de bord.

## Prise en main

Avant de pouvoir commencer à utiliser Tableau Agent dans les tableaux de bord, vous avons quelques configurations à effectuer.

### Configuration générale requise

- Vérifiez que vos sources de données et vos classeurs sont optimisés pour leur utilisation par l’intelligence artificielle. Pour plus d’informations, consultez [Meilleures pratiques de Tableau Agent](https://help.tableau.com/current/online/fr-ca/web_author_einstein_best_practice.htm).
- Activez Tableau Agent dans les tableaux de bord pour votre site.
    
    - **Tableau Cloud** : nécessite Tableau Cloud+, Tableau+ ou un site d’essai Tableau Cloud. Pour plus d’informations, consultez [Activer l’IA dans Tableau dans votre site Cloud](https://help.tableau.com/current/online/fr-ca/setup_tabAI_site_setting.htm).
    - **Tableau Server** (version 2026.3 et versions ultérieures) : actuellement en version bêta. Vous devez activer l’option et disposer de Tableau Server+. Si vous utilisez une passerelle personnalisée avec l’authentification OAuth, Tableau Agent dans les tableaux de bord n’est pas disponible. Pour plus d’informations, consultez [Activer l’IA sur votre site Tableau Server.](https://help.tableau.com/current/server/fr-ca/sites_gai_server.htm)
- Accordez les autorisations de classeur Accès par l’IA et Requête de données complètes aux utilisateurs de vos tableaux de bord. Pour plus d’informations, consultez [Conditions préalables](https://help.tableau.com/current/pro/desktop/fr-ca/dashboard_narratives_overview.htm#prerequisites).

### Exigences pour les utilisateurs finaux de tableau de bord

Pour accéder à Tableau Agent dans les tableaux de bord en tant qu’utilisateur qui consulte un tableau de bord, les conditions suivantes doivent être remplies :

- Vous devez être sur un tableau de bord. Les fonctionnalités de Tableau Agent dans les tableaux de bord ne sont pas disponibles pour les feuilles de calcul ou les histoires.
- Vous devez être connecté à un site Tableau Cloud avec Tableau Cloud+ ou Tableau+, à un site d’essai Tableau Cloud, ou à un site Tableau Server (2026.3 et versions ultérieures) sur lequel Tableau Server est activé. Tableau Agent dans les tableaux de bord doit être activé.
- Vous devez disposer des autorisations Accès par l’IA et Requête de données complètes pour chaque classeur dans lequel vous souhaitez utiliser Tableau Agent dans les tableaux de bord. Dans Tableau Cloud, depuis la version 2026.3.1, si vous ouvrez un tableau de bord et que vous n’y avez pas accès, vous pouvez en demander l’accès (si votre administrateur l’a activé). Un courriel sera envoyé directement à l’auteur du classeur pour vous accorder l’accès.
- Le tableau de bord doit inclure au moins une visualisation et cette visualisation ne peut pas être vide.

**Remarque** : Chaque fonctionnalité (Vue d’ensemble du tableau de bord, Connaissances du tableau de bord et Q et R sur le tableau de bord) peut être activée ou désactivée par l’auteur du tableau de bord. Les fonctionnalités activées déterminent celles auxquelles vous avez accès dans votre tableau de bord.

## Utilisateurs finaux de tableau de bord

En tant qu’utilisateur final de tableau de bord, utilisez ces fonctionnalités pour obtenir un résumé de vos tableaux de bord, obtenir des connaissances et approfondir l’analyse des données en posant vos propres questions.

### Vue d’ensemble du tableau de bord

La fonctionnalité Vue d’ensemble du tableau de bord vous aide à comprendre l’objet du tableau de bord. Concrètement, cette fonctionnalité répond à la question suivante : « Ce tableau de bord correspond-il à ma question analytique? ».

En général, cette fonctionnalité est plus utile pour les nouveaux utilisateurs d’un tableau de bord, ou ceux qui souhaitent obtenir un résumé de haut niveau de son contenu. Le résumé peut changer lorsque les données sous-jacentes sont actualisées.

![Tableau de bord Tableau avec Tableau Agent ouvert, affichant un résumé du tableau de bord](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tab_gai_dashboard_overview_264.1.png)

#### Obtenir une vue d’ensemble du tableau de bord

1. Dans un tableau de bord, cliquez sur l’icône Tableau Agent ![Icône Tableau Agent.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tab_gai_desktop_agent_icon.png) pour ouvrir le volet Tableau Agent, puis cliquez sur J’ai compris.
2. Dans le volet Tableau Agent, sélectionnez Obtenir une vue d’ensemble du tableau de bord. Depuis la version 2026.3.1, vous pouvez également demander une vue d’ensemble en écrivant dans la zone de texte.
    
    ![Écran d’accueil de Tableau Agent pour les utilisateurs de tableau de bord.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tab_gai_dashboards_consumer_welcome_screen_264.1.png)
3. Pour actualiser votre vue d’ensemble du tableau de bord, cliquez sur le bouton « + » dans la zone de texte, puis sélectionnez Obtenir une vue d’ensemble du tableau de bord dans le menu Actions ou demandez une nouvelle vue d’ensemble dans la boîte de texte.
    
    ![Volet Tableau Agent affichant le menu Actions.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tab_gai_dashboard_actions_menu_264.1.png)

### Connaissances du tableau de bord

Les connaissances de tableau du bord vous aident à comprendre l’analyse représentée sur un tableau de bord. Cette fonctionnalité examine les visualisations spécifiques du tableau de bord et fournit des connaissances en langage naturel basées sur les données pour chaque visualisation. Les connaissances de tableau de bord sont utiles pour les utilisateurs qui cherchent à mieux comprendre le « récit » analytique du tableau de bord. Les connaissances peuvent changer lorsque les données sous-jacentes sont actualisées.

**Remarque** : Connaissances du tableau de bord n’a accès qu’aux données utilisées dans le tableau de bord (données disponibles lorsque vous téléchargez le tableau de bord). Tableau Agent ne peut pas accéder aux champs inutilisés dans votre source de données et ceux-ci ne sont pas inclus dans les connaissances qu’il crée

![Tableau de bord avec Tableau Agent ouvert, affichant une liste des connaissances.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tab_gai_dashboard_insights_264.1.png)

#### Obtenir les connaissances du tableau de bord

1. Si vous ouvrez le volet Tableau Agent pour la première fois, cliquez sur l’icône Tableau Agent ![Icône Tableau Agent.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tab_gai_desktop_agent_icon.png) dans le tableau de bord. Cliquez ensuite sur J’ai compris.
2. Sélectionnez Obtenir les connaissances du tableau de bord. Depuis la version 2026.3.1, vous pouvez également obtenir des connaissances de Tableau de bord en écrivant dans la zone de texte.
    
    ![Écran d’accueil de Tableau Agent pour les utilisateurs de tableau de bord.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tab_gai_dashboards_consumer_welcome_screen_264.1.png)
3. Si vous êtes sur un tableau de bord existant, et que vous avez déjà demandé une vue d’ensemble du tableau de bord, procédez de l’une des façons suivantes :
    
    - Cliquez sur le bouton « + », puis sélectionnez Obtenir des connaissances de tableau de bord dans le menu Actions.
    - Demandez des connaissances de tableau de bord en saisissant du texte dans la zone de texte.
        
        ![Volet Tableau Agent affichant le menu Actions.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tab_gai_dashboard_actions_menu_264.1.png)

### Q et R de tableau de bord

Q et R sur le tableau de bord vous permet d’approfondir l’analyse des données de votre tableau de bord et de la source de données sous-jacente. Dans la zone de texte, vous pouvez poser des questions sur vos données en langage naturel.

#### Types de questions prises en charge

Tableau Agent utilise plusieurs actions principales pour répondre aux demandes et aux questions des utilisateurs, notamment :

- **Analyser en profondeur avec les dimensions** : « Montrez-moi la répartition des admissions au service des urgences par spécialité et par niveau de gravité au tri. »
- **Filtrer les dimensions ou les mesures** : « Parmi ces visites, combien concernaient des patients de moins de 18 ans qui ont finalement été admis? »
- **Travailler avec des dates** : « Quel était le temps d’attente moyen au cours de la première semaine de juin 2025? »
- **Comparer plusieurs mesures et dimensions** : « Par emplacement, comment nos scores de satisfaction client (CSAT) se comparaient-ils à nos temps d’attente pour mai, juin et juillet de cette année par rapport à l’année dernière? »
- **Obtenir des hypothèses basées sur les données pour expliquer pourquoi un événement s’est produit** : « Quels facteurs ont contribué à l’amélioration des scores de satisfaction client (CSAT) à Meadowbrook en mai? »
- **Explorer les données en détail** : « Combien des scores de satisfaction client (CSAT) élevés provenaient de quarts de travail pendant lesquels un chien de thérapie était présent? »

Évitez de poser des questions sur des connaissances générales ou sur des facteurs en dehors du tableau de bord. Par exemple, Tableau Agent ne pourrait pas répondre avec précision à la question « Mes bénéfices sont-ils influencés par le marché boursier? », sauf si votre source de données ne contient pas des données boursières.

![Un tableau de bord Tableau avec Tableau Agent ouvert, affichant des résultats sous forme de texte et de tableau en réponse à une question sur les données.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tab_gai_dashboard_Q_A_264.1.png)

#### Échantillonnage des valeurs de données

Pour améliorer les réponses, Tableau Agent doit comprendre non seulement les noms des champs de votre ensemble de données, mais aussi les valeurs textuelles spécifiques contenues dans ces champs. Depuis la version 2026.3.1, lorsque vous lancez Tableau Agent, il échantillonne automatiquement vos données.

**Fonctionnement de l’échantillonnage**

1. **Analyse automatique en arrière-plan** : lorsque vous ouvrez Tableau Agent dans une session de tableau de bord, Tableau Agent commence à échantillonner les champs de texte en arrière-plan. Une fois l’échantillonnage terminé, les valeurs des données sont mises en cache et réutilisées pour les sessions ultérieures afin d’optimiser les performances. Une nouvelle analyse est automatiquement effectuée après 24 heures (ou lorsque la structure de la source de données change).
2. **Notifications d’état** : Tableau Agent affiche un indicateur à la ligne pendant que l’analyse est en cours. Une fois l’analyse terminée, cet indicateur disparaît automatiquement.
3. **Interaction immédiate** : il n’est pas nécessaire d’attendre la fin de l’échantillonnage avant de poser une question. Toutefois, si vous attendez que l’analyse soit terminée, les réponses pourraient être meilleurs.

**Quelles données sont échantillonnées?**

- **Dimensions textuelles** : jusqu’à 50 dimensions catégorielles ou textuelles par source de données.
- **Limite de valeurs** : jusqu’à 100 valeurs d’échantillon distinctes par champ de texte.
- **Champs exclus** : les champs masqués, les colonnes d’ID ou de clé (par exemple, les champs se terminant par \_id ou \_uuid), les mesures numériques et les dates.
- **Sécurité et sécurité au niveau des lignes (Row-Level Security, RLS)** : l’échantillonnage s’exécute strictement avec vos identifiants d’utilisateur actif, ce qui garantit RLS. Les valeurs non autorisées ne sont jamais échantillonnées ni exposées.

#### Filtres

Depuis la version 2026.3, Tableau Agent peut suggérer des filtres de tableau de bord pertinents, sous la forme d’une puce de filtre, pour vous permettre de fournir un contexte supplémentaire lorsque vous posez une question dans la zone de texte.

**Ce qui est inclus dans une puce de filtre** :

- **Inclus** : filtres avec une commande visible sur le tableau de bord (y compris les commandes de paramètres qui influent sur un filtre de visualisation ou le pilotent) ou filtres partagés entre différentes feuilles de tableau de bord.
- **Exclus** : filtres locaux de la visualisation, sans commande visible dans l’interface utilisateur ni partage entre les feuilles. Les filtres locaux de la visualisation sont toutefois toujours transmis au moteur d’IA en arrière-plan.

**Remarque** : Tableau Agent utilise tous les filtres inclus dans le tableau de bord lors de la création de vues d’ensemble ou de connaissances de tableau de bord.

![Volet Tableau Agent affichant la puce de filtre dans la zone de texte.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tab_gai_dashboard_qa_filter_chip.png)

- Dans la zone de texte, cliquez sur la puce de filtre pour afficher la liste des filtres inclus.
- Vous pouvez remplacer les filtres contextuels du tableau de bord si votre question référence un champ pour cette visualisation en particulier.
- Le filtre de contexte est enregistré à partir d’un instantané de l’état du classeur au moment de la soumission de votre question. Il n’est pas mis à jour en direct. Si vous modifiez un filtre après avoir posé une question, mais avant d’avoir obtenu une réponse, la réponse reflètera l’état du filtre au moment de la soumission de votre question. La puce devrait l’indiquer.
- Cliquez sur le X sur la puce de filtre si vous ne souhaitez pas inclure ces filtres comme contexte pour votre requête.

#### Poser des questions sur vos données

1. Si vous ouvrez le volet Tableau Agent pour la première fois, cliquez sur l’icône Tableau Agent ![Icône Tableau Agent.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tab_gai_desktop_agent_icon.png) dans le tableau de bord. Cliquez ensuite sur J’ai compris.
2. Dans la zone de texte, saisissez votre question en langage naturel.
    
    **Remarque** : Pour utiliser la fonctionnalité Q et R du tableau de bord, vous devez disposer des autorisations Accès par l’IA et Requête de données complètes. Depuis la version 2026.3.1, si votre administrateur a activé la fonctionnalité, vous pouvez en demander l’accès directement dans le volet Tableau Agent. Un courriel sera automatiquement envoyé à l’auteur de votre classeur pour vous accorder l’accès. Pour plus d’informations, consultez [Autorisations](https://help.tableau.com/current/online/fr-ca/permissions.htm#DashboardAgent).

Tableau Agent renvoie une réponse sous forme de tableau ou même de visualisation (2026.3 et versions ultérieures) que vous pouvez survoler pour afficher les infobulles des repères.

![Volet Tableau Agent affichant une visualisation dans la fenêtre de réponse.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tab_gai_dashboard_qa_viz_response_264.1.png)

- Utilisez l’option contextuelle ![Icône d’ouverture du volet Tableau Agent dans une fenêtre flottante.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tab_gai_dashboard_qa_popout_icon.png) (2026.3 et versions ultérieures) située en haut du volet Tableau Agent pour afficher le volet dans une fenêtre flottante.
    
    ![Volet Tableau Agent apparaissant hors du volet, dans une fenêtre flottante.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tab_gai_dashboard_qa_popout.png)
- Si Tableau Agent met trop de temps à répondre, vous pouvez cliquer sur l’option « Interrompre la demande» (2026.3 et versions ultérieures) dans la zone de texte et essayer de poser votre question à nouveau.
    
    ![Volet Tableau Agent affichant l’option « Interrompre la demande » dans la zone de texte.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tab_gai_dashboard_qa_stop_request.png)
- Si la réponse est incorrecte et que vous voulez résoudre le problème, vous pouvez copier les détails techniques pour les envoyer à votre administrateur. Pour plus d’informations, consultez [Résoudre les problèmes liés aux résultats de Tableau Agent](#Troubleshoot-results).

## Auteurs de tableau de bord

**Conseil** : Pour obtenir les meilleurs résultats avec Tableau Agent, assurez-vous que vos données sont optimisées pour être utilisées par les GML. Consultez [Améliorer la qualité des réponses pour les Q et R sur le tableau de bord](#improve_response) et [Meilleures pratiques pour Tableau Agent](https://help.tableau.com/current/online/fr-ca/web_author_einstein_best_practice.htm).

En tant qu’auteur de tableau de bord, Tableau Agent doit être utilisé sur un tableau de bord existant. Cette fonctionnalité ne peut pas vous aider à créer un tableau de bord. Pour accéder à Tableau Agent dans les tableaux de bord, accédez à un onglet de tableau de bord dans l’environnement de création d’un classeur et cliquez sur l’icône Tableau Agent ![Icône Tableau Agent.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tab_gai_desktop_agent_icon.png) dans la barre d’outils. Le volet s’ouvrira. Acceptez la décharge de responsabilité pour continuer.

Lorsque le volet Tableau Agent est ouvert dans un tableau de bord, plusieurs options s’offrent à vous. Vous pouvez :

- Cliquer sur un bouton pour afficher la vue d’ensemble ou les connaissances du tableau de bord
- Demandez une vue d’ensemble ou des connaissances de tableau de bord (2026.3.1 et versions ultérieures) ou posez des questions sur vos données dans la zone de texte
- Configurer les paramètres de Tableau Agent

### Activer Tableau Agent dans les tableaux de bord pour les utilisateurs finaux

Pour permettre aux utilisateurs de votre tableau de bord d’accéder aux fonctionnalités Vue d’ensemble du tableau de bord, Connaissances du tableau de bord et Q et R du tableau de bord, vous devez leur accorder les autorisations Accès par l’IA et Requête de données complètes. Lorsque vous accordez ces autorisations à vos utilisateurs, toutes les fonctionnalités sont activées par défaut et accessibles dans le tableau de bord.

Dans Tableau Cloud, depuis la version 2026.3.1, si l’administrateur l’a autorisé, les utilisateurs peuvent également demander l’accès directement dans le volet Tableau Agent. Lorsqu’ils cliquent sur le bouton Demander l’accès, un courriel est automatiquement envoyé à l’auteur du tableau de bord si cette option est configurée pour votre site. Pour plus d’informations, consultez [Configurer l’IA dans Tableau](https://help.tableau.com/current/online/fr-ca/setup_tabAI_site_setting.htm#configure-ai-in-tableau).

Vous pouvez personnaliser les fonctionnalités de Tableau Agent pour chaque tableau de bord en les activant ou en les désactivant individuellement, au besoin.

1. Dans un tableau de bord, en mode création, cliquez sur l’icône Tableau Agent ![Icône Tableau Agent.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tab_gai_desktop_agent_icon.png) pour ouvrir Tableau Agent. Si c’est la première fois que vous ouvrez le volet, cliquez sur J’ai compris.
2. Au bas du volet Tableau Agent, cliquez sur Configurer les paramètres.
    
    ![Volet Tableau Agent affichant le message de bienvenue et deux boutons pour d’obtenir les fonctionnalités Vue d’ensemble du tableau de bord et Connaissances du tableau de bord.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tab_gai_dashboard_welcome_screen_auth_264.1.png)
3. Pour chaque fonctionnalité, cliquez sur le bouton à bascule à côté de Afficher dans ce tableau de bord.
    
    ![Volet Paramètres de configuration de Tableau Agent lorsqu’il est ouvert depuis un tableau de bord.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tab_gai_dashboard_configure_settings_264.1.png)

### Améliorer la qualité des réponses pour les Q et R sur le tableau de bord

_Pris en charge dans Tableau Cloud (Tableau Cloud+ ou Tableau+) version 2026.2.6 et versions ultérieures_

Pour aider Tableau Agent à fournir des réponses plus précises et propres à votre entreprise lors de l’utilisation des Q et R de tableau de bord, vous pouvez configurer les préférences métier afin de gérer les métadonnées des sources de données mises à la disposition de l’agent.

Les préférences métier vous permettent de fournir des règles, des instructions ou des comportements par défaut pour aider Tableau Agent à répondre à des questions métier spécifiques concernant vos sources de données (par exemple « les produits sont en stock lorsque « quantity\_on\_hand » est positif » ou « exercice financier comme année par défaut »). Les préférences métier expliquent comment une entreprise utilise les données.

Les préférences métier s’appliquent au niveau du classeur. Lorsque vous téléversez des préférences métier vers un classeur, Tableau Agent consulte le document des préférences métier pour tous les tableaux de bord associés à ce classeur.

**Remarque** : Depuis la version 2026.3.1, vous pouvez téléverser les préférences métier au niveau du classeur, afficher les erreurs et les modifier directement dans votre classeur.

#### Niveaux de préférences métier

Depuis la version 2026.3, Tableau Agent dans les tableaux de bord peut s’intégrer à Tableau Knowledge pour ingérer les préférences métier générales. Tableau Knowledge est une solution de gestion des connaissances d’entreprise qui aide les agents d’IA à comprendre les données et le contexte métier de votre entreprise, en reliant le contenu de Tableau Cloud avec les connaissances métier dans des graphiques de connaissances en direct. Pour plus d’informations, consultez [À propos de Tableau Knowledge](https://help.tableau.com/current/online/fr-ca/tableau_knowledge_about.htm).

**Remarque** : Pour permettre à Tableau Agent dans les tableaux de bord d’ingérer les préférences métier générales définies dans Tableau Knowledge, Tableau Knowledge doit être activé dans les paramètres du site. Tableau Knowledge est disponible dans Tableau Cloud uniquement. Pour plus d’informations, consultez [Activer l’IA dans votre site Tableau Cloud.](https://help.tableau.com/current/online/fr-ca/setup_tabAI_site_setting.htm)

Les préférences métier peuvent être appliquées au niveau global (via Tableau Knowledge) ou au niveau du classeur :

**Préférences métier générales** (Tableau Knowledge) :

- Création et gestion directe dans Tableau Knowledge pour application à l’ensemble d’un graphique de connaissances.
- Tableau Agent utilise les préférences métier générales pour traiter les requêtes des utilisateurs et y répondre si le classeur est intégré en tant que nœud dans le graphique des connaissances et que ce graphique est le graphique par défaut.
    
    Les préférences générales définies dans Tableau Knowledge sont utilisées par Tableau Agent lors du routage et de l’exécution des requêtes, mais elles ne sont pas affichées lors de la récupération ou de l’affichage de la liste des préférences métier au niveau du classeur dans Tableau.

**Préférences métier au niveau du classeur** :

- Téléversées directement dans un classeur spécifique depuis Tableau Agent dans les Paramètres de configuration des tableaux de bord.
- Tableau Agent utilise ces préférences lorsqu’il répond à des requêtes dans les tableaux de bord de ce classeur.
- Les préférences métier du classeur sont visibles et accessibles lorsque vous demandez ou gérez la liste des préférences dans les paramètres du classeur.
- Lorsque vous téléversez des préférences métier vers un classeur, Tableau Agent consulte le document des préférences métier pour tous les tableaux de bord associés à ce classeur.
- Si votre site utilise Tableau Knowledge, celui-ci ingère automatiquement les préférences métier au niveau du classeur lors de la publication du classeur et les inclut dans le nœud du classeur si celui-ci est inclus dans le graphique de connaissances.

#### Exigences relatives au fichier de préférences métier

**Remarque**  : Pour téléverser un fichier de préférences métier, vous devez disposer de l’autorisation d'accès à l’IA sur le classeur ainsi que des autorisations d’écriture ou de modification pour le classeur sous-jacent ou la source de données publiée (PDS).

Lorsque vous créez un fichier de préférences métier, assurez-vous qu’il respecte les exigences suivantes :

- **Formats de fichier** : les types de fichiers pris en charge sont les fichiers texte (.txt) et les fichiers Markdown (.md).
    
    **Remarque**: Le téléversement de documents généraux dans Tableau Knowledge prend également en charge les fichiers .pdf, .docx et .csv.
- **Structure**  : insérez chaque élément de préférence sur une nouvelle ligne commençant par le symbole #. Tableau Agent interprète cette ligne comme un en-tête. Tout le texte qui suit l’en-tête jusqu’au prochain symbole # est considéré comme faisant partie de cette préférence et compte comme une seule préférence.
- **Nombre limite d’éléments**  : prend en charge jusqu’à 50 préférences (ou jusqu’à 8 000 caractères).
    
    **Remarque** : La limite de 8 000 caractères s’applique à partir du premier en-tête de préférence valide, espaces blancs compris (sans les pages préliminaires). Si un fichier dépasse 8 000 caractères, les préférences sont chargées dans l’ordre jusqu’à cette limite. De plus, la taille totale du fichier (y compris la première page) ne doit pas dépasser 500 Ko.
- **En-tête de métadonnées** (facultatif) : vous pouvez inclure un bloc de métadonnées YAML entre trois tirets (---) au début du fichier pour décrire son utilisation. Ce bloc est enregistré comme faisant partie du fichier, mais il est ignoré par Tableau Agent.

Pour vous aider à créer un fichier de préférences métier, vous pouvez télécharger un exemple de fichier et l’utiliser comme modèle, en remplaçant le contenu suggéré par votre propre contenu.

![Exemple de fichier Markdown présentant des exemples de préférences métier utilisées par Tableau Agent dans les Q et R sur le tableau de bord.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tab_gai_dashboard_business_preferences_sample.png)

#### Conseils pour créer des préférences métier

Suivez les directives suivantes lors de la création de votre document de préférences métier :

- **Soyez concis** : rédigez des instructions courtes et simples pour éviter toute confusion pour l’agent.
- **Incluez des connaissances propres au métier** : définissez des règles propres au domaine, une terminologie particulière ou des métriques personnalisées (p. ex. « exercice financier comme année par défaut »).
- **Soyez explicite et précis** : décrivez clairement la logique propre à votre domaine. Référencez les noms de champs exacts et précisez comment les calculs s’appliquent pour que Tableau Agent n’ait pas à deviner votre schéma ni votre modèle sémantique.
- **Éviter les conflits** : la création de préférences métier au niveau du classeur qui entrent en conflit avec les préférences métier générales définies dans Tableau Knowledge peut être une source de confusion pour l’agent.
- **Évitez toute ambiguïté** : éliminez les règles en double ou qui se chevauchent. Veillez à ce que chaque entrée de ligne soit distincte pour que Tableau Agent puisse les appliquer de manière cohérente.
- **Décomposez les instructions complexes**  : divisez la logique complexe ou la logique en plusieurs étapes en préférences à puces individuelles pour améliorer la précision des réponses

Pour plus de conseils et de meilleures pratiques, consultez « Créer des préférences métier » dans [Meilleures pratiques pour Tableau Agent](https://help.tableau.com/current/online/fr-ca/web_author_einstein_best_practice.htm#create-business-preferences).

#### Considérations et limitations

- Publiez le classeur pour enregistrer le document de préférences métier téléversé dans vos paramètres de configuration. Si le nœud du classeur existe également dans Tableau Knowledge, les préférences métier au niveau du classeur sont également mises à jour à cet endroit. Les fichiers téléversés ne sont pas enregistrés lorsque vous fermez un brouillon.
- Si vous publiez une nouvelle mise à jour sur Tableau Cloud depuis Tableau Desktop, le fichier de préférences métier sera supprimé. Téléchargez le fichier de préférences métier avant de publier toute mise à jour, puis téléversez-le à nouveau.
- Les fonctions Annuler et Rétablir ne sont pas prises en charge actuellement. Si vous téléversez le mauvais fichier, vous ne pouvez pas utiliser la fonction Annuler pour revenir à l’état précédent. Vous devrez annuler votre session de modification et la rouvrir pour téléverser un autre fichier.
- Les documents de préférences métier ne s’appliquent actuellement qu’à la fonctionnalité Q et R sur le tableau de bord.

#### Téléverser ou gérer les préférences métier

1. Dans un tableau de bord, en mode création, cliquez sur l’icône Tableau Agent ![Icône Tableau Agent.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tab_gai_desktop_agent_icon.png) pour ouvrir Tableau Agent. Si c’est la première fois que vous ouvrez le volet, cliquez sur J’ai compris.
2. Au bas du volet Tableau Agent, cliquez sur Configurer les paramètres.
3. Sous Q et R sur le tableau de bord, vérifiez que le paramètre Afficher sur ce tableau de bord est activé.
    
    ![Volet Paramètres de configuration de Tableau Agent présentant les options de configuration de la fonctionnalité Q et R sur le tableau de bord pour les préférences métier.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tab_gai_dashboard_business_preferences_config_264.1.png)
4. Sous Configurer les préférences métier, cliquez sur Modifier.
5. Dans la boîte de dialogue Préférences métier du classeur, procédez comme suit :
    
    - **Télécharger un exemple** : cliquez sur la flèche déroulante située à côté de Téléverser le fichier, et sélectionnez Télécharger un exemple pour obtenir un modèle montrant comment structurer votre fichier de préférences.
    - **Téléverser un fichier** : sélectionnez Téléverser un fichier, sélectionnez votre fichier .txt ou .md, puis cliquez sur Ouvrir.
    - **Télécharger le fichier** : cliquez sur la flèche déroulante située à côté de Téléverser le fichier, puis sélectionnez Télécharger le fichier.
    - **Remplacer un fichier existant** : cliquez sur Téléverser le fichier pour remplacer le fichier existant.
    - **Supprimer les préférences métier** : cliquez sur l’icône de suppression pour supprimer le fichier de préférences téléversé.
        
        ![Boîte de dialogue des préférences métier du classeur affichant les préférences métier téléversées avec des erreurs.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tab_gai_dashboard_business_preferences_config_errors_264.1.png)
6. Publiez votre tableau de bord pour enregistrer votre fichier téléversé dans le classeur.

### Configurer les paramètres de connaissances

Pour modifier les paramètres par défaut de Connaissances du tableau de bord, cliquez sur Paramètres de configuration au bas du volet pour ouvrir le volet Configurer.

**Feuilles de calcul**

La zone Visualisations incluses répertorie toutes les feuilles de calcul du tableau de bord. Décochez les cases de toutes les visualisations que vous souhaitez exclure de l’analyse de la fonctionnalité Connaissances du tableau de bord.

![Volet de configuration de Connaissances du tableau de bord de Tableau Agent affichant la section des visualisations incluses.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tab_gai_dashboard_narratives_config_included_visualizations.png)

**Types de connaissances**

Tableau Agent prend en charge plusieurs types de connaissances. Si Tableau Pulse est activé sur le site Tableau Cloud, d’autres types de connaissances seront disponibles. Certains types de connaissances ne sont pas évalués pour toutes les visualisations. Par exemple, les comparaisons chronologiques ne sont disponibles que si une dimension de date continue est présente.

La zone Types de connaissances répertorie les types d’analyses descriptives que Tableau Agent effectue pour chaque visualisation. Si vous souhaitez exclure une connaissance précise des résultats, décochez la case correspondant à ce type de connaissance. Si vous décochez une case, ce type de connaissance ne sera pas analysé pour tout le tableau de bord. Vous ne pouvez pas configurer les types de connaissances pour une visualisation particulière.

![Volet de configuration des narratifs de tableau de bord de Tableau Agent affichant les types de connaissances inclus.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tab_gai_dashboard_narratives_config_included_insights.png)

Pour plus de détails sur la fonction de chaque type de connaissance, cliquez sur l’icône d’information dans l’interface utilisateur ou consultez la section « Connaissances de tableau de bord » dans [Tableau Agent pour les tableaux de bord](https://help.tableau.com/current/pro/desktop/fr-ca/dashboard_narratives_overview.htm).

### Tester votre sortie

En tant qu’auteur de tableau de bord, vous pouvez utiliser Tableau Agent dans les tableaux de bord lorsque vous êtes dans l’environnement de création. La fonctionnalité de test peut être utile pour vérifier qu’un tableau de bord présente l’analyse que vous attendez et une histoire claire basée sur les données.

Il est également important de tester la sortie si vous comptez activer cette fonctionnalité pour vos utilisateurs finaux afin de vous assurer que tout s’affiche correctement.

## Conseils pour optimiser les résultats obtenus

- Utilisez la liste de contrôle des [Meilleures pratiques de Tableau Agent](https://help.tableau.com/current/online/fr-ca/web_author_einstein_best_practice.htm) pour vous assurer que votre source de données, vos classeurs et votre tableau de bord sont optimisés pour Tableau Agent.
- Téléversez les préférences métier pour améliorer la qualité des réponses aux Q et R sur le tableau de bord.
- Évitez les noms de champ en double. Les noms de champ en double ou trop similaires peuvent dérouter Tableau Agent, qui ne saura pas quel champ interroger. Veillez à ce que les noms de champ soient uniques, distincts et descriptifs.
- Évitez les tableaux de bord trop complexes. Une conception de grille simple est préférable. Par exemple, si un grand nombre d’objets flottants se chevauchent, Tableau Agent risque de ne pas interpréter correctement la disposition de votre tableau de bord.
- Donnez un titre à toutes les visualisations. Tableau Agent fait de son mieux pour interpréter ce qu’il voit, mais il est préférable d’être explicite.
- Dates relatives : Tableau Agent traite les plages de dates spécifiques de manière plus fiable que les périodes relatives comme « le dernier trimestre » ou « cette année ». Par exemple, lorsque vous posez une question, utilisez plutôt « Afficher les ventes du 1er avril 2026 au 30 juin 2026 » ou « Filtrer T2 2026 ».
- Les graphiques créés en manipulant les données sous-jacentes peuvent transmettre des informations trompeuses au GML. Pour limiter l’impact sur les utilisateurs finaux des tableaux de bord, il est préférable d’exclure les graphiques basés sur des modifications de données spécifiques aux graphiques.
    - Par exemple, les graphiques en cascade sont créés à l’aide d’un type de repère de Gantt avec une mesure négative pour que la barre ait la bonne longueur. Le GML recevra la mesure négative et interprétera donc incorrectement la direction du repère.

## Soyez l’humain aux commandes

Comme pour toute IA, il est important d’examiner les résultats que vous obtenez lorsque vous utilisez Tableau Agent. Tableau Agent fait de son mieux pour comprendre vos données, mais il n’y parvient pas toujours. Lorsque vous examinez les connaissances, vérifiez toujours l’exactitude des résultats. N’oubliez pas que c’est vous qui connaissez le mieux vos données.

Si Tableau Agent commet une erreur, vous pouvez essayer de générer à nouveau les connaissances. Vous pouvez également donner votre avis sur les résultats à tout moment en utilisant les boutons pouce en haut ou pouce en bas qui s’affichent avec chaque réponse de Tableau Agent.

![Tableau Agent affichant des icônes cliquables de pouce vers le haut et de pouce vers le bas pour donner votre avis sur la réponse de l’agent.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tab_gai_dashboard_feedback_264.1.png)

### Résoudre les problèmes liés aux résultats de Tableau Agent

En cas d’erreur de Tableau Agent, il ne suffit pas toujours de fournir des commentaires. Si vous avez besoin d’aide pour comprendre ce qui n’a pas fonctionné, Tableau Agent (2026.3.1 et versions ultérieures) vous aide à recueillir facilement tous les détails techniques dont vous pourriez avoir besoin pour collaborer avec votre administrateur ou un agent du service d’assistance de Tableau afin de résoudre le problème.

1. Au bas de la réponse contenant un problème à résoudre, cliquez sur l’icône Copier les détails ![Icône Copier les détails de Tableau Agent dans les tableaux de bord permettant de copier l’ID de suivi d’une réponse dans une conversation.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tab_gai_dashboard_copy_details_troubleshooting_icon.png) pour ouvrir la fenêtre contextuelle Copier les détails.
2. Cliquez sur Copier les détails. Cette action copie l’ID de suivi de la session. L’ID de suivi peut aider Tableau à résoudre le problème.
    
    **Remarque** : Aucun message de confirmation n’indique que vous avez copié l’ID de suivi, mais il apparaîtra lorsque vous le collerez dans votre document.
    
    ![La fenêtre contextuelle Copier les détails de Tableau Agent dans les tableaux de bord vous permet de copier l’ID de suivi d’une conversation.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tab_gai_dashboard_copy_details_troubleshooting_popover.png)
3. Collez l’ID de suivi dans votre document.

## Limitations de Tableau Agent dans les tableaux de bord

Tableau Agent dans les tableaux de bord présente les limitations suivantes :

- **Mesures à différents niveaux de détail** : il n’est pas possible de comparer des mesures ayant différents niveaux de détail (p. ex., comparer directement les montants des prêts locaux à une moyenne globale).
- **Utilisation des paramètres :** la transmission de valeurs de paramètres dans les requêtes n’est pas prise en charge pour le moment.
- **Formats de l’exercice financier** : ne détecte pas automatiquement les dates de l’exercice définies par des propriétés de date standards.
    - _Solution de contournement_ : créez un champ calculé à l’aide d’un décalage de date, puis masquez le champ d’origine ou ajoutez une description détaillée (p. Ex., « _Champ de date du calendrier fiscal pour la comptabilisation des revenus_ »).
- **Filtrage par nom** : les requêtes précises comme « clients dont le nom de famille est \[X\] » échoueront.
    - _Solution de contournement_ : effectuez une requête en utilisant « commence par… » ou séparez les noms complets en champs distincts, par exemple « Prénom du client » et « Nom de famille du client ».
- **Connexions virtuelles** : pour le moment, Tableau Agent ne comprend pas les noms de champs lorsqu’une source de données utilise une connexion virtuelle. La valeur « fieldNames » est alors renvoyée sous la forme d’un LUID, ce qui entraîne une sélection de champs incorrects par Tableau Agent.
- **Filtres utilisateur** : même si Tableau Agent respecte les filtres utilisateur appliqués au niveau de la source de données, si des filtres utilisateur sont appliqués au niveau du classeur ou de la vue, Tableau Agent dans les tableaux de bord ne répondra à aucune question afin de préserver la gouvernance et la sécurité au niveau des lignes.
- **Personnalisation (« Mes données »)** : Tableau Agent ne tient pas compte de l’identité de l’utilisateur actuel. La question « Quelles sont mes ventes? » échoue.
    
    - _Solution de contournement_ : précisez explicitement le nom de l’utilisateur (p. ex., « Quelles sont les ventes pour le vendeur = John Doe? »).
- **Préférences métier** : les préférences métier ne sont pas prises en charge dans le volet des paramètres de configuration de Tableau Desktop. Si vous publiez un classeur avec Tableau Desktop et que le classeur publié existant sur Tableau Cloud a déjà des préférences métier, la nouvelle version publiée sur Tableau Desktop écrasera et supprimera les préférences métier existantes.
    
    - _Solution de contournement :_ utilisez l’édition Web, ou téléchargez les préférences métier avant de publier sur Tableau Cloud, puis téléversez-les à nouveau.
- **Tableau Desktop** : Tableau Agent dans les tableaux de bord n’est pas disponible lorsque vous êtes connecté à Tableau Server. Vous pouvez configurer Tableau Agent dans les paramètres de tableau de bord lorsque vous êtes connecté à un site Tableau Cloud avec Tableau Cloud+ ou Tableau+, ou à un site d’essai Tableau Cloud sur lequel Tableau Agent dans les tableaux de bord est activé. Les fonctionnalités de Tableau Agent dans les tableaux de bord permettant d’obtenir une vue d’ensemble, des connaissances, ou de poser des questions à l’aide de la fonctionnalité Q et R de tableau de bord ne sont pas prises en charge.