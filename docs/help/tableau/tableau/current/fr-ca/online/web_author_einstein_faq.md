---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 779b6611fdd6531e6810fc7cde0e2521b49b008b9ee751c46f2039ca46b65f4c
title: FAQ sur Tableau Agent
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/web_author_einstein_faq.md
canonical_url: https://help.tableau.com/current/online/fr-ca/web_author_einstein_faq.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ca56f9d26a4d849398e44a677bd17c19311147269a76c83118e6c5ebb85eebeb
description: Frequently asked questions about using Tableau Agent.
---
[Passer au contenu principal](#main-content)

# FAQ sur Tableau Agent

Obtenez des réponses aux questions fréquemment posées sur l’utilisation de Tableau Agent dans Tableau Desktop, de Tableau Cloud et de la création Web Tableau Server.Pour en savoir plus sur Tableau Agent dans Tableau Prep ou Tableau Catalog, consultez [Créer des flux Tableau Prep avec Tableau Agent](https://help.tableau.com/current/prep/fr-ca/prep_einstein.htm) ou [Décrire des projets, des classeurs ou des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/qs_content_page.htm#gen-ai-description).

## Généralités

### Qu’est-ce que Tableau Agent?

Tableau Agent est une fonctionnalité d’IA générative de Tableau qui vous aide à explorer vos données, à créer des visualisations et à extraire des connaissances à l’aide d’un assistant conversationnel.Il vous permet d’interagir avec vos données en langage naturel dans Tableau Desktop, Tableau Prep, ainsi qu’avec la création Web dans Tableau Cloud et Tableau Server.

### Existe-t-il un essai gratuit?

Oui.Vous pouvez vous inscrire pour un essai gratuit de Tableau Cloud qui inclut désormais les fonctionnalités de Tableau Agent.Remplissez simplement ce [formulaire](https://www.tableau.com/fr-ca/products/trial) ou contactez votre responsable de compte.Vous pouvez actuellement essayer Tableau Agent dans Tableau Desktop (depuis la version 2025.1), dans la création Web Tableau Cloud, dans Tableau Prep Builder (depuis la version 2025.2) et dans Tableau Prep sur le Web dans le cadre d’un essai limité.

Depuis juillet 2026, vous pouvez également essayer Tableau Agent dans les tableaux de bord.Cette fonctionnalité vous permet d’obtenir une vue d’ensemble de votre tableau de bord, un résumé des connaissances pour chaque visualisation et de poser des questions sur vos données en langage naturel.Pour plus d’informations, consultez [Tableau Agent dans les tableaux de bord](https://help.tableau.com/current/online/fr-ca/dashboard_narratives_overview.htm).

La version d’essai permet d’accéder à toutes les fonctionnalités de Tableau Agent, mais certaines restrictions s’appliquent à l’expérience globale.

- Vous ne pouvez tester Tableau Agent que sur un nouveau site, et vous ne pouvez pas l’ajouter à votre site de production existant.
- Tableau Agent pour Tableau Catalog n’est pas inclus dans la version d’évaluation.
- Tableau Agent dans Tableau Desktop est pris en charge pour la création de visualisations ou la configuration des paramètres de Tableau Agent dans les tableaux de bord.
- L’utilisation de Tableau Agent est gratuite pendant la période d’essai, mais des limites peuvent s’appliquer au nombre de demandes que vous pouvez effectuer par heure.

### Y a-t-il un autre moyen d’essayer gratuitement Tableau Agent?

Oui, si vous avez un site Tableau Cloud existant, mais vous ne disposez pas de Tableau+, vous pouvez bénéficier d’un essai gratuit de 60 jours pour Tableau Agent dans Pulse (anciennement « Q et R enrichies » (Découverte)) et Tableau Agent dans Tableau Prep.Pour essayer d’autres fonctionnalités de Tableau Agent, inscrivez-vous à un essai gratuit de Tableau Cloud.Pour plus d’informations, consultez [Essayer Tableau Agent sur un site existant](https://help.tableau.com/current/online/fr-ca/setup_tabAI_site_setting.htm#try-tableau-agent-on-an-existing-site).

### Comment puis-je accéder à Tableau Agent?

Pour accéder à Tableau Agent, cliquez sur l’icône Tableau Agent dans la barre d’outils à côté de « Montrez-moi » ou en haut de la barre d’outils lorsque vous êtes connecté à une source de données.Sa disponibilité dépend de l’application, du type de connexion au site, des paramètres de fonctionnalités et des autorisations :

![Feuille de calcul vierge avec l’icône Einstein en surbrillance](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_einstein_icon_webauth.png)

- **Tableau Desktop** : disponible dans les classeurs lorsque vous êtes connecté à :
    
    - Un site Tableau Cloud avec Tableau+ ou Tableau Cloud+ (ou un essai gratuit de Tableau Cloud) et l’IA dans Tableau activée pour la création Web.
    - Un site Tableau Server avec l’IA dans Tableau activée pour la création Web.
- **Tableau Prep** : disponible dans les flux Prep (Web ou Prep Builder) lorsque vous êtes connecté à :
    
    - Un site Tableau Cloud avec Tableau+ ou Tableau Cloud+ (ou un essai gratuit de Tableau Cloud) et l’IA dans Tableau activée pour Tableau Prep.
    - Un site Tableau Server avec l’IA dans Tableau activée pour Tableau Prep.
- **Création Web Tableau** : disponible lorsque l’IA dans Tableau est activée pour votre site et que le rôle Creator ou Explorer vous est attribué :
    
    - Onglets de feuille de calcul : pris en charge à la fois sur Tableau Cloud et Tableau Server.Nécessite Tableau+ ou Tableau Cloud+ (ou un essai gratuit de Tableau Cloud).
    - Onglets de tableau de bord : pris en charge sur Tableau Cloud et Tableau Server version 2026.3 et versions ultérieures (dans Tableau Server, actuellement en version bêta, et nécessite Tableau Server+)
        
        **Remarque** : Si Tableau Server se connecte via une passerelle personnalisée à l’aide de l’authentification OAuth, Tableau Agent dans les tableaux de bord n’est pas pris en charge.
- **Utilisateurs Viewer des tableaux de bord (Web)** : les utilisateurs Viewer peuvent accéder à Tableau Agent dans les tableaux de bord (Tableau Cloud version 2026.2.4 et versions ultérieures et Tableau Server version 2026.3 et versions ultérieures).Tableau Agent dans les tableaux de bord doit être activé dans les paramètres du site, les fonctionnalités doivent être activées pour le tableau de bord, et l’utilisateur doit disposer simultanément des autorisations Accès à l’IA et Requête de données complètes.

**Informations complémentaires** :

- [Explorer vos données avec Tableau Agent](https://help.tableau.com/current/online/fr-ca/web_author_einstein.htm)
- [Créer des flux Tableau Prep avec Tableau Agent](https://help.tableau.com/current/prep/fr-ca/prep_einstein.htm)
- [Créer des vues et explorer les données avec Tableau Agent](https://help.tableau.com/current/pro/desktop/fr-ca/desktop_einstein.htm)
- [Tableau Agent dans les tableaux de bord](https://help.tableau.com/current/online/fr-ca/dashboard_narratives_overview.htm)

- [Activer l’IA dans Tableau pour votre site Tableau Cloud](https://help.tableau.com/current/online/fr-ca/setup_tabAI_site_setting.htm)
- [Activer l’IA dans votre site Tableau Server](https://help.tableau.com/current/server/fr-ca/sites_gai_server.htm)

### Puis-je limiter l’accès des utilisateurs à Tableau Agent?

Oui.Vous pouvez activer les fonctionnalités de l’IA dans Tableau pour un seul groupe d’utilisateurs ou pour tous les utilisateurs de votre site.Actuellement, cette option n’est disponible que lors de la configuration de l’IA dans Tableau dans Tableau Cloud pour la création de visualisations et dans Tableau Prep.Cette option n’est pas disponible actuellement lors de l’activation de l’IA dans Tableau dans Tableau Server.Pour plus d’informations, consultez [Configurer l’IA dans Tableau](https://help.tableau.com/current/online/fr-ca/setup_tabAI_site_setting.htm#configure-ai-in-tableau).

Pour Tableau Agent dans les tableaux de bord, vous pouvez contrôler l’accès à l’aide des paramètres d’autorisation.Pour plus d’informations, consultez [Autorisations](https://help.tableau.com/current/online/fr-ca/permissions.htm#DashboardAgent).

### Pourquoi le bouton Tableau Agent n’est-il pas accessible?

**Remarque** : Tableau Agent n’est pas pris en charge si vous utilisez une organisation Salesforce Government Cloud.

Pour utiliser Tableau Agent, vous devez vous assurer des points suivants :

- Vous devez être connecté à un site Tableau Cloud sur lequel Tableau Cloud+ ou Tableau+ et l’IA dans Tableau sont activés, ou à un site Tableau Server (version 2025.3 ou versions ultérieures) sur lequel l’IA dans Tableau est activée.
- Si vous utilisez Tableau Desktop, vous devez être connecté à un site Tableau Cloud ou Tableau Server.Dans Tableau Desktop, seul Tableau Agent en mode création est disponible.
- Vous devez être dans une feuille de calcul ou un tableau de bord.
    
    - Pour Tableau Agent dans les tableaux de bord, vous devez être connecté à un site Tableau Cloud et avoir activé Tableau Agent dans les tableaux de bord.En tant qu’utilisateur Viewer, vous devez également disposer des autorisations Accès à l’IA et Requête de données complètes.
    - Depuis la version 2026.3, Tableau Agent dans les tableaux de bord est également disponible en version bêta dans la création Web Tableau Server.En tant qu’administrateur, vous devez choisir d’activer cette fonctionnalité dans la version bêta.Les utilisateurs Viewer doivent disposer des autorisations Accès à l’IA et Requête de données complètes.Pour plus d’informations, consultez [Activer l’IA sur votre site Tableau Server](https://help.tableau.com/current/server/fr-ca/sites_gai_server.htm).
- Vous devez être connecté à une source de données.
    
    - Tableau Agent dans les tableaux de bord prend en charge la connexion aux sources de données publiées et aux sources de données intégrées.
- L’IA dans Tableau doit être activée pour votre site et, si vous travaillez dans un navigateur, l’option de création Web Tableau doit être activée.

## Utilisation et fonctionnalités

### Puis-je utiliser Tableau Agent sur tout type de données?

Tableau Agent est indiqué pour les extraits de données ou les données basées sur des fichiers afin d’améliorer les performances, mais il utilise également des connexions en direct ou des fichiers téléversés avec les types de fichiers .hyper, .csv, .txt et .xlsx pour la création de visualisations.

Tableau Agent dans les tableaux de bord est compatible avec les sources de données publiées et les sources de données intégrées.Dans la version 2026.3 et les versions antérieures, les fonctionnalités Vue d’ensemble et connaissances de Tableau Agent dans les tableaux de bord ne fonctionnaient qu’avec des sources de données publiées.

Les sources de données multidimensionnelles ne sont pas prises en charge.De plus, si vous utilisez la fusion des données, Tableau Agent ne peut être utilisé qu’avec la source de données principale.

### Puis-je utiliser Tableau Agent dans ma langue?

À partir de la version 2025.1, Tableau Agent prend en charge l’anglais (en\_US) et un sous-ensemble d’autres langues.La fonctionnalité « Q et R sur le tableau de bord » de Tableau Agent ne prend en charge que l’anglais (en\_US).Si votre site Cloud, votre site Server ou votre application Tableau Desktop est défini sur une langue non prise en charge, les réponses de Tableau Agent seront en anglais (en\_US).Pour plus d’informations sur les langues prises en charge, consultez [Langues et paramètres régionaux pris en charge par l’IA dans Tableau](https://help.tableau.com/current/tableau/fr-ca/tableau_gai_einstein_trust.htm#supported_language).

**Remarque** : Si les noms et les valeurs des champs de votre source de données sont présentés dans une langue différente de celle des paramètres de langue de votre utilisateur ou s’ils ne sont pas identiques à la langue dans laquelle vous interagissez avec l’Agent, utilisez le nom et les valeurs exacts du champ dans vos demandes.

### Puis-je choisir le grand modèle de langage (GML) que je souhaite utiliser dans Tableau Cloud?

Non. Tableau Agent ne prend actuellement en charge la sélection d’un grand modèle de langage (GML) géré par Salesforce.Tableau teste et sélectionne plutôt le meilleur modèle à utiliser, en fonction des performances, de la précision et du coût.Pour plus d’informations, consultez [Routage des requêtes de GML géolocalisées](https://help.tableau.com/current/tableau/fr-ca/tableau_gai_einstein_trust.htm#geoaware-llm-request-routing).

### Puis-je choisir le grand modèle de langage (GML) que je souhaite utiliser dans Tableau Server?

Oui, depuis Tableau Server version 2026.2, vous pouvez sélectionner OpenAI ou Azure OpenAI.Depuis la version 2026.3, vous pouvez également vous connecter au fournisseur de GML de votre choix à l’aide d’une passerelle personnalisée (bêta).Pour plus d’informations, consultez [Activer l’IA sur votre site Tableau Server](https://help.tableau.com/current/server/fr-ca/sites_gai_server.htm).

### Que puis-je demander à Tableau Agent?

Tableau Agent offre plusieurs fonctionnalités.Tableau Agent peut créer des visualisations et vous aider à créer et comprendre des calculs.Tableau Agent dans les tableaux de bord peut analyser votre tableau de bord et créer des vues d’ensemble et des résumés de connaissances pour les utilisateurs de votre tableau de bord.Les utilisateurs de tableaux de bord peuvent également approfondir leurs données et poser des questions en langage naturel.Pour plus d’informations, consultez [Tableau Agent dans les tableaux de bord](https://help.tableau.com/current/pro/desktop/fr-ca/dashboard_narratives_overview.htm).

Tableau Agent peut vous aider à créer des visualisations, à choisir les meilleurs types de graphiques pour vos données, à effectuer des analyses basées sur des dates et à gérer le filtrage et le tri des données.Par exemple, vous pouvez lui demander « d’afficher les données de ventes pour une région spécifique » ou de « comparer les ventes aux profits ».Pour plus d'informations, consultez [Créer et modifier une visualisation](https://help.tableau.com/current/online/fr-ca/web_author_einstein.htm#build_viz).

Tableau Agent peut également créer des calculs à partir du langage naturel.Avec le même volet de conversation que vous auriez utilisé pour générer une visualisation, vous pouvez demander à Tableau Agent de créer, de mettre à jour ou d’expliquer un calcul.Pour plus d’informations, consultez [Créer des calculs](https://help.tableau.com/current/online/fr-ca/web_author_einstein.htm#create_calcs).

### Comment ajouter du contexte à mes champs pour obtenir les meilleures réponses de Tableau Agent?

Ajoutez des descriptions pour vos champs.Tableau Agent indexe les descriptions des champs à partir des commentaires formulés dans Tableau Desktop ou Tableau Catalog.Il y a actuellement une limite où Tableau Agent n’indexe que les 150 premiers caractères de chaque description, avec une limite globale de 4 000 caractères.Si vous avez de nombreux champs, il est recommandé d’utiliser des descriptions courtes et concises pour optimiser les résultats.Pour plus de conseils, consultez [Meilleures pratiques de Tableau Agent](https://help.tableau.com/current/online/fr-ca/web_author_einstein_best_practice.htm).

Depuis la version 2026.3, Tableau Agent dans les tableaux de bord échantillonne automatiquement jusqu’à 50 dimensions catégorielles ou textuelles et jusqu’à 100 valeurs d’échantillon distinctes pour chaque champ de texte et chaque source de données.L’échantillonnage s’exécute chaque fois que vous ouvrez le volet Tableau Agent.Il s’exécute en arrière-plan et, une fois terminé, il permettra d’améliorer les réponses de Tableau Agent.Pour plus d’informations, consultez « Échantillonnage des valeurs de données » dans [Q et R de tableau de bord](https://help.tableau.com/current/pro/desktop/fr-ca/dashboard-narratives.htm#dashboard-qa).

### Puis-je apprendre à Tableau Agent des règles métier spécifiques ou des formules personnalisées pour mon entreprise?

Oui.Vous pouvez définir des préférences métier à deux niveaux pour aider Tableau Agent à fournir des réponses précises, propres à votre organisation et ancrées dans votre logique métier (par exemple en définissant les exercices financiers, les seuils de stock ou la terminologie de votre domaine) :

- **Préférences métier globales** (Tableau Knowledge) : les sites Tableau Cloud utilisant Tableau Knowledge peuvent définir des préférences métier globales pour l’ensemble d’un graphique des connaissances.Tableau Agent utilise ces préférences globales pour répondre aux requêtes des utilisateurs acheminées via ses fonctionnalités.
    
    **Remarque** : Les préférences globales s’appliquent pendant le traitement des requêtes, mais elles n’apparaissent pas dans la liste des préférences au niveau du classeur.
- **Préférences métier pour le classeur** : Les auteurs de tableaux de bord peuvent téléverser ou gérer un fichier de préférences métier (.txt ou .md) directement dans un classeur sous Configurer les paramètres > Configurer les préférences métier dans le volet Tableau Agent.Ces préférences s’appliquent aux tableaux de bord de ce classeur et sont visibles dans les paramètres du classeur.Si Tableau Knowledge est activé, ces préférences au niveau du classeur sont automatiquement intégrées dans le graphique des connaissances lors de la publication du classeur, si le classeur y est inclus en tant que nœud.

Pour plus d’informations, consultez [Améliorer la qualité des réponses pour les Q et R de tableau de bord](https://help.tableau.com/current/pro/desktop/fr-ca/dashboard-narratives.htm#improve-response-quality-for-dashboard-Q&A), [Meilleures pratiques pour Tableau Agent](https://help.tableau.com/current/online/fr-ca/web_author_einstein_best_practice.htm#create-business-preferences) et [À propos de Tableau Knowledge](https://help.tableau.com/current/online/fr-ca/tableau_knowledge_about.htm).

### Qu’est-ce que Tableau Knowledge et comment Tableau Agent l’utilise-t-il?

Tableau Knowledge (nécessite Tableau Cloud+ ou Tableau+) crée des graphiques des connaissances connectés qui combinent le contenu fiable de Tableau Cloud (classeurs, sources de données, feuilles) avec le contexte organisationnel et les préférences métier.

Lorsqu’un utilisateur pose des questions, Tableau Agent interroge le graphique des connaissances (ou le graphique des connaissances par défaut) pour récupérer les métadonnées pertinentes, les relations des ressources et les règles métier globales.

Tableau Agent peut ainsi donner des réponses plus précises, ancrées dans vos données et explicables, qui tiennent compte de la terminologie et de la logique métier de votre organisation.

Pour plus d’informations, consultez [À propos de Tableau Knowledge](https://help.tableau.com/current/online/fr-ca/tableau_knowledge_about.htm).

### Tableau Agent présente-t-il des limites?

Oui, Tableau Agent présente certaines limites.Par exemple, il ne peut pas choisir une source de données pour vous, effectuer une modélisation des données, créer des tableaux de bord, suggérer du contenu pertinent ou répondre aux questions sur le lignage des données, répondre aux demandes de consultations (comme « Comment dois-je analyser mes données? ») ou créer de l’interactivité avec des éléments tels que des contrôles et des paramètres.Il vise principalement à aider les utilisateurs débutants et ceux qui explorent des questions de données ponctuelles.Pour en savoir plus, consultez l’article [Limitations de Tableau Agent](https://help.tableau.com/current/online/fr-ca/web_author_einstein.htm#einstein_limitations).

### Comment utiliser efficacement Tableau Agent?

Commencez par utiliser des données propres;

- Optimisez votre classeur et votre source de données à l’aide des [Meilleures pratiques de Tableau Agent](https://help.tableau.com/current/online/fr-ca/web_author_einstein_best_practice.htm)
- Veillez à ce que les noms des champs soient descriptifs et uniques;
- Pour la fonctionnalité Q et R de tableau de bord, téléversez [Préférences métier](https://help.tableau.com/current/online/fr-ca/web_author_einstein_best_practice.htm#create-business-preferences) pour aider Tableau Agent à mieux comprendre votre métier
- Lorsque vous démarrez une session Tableau Agent, si une source de données contient des champs portant des noms similaires, masquez les champs non pertinents.Tableau Agent ne fonde pas ses réponses sur des champs masqués;
- Spécifiez la fonction d’agrégation pour une mesure si vous savez précisément ce que vous recherchez;
- Assurez-vous que les rôles des champs (mesure ou dimension) et les types de données (emplacement, chaîne, booléen, etc.) des champs sont exacts;
- À l’instar d’un site Tableau traditionnel, Tableau Agent est plus performant avec les extraits.Lorsque vous utilisez des sources de données en direct, le temps requis pour lancer votre session Tableau Agent peut être plus long et le chargement des visualisations sera plus lent;

Ne posez que des questions sur l’analyse de vos données.Tableau Agent n’est pas un agent conversationnel polyvalent. Quand il s’agit de poser des questions, introduisez chaque demande comme si Tableau Agent ne connaissait que l’état actuel de la visualisation.Posez des questions sur ce que vous souhaitez obtenir.Par exemple, « Quelles sont mes ventes au fil du temps en Californie? »

Formulez des demandes précises et détaillées pour aider Tableau Agent à bien comprendre vos besoins en matière d’analyse de données et mieux y répondre.Divisez votre demande en tâches distinctes.Par exemple, demandez d’abord un calcul, puis demandez une visualisation qui utilise ce nouveau champ, au lieu de demander parallèlement une visualisation et un nouveau champ calculé.Pour plus d’informations, consultez [Conseils pour optimiser les résultats obtenus avec Tableau Agent](https://help.tableau.com/current/online/fr-ca/web_author_einstein.htm#tips).

### Puis-je utiliser Tableau Agent pour des tableaux de bord ou des histoires?

Tableau Agent n’est toujours pas disponible pour les histoires, mais il l’est pour les tableaux de bord dans Tableau Cloud et sur le site de la version d’évaluation de Tableau Cloud.Depuis la version 2026.3, Tableau Agent dans les tableaux de bord est également disponible en version bêta sur Tableau Server.Pour plus d’informations, consultez [Tableau Agent dans les tableaux de bord (bêta)](https://help.tableau.com/current/pro/fr-ca/dashboard_narratives_overview.htm).

## Détails techniques

### Comment Tableau Agent gère-t-il la confidentialité et la sécurité des données?

#### Tableau Cloud

Tableau Agent dans Tableau Cloud garantit la confidentialité et la sécurité des données en appliquant une politique de zéro conservation des données auprès des tiers fournisseurs de GML.Il respecte toutes les autorisations et stratégies de données existantes dans Tableau Cloud afin de garantir que seuls les utilisateurs autorisés ont accès à vos données.Il peut aussi utiliser des techniques de masquage des données basés sur les tendances pour protéger les données personnelles identifiables (DPI) avant qu’elles ne soient traitées par les GML.

Pour plus d’informations, consultez [L’IA dans Tableau et la couche de confiance Einstein](https://help.tableau.com/current/tableau/fr-ca/tableau_gai_einstein_trust_layer.htm) et [Sélectionner les données à masquer](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_select.htm&type=5) (en anglais) dans l’aide de Salesforce.

#### Tableau Server (version 2025.3 et versions ultérieures)

Lorsque vous utilisez Tableau Agent dans Tableau Server, vous vous connectez à votre propre fournisseur de GML.Vos demandes n’utilisent pas la couche de confiance Einstein et ses fonctionnalités connexes de gouvernance des données, notamment le masquage intégré des DPI.Vous devrez plutôt compter sur les mesures de sécurité du fournisseur de GML pour protéger vos données sensibles.

### Tableau Agent dans Tableau Server utilise-t-il la couche de confiance Einstein lorsque je me connecte à mon propre fournisseur de GML?

Non. Lorsque vous vous connectez à votre fournisseur de GML dans Tableau Server, toutes les requêtes de Tableau Agent sont envoyées directement au fournisseur de GML.Ce processus n’utilise pas les fonctionnalités de sécurité et de masquage des DPI de la couche de confiance Einstein.Vous devrez compter sur les mesures de sécurité du fournisseur de GML pour protéger vos données sensibles.Pour plus d’informations, consultez [IA dans Tableau et confiance](https://help.tableau.com/current/tableau/fr-ca/tableau_gai_einstein_trust.htm).

### Qu’est-ce qu’une passerelle personnalisée pour Tableau Server, et pourquoi en utiliser une?

Une passerelle personnalisée est un proxy situé entre Tableau Server et votre fournisseur de GML qui vous permet d’utiliser les modèles de votre choix.Il vous permet également d’ajouter des stratégies à votre trafic d’IA dans Tableau, par exemple :

- Maintenir des périmètres de sécurité réseau stricts, par exemple, en gardant le trafic dans un VPC ou un VPN privé.
- Éviter de communiquer aux administrateurs de Tableau Server des clés d’API de fournisseurs de longue durée en centralisant la gestion de l’authentification.
- Auditer, journaliser, limiter le débit et suivre l’utilisation et le coût de l’IA à l’échelle de votre organisation.
- Prendre en charge les protocoles d’authentification d’entreprise, tels que la liste d’autorisations d’adresses IP.

Pour plus d’informations, consultez [Activer l’IA sur votre site Tableau Server.](https://help.tableau.com/current/server/fr-ca/sites_gai_server.htm)

### Quels modes d’authentification sont pris en charge lors de la connexion par une passerelle personnalisée?

Lors de la configuration d’une passerelle personnalisée dans Tableau Server, vous pouvez choisir parmi trois modes d’authentification :

- Aucune authentification : s’utilise lorsque la passerelle est déjà protégée par un périmètre réseau à confiance zéro (par exemple, un VPC ou un VPN interne avec liste d’autorisations d’adresses IP).
- Clé API : Tableau s’authentifie auprès de votre passerelle API interne à l’aide d’un jeton API généré par votre système de gestion de proxy.
- OAuth : Tableau utilise les identifiants client (ID client et secret client) pour s’authentifier auprès d’un fournisseur d’identité (IdP) et obtenir des jetons d’accès de courte durée.

Pour plus d’informations, consultez [Activer l’IA sur votre site Tableau Server.](https://help.tableau.com/current/server/fr-ca/sites_gai_server.htm)

### À quelle expérience utilisateur final dois-je m’attendre lorsque OAuth est configuré sur une passerelle personnalisée?

Si une passerelle personnalisée est configurée à l’aide de l’authentification OAuth, les utilisateurs finaux seront invités à se connecter lors de l’ouverture de Tableau Agent.Un bouton Se connecter à la passerelle GML apparaîtra dans le volet Tableau Agent.Cliquez dessus pour ouvrir l’écran de connexion du fournisseur d’identité de votre entreprise dans une fenêtre du navigateur.Une fois authentifiés, les utilisateurs peuvent commencer à utiliser Tableau Agent.

**Remarque** : Dans Tableau Prep (version 2026.3), les utilisateurs devront d’abord ouvrir un classeur dans la création Web pour s’authentifier, puis revenir à Tableau Prep pour commencer à utiliser Tableau Agent.

### Quelles fonctionnalités de Tableau Agent sont prises en charge lors de l’utilisation d’une passerelle personnalisée?

La configuration et l’utilisation d’une passerelle personnalisée ne sont actuellement disponibles que dans Tableau Server.Tableau Server prend actuellement en charge les fonctionnalités Tableau Agent suivantes :

- Tableau Agent en mode création pour la création de visualisations
- Tableau Agent dans Tableau Prep pour créer des flux qui nettoient et transforment vos données
- Tableau Agent dans les tableaux de bord (bêta) pour obtenir des vues d’ensemble, des connaissances et pour interroger vos données

Tableau Agent dans la création et Tableau Agent dans Prep sont pris en charge pour toutes les méthodes d’authentification lorsqu’une passerelle personnalisée est utilisée.Tableau Agent dans les tableaux de bord (bêta) n’est pas disponible lors de l’utilisation de la méthode d’authentification OAuth.

### Comment Tableau Agent connaît-il le contenu de mes données?

Tableau Agent indexe votre source de données au début de chaque session pour comprendre quelles données sont présentes.L’indexation prend en compte le type de données, le nom du champ et échantillonne 1 000 valeurs uniques d’un champ.Vous avez ainsi la certitude que les réponses obtenues sont fondées sur vos données.Retenez que Tableau Agent applique le masquage s’il est activé, et ne pourra peut-être pas répondre aux demandes impliquant des données masquées.

Si vos champs présentent une cardinalité élevée (plusieurs valeurs distinctes pour un seul champ), il se peut que Tableau Agent n’ait pas indexé toutes les valeurs.Si vous tentez de filtrer un champ à cardinalité élevée, Tableau Agent crée un filtre pour le champ mais peut vous demander de sélectionner les valeurs que vous souhaitez inclure ou exclure.

### Que se passe-t-il si la visualisation créée par Tableau Agent n’est pas correcte?

Comme pour toute IA, il est important d’examiner les résultats que vous obtenez lorsque vous utilisez Tableau Agent.Certes, Tableau Agent peut analyser votre source de données pour trouver les noms des champs et les données qu’ils contiennent, mais il ne comprend pas vraiment les données comme le ferait un être humain.Examinez systématiquement les résultats de Tableau Agent.Si une visualisation ne répond pas à vos attentes, essayez de clarifier votre demande ou demandez à Tableau Agent de la recréer.Vous pouvez également interagir directement avec la visualisation pour adapter l’analyse à vos besoins.Imaginez la visualisation créée par Tableau Agent comme un point de départ pour accélérer vos analyses.

Vous pouvez également donner votre avis en utilisant les icônes pouce en haut et pouce en bas dans le volet de conversation.

### Tableau Agent mémorise-il les interactions précédentes?

Tableau Agent n’utilise qu’une seule feuille à la fois, ce qui signifie qu’il ne conserve pas l’historique des conversations sur différentes feuilles.Sa mémoire est limitée en fonction des informations contenues dans le volet de conversation de la feuille en cours.Si vous fermez et rouvrez le volet de conversation tout en étant dans la même session, l’historique de vos conversations ne disparaît pas.Si vous fermez votre classeur, la conversation avec Tableau Agent est effacée.L’historique des conversations n’est pas sauvegardé et n’apparaîtra pas la prochaine fois que vous ouvrirez le classeur publié ou enregistré.