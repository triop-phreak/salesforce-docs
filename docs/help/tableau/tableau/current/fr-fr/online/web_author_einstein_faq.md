---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9ee3231d6ed5ca5c99eb2dd15fd081ac6af4bfc4aea830d008be91e9f7e5faa3
title: FAQ Tableau Agent
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/web_author_einstein_faq.md
canonical_url: https://help.tableau.com/current/online/fr-fr/web_author_einstein_faq.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b8dcaceeb7efc00bb705b75c529b36da37b94fdefab61bce4528388540b8b556
description: Frequently asked questions about using Tableau Agent.
---
[Passer au contenu principal](#main-content)

# FAQ Tableau Agent

Trouvez les réponses aux questions fréquemment posées sur l’utilisation de Tableau Agent dans Tableau Desktop, Tableau Cloud et la création Web Tableau Server.Pour en savoir plus sur Tableau Agent dans Tableau Prep ou Tableau Catalog, consultez [Créer des flux Tableau Prep avec Tableau Agent](https://help.tableau.com/current/prep/fr-fr/prep_einstein.htm) ou [Décrire les projets, les classeurs ou les sources de données](https://help.tableau.com/current/pro/desktop/fr-fr/qs_content_page.htm#gen-ai-description).

## Informations générales

### Présentation de Tableau Agent

Tableau Agent est une fonctionnalité d’IA générative de Tableau dont la mission est de vous aider à explorer des données, créer des visualisations et découvrir des insights à l’aide d’un assistant conversationnel.Il vous permet d’interagir avec vos données via le langage naturel dans Tableau Desktop, Tableau Prep et lors de l’utilisation de la création Web dans Tableau Cloud et Tableau Server.

### Existe-t-il une version d’évaluation gratuite ?

Oui.Vous pouvez vous enregistrer pour obtenir une version d’évaluation gratuite de Tableau Cloud qui inclut désormais les fonctionnalités de Tableau Agent.Remplissez simplement ce [formulaire](https://www.tableau.com/fr-fr/products/trial) ou contactez votre responsable de compte.Vous pouvez actuellement essayer Tableau Agent dans Tableau Desktop (à compter de la version 2025.1), la création Web Tableau Cloud, Tableau Prep Builder (à compter de la version 2025.2) et Tableau Prep sur le Web dans le cadre d’une version d’évaluation limitée.

Depuis juillet 2026, vous pouvez également essayer Tableau Agent dans les tableaux de bord.Cette fonctionnalité vous permet d’obtenir une vue d’ensemble de votre tableau de bord, un résumé d’insights, visualisation par visualisation, et de poser des questions sur vos données en langage naturel.Pour plus d’informations, consultez [Tableau Agent dans les tableaux de bord](https://help.tableau.com/current/online/fr-fr/dashboard_narratives_overview.htm).

La version d’évaluation vous ouvre un accès complet aux fonctionnalités de Tableau Agent, mais l’expérience globale est soumise à certaines restrictions.

- Vous ne pouvez effectuer un essai que sur un nouveau site, et non ajouter une version d’évaluation de Tableau Agent à votre site de production existant.
- Tableau Agent dans Tableau Catalog n’est pas inclus dans la version d’évaluation.
- Tableau Agent dans Tableau Desktop est pris en charge pour la création de visualisations ou la configuration de Tableau Agent dans les paramètres de tableau de bord.
- Tableau Agent est gratuit pendant la période d’essai, mais des limites peuvent s’appliquer au nombre de requêtes que vous pouvez envoyer par heure.

### Existe-t-il un autre moyen d’essayer Tableau Agent gratuitement ?

Oui, si vous avez un site Tableau Cloud existant, mais que vous n’avez pas Tableau+, vous pouvez bénéficier d’un essai gratuit de 60 jours pour Tableau Agent dans Pulse (anciennement appelé Q&R avancé (Découverte)) et Tableau Agent dans Tableau Prep.Pour essayer d’autres fonctionnalités de Tableau Agent, inscrivez-vous à un essai gratuit de Tableau Cloud.Pour plus d’informations, consultez [Essayer Tableau Agent sur un site existant](https://help.tableau.com/current/online/fr-fr/setup_tabAI_site_setting.htm#try-tableau-agent-on-an-existing-site).

### Comment puis-je accéder à Tableau Agent ?

Pour accéder à Tableau Agent, cliquez sur l’icône Tableau Agent dans la barre d’outils à côté de Montre-moi ou en haut de la barre d’outils lorsque vous êtes connecté à une source de données.La disponibilité dépend de l’application, du type de connexion au site, des paramètres de fonctionnalités et des autorisations :

![Feuille de calcul vide avec l’icône Einstein en surbrillance](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_einstein_icon_webauth.png)

- **Tableau Desktop** : disponible dans les feuilles de calcul lorsque vous êtes connecté à :
    
    - Un site Tableau Cloud avec Tableau+ ou Tableau Cloud+, (ou un essai gratuit de Tableau Cloud) sur lequel la fonctionnalité IA dans Tableau est activée pour la création Web.
    - Un site Tableau Server sur lequel la fonctionnalité IA dans Tableau est activée pour la création Web.
- **Tableau Prep** : disponible dans les flux Prep (Web ou Prep Builder) lorsque vous êtes connecté à :
    
    - Un site Tableau Cloud avec Tableau+ ou Tableau Cloud+ (ou un essai gratuit de Tableau Cloud) avec la fonctionnalité IA dans Tableau activée pour Tableau Prep.
    - Un site Tableau Server sur lequel la fonctionnalité IA dans Tableau est activée pour Tableau Prep.
- **Création Web Tableau** : disponible lorsque la fonctionnalité IA dans Tableau est activée pour votre site et que le rôle Creator ou Explorer vous est attribué :
    
    - Onglets de feuille de calcul : pris en charge à la fois sur Tableau Cloud et Tableau Server.Nécessite Tableau+ ou Tableau Cloud+ (ou un essai gratuit de Tableau Cloud).
    - Onglets de tableau de bord : pris en charge à la fois sur Tableau Cloud et Tableau Server à partir de la version 2026.3 (sur Tableau Server, actuellement en version bêta, et nécessite Tableau Server+)
        
        **Remarque** : si Tableau Server se connecte via une passerelle personnalisée à l’aide de l’authentification OAuth, Tableau Agent dans les tableaux de bord n’est pas pris en charge.
- **Viewers de tableau de bord (web)** : les Viewers peuvent accéder à Tableau Agent dans les tableaux de bord (Tableau Cloud à partir de la version 2026.2.4 et Tableau Server à partir de la version 2026.3).Tableau Agent dans les tableaux de bord doit être activé dans les paramètres du site, les fonctionnalités doivent être activées pour le tableau de bord et l’utilisateur doit se voir accorder les deux autorisations Accès à l’IA et Requête sur les données complètes.

**Informations complémentaires** :

- [Explorer vos données avec Tableau Agent](https://help.tableau.com/current/online/fr-fr/web_author_einstein.htm)
- [Créer des flux Tableau Prep avec Tableau Agent](https://help.tableau.com/current/prep/fr-fr/prep_einstein.htm)
- [Créer des vues et explorer les données avec Tableau Agent](https://help.tableau.com/current/pro/desktop/fr-fr/desktop_einstein.htm)
- [Tableau Agent dans les tableaux de bord](https://help.tableau.com/current/online/fr-fr/dashboard_narratives_overview.htm)

- [Activer IA dans Tableau pour votre site Tableau Cloud](https://help.tableau.com/current/online/fr-fr/setup_tabAI_site_setting.htm)
- [Activer l’IA dans votre site Tableau Server](https://help.tableau.com/current/server/fr-fr/sites_gai_server.htm)

### Puis-je limiter l’accès des utilisateurs à Tableau Agent ?

Oui.Vous pouvez activer les fonctionnalités d’IA dans Tableau pour un seul groupe d’utilisateurs ou pour tous les utilisateurs de votre site.Actuellement, cette option n’est disponible que lors de la configuration d’IA dans Tableau dans Tableau Cloud pour la création de visualisations et Tableau Prep.Cette option n’est actuellement pas disponible lors de l’activation d’IA dans Tableau sur Tableau Server.Pour plus d’informations, consultez [Configurer IA dans Tableau](https://help.tableau.com/current/online/fr-fr/setup_tabAI_site_setting.htm#configure-ai-in-tableau).

Pour Tableau Agent dans les tableaux de bord, vous pouvez contrôler l’accès à l’aide des paramètres Autorisations.Pour plus d’informations, consultez [Autorisations](https://help.tableau.com/current/online/fr-fr/permissions.htm#DashboardAgent).

### Pourquoi le bouton Tableau Agent n’est-il pas disponible ?

**Remarque** : Tableau Agent n’est pas pris en charge si vous utilisez une organisation Salesforce Government Cloud.

Pour que vous puissiez utiliser Tableau Agent, les conditions suivantes doivent être remplies :

- Vous devez être connecté à un site Tableau Cloud sur lequel Tableau Cloud+ ou Tableau+ et IA dans Tableau sont activés, ou à un site Tableau Server (à partir de la version 2025.3) avec activation d’IA dans Tableau.
- Si vous utilisez Tableau Desktop, vous devez être connecté à un site Tableau Cloud ou Tableau Server.Dans Tableau Desktop, seul Tableau Agent dans la création est disponible.
- Vous devez être sur une feuille de calcul ou un tableau de bord.
    
    - Pour avoir accès à Tableau Agent dans les tableaux de bord, vous devez être connecté à un site Tableau Cloud et avoir activé Tableau Agent dans les tableaux de bord.Si vous êtes un Viewer, les autorisations Accès à l’IA et Requête sur les données complètes doivent également vous avoir été octroyées.
    - À partir de la version 2026.3, Tableau Agent dans les tableaux de bord est également disponible en version bêta sur Tableau Server dans la création Web.En tant qu’administrateur, vous devez activer la version bêta et la fonctionnalité.Les Viewers doivent recevoir les autorisations Accès à l’IA et Requête sur les données complètes.Pour plus d’informations, consultez [Activer l’IA dans votre site Tableau Server](https://help.tableau.com/current/server/fr-fr/sites_gai_server.htm).
- Vous devez être connecté à une source de données.
    
    - Tableau Agent dans les tableaux de bord prend en charge la connexion à la fois aux sources de données publiées et aux sources de données intégrées.
- La fonctionnalité IA dans Tableau doit être activée pour votre site et si vous souhaitez utiliser le navigateur, l’option de création Web Tableau doit être activée.

## Utilisation et capacités

### Puis-je utiliser Tableau Agent sur n’importe quel type de données ?

Il est recommandé d’utiliser Tableau Agent sur des extraits de données ou des données basées sur des fichiers afin d’améliorer les performances, mais Tableau Agent pour la création de visualisations fonctionne également avec des connexions en direct ou des fichiers téléchargés de type .hyper, .csv, .txt et .xlsx.

Tableau Agent dans les tableaux de bord est compatible à la fois avec des sources de données publiées et des sources de données intégrées.Dans la version 2026.3 et les versions antérieures, les fonctionnalités Vue d’ensemble et Informations exploitables de Tableau Agent dans les tableaux de bord ne fonctionnaient qu’avec des sources de données publiées.

Les cubes ne sont pas pris en charge.De plus, si vous utilisez la fusion des données, Tableau Agent ne peut être utilisé qu’avec la source de données principale.

### Puis-je utiliser Tableau Agent dans ma langue ?

À compter de la version 2025.1, Tableau Agent prend en charge l’anglais (en\_US) et un sous-ensemble d’autres langues.La fonctionnalité Q&R de Tableau Agent dans les tableaux de bord ne prend en charge que l’anglais (en\_US).Si vous avez configuré votre site Cloud, votre site Server ou votre application Tableau Desktop sur une langue qui n’est pas prise en charge, les réponses de Tableau Agent seront en anglais (en\_US).Pour plus d’informations sur les langues prises en charge, voir [Langues et paramètres régionaux pris en charge par IA dans Tableau](https://help.tableau.com/current/tableau/fr-fr/tableau_gai_einstein_trust.htm#supported_lingual).

**Remarque** : si les noms et valeurs des champs de votre source de données ne sont pas dans la même langue que vos paramètres de langue utilisateur ou ne sont pas identiques à la langue dans laquelle vous interagissez avec l’agent, utilisez le nom et les valeurs exacts du champ dans vos demandes.

### Puis-je choisir le modèle de langage de grande taille (LLM) que je souhaite utiliser dans Tableau Cloud ?

Non. À l’heure actuelle, avec Tableau Agent, le choix d’un modèle de langage de grande taille (LLM) géré par Salesforce n’est pas pris en charge.Au lieu de cela, Tableau teste et sélectionne le meilleur modèle à utiliser, en fonction des performances, de la précision et du coût.Pour plus d’informations, consultez [Routage des requêtes LLM géo-sensibles](https://help.tableau.com/current/tableau/fr-fr/tableau_gai_einstein_trust.htm#geoaware-llm-request-routing).

### Puis-je choisir le modèle de langage de grande taille (LLM) que je souhaite utiliser ?

Oui, à partir de Tableau Server version 2026.2, vous pouvez sélectionner OpenAI ou Azure OpenAI.À partir de la version 2026.3, vous pouvez également utiliser une passerelle personnalisée (bêta) pour vous connecter au fournisseur LLM de votre choix.Pour plus d’informations, consultez [Activer l’IA dans votre site Tableau Server](https://help.tableau.com/current/server/fr-fr/sites_gai_server.htm).

### Que puis-je demander à Tableau Agent de faire ?

Tableau Agent offre plusieurs fonctionnalités.Il peut créer des visualisations et vous aider à créer et à comprendre des calculs.Tableau Agent dans les tableaux de bord peut analyser votre tableau de bord et créer des vues d’ensemble et des résumés d’insights pour les utilisateurs de votre tableau de bord.Les utilisateurs des tableaux de bord peuvent également approfondir l’analyse de leurs données et poser des questions en langage naturel.Pour plus d’informations, consultez [Tableau Agent dans les tableaux de bord](https://help.tableau.com/current/pro/desktop/fr-fr/dashboard_narratives_overview.htm).

Tableau Agent peut vous aider à créer des visualisations, à choisir les meilleurs types de graphiques pour vos données, à effectuer une analyse basée sur les dates et à gérer le filtrage et le tri des données.Par exemple, vous pouvez lui demander d’« afficher les données de ventes pour une région spécifique » ou de « comparer ventes et profit ».Pour plus d’informations, consultez [Créer et modifier une visualisation](https://help.tableau.com/current/online/fr-fr/web_author_einstein.htm#build_viz).

Tableau Agent peut également générer des calculs à partir du langage naturel.En utilisant le même volet de conversation que vous utiliseriez pour générer une visualisation, vous pouvez demander à Tableau Agent de créer, mettre à jour ou expliquer un calcul.Pour plus d’informations, consultez [Créer des calculs](https://help.tableau.com/current/online/fr-fr/web_author_einstein.htm#create_calcs).

### Comment ajouter du contexte à mes champs pour obtenir les meilleures réponses de Tableau Agent ?

Ajoutez des descriptions pour vos champs.Tableau Agent indexe les descriptions des champs à partir des commentaires dans Tableau Desktop ou Tableau Catalog.Il existe actuellement une limite où Tableau Agent n’indexe que les 150 premiers caractères de chaque description, avec une limite totale de 4 000 caractères.Si vous avez de nombreux champs, il est recommandé d’utiliser des descriptions courtes et concises pour optimiser les résultats.Pour plus de conseils, consultez [Meilleures pratiques Tableau Agent](https://help.tableau.com/current/online/fr-fr/web_author_einstein_best_practice.htm).

À partir de la version 2026.3, Tableau Agent dans les tableaux de bord échantillonne automatiquement jusqu’à 50 dimensions de catégorie/texte et jusqu’à 100 valeurs d’échantillon distinctes par champ de texte et par source de données.L’échantillonnage s’exécute chaque fois que vous ouvrez le volet Tableau Agent.Il s’exécute en arrière-plan et, une fois terminé, peut contribuer à améliorer les réponses de Tableau Agent.Pour plus d’informations, consultez « Échantillonnage des valeurs de données » dans [Q&R de tableau de bord](https://help.tableau.com/current/pro/desktop/fr-fr/dashboard-narratives.htm#dashboard-qa).

### Puis-je apprendre à Tableau Agent des règles spécifiques à l’entreprise ou des formules personnalisées pour mon organisation ?

Oui.Vous pouvez définir des préférences d’entreprise à deux niveaux pour aider Tableau Agent à fournir des réponses précises et spécifiques à votre organisation, basées sur votre logique d’entreprise (comme la définition d’années fiscales, de seuils de stock ou de la terminologie du domaine) :

- **Préférences d’entreprise globales** (Tableau Knowledge) : les sites Tableau Cloud utilisant Tableau Knowledge peuvent définir des préférences d’entreprise globales sur l’ensemble d’un graphe de connaissances.Tableau Agent utilise ces préférences globales lorsqu’il répond aux énoncés de l’utilisateur acheminés via ses fonctionnalités.
    
    **Remarque** : les préférences globales s’appliquent lors du traitement des requêtes, mais elles n’apparaissent pas dans la liste des préférences au niveau du classeur.
- **Préférences d’entreprise du classeur** : les auteurs de tableau de bord peuvent charger ou gérer un fichier de préférences d’entreprise (.txt ou .md) directement dans un classeur sous Configurer les paramètres > Configurer les préférences d’entreprise dans le volet Tableau Agent.Ces préférences s’appliquent aux tableaux de bord de ce classeur et sont visibles dans les paramètres du classeur.Si Tableau Knowledge est activé, ces préférences au niveau du classeur sont automatiquement ingérées dans le graphe de connaissances lors de la publication du classeur, si celui-ci est inclus en tant que nœud dans le graphe de connaissances.

Pour plus d’informations, consultez [Améliorer la qualité des réponses pour Q&R de tableau de bord](https://help.tableau.com/current/pro/desktop/fr-fr/dashboard-narratives.htm#improve-response-quality-for-dashboard-Q&A), [Meilleures pratiques Tableau Agent](https://help.tableau.com/current/online/fr-fr/web_author_einstein_best_practice.htm#create-business-preferences) et [À propos de Tableau Knowledge](https://help.tableau.com/current/online/fr-fr/tableau_knowledge_about.htm).

### Qu’est-ce que Tableau Knowledge et comment Tableau Agent l’utilise-t-il ?

Tableau Knowledge (nécessite Tableau Cloud+ ou Tableau+) crée des graphes de connaissances connectés qui combinent le contenu fiable de Tableau Cloud (classeurs, sources de données, feuilles) avec le contexte organisationnel et les préférences d’entreprise.

Lorsqu’un utilisateur pose des questions, Tableau Agent interroge le graphe de connaissances (ou le graphe de connaissances par défaut) pour récupérer les métadonnées pertinentes, les relations entre les ressources et les règles d’entreprise globales.

Tableau Agent peut ainsi fournir des réponses plus précises, plus fondées et plus explicables, adaptées à la terminologie et à la logique d’entreprise de votre organisation.

Pour plus d’informations, consultez [À propos de Tableau Knowledge](https://help.tableau.com/current/online/fr-fr/tableau_knowledge_about.htm).

### Des limitations s’appliquent-elles aux capacités de Tableau Agent ?

Oui, Tableau Agent présente certaines limitations.Par exemple, il ne peut pas effectuer les opérations suivantes : choisir une source de données pour vous, effectuer une modélisation des données, créer des tableaux de bord, suggérer du contenu pertinent ou répondre à des questions de lignage des données, répondre à des questions consultatives (telles que « Comment dois-je analyser mes données ? ») ou encore créer de l’interactivité avec des éléments tels que des contrôles et des paramètres de filtre.Son objectif principal est d’aider les utilisateurs novices et ceux qui explorent des questions ad-hoc sur les données .Pour en savoir plus, consultez la rubrique [Limitations de Tableau Agent](https://help.tableau.com/current/online/fr-fr/web_author_einstein.htm#einstein_limitations).

### Quelle est la meilleure façon d’utiliser efficacement Tableau Agent ?

Au départ, il vous faut travailler avec des données propres

- Optimiser votre classeur et votre source de données à l’aide des [Meilleures pratiques Tableau Agent](https://help.tableau.com/current/online/fr-fr/web_author_einstein_best_practice.htm)
- Assurez-vous que les noms de champs sont descriptifs et uniques
- Pour les Q&R de tableau de bord, importez les [Préférences d’entreprise](https://help.tableau.com/current/online/fr-fr/web_author_einstein_best_practice.htm#create-business-preferences) pour aider Tableau Agent à mieux comprendre votre entreprise
- Lorsque vous démarrez une session Tableau Agent, si vous voyez des champs portant des noms similaires dans une source de données, masquez ceux qui ne sont pas pertinents.Tableau Agent ne basera pas ses réponses sur des champs masqués
- Spécifiez la fonction d’agrégation pour une mesure si vous savez ce que vous voulez
- Assurez-vous que les champs ont le rôle de champ (mesure ou dimension) et le type de données (emplacement, chaîne, booléen, etc.) corrects
- Comme dans le logiciel Tableau traditionnel, Tableau Agent fonctionne mieux avec des extraits.Si vous utilisez des sources de données en direct, il faudra peut-être plus de temps pour lancer votre session Tableau Agent et le temps de chargement sera plus lent.

Ne posez que des questions ayant trait à l’analyse de vos données.Tableau Agent n’est pas un chatbot à usage général. Quand vient l’étape de poser des questions, démarrez chaque requête comme si Tableau Agent ne connaissait que l’état actuel de la visualisation.Posez des questions sur ce que vous voulez voir.Par exemple : « Quelles sont mes ventes au fil du temps en Californie ? »

Soyez précis et descriptif dans vos requêtes pour aider Tableau Agent à mieux comprendre votre objectif et apporter une réponse plus pertinente à vos besoins en matière d’analyse de données.Divisez votre demande en tâches distinctes.Par exemple, demandez d’abord un calcul, puis demandez une visualisation qui utilise ce nouveau champ, au lieu de demander simultanément une visualisation et un nouveau champ calculé.Pour plus d’informations, consultez [Conseils pour obtenir des résultats optimaux de Tableau Agent](https://help.tableau.com/current/online/fr-fr/web_author_einstein.htm#tips).

### Puis-je utiliser Tableau Agent pour des tableaux de bord ou des histoires ?

Tableau Agent n’est toujours pas disponible pour les histoires, mais il est disponible pour les tableaux de bord dans Tableau Cloud et sur le site d’évaluation de Tableau Cloud.À partir de la version 2026.3, Tableau Agent dans les tableaux de bord est également disponible en version bêta sur Tableau Server.Pour plus d’informations consultez [Tableau Agent dans les tableaux de bord (bêta)](https://help.tableau.com/current/pro/fr-fr/dashboard_narratives_overview.htm).

## Détails techniques

### Comment Tableau Agent gère-t-il la confidentialité et la sécurité des données ?

#### Tableau Cloud

Tableau Agent dans Tableau Cloud garantit la confidentialité et la sécurité des données en adhérant à une politique de zéro rétention des données avec les fournisseurs de modèles LLM tiers.Il respecte toutes les autorisations et politiques de données existantes dans Tableau Cloud, garantissant que seuls les utilisateurs autorisés y ont accès.De plus, il peut également employer des techniques de masquage des données basées sur des modèles afin de protéger les données à caractère personnel (PII) avant qu’elles ne soient traitées par les modèles LLM.

Pour plus d’informations, consultez [L’IA dans Tableau et la couche de confiance Einstein](https://help.tableau.com/current/tableau/fr-fr/tableau_gai_einstein_trust_layer.htm) et [Sélection des données à masquer](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_select.htm&type=5) dans l’aide de Salesforce.

#### Tableau Server (à partir de la version 2025.3)

Lorsque vous utilisez Tableau Agent dans Tableau Server, vous vous connectez à votre propre fournisseur LLM.Vos demandes n’utilisent pas la couche de confiance Einstein ni ses fonctionnalités de gouvernance des données associées, y compris le masquage intégré des données à caractère personnel.Au lieu de cela, vous vous appuierez sur les mesures de sécurité du fournisseur LLM pour protéger les données sensibles.

### Tableau Agent dans Tableau Server utilise-t-il la couche de confiance Einstein lorsque je me connecte à mon propre fournisseur LLM ?

Non. Lorsque vous vous connectez à votre fournisseur LLM dans Tableau Server, toutes les demandes de Tableau Agent sont envoyées directement au fournisseur LLM.Ce processus n’utilise pas les fonctionnalités de sécurité et de masquage des données à caractère personnel de la couche de confiance Einstein.Vous vous appuierez sur les mesures de sécurité du fournisseur LLM pour protéger les données sensibles.Pour plus d’informations, consultez [IA dans Tableau et la confiance](https://help.tableau.com/current/tableau/fr-fr/tableau_gai_einstein_trust.htm).

### Qu’est-ce qu’une passerelle personnalisée pour Tableau Server et pourquoi en utiliser une ?

Une passerelle personnalisée est un proxy situé entre Tableau Server et votre fournisseur LLM qui vous permet d’utiliser les modèles de votre choix.Il vous permet également d’ajouter des stratégies à votre trafic IA dans Tableau, telles que :

- Maintenez des périmètres de sécurité réseau stricts, par exemple en gardant le trafic au sein d’un VPC/VPN privé.
- Évitez de distribuer des clés d’API de fournisseur à longue durée de vie aux administrateurs de Tableau Server en gérant l’authentification de manière centralisée.
- Auditez, consignez, limitez le débit et suivez l’utilisation et les coûts de l’IA à l’échelle de votre organisation.
- Prend en charge les protocoles d’authentification d’entreprise, tels que la liste d’autorisations d’adresses IP.

Pour plus d’informations, consultez [Activer l’IA dans votre site Tableau Server](https://help.tableau.com/current/server/fr-fr/sites_gai_server.htm).

### Quels sont les modes d’authentification pris en charge lors de la connexion via une passerelle personnalisée ?

Lors de la configuration d’une passerelle personnalisée dans Tableau Server, vous pouvez choisir parmi trois modes d’authentification :

- Aucune authentification : utilisé lorsque la passerelle est déjà sécurisée au sein d’un périmètre réseau de confiance zéro (tel qu’un VPC/VPN interne avec liste d’autorisations d’adresses IP).
- Clé d’API : Tableau s’authentifie auprès de votre passerelle API interne à l’aide d’un jeton API généré par votre système de gestion de proxy.
- OAuth : Tableau s’authentifie auprès d’un fournisseur d’identité (IdP) à l’aide d’identifiants client (ID client et secret client) pour émettre des jetons d’accès de courte durée.

Pour plus d’informations, consultez [Activer l’IA dans votre site Tableau Server](https://help.tableau.com/current/server/fr-fr/sites_gai_server.htm).

### À quelle expérience d’utilisateur final dois-je m’attendre lorsque OAuth est configuré sur une passerelle personnalisée ?

Si une passerelle personnalisée est configurée à l’aide de l’authentification OAuth, les utilisateurs finaux seront invités à se connecter lors de l’ouverture de Tableau Agent.Un bouton de connexion à la passerelle LLM apparaîtra dans le volet Tableau Agent.Lorsque vous cliquez dessus, l’écran de connexion du fournisseur d’identité (IdP) de votre organisation s’ouvre dans une fenêtre de navigateur.Une fois authentifiés, les utilisateurs peuvent commencer à utiliser Tableau Agent.

**Remarque** : dans Tableau Prep (version 2026.3), les utilisateurs devront d’abord ouvrir un classeur dans la création Web pour s’authentifier, puis revenir à Tableau Prep pour commencer à utiliser Tableau Agent.

### Quelles sont les fonctionnalités de Tableau Agent prises en charge en cas d’utilisation d’une passerelle personnalisée ?

La configuration et l’utilisation d’une passerelle personnalisée ne sont actuellement disponibles que dans Tableau Server.Tableau Server prend actuellement en charge les fonctionnalités de Tableau Agent suivantes :

- Tableau Agent en mode création pour la création de visualisations
- Tableau Agent dans Tableau Prep pour créer des flux permettant de nettoyer et de transformer vos données
- Tableau Agent dans les tableaux de bord (bêta) pour obtenir des présentations, accéder à des insights et poser des questions sur vos données

Tableau Agent dans la création et Tableau Agent dans Prep sont pris en charge pour toutes les méthodes d’authentification lorsque vous utilisez une passerelle personnalisée.Tableau Agent dans les tableaux de bord (bêta) n’est pas disponible si vous utilisez la méthode d’authentification OAuth.

### Comment Tableau Agent sait-il ce que contiennent mes données ?

Tableau Agent indexe votre source de données au début de chaque session pour comprendre la nature des données présentes.L’indexation prend en compte le type de données, le nom du champ et 1000 échantillons de valeurs uniques pour un champ.Ce processus garantit que les réponses seront fondées sur vos données.N’oubliez pas que Tableau Agent respecte le masquage des données à caractère personnel s’il est activé et peut ne pas être en mesure de répondre aux demandes impliquant des données masquées.

Si vous avez des champs avec une cardinalité élevée (plusieurs valeurs distinctes pour un seul champ), il se peut que Tableau Agent n’ait pas indexé toutes les valeurs.Si vous essayez de filtrer un champ à cardinalité élevée, Tableau Agent crée un filtre pour le champ mais peut vous inviter à sélectionner les valeurs que vous souhaitez inclure ou exclure.

### Que se passe-t-il si la visualisation créée par Tableau Agent n’est pas correcte ?

Comme pour toute IA, il est important d’examiner les résultats renvoyés par Tableau Agent.Tableau Agent peut analyser votre source de données à la recherche des noms de champs et des données de ces champs, mais il ne comprend pas véritablement les données comme le ferait un humain.Vérifiez toujours les résultats de Tableau Agent.Si une visualisation ne répond pas à vos attentes, essayez de clarifier votre requête ou demandez à Tableau Agent de la recréer.Vous pouvez également interagir directement avec la visualisation pour ajuster l’analyse en fonction de vos besoins.Considérez la visualisation créée par Tableau Agent comme un point de départ pour lancer votre analyse.

Vous pouvez également toujours fournir des commentaires à l’aide de l’icône de pouce vers le haut et de pouce vers le bas dans le volet de conversation.

### Tableau Agent se souvient-il des interactions précédentes ?

Tableau Agent est une expérience feuille par feuille, ce qui signifie qu’il ne conserve pas l’historique des conversations sur différentes feuilles.Sa mémoire est limitée aux informations contenues dans le volet de conversation de la feuille actuelle.Si vous fermez et rouvrez le volet de conversation alors que vous êtes toujours dans la même session, l’historique de vos conversations est conservé.Si vous fermez votre classeur, la conversation avec Tableau Agent est effacée.L’historique des conversations n’est pas enregistré et n’apparaît pas la prochaine fois que vous ouvrez le classeur publié ou enregistré.