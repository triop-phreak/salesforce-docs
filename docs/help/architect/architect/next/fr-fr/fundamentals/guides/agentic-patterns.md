---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 310315faf4453e68d3cee59d88bb0606ac85003c0c8eb6f28ccb54936ea6f909
title: Schémas agentiques et mise en œuvre avec Agentforce
collection: architect
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/architect/next/fr-fr/fundamentals/guides/agentic-patterns.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/fr-fr/fundamentals/guide/agentic-patterns.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: e222146b3a9332eb19ebc4e5558ead3389598658420c6ab3a27e3cfc98562a4f
products:
  - Fondamentaux
  - Architect Site Content Repo
updated_at: 2025-10-01T00:00:00Z
---
# Résumé

Le paradigme du logiciel est en train de basculer de la manipulation directe à la délégation orientée vers des objectifs. Au premier plan de cette transformation, les agents IA, des entités autonomes et intelligentes capables de comprendre, de raisonner et d’agir au nom des utilisateurs. Ce livre blanc propose une exploration technique des principaux types d’agents IA : Conversationnel, Proactif, Ambiant, Autonome et Collaboratif. Il définit chaque type, présente des cas d'utilisation spécifiques de Gestion des relations clients (CRM) et fournit un avant-projet architectural pour l'élaboration de ces agents sur Salesforce _Agentforce_ Platform, complété par des exemples techniques exploitant l'interopérabilité Flow, Apex, Data 360, Agent2Agent (A2A) communication et Model Context Protocol (MCP).

## Chapitre 1 : Taxonomie des agents IA

Un agent IA est un système qui perçoit son environnement et prend des mesures pour atteindre des objectifs spécifiques. Bien que le concept ne soit pas nouveau, l'avènement de puissants Large Language Models (LLMs) a amplifié leurs capacités. Nous pouvons classer les agents en fonction de leur mode de fonctionnement principal et de leur interaction.

### 1.1 Agents conversationnels

**Définition :** Les agents conversationnels sont le type d'agent le plus familier. Ils fonctionnent de façon réactive, en réponse à la demande, principalement par le biais d'interfaces en langage naturel (texte ou voix). Leur fonction principale est de comprendre l'intention de l'utilisateur et de fournir une réponse pertinente, que ce soit pour répondre à une question, récupérer des informations ou exécuter une simple commande.

**Importance :** Les agents conversationnels sont les portes d'entrée numériques d'une organisation. Ils excellent dans la gestion des tâches répétitives et bien définies, libérant ainsi des ressources humaines. Leur efficacité est mesurée par leur capacité à résoudre rapidement et avec précision les intentions des utilisateurs et à prendre des mesures au nom des utilisateurs.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/conversational-agents.png" alt="Diagramme des agents conversationnels" />

### 1.2 Agents proactifs

**Définition :** Contrairement aux agents conversationnels qui attendent une invite, les agents proactifs agissent en tant qu'observateurs vigilants. Ils sont déclenchés par des événements spécifiques, des modifications de données ou des conditions prédéfinies dans un système. Lorsqu'ils sont déclenchés, ils exécutent une tâche ou initient un workflow sans nécessiter une interaction directe de l'utilisateur.

**Importance :** Les agents proactifs transforment un système de référentiel passif de données en participant actif aux processus métiers. Ils identifient les opportunités et les risques à mesure qu'ils apparaissent, permettant aux entreprises d'agir en temps réel sur les signaux critiques.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/proactive-agents.png" alt="Diagramme des agents proactifs" />

### 1.3 Agents ambiants

**Définition :** Les agents ambiants sont un type spécifique d'agent proactif qui fonctionne en permanence en arrière-plan du workflow d'un utilisateur sans nécessiter de commandes explicites. Les utilisateurs bénéficient souvent de leurs actions sans être conscients de leur fonctionnement, car elles sont conçues pour augmenter les capacités humaines tout en gardant un profil bas.

**Importance :** L'objectif d'un agent ambiant est de réduire la charge cognitive des utilisateurs en automatisant le « travail sur le travail » banal. Ils augmentent l'efficacité des processus en s'intégrant de façon transparente aux outils que les employés utilisent au quotidien, en capturant et en structurant automatiquement les informations.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/ambient-agents.png" alt="Diagramme des agents ambiants" />

### 1.4 Agents autonomes

**Définition :** Les agents autonomes représentent un bond significatif en complexité. Ils ont un objectif général et sont capables de planifier et d'exécuter indépendamment une séquence d'étapes pour atteindre cet objectif. Ils peuvent raisonner, prendre des décisions et même apprendre de leurs actions pour améliorer les performances au fil du temps.

**Importance :** C'est le plus proche d'un véritable employé numérique. Les agents autonomes peuvent se voir déléguer un objectif complexe à plusieurs étapes, par exemple « Générer 50 nouvelles pistes qualifiées dans le secteur manufacturier ce trimestre », et être chargés de formuler et d'exécuter un plan pour l'atteindre.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/autonomous-agents.png" alt="Diagramme des agents autonomes" />

### 1.5 Agents collaboratifs (essaims d'agents)

**Définition :** Les agents collaboratifs, souvent appelés « essaims d'agents », sont un ensemble d'agents spécialisés qui travaillent ensemble pour résoudre un problème trop complexe pour être traité par un seul agent. Un agent « orchestrateur » ou « principal » décompose souvent une tâche importante, délègue les tâches secondaires aux agents spécialisés appropriés, puis synthétise leurs résultats. Un protocole de communication robuste Agent2Agent (A2A) permet d'y parvenir.

**Importance :** Cette approche reflète une équipe humaine. En décomposant un problème complexe, chaque agent spécialisé peut mettre à profit ses compétences uniques : l'un est spécialisé dans l'analyse des données, un autre dans la communication avec les clients, et un troisième dans l'intégration système, conduisant à une solution plus robuste et complète.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/collaborative-agents.png" alt="Diagramme des agents collaboratifs" />

## Chapitre 2 : Modèles d'architecture Agentforce

Après avoir exploré la taxonomie des agents IA, une question cruciale demeure : Comment combiner ces éléments pour résoudre efficacement et de façon fiable des problèmes métiers réels ? Ce chapitre répond à cette question en fournissant un référentiel des modèles de conception d'agents courants. Chaque modèle est une solution éprouvée à un défi récurrent, offrant un avant-projet pour tous les types d'agents, des simples agents à usage unique aux essaims d'agents complexes et collaboratifs.

### 2.1 Modèles d'agent conversationnel

Les agents conversationnels sont souvent la porte d'entrée des capacités IA d'une organisation. Ils se définissent par leur capacité à engager un dialogue dynamique et à plusieurs tours de parole, agissant comme interface principale à travers laquelle les utilisateurs effectuent des tâches et récupèrent des informations en langage naturel. Cette section présente deux recettes essentielles pour élaborer des agents conversationnels, chacune adaptée à un canal spécifique : un pour les échanges rapides et interactifs de clients de messagerie, et un autre pour la nature structurée et asynchrone de la messagerie.

L'intelligence d'un agent conversationnel est dérivée de sa capacité à accéder aux données appropriées et à les raisonner au moment opportun. Ce schéma repose sur une base de données sophistiquée qui se connecte aux enregistrements clients, aux articles de la base de connaissances et aux analyses métiers. Les recettes complètes et réutilisables de ces intégrations sont disponibles dans le [Chapitre 4 : Schémas d'intégration](#chapitre-4--schémas-dintégration-pour-les-agents).

<span id="conversational-agent-data-pattern"></span>

#### 2.1.a Agent conversationnel : Modèle client de messagerie interactive

**Problème**

Les clients interagissent sur de nombreux canaux numériques et attendent des **réponses instantanées, contextuelles et intelligentes.** Les chatbots traditionnels sont **scriptés** ou **invisibles,** ce qui entraîne une faible personnalisation, des escalades précoces vers les humains et des coûts de service élevés.

**Contexte**

- Votre organisation a un engagement numérique multicanal (WhatsApp, SMS, Slack et Salesforce Experience Cloud).
- Les clients de votre organisation interagissent en [plusieurs langues](https://help.salesforce.com/s/articleView?id=ai.service_agent_considerations.htm&type=5) avec votre organisation.
- Votre organisation doit augmenter les workflows de service et de vente avec des agents qui :
  - Extraire des données client fiables et en temps réel
  - Respecter les garde-fous et les exigences de conformité
  - Escalader vers des agents humains uniquement lorsque nécessaire

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/interactive-messaging-client-pattern.png" alt="Diagramme du modèle de messagerie interactive" />

**Composants clés**

- **Abstraction de canal :** Service Cloud Enhanced Chat (auparavant Messagerie dans l'application et Web) permet à l'agent de communiquer à travers plusieurs canaux via une expérience unique.
- **Agent de service Agentforce :** Le comportement et l'objet de l'agent sont définis par les composants ci-dessous.
  - **Rubriques et instructions :** Définit la personne et le motif conversationnel de l'agent pour l'interaction directe de l'utilisateur. Cela comprend sa mission principale (par exemple, « Vous êtes un expert dans la résolution des problèmes de support client »), des instructions pour maintenir un ton empathique et professionnel, et des garde-fous clairs sur la portée des demandes qu'il est autorisé à traiter.
  - **Actions :** Actions orientées service qui sont des outils que l'agent utilise pour diagnostiquer et résoudre en temps réel les problèmes des clients. Ces outils sont conçus pour exécuter des tâches telles que vérifier le statut d'une commande, rechercher des solutions dans une base Knowledge ou créer une requête de support directement depuis l'interface conversationnelle.
  - **Garde-fous :** Les garde-fous agissent comme un ensemble de règles configurables et de contrôles d'exécution qui limitent le comportement de l'agent. Agit en tant que couche de sécurité qui peut intercepter les invites, valider les actions proposées par l'agent et filtrer sa réponse finale pour empêcher les contenus préjudiciables, appliquer des règles métiers et s'assurer que l'agent opère dans le périmètre qui lui a été attribué.
  - **Modèles d'invite :** Modèles réutilisables remplis dynamiquement avec des données CRM en temps réel via des champs de fusion ou des données sémantiques de Data 360 RAG Retrievers. Ces modèles permettent aux agents de générer des contenus contextuels et sur la marque pendant que la couche Trust Einstein masque en toute sécurité les informations confidentielles avant l'envoi des instructions au grand livre.
- **Data 360**
  - Les composants Data 360, notamment les objets lac de données, les objets modèle de données, le magasin vectoriel et les récupérateurs RAG, offrent à l'agent une vue unifiée de toutes les données d'entreprise pertinentes, depuis les enregistrements clients structurés jusqu'aux articles Knowledge non structurés, garantissant ainsi que les réponses sont précises et ancrées dans le contexte.
- **Service Cloud**
  - **Données CRM :** Connecte l'agent à l'historique complet des requêtes, en fournissant un contexte crucial sur les détails du compte, les enregistrements de contact et les autorisations
  - **File d'attente Live Agent :** Prise en charge de l'escalade et de l'acheminement vers un agent de service humain avec le contexte complet de la conversation injecté

**Interactions**

1. Le client de votre organisation initie la conversation via un canal.
2. Le message est acheminé vers **Agentforce,** qui détermine la portée (rubriques) et applique des garde-fous.
3. L’IA compose les réponses en utilisant **modèles d'invite**, tandis que Flow ou Apex peuvent déclencher une logique back-end.
4. Le contexte est récupéré à partir des **objets Data 360, du magasin vectoriel et du CRM** via le récupérateur RAG.
5. L’IA renvoie une réponse contextuelle.
6. Si l'IA ne parvient pas à résoudre, la conversation s'intensifie vers **Service Cloud Live Agent.**

**Compromis**

<table>
  <thead>
    <tr>
      <th>Aspect</th>
      <th>Gain</th>
      <th>Coût</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Vitesse de réponse</td>
      <td>Réponses instantanées toujours activées</td>
      <td>Latence de plus de 2 secondes pour les requêtes complexes</td>
    </tr>
    <tr>
      <td>Précision</td>
      <td>Ancré dans des données réelles via RAG</td>
      <td>Nécessite un magasin de vecteurs organisé et à jour</td>
    </tr>
    <tr>
      <td>Évolutivité</td>
      <td>Conversations simultanées quasi infinies</td>
      <td>Les coûts doivent être optimisés par la mise en cache, la qualification et le filtrage</td>
    </tr>
    <tr>
      <td>Flexibilité</td>
      <td>Gère les requêtes ouvertes</td>
      <td>Nécessite une ingénierie d'invite sophistiquée</td>
    </tr>
    <tr>
      <td>Toucher humain</td>
      <td>Les agents de service humain gèrent uniquement les requêtes complexes</td>
      <td>Frustration des clients si les seuils d'escalade sont incorrects</td>
    </tr>
    <tr>
      <td>Diversité des conversations</td>
      <td>Un grand nombre d'intentions qui nécessite différentes connaissances, compétences et outils</td>
      <td>Nécessite un ajustement continu des rubriques et des instructions pour optimiser la précision et la latence</td>
    </tr>
  </tbody>
</table>

**Modèles associés**

[Modèle d'accueil](https://staging.architect.salesforce.com/docs/architect/fr-fr/fundamentals/guide/enterprise-agentic-architecture#mod%C3%A8le-greeter): Un modèle simple et facile à implémenter qui utilise le langage naturel pour comprendre l'intention de l'utilisateur, puis achemine l'utilisateur vers le commercial de service approprié

[Modèle d'opérateur](https://staging.architect.salesforce.com/docs/architect/fr-fr/fundamentals/guide/enterprise-agentic-architecture#mod%C3%A8le-dop%C3%A9rateur): S'appuie sur le Greeter pour acheminer les demandes vers un agent IA spécialisé ou l'agent de service humain approprié, négociant l'intention si nécessaire

[Modèle Orchestrateur](https://staging.architect.salesforce.com/docs/architect/fr-fr/fundamentals/guide/enterprise-agentic-architecture#mod%C3%A8le-dorchestrateur): Gère un essaim d'agents IA. Il reçoit une demande de l'utilisateur, détermine l'intention, crée un plan, transmet les données nécessaires à un ou plusieurs agents spécialisés, puis agrège les réponses pour l'utilisateur. Contrairement à l'Opérateur, il reste le premier point de contact.

#### 2.1.b Agent conversationnel : Modèle conversationnel d'e-mail interactif

**Problème**

Vos clients utilisent en grande partie des conversations asynchrones par e-mail, ce qui reste le meilleur moyen de communication. Votre organisation doit contacter ces clients par e-mail, mais vos représentants du développement commercial ne peuvent pas répondre aux e-mails entrants dans le cadre de l'accord de niveau de service, ce qui entraîne une perte de piste. De plus, votre force de travail passe du temps sur des prospects non qualifiés.

**Contexte**

- Votre organisation a la messagerie comme canal principal d'engagement des prospects.
- Votre SDR a une capacité limitée pour qualifier les prospects à grande échelle.
- Votre processus commercial inclut le nurturing multi-touch des prospects avant qu'ils ne rencontrent des SDR ou des représentants du développement commercial (BDR).
- Votre organisation doit augmenter le service et les ventes avec des agents qui :
  - Extraire des données en temps réel d'activation des ventes et des données produits et marketing
  - Respecter les garde-fous et la conformité
  - Planifier des réunions en fonction de critères de qualification des prospects

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Interactive-email-conversational-pattern.png" alt="Diagramme du schéma conversationnel interactif des e-mails" />

**Composants clés**

- **Canal de messagerie :** Gère la capture des messages entrants, l'analyse de leur contenu et de leurs pièces jointes, et le maintien de la continuité du thread pour activer les conversations asynchrones.
- **Agent SDR Agentforce :** Le comportement et l'objet de l'agent sont définis par les composants ci-dessous.
  - **Sujets et instructions :** Définit la mission de l'agent d'engager et de qualifier les pistes entrantes par la conversation. Cela comprend des instructions pour comprendre les besoins des prospects, recueillir des données importantes sur les qualifications (par exemple, le budget, l'autorité et le calendrier) et guider la conversation vers une étape suivante claire, par exemple planifier une réunion avec un chargé de compte.
  - **Actions :** Actions commerciales spécialisées qui permettent à l'agent de gérer le cycle de vie des pistes. Ces outils sont conçus pour exécuter des tâches SDR de base, par exemple enrichir les données des pistes, envoyer des e-mails de suivi basés sur un modèle ou intégrer des systèmes de calendrier pour réserver des appels de découverte.
  - **Garde-fous :** Les garde-fous agissent comme un ensemble de règles configurables et de contrôles d'exécution qui limitent le comportement de l'agent. Agit en tant que couche de sécurité qui peut intercepter les invites, valider les actions proposées par l'agent et filtrer sa réponse finale pour empêcher les contenus préjudiciables, appliquer des règles métiers et s'assurer que l'agent opère dans le périmètre qui lui a été attribué.
  - **Modèles d'invite :** Modèles réutilisables remplis dynamiquement avec des données CRM en temps réel via des champs de fusion ou des données sémantiques de Data 360 RAG Retrievers. Ces modèles permettent aux agents de générer des contenus contextuels et sur la marque pendant que la couche Trust Einstein masque en toute sécurité les informations confidentielles avant l'envoi des instructions au grand livre.
- **Data 360**
  - Les composants Data 360, notamment les objets lac de données, les objets modèle de données, le magasin vectoriel et les récupérateurs RAG, offrent à l'agent une vue unifiée de toutes les données d'entreprise pertinentes, depuis les enregistrements clients structurés jusqu'aux articles Knowledge non structurés, garantissant ainsi que les réponses sont précises et ancrées dans le contexte.
- **Sales Cloud**
  - **Données CRM :** Connecte l'agent à l'historique complet des requêtes, en fournissant un contexte crucial sur les détails du compte, les enregistrements de contact et les autorisations
  - **Planification d'une réunion entre le client et le SDR :** La transmission à l'agent SDR Live peut être configurée pour organiser une réunion en direct en utilisant la planification des tâches et des réunions (Next Actions).
  - **Consignation des activités :** Capturez les événements, les tâches et les activités de messagerie, et associez-les à des pistes, des comptes et des opportunités à la suite des interactions des agents DTS.

**Interactions**

1. Le client envoie et reçoit un e-mail via le canal, qui achemine vers Agentforce.
2. Agentforce applique des rubriques, des actions et des garde-fous pour analyser l'intention.
3. Agentforce rédige des réponses contextuelles en utilisant des modèles d'invite enrichis du contexte CRM et Data 360.
4. Une conversation par e-mail à plusieurs tours se poursuit jusqu'à la résolution ou les consignes de la politique.
5. Pour les pistes qualifiées, Agentforce planifie une réunion et met à jour le CRM.
6. Si l'intention dépasse la portée de l'IA, Agentforce escalade vers Sales Cloud SDR pour une réponse du représentant de service humain.

**Compromis**

<table>
  <thead>
    <tr>
      <th>Aspect</th>
      <th>Gain</th>
      <th>Coût</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Vitesse de réponse</td>
      <td>&lt;5 min première réponse (vs. 8 à 24 heures)</td>
      <td>Portée initiale moins personnalisée par rapport au téléphone</td>
    </tr>
    <tr>
      <td>Capacité SDR</td>
      <td>Augmentation de 2 à 5 fois de la couverture des pistes</td>
      <td>Perte des premiers points de contact propices à l'établissement de la relation</td>
    </tr>
    <tr>
      <td>Cohérence des qualifications</td>
      <td>Acquérir de manière asynchrone la couverture en termes de budget, d'autorité, de besoin et de délai (BANT)</td>
      <td>Peut manquer des signaux nuancés</td>
    </tr>
    <tr>
      <td>Précision des contenus</td>
      <td>RAG garantit des informations actualisées</td>
      <td>Nécessite une bibliothèque organisée de produits commerciaux et d'outils d'aide à la vente. Une conversation à plusieurs tours peut être difficile.</td>
    </tr>
    <tr>
      <td>Conversion des réunions</td>
      <td>Conversion nettement plus élevée</td>
      <td>Certaines réunions avec des pistes de moindre qualité en cas d'écarts BANT</td>
    </tr>
    <tr>
      <td>Rentabilité</td>
      <td>Plus économique que le SDR humain</td>
      <td>Coûts de développement et de maintenance</td>
    </tr>
  </tbody>
</table>

**Modèles associés**

[Modèle Answer Bot](https://staging.architect.salesforce.com/docs/architect/fr-fr/fundamentals/guide/enterprise-agentic-architecture#mod%C3%A8le-answerbot): Un schéma efficace pour le libre-service qui utilise l'IA générative afin de comprendre le langage naturel pour la récupération Knowledge, et pas seulement les mots-clés

### 2.2 Modèles d'agent proactifs

Bien que les agents conversationnels de la section précédente excellent à réagir aux commandes utilisateur, les agents proactifs représentent un changement de paradigme : ils agissent sans être sollicités. Cette section présente les modèles architecturaux des agents de construction qui surveillent de façon autonome les données et les événements provenant de l'extérieur et de Salesforce.

#### 2.2.a Agent proactif : Modèle de réponse aux événements externes

**Problème**

Votre organisation génère des événements métiers critiques dans et hors de Salesforce. Il est difficile de les traduire en actions contextuelles opportunes, car elles sont dispersées entre les applications et les services.

**Contexte**

- Vos processus métiers couvrent plusieurs systèmes pour le CRM, le traitement des paiements, l'expédition, l'automatisation marketing, la télémétrie et le CDP.
- Les événements de votre organisation se produisent 24 heures sur 24, 7 jours sur 7, mais la disponibilité de votre force de travail est limitée en dehors des heures ouvrables. Les systèmes sont toujours en fonctionnement, mais les humains ne le sont pas.
- Les événements manquent de conscience du contexte : ils ne tiennent pas compte du contexte client disponible dans Salesforce, ce qui oblige à assembler les informations en plusieurs étapes. Aujourd'hui, l'implémentation existe sous forme d'automatisation complexe discrète ou est effectuée manuellement.
- Les humains agissent comme un compilateur pour recueillir les données (sous différents formats) et réagir _intelligemment_ aux événements disjoints.
- Vos actions cibles sont appliquées à plusieurs systèmes.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/external-event-response-pattern.png" alt="Diagramme du modèle de réponse aux événements externes" />

**Composants clés**

- **Source d'événements**
  - Événements déclenchés par une action de données après l'ingestion de données externes dans Data 360
  - Serveurs MCP Heroku tiers ou Salesforce capables d'envoyer des événements à Salesforce via l'API Salesforce Pub/Sub
  - Application externe capable d'envoyer des notifications d'événement via l'API Salesforce Pub/Sub
- **Middleware facultatif :** MuleSoft ou Data 360 pour les transformations
- **Agent Agentforce:** Le comportement et l'objet de l'agent sont définis par les composants ci-dessous.
  - **Rubriques et instructions :** Spécifie la mission principale de l'agent et ses déclencheurs, y compris la définition de son objectif principal (par exemple, « Surveiller toutes les requêtes prioritaires et empêcher les infractions à l'accord de niveau de service »). Contient les événements ou les conditions de données spécifiques que l'agent doit écouter pour initier ses tâches
  - **Actions :** Actions déclenchées par un événement et planifiées conçues pour répondre à des événements externes. Bien que ces actions fonctionnent de façon autonome pour les tâches courantes, elles comprennent souvent la possibilité d'orchestrer des workflows qui impliquent une intervention humaine, une escalade vers les utilisateurs pour révision, approbation ou la gestion de scénarios qui nécessitent un jugement humain.
  - **Garde-fous :** Les garde-fous agissent comme un ensemble de règles configurables et de contrôles d'exécution qui limitent le comportement de l'agent. Agit en tant que couche de sécurité qui peut intercepter les invites, valider les actions proposées par l'agent et filtrer sa réponse finale pour empêcher les contenus préjudiciables, appliquer des règles métiers et s'assurer que l'agent opère dans le périmètre qui lui a été attribué.
  - **Modèles d'invite :** Modèles réutilisables remplis dynamiquement avec des données CRM en temps réel via des champs de fusion ou des données sémantiques de Data 360 RAG Retrievers. Ces modèles permettent aux agents de générer des contenus contextuels et sur la marque pendant que la couche Trust Einstein masque en toute sécurité les informations confidentielles avant l'envoi des instructions au grand livre.
- **Data 360**
  - Composants Data 360, y compris les **DLOs et DMOs,** qui stockent les données d'événements [générées par des systèmes externes et envoyées à Salesforce](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-eventbusconnector-data-stream.html), transformant et générant des connaissances en continu ou en temps réel.
  - **Les informations calculées, en continu et en temps réel** fournissent aux agents des données immédiates et pertinentes concernant les clients. Cela permet de résoudre les problèmes de façon préventive, en atténuant l'escalade. Les **Graphiques de données** exposent proactivement les relations et les connaissances à partir de sources de données diverses, ce qui permet de détecter rapidement les modèles ou les anomalies qui se rapportent à l ' engagement, à l ' activité et au profil des clients.
  - Les récupérateurs **Data 360 vector store et RAG** offrent à l ' agent une vue unifiée de toutes les données d ' entreprise pertinentes et des articles Knowledge non structurés, ce qui garantit l ' exactitude et le contexte des réponses.
- **Objectifs d'événement**
  - Notifier les employés de manière proactive ou contacter les clients.
  - Extensible aux agents (voir les modèles [Agent ambiant](#23-modèles-dagents-ambiants) et [Agent autonome](#25-modèles-dagent-autonome)).

**Interactions**

1. Un changement notable se produit dans le système externe.
2. Le système externe émet un événement et le publie dans Bus d'événement Salesforce via l'API (crée un événement de plate-forme) ou l'API Pub/Sub, ou les données d'événement sont diffusées dans Data 360.
3. Les abonnés à l'événement sont déclenchés. Un flux est déclenché.
4. Le flux appelle [Action de l'agent](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_elements_actions_generate_ai_agent_response.htm&type=5) avec les données de l'événement. L'agent détermine le plan d'action approprié et l'exécute.
5. Le résultat est une notification ou un workflow déclenché. Les notifications sont transmises à un utilisateur dans un outil de collaboration (tel que Slack). Des tâches ou des événements sont également générés. De plus, les actions peuvent appeler des systèmes externes. Par conséquent, les événements ne sont pas perdus, mais sont exécutés, signalés et actionnés proactivement, en supprimant les coûts humains ou les automatisations complexes pour les découvrir.

**Compromis**

<table>
  <thead>
    <tr>
      <th>Aspect</th>
      <th>Gain</th>
      <th>Coût</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Intégration en temps réel</td>
      <td>Les événements déclenchent des actions en quelques secondes.</td>
      <td>Complexité de l'entrée d'API (variabilité du contrat de niveau de service partenaire)</td>
    </tr>
    <tr>
      <td>Réponse intelligente</td>
      <td>Décisions pilotées par l’IA avec le CRM et le contexte externe</td>
      <td>L'enrichissement ajoute la latence et des données périmées (telles que des événements hors d'usage).</td>
    </tr>
    <tr>
      <td>Couplage lâche</td>
      <td>Systèmes externes indépendants de la logique Salesforce</td>
      <td>Le traitement asynchrone conduit à une cohérence finale.</td>
    </tr>
    <tr>
      <td>Évolutivité</td>
      <td>Gère les événements en rafale</td>
      <td>Limites en API, coûts de stockage des événements</td>
    </tr>
    <tr>
      <td>Bidirectionnel</td>
      <td>Salesforce peut répondre à des systèmes externes.</td>
      <td>Dépendances d'API externes, scénarios d'échec</td>
    </tr>
    <tr>
      <td>Sécurité</td>
      <td>Événements vérifiés signés, accès à moindre (ou nul) privilège par des systèmes externes</td>
      <td>Protection contre la relecture, rotation des clés et frais généraux opérationnels</td>
    </tr>
  </tbody>
</table>

**Modèles associés**

[Modèle Juge & Jury](https://staging.architect.salesforce.com/docs/architect/fr-fr/fundamentals/guide/enterprise-agentic-architecture#mod%C3%A8le-juge-et-jury): Peut être utilisé conjointement avec ce schéma pour garantir la précision et la fiabilité des décisions pilotées par l'IA en exploitant plusieurs agents « jurés » et un agent « juge » pour l'évaluation de la congruence

[Modèle de modèles](https://staging.architect.salesforce.com/docs/architect/fr-fr/fundamentals/guide/enterprise-agentic-architecture#mod%C3%A8le-de-mod%C3%A8les): Ce schéma embrasse divers points de vue de plusieurs agents experts pour générer des connaissances enrichies, qui peuvent compléter les réponses intelligentes de l'IA proactive.

#### 2.2.b Proactif : Modèle de réponse aux événements de plate-forme interne

**Problème**

L'écosystème Salesforce de votre organisation génère un flux constant de signaux, mais rencontre des difficultés pour les traduire en actions contextuelles opportunes, car ils nécessitent une logique métier, une gouvernance et des ressources humaines pour trier et agir. Souvent, les signaux sont perdus sans aucune action entraînant la perte d'une opportunité.

**Contexte**

- Votre organisation utilise un ou plusieurs clouds Salesforce : Ventes, Service, Marketing, Commerce, Santé, Fabrication, et autres.
- Vous avez besoin d'un tri intelligent au-delà du simple acheminement ou du tri basé sur des règles. Votre organisation gère des centaines de règles métiers complexes.
- Vous devez répondre en temps réel ou en temps quasi réel aux événements.
- Parfois, vos administrateurs les plus privilégiés deviennent le maillon faible de la chaîne pour ne pas voir les signaux.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/internal-salesforce-platform-event-response-pattern.png" alt="Diagramme du schéma de réponse aux événements de plate-forme Salesforce interne" />

**Composants clés**

- **Couche source d'événements**
  - Données CRM, Événements de plate-forme, Capture des données de modification (CDC) et Surveillance des événements en temps réel (RTEM) des données d'activité de plate-forme de faible niveau
- **Data 360**
  - Composants Data 360, y compris des **objets lac de données et** des objets modèle de données, qui stockent les données d'événements [générées par des événements](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-eventbusconnector-data-stream.html) CRM ou de plate-forme, transformant et générant des connaissances en continu ou en temps réel
  - Les **connaissances calculées, en continu et en temps réel** fournissent aux agents des données immédiates et pertinentes sur les clients, l'activité des employés ou les modifications des métadonnées dans le système. Cela permet de résoudre les problèmes de façon préventive, en atténuant l'escalade. Cette veille situationnelle en temps réel permet aux agents d'intervenir en temps utile pour assurer la gouvernance et la conformité opérationnelles.
  - **Graphiques de données** faisant apparaître proactivement les relations et les connaissances à partir de différentes sources de données, permettant de détecter à un stade précoce les modèles ou les anomalies pertinents pour l ' engagement, l ' activité et le profil des clients.
  - Les récupérateurs **Data 360 vector store et RAG** offrent à l ' agent une vue unifiée de toutes les données d ' entreprise pertinentes et des articles Knowledge non structurés, ce qui garantit l ' exactitude et le contexte des réponses.
- **Agentforce Agent :** Le comportement et l'objet de l'agent sont définis par les composants ci-dessous.
  - **Rubriques et instructions :** Spécifie la mission de l'agent qui consiste à appliquer des règles métiers et à automatiser les processus en fonction des modifications des données dans Salesforce. Il définit l'objectif de l'agent (par exemple, « Assurez-vous que toutes les opportunités sont mises à jour avec un contact principal avant d'atteindre l'étape de négociation ») et les créations d'enregistrements spécifiques, les mises à jour de champ, etc., qui déclenchent l'agent.
  - **Actions :** Actions déclenchées par un événement et planifiées conçues pour répondre à des événements Salesforce internes. Bien que ces actions fonctionnent de façon autonome pour les tâches courantes, elles comprennent souvent la possibilité d'orchestrer des workflows qui impliquent une intervention humaine, une escalade vers les utilisateurs pour révision, approbation ou la gestion de scénarios qui nécessitent un jugement humain.
  - **Garde-fous :** Les garde-fous agissent comme un ensemble de règles configurables et de contrôles d'exécution qui limitent le comportement de l'agent. Agit en tant que couche de sécurité qui peut intercepter les invites, valider les actions proposées par l'agent et filtrer sa réponse finale pour empêcher les contenus préjudiciables, appliquer des règles métiers et s'assurer que l'agent opère dans le périmètre qui lui a été attribué.
  - **Modèles d’invite :** Modèles réutilisables remplis dynamiquement avec des données CRM en temps réel via des champs de fusion ou des données sémantiques issues de Data 360 RAG Retrievers. Ces modèles permettent aux agents de générer des contenus contextuels et sur la marque pendant que la couche Trust Einstein masque en toute sécurité les informations confidentielles avant l'envoi des instructions au grand livre.
- **Cibles d’événement**
  - Notifier de manière proactive les employés ou contacter les clients.
  - Extensible pour appeler d’autres agents (voir [IA ambiante](#23-modèles-dagents-ambiants) et schémas [IA autonomes](#25-modèles-dagent-autonome))

**Interactions**

1. Un changement notable se produit dans le système interne, par exemple une mise à jour d'un enregistrement CRM, une modification des métadonnées ou une action de données déclenchée depuis Data 360.
2. Le système interne émet un événement et le publie dans Bus d'événement Salesforce via l'API (crée un événement de plate-forme) ou l'API Pub/Sub, ou les données d'événement sont diffusées dans Data 360.
3. Les abonnés à l'événement sont déclenchés et activent un Flow ou Apex.
4. Le Flow ou l’Apex activé appelle [Agent Action](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_elements_actions_generate_ai_agent_response.htm&type=5).
5. Le résultat est une notification ou un workflow déclenché. Les notifications sont transmises à un utilisateur dans un outil de collaboration (tel que Slack). Des tâches ou des événements sont également générés. De plus, les actions peuvent appeler des systèmes externes.
6. Par conséquent, les événements ne sont pas perdus, mais sont exécutés, signalés et actionnés proactivement, en supprimant les coûts humains ou les automatisations complexes pour les découvrir.

**Compromis**

<table>
  <thead>
    <tr>
      <th>Aspect</th>
      <th>Gain</th>
      <th>Coût</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Intégration en temps réel</td>
      <td>Les événements déclenchent des actions en quelques secondes.</td>
      <td>Des couches supplémentaires peuvent entraîner une latence pour un simple traitement des événements.</td>
    </tr>
    <tr>
      <td>Réponse intelligente</td>
      <td>Décisions pilotées par l’IA avec le CRM et le contexte externe</td>
      <td>L'enrichissement ajoute de la latence et des données obsolètes (par exemple, des événements hors séquence).</td>
    </tr>
    <tr>
      <td>Couplage lâche</td>
      <td>Fan out (plus d'abonnés) et extensible</td>
      <td>Le traitement asynchrone entraîne une cohérence éventuelle entre les abonnés.</td>
    </tr>
    <tr>
      <td>Évolutivité</td>
      <td>Gérer les événements en rafale</td>
      <td>Limites en API</td>
    </tr>
    <tr>
      <td>Sécurité</td>
      <td>Couche Trust fournie par la plate-forme</td>
      <td>Frais généraux opérationnels non négociables</td>
    </tr>
  </tbody>
</table>

**Modèles associés**

[Modèle Listener/Feed](https://staging.architect.salesforce.com/docs/architect/fr-fr/fundamentals/guide/enterprise-agentic-architecture#mod%C3%A8le-listenerfeed): Peut être combiné au modèle Listener pour déclencher des actions proactives basées sur des événements Salesforce internes

[Modèle Data Steward](https://staging.architect.salesforce.com/docs/architect/fr-fr/fundamentals/guide/enterprise-agentic-architecture#mod%C3%A8le-data-steward): L’IA proactive peut utiliser des gestionnaires de données pour garantir la qualité et la cohérence des données en réponse à des événements internes

[Modèle Zen Data Gardener](https://staging.architect.salesforce.com/docs/architect/fr-fr/fundamentals/guide/enterprise-agentic-architecture#mod%C3%A8le-zen-data-gardener): Pour le toilettage proactif et la normalisation programmée des données, déclenchés par des événements internes ou à intervalles réguliers

### 2.3 Modèles d'agents ambiants

Nous avons commencé par les agents qui répondent de façon interactive dans un canal de conversation, puis nous avons progressé vers les agents qui réagissent à des événements spécifiques. En dépassant le modèle des agents proactifs piloté par l'événement, les agents ambiants représentent un changement de paradigme, passant de l'interaction directe à une assistance proactive en arrière-plan. Ce sont des agents headless qui observent l'environnement numérique en arrière-plan. Ils agissent comme les « yeux et les oreilles » du système, percevant le contexte à partir de l'activité des utilisateurs ou des flux de données, puis coordonnant avec d'autres agents ou humains pour réaliser des tâches, exposer des connaissances ou fournir des conseils.

#### 2.3.a Agent ambiant : Modèle d'observateur de flux en arrière-plan

**Problème**

Les activités commerciales de votre organisation génèrent des flux continus d'informations importantes (appels, réunions, chats, données de capteurs, etc.), mais ces données disparaissent en temps réel sans capture ni analyse. Lorsque les humains documentent manuellement ces interactions, les connaissances critiques sont perdues et le moment d'intervenir en temps opportun est passé. Les organisations manquent la majorité de l'intelligence actionnable **nécessaire en temps réel** et enfouie dans des flux éphémères, ce qui entraîne des écarts, des opportunités d'accompagnement perdues et des décisions prises sans contexte complet.

**Contexte**

- Vos activités professionnelles génèrent des flux continus à partir de diverses sources, notamment des réunions vocales et vidéo, des chats en direct, la télémétrie des capteurs, l'activité des écrans et des données transactionnelles.
- Vous avez besoin de connaissances en temps réel ou en temps quasi réel (en quelques secondes ou minutes, et non en heures ou en jours) pour répondre efficacement à ces flux et agir en conséquence.
- Les processus manuels de documentation échouent, caractérisés par de faibles taux de conformité et d'actualisation, une charge cognitive élevée pour les employés et une saisie incomplète des informations essentielles.
- Vous avez besoin d'une compréhension multimodale, combinant les données audio, vidéo, partage d'écran, chat et d'autres métadonnées pour créer un contexte complet et précis des interactions et des événements.
- Vous avez besoin d'une analyse immédiate pour l'accompagnement en temps réel et les alertes, et d'une analyse historique pour les résumés post-interaction et l'identification des tendances à long terme.
- Le contexte temporel (mémoire épisodique) est crucial pour votre analyse, notamment pour comprendre la séquence, le calendrier, les transitions et les modèles à travers diverses périodes dans vos flux de données.

**Composants clés**

- **Source du flux**
  - Voix et vidéo : Outils de vidéoconférence (tels que Slack Huddle, Zoom, Google Meet et Microsoft Teams) et systèmes téléphoniques
  - Outils de collaboration : Slack, Teams et autres
- **Connecteurs de capture de flux**
  - Native SDK : Kit de développement fourni par le fournisseur qui aide à récupérer des transcriptions ou des messages prenant en charge des segments de flux en temps réel ou des transcriptions
- **(Facultatif) Couche de traitement du flux**
  - Pour des flux audio, si les transcriptions ne sont pas disponibles en temps réel, une capacité de parole en texte qui traduit l'audio en texte. Vous pouvez également utiliser un fournisseur géré tel que Amazon Transcribe.
  - Pour d'autres flux de données, en option, un moteur de traitement de flux tel que Data 360 ou Apache Flink
- **Data 360**
  - Composants Data 360, y compris des **objets lac de données et** des objets modèle de données, qui stockent les données d'événements, transforment et élaborent des [connaissances en continu](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-eventbusconnector-data-stream.html)
  - Les **connaissances calculées, en continu et en temps réel** fournissent aux agents des données immédiates et pertinentes sur les clients, leur activité et les connaissances critiques. Cela permet de résoudre les problèmes de façon préventive, en atténuant l'escalade. Cette connaissance de la situation en temps réel permet aux agents d'offrir des interventions en temps opportun et un support personnalisé aux employés, optimisant ainsi la satisfaction client et le débit opérationnel.
  - Composants Data 360, y compris les **DLOs et DMOs,** qui stockent les données clients, transforment et élaborent des connaissances en temps réel
  - Les récupérateurs **Data 360 vector store et RAG** offrent à l ' agent une vue unifiée de toutes les données d ' entreprise pertinentes et des articles Knowledge non structurés, ce qui garantit l ' exactitude et le contexte des réponses.
- **Agentforce Agents.** Ce schéma se concentre sur un agent ambiant qui observe un flux de données continu, par exemple une transcription d'appel live ou un fil vidéo. Il agit comme un auditeur en temps réel, interprétant les données non structurées au fur et à mesure. Par exemple, un agent qui écoute un appel en direct peut invoquer un agent de Découverte des données pour enrichir l'enregistrement d'une piste en fonction du nouveau contexte partagé dans la conversation. Voici un exemple d’un tel agent sans tête :
  - **Agent de commentaires.** Le comportement et l'objet de l'agent sont définis par les composants ci-dessous.
    - **Rubriques et instructions :** Définit la mission principale de l'agent qui consiste à analyser les flux conversationnels et à extraire des commentaires structurés et des métriques de performance. Cela inclut des instructions pour surveiller le sentiment des clients, identifier les mentions de produits clés ou de concurrents, et évaluer si l'agent humain respecte les meilleures pratiques de l'entreprise ou un livre de bord de vente.
    - **Actions :** Actions de transformation de données conversationnelles non structurées en intelligence commerciale actionnable. Ces actions permettent à l'agent de créer un enregistrement « Résumé des commentaires », de consigner les demandes de fonctionnalité produit, de marquer les appels avec un sentiment négatif pour l'examen du responsable et de mettre à jour un tableau de bord pour suivre les performances globales de l'agent par rapport aux métriques clés.
    - **Garde-fous :** Les garde-fous agissent comme un ensemble de règles configurables et de contrôles d'exécution qui limitent le comportement de l'agent. Agit en tant que couche de sécurité qui peut intercepter les invites, valider les actions proposées par l'agent et filtrer sa réponse finale pour empêcher les contenus préjudiciables, appliquer des règles métiers et s'assurer que l'agent opère dans le périmètre qui lui a été attribué.
    - **Modèles d'invite :** Instructions LLM structurées et basées sur un modèle qui peuvent recevoir une entrée et fournir une sortie générée par LLM
- **Cibles d'ambiance :**
  - Notifier les utilisateurs à la surface où ils se trouvent, par exemple dans un appel vidéo ou une application de bureau

**Interactions**

1. Lorsqu'un flux est activé (par exemple lorsqu'un utilisateur rejoint l'appel vidéo), l'agent s'attache en tant qu'observateur.
2. L'agent commence à recevoir les données du flux, détecte les intentions par incréments, prend des décisions et appelle des actions.
3. L'agent contextualise en fonction de l'intention et récupère des données supplémentaires (structurées ou non structurées).
4. L'agent fournit des réponses en temps réel juste à temps sans invite de l'utilisateur : il peut détecter une objection dans un appel commercial et fournir des informations importantes pour traiter l'objection.
5. Les agents peuvent compiler un résumé consolidé et des actions, et les partager avec d'autres agents et utilisateurs.

**Compromis**

<table>
  <thead>
    <tr>
      <th>Aspect</th>
      <th>Gain</th>
      <th>Coût</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Taille de la fenêtre</td>
      <td>Fenêtre réduite : latence réduite, accompagnement plus rapide</td>
      <td>A également moins de contexte, moins de précision</td>
    </tr>
    <tr>
      <td>Mode de traitement</td>
      <td>Le temps réel offre une opportunité immédiate pour un assistant.</td>
      <td>Intensif en ressources</td>
    </tr>
    <tr>
      <td>Résolution du flux</td>
      <td>Un son et une vidéo de haute qualité peuvent avoir une meilleure précision, mais augmenter la latence.</td>
      <td>Plus de stockage et de calcul</td>
    </tr>
    <tr>
      <td>Période de conservation</td>
      <td>De grandes quantités de données peuvent être utilisées pour la formation et la conformité.</td>
      <td>Coûts de stockage plus élevés, pouvant entraîner du bruit</td>
    </tr>
    <tr>
      <td>Multimodal</td>
      <td>Contexte enrichi, compréhension globale</td>
      <td>Complexité de la synchronisation</td>
    </tr>
    <tr>
      <td>Ambiance</td>
      <td>Peut fournir un support cohérent à l'utilisateur humain</td>
      <td>Respect de la vie privée et application des politiques</td>
    </tr>
  </tbody>
</table>

**Modèles associés**

[Modèle Listener/Feed](https://staging.architect.salesforce.com/docs/architect/fr-fr/fundamentals/guide/enterprise-agentic-architecture#mod%C3%A8le-listenerfeed): Peut être combiné au modèle Listener pour traiter les flux en temps réel de données de conversation et d'interaction des utilisateurs, et exposer le contexte et les connaissances pertinents

[Modèle Interrogateur](https://staging.architect.salesforce.com/docs/architect/fr-fr/fundamentals/guide/enterprise-agentic-architecture#mod%C3%A8le-dinterrogateur): Peut être utilisé avec ce modèle pour assembler le contexte de plusieurs sources dans le flux et répondre à des questions

#### 2.3.b Agent ambiant : Modèle d'interception des activités des utilisateurs

**Problème**

Vos employés effectuent des centaines d'activités critiques par jour dans les e-mails, le calendrier, les appels et les applications. Pourtant, ces activités restent invisibles pour les systèmes de l'organisation jusqu'à ce qu'elles soient consignées manuellement, ce qui se produit rarement. Cet aveuglement des activités signifie que les données CRM sont incomplètes, que les modèles IA ne contiennent pas les signaux nécessaires pour les recommandations intelligentes et que les responsables n'ont aucune visibilité en temps réel sur l'engagement des clients. La consignation manuelle des activités crée une taxe sur la productivité tout en manquant la majeure partie du travail réel.

**Contexte**

De la même façon que l'observateur de flux, cet observateur de données et de contenus fournit des tâches actionnables ou exécute des actions au nom de l'utilisateur.

**Composants clés**

- **Couche de données**
  - **Données CRM**: Données clients disponibles dans CRM qui fournissent le contexte à l'agent (par exemple, lorsque l'utilisateur est dans une page Opportunité, l'agent peut récupérer des informations sur l'opportunité et le compte associé dans CRM).
  - Composants Data 360, y compris des **objets lac de données et** des objets modèle de données, qui stockent les données clients pertinentes ingérées à partir de différentes sources
  - Les **connaissances calculées, en continu et en temps réel** fournissent aux agents des données immédiates et pertinentes sur les clients, leur activité et les connaissances critiques. Cela permet de résoudre les problèmes de façon préventive, en atténuant l'escalade.
  - Les récupérateurs **Data 360 vector store et RAG** offrent à l'agent une vue unifiée de toutes les données d'entreprise pertinentes et des connaissances non structurées.
- **Agentforce Agent&nbsp;:** Ce schéma se concentre sur un agent ambiant qui observe les actions d'un utilisateur directement dans l'interface utilisateur. Il agit comme un assistant en temps réel, comprenant le contexte du workflow de l'utilisateur pour fournir des conseils. Par exemple, un agent peut surveiller un agent de service qui remplit un enregistrement de requête et exposer proactivement un article Knowledge pertinent. Voici un exemple d'un tel agent sans interface utilisateur&nbsp;:
  - **Agent de commentaires.** Le comportement et l'objet de l'agent sont définis par les composants ci-dessous.
    - **Sujets et instructions :** Définit la mission de l'agent de surveiller les actions d'un utilisateur dans l'interface utilisateur et de fournir une assistance contextuelle. Cela inclut son objectif (par exemple, « Guider un agent de service à travers le processus de résolution des requêtes ») et les événements spécifiques de l'interface utilisateur ou les modèles de saisie de données qu'il devrait surveiller pour offrir proactivement de l'aide.
    - **Actions :** Actions, élaborées en utilisant Apex ou Flow, pour exposer des informations pertinentes et les meilleures actions suivantes directement dans le workflow de l'utilisateur. Ces actions permettent à l'agent d'aller chercher et d'afficher un article Knowledge pertinent, de suggérer une étape suivante valide dans un processus ou de marquer un champ de saisie de données susceptible d'enfreindre une règle métier, le tout en réponse à l'activité en temps réel de l'utilisateur.
    - **Garde-fous :** Les garde-fous agissent comme un ensemble de règles configurables et de contrôles d'exécution qui limitent le comportement de l'agent. Agit en tant que couche de sécurité qui peut intercepter les invites, valider les actions proposées par l'agent et filtrer sa réponse finale pour empêcher les contenus préjudiciables, appliquer des règles métiers et s'assurer que l'agent opère dans le périmètre qui lui a été attribué.
    - **Modèles d'invite :** Modèles réutilisables remplis dynamiquement avec des données CRM en direct via des champs de fusion ou des données sémantiques de Data 360 RAG Retrievers. Ces modèles permettent aux agents de générer des contenus contextuels et sur la marque pendant que la couche Trust Einstein masque en toute sécurité les informations confidentielles avant l'envoi des instructions au grand livre.
- **Cibles d'ambiance**
  - Notifier les utilisateurs à la surface où se trouvent l'agent et l'utilisateur, par exemple dans une page Web ou une page d'administrateur

**Interactions**

1. Lorsqu'un utilisateur visite une page ou une application, l'agent s'attache en tant qu'observateur.
2. L'agent commence à inspecter les données et les actions, détecte progressivement les intentions, prend des décisions et appelle des actions.
3. L'agent contextualise en fonction de l'intention et récupère des données supplémentaires (structurées ou non structurées).
4. L'agent fournit des réponses en temps réel juste à temps, sans invite de l'utilisateur, et peut suggérer les meilleures actions suivantes ou proposer de les exécuter au nom de l'utilisateur.
5. Les agents peuvent le partager de façon transparente avec d'autres agents et utilisateurs.

**Compromis**

<table>
  <thead>
    <tr>
      <th>Aspect</th>
      <th>Gain</th>
      <th>Coût</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Portée</td>
      <td>Large ensemble de couvertures d'activité, l'agent peut partager le contexte dans différentes fenêtres modales (e-mail, calendriers, pages d'application)</td>
      <td>Coût de calcul</td>
    </tr>
    <tr>
      <td>Automatisation intelligente</td>
      <td>Peut être un module et s'étendre à l'IA totalement autonome et peut éliminer les humains hors de la boucle où la politique est claire</td>
      <td>Plus d'évaluation des agents. Risque de faux positifs ou d'erreurs, peut passer inaperçu dans un délai raisonnable</td>
    </tr>
    <tr>
      <td>Complexité de l'interception</td>
      <td>Peut bénéficier d'analyses en temps réel. Par exemple, peut détecter une fraude ou une menace et arrêter les transactions</td>
      <td>Besoin d'une synchronisation des workflows d'agents et d'humains</td>
    </tr>
    <tr>
      <td>Profondeur du contexte</td>
      <td>Un contexte plus profond conduit à des décisions intelligentes</td>
      <td>Nécessité d'un contexte complet</td>
    </tr>
    <tr>
      <td>Autonomie des agents</td>
      <td>Les agents headless travaillent en arrière-plan sans l'invite de l'utilisateur, ce qui réduit les frictions</td>
      <td>Moins de transparence dans la prise de décision des agents, plus de pistes d'audit</td>
    </tr>
    <tr>
      <td>Multi-agents</td>
      <td>Les agents headless peuvent travailler ensemble pour former des agents spécialisés</td>
      <td>Orchestration headless et complexité supplémentaire</td>
    </tr>
  </tbody>
</table>

**Modèles associés**

[Modèle Listener/Feed](https://staging.architect.salesforce.com/docs/architect/fr-fr/fundamentals/guide/enterprise-agentic-architecture#mod%C3%A8le-listenerfeed): Peut être combiné au modèle Listener pour déclencher des actions proactives basées sur l'activité observée

[Modèle Data Steward](https://staging.architect.salesforce.com/docs/architect/fr-fr/fundamentals/guide/enterprise-agentic-architecture#mod%C3%A8le-data-steward): L'IA d'interception des activités peut utiliser des gestionnaires de données pour garantir la qualité et la cohérence des données lors de la consignation des activités interceptées.

[Modèle de générateur](https://staging.architect.salesforce.com/docs/architect/fr-fr/fundamentals/guide/enterprise-agentic-architecture#mod%C3%A8le-de-g%C3%A9n%C3%A9rateur): Peut être utilisé pour générer automatiquement des résumés d'activité ou des tâches de suivi basés sur des activités interceptées

### 2.4 Modèles d'agents collaboratifs

Cette section détaille les modèles des agents collaboratifs, dans lesquels un ou plusieurs agents travaillent de concert avec un utilisateur humain pour atteindre un objectif commun. Les recettes suivantes visent à créer un partenariat sans faille : les agents gèrent la collecte de données complexes et l'exécution de tâches tout en tenant l'humain informé des décisions, des approbations et des orientations stratégiques.

Dans ce modèle, les agents gèrent les parties automatisables d'un workflow. Le processus devient une boucle de rétroaction dynamique.

- Un humain peut initier une tâche via un Agent conversationnel, qui déclenche un Agent proactif pour gérer les étapes back-end.
- Parallèlement, un agent ambiant peut observer ses actions pour fournir un guide en temps réel.

Ce processus crée une fusion transparente du travail humain et numérique. Ce modèle montre comment Agentforce facilite un système multi-agent avec la présence d'un humain dans la boucle pour s'attaquer à des tâches complexes qu'aucun agent — ni humain — ne pourrait gérer seul.

**Problème**

Vos processus métiers nécessitent une collaboration entre les travailleurs de différentes organisations, internes et externes, chacune ayant des tâches distinctes à réaliser impliquant des compétences et des priorités différentes. Des goulets d'étranglement des processus peuvent se produire à tout moment et n'importe où en raison de la capacité des ressources, de contraintes en compétences ou de la quantité d'informations échangées.

**Context**

- Les processus s'étendent à plusieurs équipes et nécessitent la collaboration de plusieurs membres d'équipe pour un résultat réussi.
- Les assistants d'agent aident déjà votre force de travail dans des scénarios individuels en tant qu'agents conversationnels, proactifs et ambiants.
- Les processus utilisent des agents dans les segments appropriés de vos processus métiers. Cependant, les processus nécessitent également une collaboration homme-agent. Cette collaboration peut impliquer une collaboration entre humains avec l'aide d'agents ou une collaboration homme-agent-homme.
- Les déficits de compétences sont comblés par les agents.
- Les agents aident à améliorer la collaboration en réduisant les efforts humains dans des tâches telles que le suivi et l'échange d'informations critiques pour faciliter la prise de décision.
- Les agents peuvent également collaborer et déléguer en fonction des politiques et des consignes.

**Composants clés**

- **Surface de collaboration**  
  La collaboration des agents nécessite un espace partagé où tous les participants, humains et agents, peuvent interagir. Ces surfaces de collaboration ne sont plus des environnements statiques et réservés aux humains. Au lieu de cela, ils sont des canaux dans lesquels les agents peuvent être invités à rejoindre, à contribuer et même à initier des conversations, changeant fondamentalement la nature du travail d'équipe. Par exemple, un agent peut créer et initier un essaim de requête dans Slack en invitant des experts en la matière et d'autres agents à collaborer sur la requête.
- **Agentforce Agents**  
  Ce schéma dépasse les schémas individuels des agents pour montrer comment ils convergent dans un modèle Agent collaboratif, orchestrant des processus complexes qui augmentent intelligemment les capacités humaines. Les schémas précédents — Conversationnel (2.1), Proactif (2.2) et Ambiant (2.3) — définissent les composants des agents Agentforce. Un **agent conversationnel** agit comme interface principale, travaillant aux côtés de l'humain et agit comme interface entre les humains et tous les agents impliqués dans la collaboration. Lorsqu'une tâche est trop complexe, l'agent conversationnel initie une session collaborative, réunissant les utilisateurs humains et les agents headless nécessaires pour travailler simultanément sur le problème.
  Le processus devient une boucle de rétroaction dynamique dans laquelle un humain peut initier une tâche, qui déclenche ensuite un **agent proactif** pour gérer les étapes back-end, tandis qu'un **agent ambiant** peut observer pour fournir un guide en temps réel, créant une fusion transparente de la main-d'œuvre humaine et numérique.
- **Couche de données**  
  Dans le modèle d'agent collaboratif, la couche de données joue un rôle plus dynamique que la simple fourniture d'informations. Elle devient la mémoire permanente et l'espace de travail partagé pour toute l'équipe homme-agent. Bien que chaque agent impliqué ait ses propres besoins en données spécifiques, tels que définis dans son schéma respectif, sa collaboration sur une tâche complexe repose sur une fondation de données partagée qui suit l'état de la tâche globale.

  Cet état partagé est crucial. Lorsqu'une tâche est transmise d'un agent conversationnel à un agent proactif, puis à un humain pour approbation, la couche de données doit suivre la progression, le contexte et les décisions prises à chaque étape. Cela garantit que chaque participant a une vue cohérente et à jour de l'épisode.

**Interactions**

1. Les humains initient une session collaborative avec d'autres humains et agents.
2. Le contexte, les objectifs, les tâches et les résultats sont définis.
3. L'agent enrichit le contexte en apportant des informations supplémentaires et planifie proactivement les étapes requises pour réaliser le travail, avec des propriétaires qui sont des humains ou des agents.
4. La progression est observée, le contexte est mis à jour et des actions sont exécutées.
5. Là où les agents effectuent le travail, ils fournissent des informations détaillées pour aider les parties prenantes humaines à comprendre le raisonnement, à formuler des commentaires et à autoriser les interceptions.
6. Les agents réalisent le travail en toute transparence et conformité.

**Compromis**

<table>
  <thead>
    <tr>
      <th>Aspect</th>
      <th>Gain</th>
      <th>Coût</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Surfaces de collaboration natives</td>
      <td>Les agents peuvent participer et contribuer immédiatement au flux de travail humain</td>
      <td>L'adoption par les utilisateurs nécessite une formation et une activation supplémentaires</td>
    </tr>
    <tr>
      <td>Partage de contexte bidirectionnel</td>
      <td>Les agents peuvent exposer et partager le contexte avec toutes les parties, ce qui rend les informations accessibles à tous.</td>
      <td>Les informations confidentielles asymétriques intentionnelles nécessitent des garanties supplémentaires.</td>
    </tr>
    <tr>
      <td>Collaboration</td>
      <td>Les agents permettent la collaboration en temps réel, en fournissant des commentaires immédiats et en accélérant le temps de résolution.</td>
      <td>Des résolutions plus rapides signifient un travail plus actif dans la file d'attente pour les humains pouvant entraîner une fatigue</td>
    </tr>
    <tr>
      <td>Spécialisation</td>
      <td>Les agents spécifiques au domaine offrent une assistance de grande valeur.</td>
      <td>Augmentation des besoins en contexte limité et de la spécificité du domaine. Complexité pour s'adapter aux changements</td>
    </tr>
    <tr>
      <td>Observabilité</td>
      <td>Fournir un raisonnement, des pistes d'audit et des évaluations des agents permet d'instaurer la confiance.</td>
      <td>Augmentation des coûts de télémétrie</td>
    </tr>
  </tbody>
</table>

**Modèles associés**

[Modèle d'opérateur](https://staging.architect.salesforce.com/docs/architect/fr-fr/fundamentals/guide/enterprise-agentic-architecture#mod%C3%A8le-dop%C3%A9rateur): Les agents collaboratifs agissent souvent en tant qu'opérateurs, acheminant les demandes vers les agents IA spécialisés appropriés ou les agents de service humain, et négociant l'intention.

[Modèle Orchestrateur](https://staging.architect.salesforce.com/docs/architect/fr-fr/fundamentals/guide/enterprise-agentic-architecture#mod%C3%A8le-dorchestrateur): Dans les scénarios de collaboration, un agent orchestrateur gère un essaim d'agents IA, agrégeant leurs réponses pour une expérience utilisateur transparente.

[Modèle Espace de travail (Radar O'Reilly)](https://staging.architect.salesforce.com/docs/architect/fr-fr/fundamentals/guide/enterprise-agentic-architecture#mod%C3%A8le-workspace-radar-oreilly): Les agents collaboratifs utilisent ce modèle pour gérer une interface utilisateur réactive et à fenêtre unique, mettant à jour en temps réel les contenus pertinents dans un flux de conversation.

### 2.5 Modèles d'agent autonome

Contrairement aux modèles collaboratifs qui assistent un utilisateur, les agents autonomes sont conçus pour une délégation complète. Cette section fournit les plans architecturaux pour les agents qui peuvent planifier et exécuter indépendamment des tâches complexes à plusieurs étapes pour atteindre un objectif général sans intervention humaine. L'accent est mis ici sur la création d'un système à qui confier un objectif et en qui vous pouvez avoir confiance pour le mener à bien du début à la fin.

**Problème**

Votre organisation prend conscience de la valeur à travers un ensemble de processus très complexes, chacun avec des tâches pilotées par des politiques distinctes, des livres de jeux et des compétences spécifiques requises pour l'exécution. Il s'agit souvent de programmes qui nécessitent un investissement important en temps et en ressources.

La mise en place d'un nouveau programme représente une charge importante et peut prendre des mois avant de générer de la valeur. La mise en œuvre des commentaires et des améliorations nécessite souvent du temps et des efforts supplémentaires. La complexité est principalement déterminée par la structure de votre organisation, où les applications et les processus distribués peuvent entraîner des dépendances nécessitant des humains pour gérer le programme.

**Context**

- Les agents peuvent travailler de façon indépendante du début à la fin. Les agents sont conçus et configurés de sorte que l'objectif, le plan et la stratégie soient préétablis.
- Les agents peuvent prendre toutes les décisions sans demander l'approbation humaine. Les agents reçoivent des consignes de politique et de conformité.
- Les agents peuvent accéder au contexte et aux données nécessaires et exécuter les actions nécessaires sans avoir besoin d'êtres humains.
- Les humains sont notifiés, mais ne sont pas "dans la boucle".

**Composants clés**

- **Couche de définition d'objectif et de stratégie**
  - **Livres de processus&nbsp;:** Descriptions détaillées de l'exécution autonome avec des règles déterministes que les agents doivent suivre
  - **Critères de décision autonomes&nbsp;:** Des règles qui permettent aux agents de prendre des décisions sans demander l'approbation d'un être humain
  - **Règles de repli&nbsp;:** Actions prédéfinies pour gérer les scénarios par défaut ou d'exception lorsque le processus principal d'un agent échoue
  - **Portées :** Des limites clairement définies indiquant ce que les agents peuvent et ne peuvent pas faire, y compris la manière de gérer les situations hors du champ d'application.
  - **Critères de réussite et définition d'achèvement :** Métriques et conditions qui déterminent quand la tâche d'un agent est terminée avec succès
- **Agentforce Agents**
  - **Agent orchestrateur ou agent chorégraphe&nbsp;:** L'agent principal, qui assume la responsabilité de l'objectif, des motifs et des plans d'exécution.
    - **Rubriques et instructions**: Lorsqu'un objectif est défini, l'orchestre ou l'agent chorégraphe prend la tête de la répartition de cet objectif global en tâches ou sous-tâches plus petites et gérables. Il élabore un plan complet, décrivant la séquence des tâches et identifie les agents ou les outils spécifiques requis pour chaque étape. Enfin, l'agent orchestrateur assure l'exécution transparente du plan, en suivant la progression, en gérant les dépendances et en effectuant les ajustements nécessaires pour atteindre l'objectif de manière efficace et efficiente. Dans le cas d'un agent chorégraphe, il transmet le contexte et l'état aux agents en aval pour mener le travail à terme.
    - **Actions :** Les actions font appel à des outils pour exécuter une fonction, récupérer des données ou déléguer à d'autres agents sans interface, ce qui permet d'élargir la gamme de capacités et de gérer des workflows plus complexes.
    - **Garde-fous :** Les garde-fous agissent comme un ensemble de règles configurables et de contrôles d'exécution qui limitent le comportement de l'agent. Agit en tant que couche de sécurité qui peut intercepter les invites, valider les actions proposées par l'agent et filtrer sa réponse finale pour empêcher les contenus préjudiciables, appliquer des règles métiers et s'assurer que l'agent opère dans le périmètre qui lui a été attribué.
- **Couche de données**
  - **Données CRM :** Données clients disponibles dans CRM qui fournissent un contexte à un ou plusieurs agents
  - Composants Data 360, y compris des **objets lac de données et** des objets modèle de données, qui stockent les données clients pertinentes ingérées à partir de différentes sources
  - Les **connaissances calculées, en continu et en temps réel** fournissent aux agents des données immédiates et pertinentes sur les clients, leur activité et les connaissances critiques. Cela permet de résoudre les problèmes de façon préventive (par exemple gérer les rebonds d'e-mails), en atténuant l'escalade.
  - Les récupérateurs **Data 360 vector store et RAG** offrent à l'agent une vue unifiée de toutes les données d'entreprise pertinentes et des connaissances non structurées.
  - **Données de messages ou de conversations** du canal Slack, telles que l'historique des requêtes et l'historique conversationnel des agents, qui fournissent le contexte de la conversation
- **Suivi et contrôle**
  - **Suivi de la progression des objectifs de l'agent :** Suit la progression des sessions des agents autonomes pour mesurer les résultats et garantir l'alignement avec les objectifs
  - **Agent operations monitoring:** → Surveillance des opérations des agents : Suit le statut en temps réel des agents autonomes pour l'intervention et le dépannage, garantissant un fonctionnement sans heurt
  - **Suivi de la gouvernance des agents :** Suit les journaux de traçage et d'audit pour s'assurer que les agents autonomes respectent les buts, objectifs et consignes éthiques prédéfinis

**Interactions**

1. La tâche est définie avec des résultats clairs.
2. La tâche est initiée par l'une des méthodes suivantes :
   - Un agent est chargé.
   - Un agent choisit proactivement la tâche en fonction de ses qualifications.
   - Un agent effectue le travail en arrière-plan.
3. L'agent établit clairement les attentes et informe les humains en détaillant l'objectif, le plan et la stratégie. Le plan détaille les processus pas à pas, les agents utilisés, les données utilisées, l'étendue, le plan d'évaluation des agents et les points de contrôle permettant aux humains de suivre les progrès, les opérations et la gouvernance.
4. L'agent commence l'exécution. À chaque jalon, il met à jour l'état et la progression. Les humains ont la capacité de fournir des commentaires ou d'intercepter les agents si nécessaire.
5. L'agent termine le travail. Le résultat et les résultats sont disponibles dans le tableau de bord de surveillance.

**Compromis**

<table>
  <thead>
    <tr>
      <th>Aspect</th>
      <th>Gain</th>
      <th>Coût</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Vitesse</td>
      <td>Les agents exécutent les tâches en heures, en jours, plutôt qu'en semaines, voire en mois</td>
      <td>Nécessite l'activation du fonctionnement autonome de l'agent</td>
    </tr>
    <tr>
      <td>Autonomie</td>
      <td>Les agents réalisent une exécution complète sans intervention humaine</td>
      <td>L'intervention est limitée et coûteuse lors de l'exécution</td>
    </tr>
    <tr>
      <td>Évolutivité</td>
      <td>Les agents évoluent aisément</td>
      <td>Des limites tarifaires doivent être établies pour empêcher le verrouillage des ressources.</td>
    </tr>
    <tr>
      <td>Cohérence</td>
      <td>Les agents respectent les politiques via des garde-fous</td>
      <td>Le traitement des nouveaux scénarios nécessite une inspection pour garantir le résultat correct.</td>
    </tr>
    <tr>
      <td>Coût</td>
      <td>Les agents évitent l'humain dans la boucle</td>
      <td>Le processus est coûteux à élaborer</td>
    </tr>
    <tr>
      <td>Ressources humaines</td>
      <td>Les agents libèrent des ressources critiques et expertes</td>
      <td>Les experts n'ont pas de visibilité expérientielle par la pratique, ce qui réduit la capacité à identifier les améliorations des processus</td>
    </tr>
    <tr>
      <td>Contrôle qualité</td>
      <td>Peut surveiller et réviser</td>
      <td>Les coûts de correction sont élevés si les erreurs des agents ne sont pas détectées immédiatement</td>
    </tr>
    <tr>
      <td>Précision</td>
      <td>Les agents peuvent utiliser le contexte et les politiques pour prendre la bonne décision.</td>
      <td>Le contexte et les données doivent être organisés et conservés afin d'éliminer toute ambiguïté ou vétusté.</td>
    </tr>
  </tbody>
</table>

**Modèles associés**

[Modèle Chef de projet](https://staging.architect.salesforce.com/docs/architect/fr-fr/fundamentals/guide/enterprise-agentic-architecture#mod%C3%A8le-de-gestionnaire-de-projet): Les agents autonomes incarnent souvent ce schéma, supervisant des processus à long terme et à plusieurs étapes, du lancement à la réalisation, avec une intervention humaine minimale.

[Modèle Configurer](https://staging.architect.salesforce.com/docs/architect/fr-fr/fundamentals/guide/enterprise-agentic-architecture#mod%C3%A8le-configureur): Les agents autonomes peuvent utiliser ce modèle pour générer et valider automatiquement des configurations basées sur des exigences en langage naturel ou des politiques prédéfinies, afin de garantir la conformité et la précision sans supervision manuelle.

[Modèle Zen Data Gardener](https://staging.architect.salesforce.com/docs/architect/fr-fr/fundamentals/guide/enterprise-agentic-architecture#mod%C3%A8le-zen-data-gardener): Ce modèle peut être utilisé par des agents autonomes pour le toilettage et la normalisation planifiés et en arrière-plan des données, ce qui garantit la qualité et la cohérence des données au fil du temps afin d'aider les agents à prendre des décisions précises.

## Chapitre 3 : Cas d’utilisation courants de l’IA agentique

Nous allons maintenant donner vie à la taxonomie des agents et aux schémas des agents en explorant comment ils sont implémentés sur Salesforce Platform. Pour ceux qui ne connaissent pas les principaux composants d'Agentforce, l'[appendice](#annexe) fournit une mise à jour utile sur les principales technologies mentionnées dans ce chapitre et dans le suivant.

Cette section reprend la taxonomie des agents et illustre chacun d'eux avec un cas d'utilisation commun pour montrer comment ils sont utilisés dans des applications réelles.

### 3.1 Cas d'utilisation de l'agent conversationnel : Statut instantané de la commande

Une cliente, Jane, visite le site Web d'une entreprise pour vérifier le statut de sa récente commande.

- **Interaction :** Jane ouvre la fenêtre de chat (le client de chat Agentforce).
- **Action de l'agent :** L'agent conversationnel la salue et lui demande comment il peut l'aider. Jane demande : "Où est ma dernière commande ?"
- **Processus :**
  1. L'agent, bénéficiant des informations clients de Jane issues de Salesforce, identifie sa dernière commande.
  2. Il interroge le système d'expédition (via un connecteur MuleSoft) pour obtenir les toutes dernières informations de suivi et fournit à Jane une mise à jour en temps réel et un lien de suivi.
  3. Il consulte ensuite la politique et passe automatiquement à l'expédition accélérée.
  4. Lorsque Jane pose une question complexe que l'agent ne peut pas traiter, cela escalade de façon transparente le chat vers un agent de service humain, fournissant la transcription complète du contexte.

**Recette**

Modèles utilisés : [Schéma IA conversationnelle](#21-modèles-dagent-conversationnel), [Intégration de données transactionnelles aux agents](#42-modèles-dintégration-de-données)

**Conception**

<ol>
  <li>
    Configurez un agent conversationnel.
    <table style="border:none">
      <tbody>
        <tr>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Configurez le Chat avancé</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créer un agent de service</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Définir la rubrique Commandes de support</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créer l'action "Obtenir une commande"</td>
        </tr>
        <tr>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">↓</td>
        </tr>
        <tr>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Ajouter un flux Omni-Channel d'escalade sortante</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">←</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créer une rubrique Escalade</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">←</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Ajouter des actions à des rubriques</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">←</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créer une action Obtenir le statut</td>
        </tr>
        <tr>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">↓</td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
        </tr>
        <tr>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Publier l'agent</td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
        </tr>
      </tbody>
    </table>
  </li>
  <li>
    <a href="https://help.salesforce.com/s/articleView?id=service.miaw_setup_stages.htm&type=5">Configurez Chat avancé</a> comme point d'entrée de chat de Jane pour qu'elle ouvre la fenêtre Agentforce sur la page Web.
  </li>
  <li>
    Activez Agentforce et <a href="https://help.salesforce.com/s/articleView?id=ai.service_agent_setup.htm&language=en_US&type=5">créez un agent</a> de service dans Agentforce Builder pour gérer les conversations et déclencher des actions personnalisées.
  </li>
  <li>
    Définissez une <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_topics.htm&type=5">rubrique</a> Commandes de support avec une description et des <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_instructions.htm&type=5">instructions</a> pour que l'agent reconnaisse naturellement « Où est ma dernière commande ? ».
    <ol>
      <li>
        <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_custom.htm&type=5">Créez des actions d'agent personnalisées</a> :
        <ol>
          <li>Action Obtenir la dernière commande de contact pour récupérer la commande la plus récente de Jane</li>
          <li>L'action Obtenir le statut d'expédition par ID de commande <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions.htm&type=5">action</a> pour récupérer les informations de suivi via MuleSoft.</li>
          <li>Vous pouvez également orchestrer les deux actions dans Flux (récupérer la dernière commande et appeler MuleSoft) en <a href="https://help.salesforce.com/s/articleView?id=platform.enhanced_external_services_example_create_flow.htm&type=5">utilisant des actions</a> de service externes.</li>
          <li>Ajoutez les deux actions à l'agent de service dans le <a href="https://help.salesforce.com/s/articleView?id=ai.agent_builder_explore.htm&type=5">générateur</a>, liez-les à la rubrique Commandes et suivi, puis publiez.</li>
        </ol>
      </li>
    </ol>
  </li>
  <li>
    Définissez une rubrique Escalade avec une description à escalader pour un agent de service.
    <ul>
      <li>Créez et activez un flux Omni-Channel sortant.</li>
      <li>Ajoutez-le à l'onglet Connexions du générateur pour l'escalade avec un message d'escalade.</li>
    </ul>
  </li>
  <li>
    Configurez Omni-Channel.
    <table style="border:none">
      <tbody>
        <tr>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Configurez Omni-Channel</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Définir des règles d'escalade dans des instructions</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Définissez les priorités et la capacité.</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Tester et valider</td>
        </tr>
      </tbody>
    </table>
  </li>
  <li>
    Activez l'escalade transparente vers les agents de services sociaux lorsque l'agent IA ne peut pas résoudre la requête. Configurez l'acheminement Omni-Channel pour attribuer des chats aux agents de service et <a href="https://help.salesforce.com/s/articleView?id=service.live_agent_transfer_chat_about.htm&type=5">transférer la transcription complète</a> pour le contexte.
  </li>
  <li>
    Intégrez une logique d'escalade dans les instructions Agentforce et une action d'escalade pour indiquer à l'agent quand transférer des requêtes complexes. Gérez les <a href="https://help.salesforce.com/s/articleView?id=service.console_lex_service_setup_omnichannel.htm&type=5">priorités et la capacité</a> d'acheminement par l'intermédiaire de <a href="https://help.salesforce.com/s/articleView?id=service.omnichannel_set_up_supervisors.htm&type=5">Omni Supervisor</a>.
  </li>
  <li>
    <a href="https://help.salesforce.com/s/articleView?id=ai.agent_testing_center.htm&type=5">Testez</a> l'expérience complète : Jane ouvre le chat et l'agent l'accueille, identifie sa commande, récupère les données d'expédition et escalade de façon transparente lorsqu'une intervention humaine est requise (consultez également <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_setup_enhanced_event_logs.htm&type=5">Activation des journaux d'événements</a> avancés).
  </li>
  <li>
    Configurez l'intégration de données.
    <table style="border:none">
      <tbody>
        <tr>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Cartographiez les données de contexte</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créez des identifiants d'API MuleSoft.</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Enregistrer le service externe MuleSoft</td>
        </tr>
      </tbody>
    </table>
  </li>
  <li>
    Ancrez l'agent avec le contexte Salesforce de Jane en <a href="https://help.salesforce.com/s/articleView?id=ai.service_agent_context_variables.htm&type=5">mappant ses enregistrements</a> de contact et de commande via un chat authentifié ou des formulaires préalables au chat.
  </li>
  <li>
    Connectez Salesforce en toute sécurité à l'API d'expédition MuleSoft en utilisant des <a href="https://help.salesforce.com/s/articleView?id=platform.external_services_define_named_credential.htm&type=5">identifiants externes et</a> des identifiants nommés pour l'authentification.
  </li>
  <li>
    Si MuleSoft expose une spécification OpenAPI, <a href="https://help.salesforce.com/s/articleView?id=platform.external_services_register.htm&type=5">enregistrez-la en tant que service externe</a> afin que Flow et l'agent puissent l'appeler par déclaration.
  </li>
  <li>
    Configurez l'intégration de données non structurées.
    <ol>
      <li>
        <a href="https://help.salesforce.com/s/articleView?id=ai.data_library_setup.htm&type=5">Créez une bibliothèque</a> de données dans Configuration. Nommez-le « Politique de commande et d'expédition ».
      </li>
      <li>
        Ajoutez les fichiers PDF des documents de politique qui contiennent les exceptions de la politique d'expédition.
      </li>
      <li>
        En arrière-plan, les documents sont automatiquement segmentés, indexés et prêts à l'emploi.
      </li>
    </ol>
  </li>
</ol>

**Flux de processus d'exécution d'agent**

Une fois l'agent configuré et déployé, la séquence d'étapes ci-dessous est exécutée à l'exécution.

1. **Lancement du chat :** Jane ouvre le chat Agentforce (service incorporé). Le contexte de la session et du contact est chargé une fois Jane connectée.
2. **Accueil et intention :** L'agent salue Jane. Jane demande le statut d'une commande, et la détection d'intention mappe « dernière commande » avec la rubrique Commandes et suivi.
3. **Recherche CRM :** L'agent déclenche l'action Obtenir la dernière commande et interroge Salesforce (résumé de commande/commandes) pour l'enregistrement le plus récent de Jane.
4. **Requête d'expédition :** L'agent appelle l'API MuleSoft via un identifiant nommé, et <inlinecode>/shipping/status/{orderId}</inlinecode> renvoie un statut en temps réel et une URL de suivi.
5. **Composition de la réponse :** Agentforce fusionne les résultats et compose une réponse: Votre commande \[OrderID] a été expédiée via \[Transporteur] et arrivera demain — \[Suivez ici].

6. **Plan de secours :** En l'absence de correspondance ou d'échec d'API, l'agent s'excuse et propose de réessayer de corriger les problèmes de données.
7. **Escalade&nbsp;:** Les requêtes complexes ou émotionnelles sont automatiquement transférées à un humain via Omni-Channel, ce qui transmet le chat complet et le contexte.
8. **Consignation&nbsp;:** Toutes les intentions, actions et résultats sont stockés dans des journaux des interactions. La latence de l'API est surveillée dans Anypoint Monitoring.
9. **Amélioration continue&nbsp;:** Les escalades alimentent le réentraînement Agentforce ; les flux communs sont affinés dans la version suivante.

### 3.2 Cas d'utilisation proactif de l'agent : Abandon de panier d'achat de grande valeur

Un client de grande valeur, John, a ajouté pour plus de 1 000 $ de produits à son panier d'achat en ligne, mais ne termine pas l'achat dans les 60 minutes.

- **Déclencheur&nbsp;:** Un événement Salesforce Platform, Cart_Abandoned__e, est déclenché depuis le système d'e-commerce, contenant l'ID de contact de John et la valeur du panier d'achat.
- **Action de l'agent&nbsp;:** Un agent proactif, abonné à cet événement, entre immédiatement en action.
- **Processus&nbsp;:**
  1. L'agent vérifie l'enregistrement de John dans Salesforce et constate qu'il est un client VIP.
  2. Il crée une tâche prioritaire pour le responsable de compte de John, Sarah, avec tous les détails du panier d'achat abandonné.
  3. Il envoie une notification à Sarah via Slack, l'incitant à faire un suivi.
  4. Simultanément, il inscrit John à un parcours Marketing Cloud ciblé qui envoie un e-mail de rappel avec un code de remise de 10 % à durée limitée pour l'encourager à finaliser l'achat.

**Recette**

Cette recette détaille la mise en œuvre d’un agent IA proactif sur Salesforce Platform pour remédier aux abandons de paniers d’achat importants par les clients VIP. La solution exploite Salesforce Platform Events, Data 360 pour la récupération Knowledge et Agentforce pour orchestrer des actions de suivi opportunes et intelligentes, transformant ainsi les données passives en engagement actif de l'entreprise.

**Temps de conception**

<ol>
  <li>
    Configurez un événement d'abandon de panier qui se déclenche lorsque John, un client VIP, laisse son panier d'achat abandonné.
    <table style="border:none">
      <tbody>
        <tr>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créez un champ personnalisé dans l'objet Contact.</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Définir un nouvel événement de plate-forme</td>
        </tr>
      </tbody>
    </table>
    <ol>
      <li>Créez un événement de plate-forme <inlinecode>Cart_Abandoned__e</inlinecode> avec les <a href="https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_define_ui.htm">champs</a> ID de contact, Valeur du panier d'achat, Date/heure de dernière mise à jour du panier d'achat et Détails du panier d'achat.</li>
      <li>Configurez l'événement d'abandon : En utilisant Commerce Cloud, <a href="https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-notifications-platform-event.html">créez un événement</a> de plate-forme pour les notifications d'événement Checkout. L'abandon est détecté lorsque l'état de la session de panier Checkout est dans un état intermédiaire et que la session expire après un seuil. Alternativement, si votre e-commerce est un système externe, publiez l'événement dans Salesforce en utilisant l'<a href="https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_publish.htm">une des méthodes</a> suivantes : Flux, Apex, API Salesforce, ou API Pub/Sub.</li>
      <li>Dans l'objet Contact, créez un champ, <inlinecode>Customer_Tier__c</inlinecode>, avec les valeurs de liste de sélection <inlinecode>Standard</inlinecode>, <inlinecode>Premium</inlinecode> et <inlinecode>VIP</inlinecode>.</li>
    </ol>
  </li>
  <li>
    Configurer l'ingestion de données non structurées dans Data 360 : ajoutez à <a href="https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-awss3-connector.html">Data 360 via Amazon S3</a> un document de politique de remise provenant d'un référentiel de documents.
    <table style="border:none">
      <tbody>
        <tr>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créer des identifiants AWS S3</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créez un flux de données S3.</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Configurer et déployer un flux</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créer index de recherche</td>
        </tr>
        <tr>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">↓</td>
        </tr>
        <tr>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Testez la fonction de récupération</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">←</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Configurer et déployer l'index</td>
        </tr>
      </tbody>
    </table>
    <ol>
      <li>Créer des identifiants externes pour accéder à S3 : créez une nouvelle série de clés et de secrets d'accès pour un utilisateur IAM ou IAM Amazon Resource Name (ARN) pour un fournisseur d'identité.</li>
      <li>Créer un flux de données S3 : Sous l'onglet Flux de données, créez le flux de données Flux de documents de politique, sélectionnez la source S3, choisissez le type de fichier PDF, définissez la fréquence d'actualisation, mappez les champs de métadonnées (nom et taille du fichier), puis déployez.</li>
      <li>Une fois le flux de données terminé, créez un index de recherche : Utilisez l'extraction de passage pour la segmentation, le <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_reference.htm&type=5">modèle d'incorporation E5-large-v2</a> et le type de recherche hybride, puis déployez l'index.</li>
      <li>Testez la fonction de récupération créée.</li>
    </ol>
  </li>
  <li>
    Configurez l'agent de récupération du panier d'achat VIP.
    <table style="border:none">
      <tbody>
        <tr>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créer un agent à partir d'un modèle</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Ajoutez la rubrique Récupérer le panier d'achat VIP</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Ajoutez des instructions de rubrique</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créez une alerte Slack</td>
        </tr>
        <tr>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">↓</td>
        </tr>
        <tr>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Ajouter des actions à la rubrique</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">←</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créez une action d'inscription au parcours</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">←</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Action Créer une offre de remise</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">←</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créez une tâche de récupération de panier d'achat</td>
        </tr>
      </tbody>
    </table>
    <ol>
      <li>Créez un agent à partir du <a href="https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&type=5">modèle Agentforce Employee Agent</a>.</li>
      <li>Ajoutez une nouvelle rubrique, Récupérer le panier d'achat VIP, avec la description que cet agent gère les abandons de paniers d'achat de grande valeur pour les clients VIP.</li>
      <li>Ajoutez des instructions de rubrique pour valider le statut VIP, qualifier le panier d'achat, notifier le responsable de compte dans Slack, recommander une offre de remise et inscrire le client au parcours d'e-mail de récupération du panier d'achat.</li>
      <li>Créez des actions et une tâche.
        <ul>
          <li>Action Alerter le responsable de compte : Envoie une notification Slack proactive</li>
          <li>Tâche Récupérer le panier d'achat abandonné, attribuée au responsable avec les détails du panier d'achat</li>
          <li>Action : Obtenir une offre de remise : Analyse la politique et l'historique des achats précédents. Créez un modèle d'invite avec un ancrage, référencez la fonction de récupération dans le modèle d'invite et utilisez les données.</li>
          <li>Action d'inscription au parcours de récupération : S'inscrit au parcours de récupération Marketing Cloud <a href="https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_interaction/postEvent.html">via l'API</a> et prend en compte toutes les données des abonnés et l'e-mail d'offre à prix réduit généré par l'agent.</li>
        </ul>
      </li>
      <li>Ajoutez les actions à la rubrique.</li>
      <li>Créez un parcours de récupération de panier d'achat VIP en <a href="https://help.salesforce.com/s/articleView?id=sf.mc_jb_use_journey_builder_template.htm&language=en_US&type=5">utilisant des modèles</a> dans Marketing Cloud ou <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_jb_create_multistep_journey.htm&type=5">créez un parcours</a>.</li>
    </ol>
  </li>
  <li>
    Connectez un événement de plate-forme pour appeler l'agent.
    <table style="border:none">
      <tbody>
        <tr>
          <td style="background-color:rgb(201,218,248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créer un flux déclenché par un événement</td>
          <td style="text-align:center;font-size:1.5em;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Abonnez-vous à un événement de plate-forme</td>
          <td style="text-align:center;font-size:1.5em;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201,218,248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Ajoutez une action invocable d'agent</td>
          <td style="text-align:center;font-size:1.5em;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Transmettez les données de l'événement à l'agent.</td>
        </tr>
      </tbody>
    </table>
    <ol>
      <li>Créez un flux déclenché par un événement de plate-forme, VIP Cart Abandonment Recovery.</li>
      <li>Sélectionnez l'événement Panier abandonné auquel le flux doit s'abonner.</li>
      <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_custom_invocable_action_flow_set_up.htm&type=5">Configurez une action invocable d'agent personnalisé</a> dans Flow Builder, puis sélectionnez l'agent VIP Cart Recovery. Envoyez la demande pour initier une récupération de panier abandonné VIP pour le client et envoyez le payload de l'événement de plate-forme.</li>
    </ol>
  </li>
</ol>

**Processus d'exécution de l'agent**

Une fois l'agent configuré et déployé, la séquence d'étapes ci-dessous est exécutée à l'exécution.

<table style="border:none">
  <tbody>
    <tr>
      <td style="background-color:rgb(201,218,248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Le client abandonne son panier</td>
      <td style="text-align:center;font-size:1.5em;border:none;vertical-align:middle;">→</td>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Commerce Cloud publie un événement</td>
      <td style="text-align:center;font-size:1.5em;border:none;vertical-align:middle;">→</td>
      <td style="background-color:rgb(201,218,248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">L'événement de plateforme déclenche le flux.</td>
      <td style="text-align:center;font-size:1.5em;border:none;vertical-align:middle;">→</td>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Le flux invoque l'agent employé.</td>
    </tr>
    <tr>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="text-align:center;font-size:1.5em;border:none;vertical-align:middle;">↓</td>
    </tr>
    <tr>
      <td style="background-color:rgb(201,218,248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Analyse l'offre de remise</td>
      <td style="text-align:center;font-size:1.5em;border:none;vertical-align:middle;">←</td>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Crée une tâche pour le responsable</td>
      <td style="text-align:center;font-size:1.5em;border:none;vertical-align:middle;">←</td>
      <td style="background-color:rgb(201,218,248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Alerte le responsable dans Slack.</td>
      <td style="text-align:center;font-size:1.5em;border:none;vertical-align:middle;">←</td>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">L'agent exécute la rubrique Récupération</td>
    </tr>
    <tr>
      <td style="text-align:center;font-size:1.5em;border:none;vertical-align:middle;">↓</td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
    </tr>
    <tr>
      <td style="background-color:rgb(201,218,248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Inscrit le client au parcours</td>
      <td style="text-align:center;font-size:1.5em;border:none;vertical-align:middle;">→</td>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Le client bénéficie de l'offre</td>
      <td style="text-align:center;font-size:1.5em;border:none;vertical-align:middle;">→</td>
      <td style="background-color:rgb(201,218,248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">L'agent analyse le résultat pour recueillir des commentaires</td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
    </tr>
  </tbody>
</table>

1. **Détection de l'abandon de panier d'achat&nbsp;:** John ajoute 1 200 $ à son panier, et l'absence de passage en caisse ou de progression d'étape après 60 minutes déclenche l'abandon.
2. **Publication de l'événement de plateforme :** Commerce Cloud publie l'événement <inlinecode>Cart_Abandoned__e</inlinecode> avec l'ID de contact de John, la valeur du panier d'achat de 1200 €, la date de modification du panier d'achat et d'autres détails.
3. **Initialisation du flux&nbsp;:** L'événement de plateforme déclenche le flux de récupération de l'abandon de panier d'achat VIP.
4. **Activation de l’agent employé :** Lors de l'exécution du flux, l'agent VIP Cart Recovery est invoqué.
5. **Exécution de la rubrique :** L'agent résout la rubrique Récupérer le panier d'achat VIP et exécute les instructions.
6. **Création de notifications :** L'agent alerte Sarah, responsable de compte de John, dans Slack.
7. **Création de tâches :** L'agent crée une tâche pour Sarah, l'informant des suivis qu'il effectuera.
8. **Analyse de remise :** L'agent exécute l'analyse des remises en appelant la fonction de récupération Data 360 pour demander des « remises maximales autorisées » basées sur la valeur du panier d'achat, le niveau du client et l'historique des achats. Dans ce cas, la fonction recommande une offre de remise de 10 %.
9. **Préparation de l'e-mail et inscription au parcours&nbsp;:** L'agent prépare un e-mail d'offre de remise et inscrit John au parcours Marketing Cloud VIP Customer Cart Recovery avec le nouveau prix du panier.
10. **Consignation et attribution&nbsp;:** John échange l'offre, ce qui crée une attribution de journal et des métriques de conversion.
11. **Analyse des commentaires&nbsp;:** Le résultat est analysé pour mieux déterminer les offres, le délai de récupération et d'autres facteurs d'optimisation.

### 3.3 Cas d'utilisation de l'agent ambiant&nbsp;: Assistance commerciale en temps réel

Un commercial, David, est engagé dans un appel découverte avec un nouveau prospect. Un agent intelligent surveille activement l'appel en temps réel, fournissant un support immédiat à David en répondant aux questions du prospect.

**Exemple :** Si le prospect se renseigne sur une spécification de produit spécifique, l'agent récupère automatiquement les détails correspondants et les livre à David via Slack ou un message privé.

- **Déclencheur :** Un prospect pose une question demandant des informations spécifiques sur un produit lors d'un appel découverte avec un commercial (David).
- **Action de l'agent&nbsp;:** L'agent ambiant analyse en permanence les journaux d'appels et les messages, identifiant et récupérant intelligemment les informations requises.
- **Processus :**
  1. L'agent analyse la transcription de l'appel en temps réel.
  2. Il identifie automatiquement les principaux éléments d'action et récupère les informations pertinentes.
  3. Dans ce cas, l'agent récupère les informations sur les produits directement depuis Salesforce.
  4. Il présente ensuite automatiquement les informations récupérées à David via Slack ou un message privé.

**Recette**

Cette recette contient des prérequis qui nécessitent des capacités de synthèse vocale en temps réel, et nous considérons qu'ils sont disponibles via votre fournisseur de communication. Par exemple, voici une recette pour intégrer les appels Zoom.

**Prérequis&nbsp;:** Exemple de transcription en temps réel d'un appel Zoom :

- Créez une application Zoom dans Zoom Developer Platform avec les étendues requises pour l'enregistrement de lecture, l'envoi de webhook et le flux de réunion. Activez les fonctionnalités produit requises, telles que les flux de médias en temps réel (RTMS).
- Configurez un serveur de signalisation intermédiaire ([exemple RTMS Zoom](https://github.com/zoom/rtms-samples/tree/main/audio/send_audio_to_aws_transcribe_service_sdk)) qui reçoit le flux audio, le transmet au service Amazon Transcribe et récupère le texte transcrit. Les transcriptions sont ensuite publiées dans Salesforce en tant qu'événement de plate-forme.

**Conception**

<ol>
  <li>
    Configurez un agent Sales Call Realtime Response.
    <table style="border:none">
      <tbody>
        <tr>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créer un agent à partir d'un modèle</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Ajoutez la rubrique Appel d’assistance</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Ajoutez des instructions de rubrique</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créez une action d'analyse de transcription</td>
        </tr>
        <tr>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">↓</td>
        </tr>
        <tr>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Ajouter des actions à la rubrique</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">←</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créez une action d'insights Slack</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">←</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créez une action de spécification de produit</td>
        </tr>
      </tbody>
    </table>
    <ol>
      <li>Créez un agent à partir du <a href="https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&type=5">modèle Agentforce Employee Agent</a>.</li>
      <li>Ajoutez une nouvelle rubrique, Appel d'assistance, avec la description indiquant que cet agent écoute les transcriptions en direct, comprend l'intention et aide à consulter les données des produits.</li>
      <li>Ajoutez des instructions de rubrique pour analyser les transcriptions, récupérer les spécifications des produits et envoyer des messages Slack.</li>
      <li>Créez des actions.
        <ul>
          <li>Action : Analyser la transcription d'appel Analyse en temps réel les données des transcriptions d'appels reçues et extrait les principales questions ou actions</li>
          <li>Action : Obtenir les spécifications du produit : Interroge les articles de connaissances produit</li>
          <li>Envoyer des insights Slack à l'utilisateur "interne"</li>
        </ul>
      </li>
      <li>Ajoutez les actions à la rubrique.</li>
    </ol>
  </li>
  <li>
    Configurez une bibliothèque de données Product Knowledge.
    <table style="border:none">
      <tbody>
        <tr>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créez une nouvelle bibliothèque de données</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Ajoutez des articles de connaissances</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Segments et index système</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Bibliothèque d'ancrage en action</td>
        </tr>
      </tbody>
    </table>
    <ol>
      <li><a href="https://help.salesforce.com/s/articleView?id=ai.data_library_setup.htm&type=5">Créez une nouvelle bibliothèque de données</a> depuis Configuration. Nommez-le "Product Knowledge".</li>
      <li>Ajoutez les articles de connaissances qui contiennent les informations sur le produit.</li>
      <li>En arrière-plan, les documents sont automatiquement segmentés, indexés et prêts à l'emploi.</li>
      <li>Utilisez l'ancrage dans l'action Obtenir les spécifications du produit.</li>
    </ol>
  </li>
  <li>
    Publiez la transcription en temps réel dans Salesforce via l'API Pub/Sub.
    <table style="border:none">
      <tbody>
        <tr>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Le serveur reçoit la transcription audio</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Le serveur publie un événement de plate-forme</td>
        </tr>
      </tbody>
    </table>
    <ol>
      <li>Créez un événement de plate-forme, <inlinecode>Transcript_Segment__e</inlinecode>, avec les champs <inlinecode>ID d'appel</inlinecode>, <inlinecode>Séquence</inlinecode>, <inlinecode>Haut-parleurs</inlinecode>, <inlinecode>Heure de début</inlinecode> du segment, <inlinecode>Heure de fin</inlinecode> du segment, <inlinecode>Durée</inlinecode> et <inlinecode>Données de transcription</inlinecode>.</li>
      <li>Dans votre serveur de signalisation (consultez la section prérequise), lorsque vous recevez le texte transcrit de l'audio, publiez immédiatement les données via l'événement <inlinecode>Transcript_Segment__e</inlinecode>. Vous pouvez publier l'événement dans Salesforce en utilisant l'<a href="https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_publish.htm">une des méthodes</a> suivantes : Flux, Apex, API Salesforce, ou API Pub/Sub.</li>
    </ol>
  </li>
  <li>
    Utilisez le Wire Flow pour vous abonner à l'événement <inlinecode>Transcript_Segment__e</inlinecode> publié.
    <table style="border:none">
      <tbody>
        <tr>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créer un flux déclenché par un événement</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">S'abonner à l'événement de transcription</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Ajoutez une action invocable d'agent</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Envoyer la charge utile à l'agent</td>
        </tr>
        <tr>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">↓</td>
        </tr>
        <tr>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">L'agent envoie un DM Slack</td>
        </tr>
      </tbody>
    </table>
    <ol>
      <li>Créez un flux déclenché par un événement de plate-forme, Discovery Call Insights.</li>
      <li>Sélectionnez l'événement <inlinecode>Transcript_Segment__e</inlinecode> auquel le flux doit s'abonner.</li>
      <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_custom_invocable_action_flow_set_up.htm&type=5">Configurer une action invocable d'agent personnalisé</a> dans Flow Builder, puis sélectionnez l'agent Sales Call Realtime Response. Envoyez la charge utile de l'événement vers la rubrique Appel d'assistance. Une fois la question dérivée de la rubrique, la question est envoyée à l'action Obtenir les spécifications du produit pour obtenir une réponse.</li>
      <li>La réponse finale est compilée et envoyée immédiatement à l'utilisateur via un DM Slack.</li>
    </ol>
  </li>
</ol>

**Flux de processus d'exécution de l'agent**

Une fois l'agent configuré et déployé, la séquence d'étapes ci-dessous est exécutée à l'exécution.

<table style="border:none">
  <tbody>
    <tr>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">L'utilisateur démarre l'appel Zoom</td>
      <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Le serveur transcrit et publie</td>
      <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Le flux invoque l'agent de réponse.</td>
      <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">L'agent interroge la base de connaissances</td>
    </tr>
    <tr>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;text-align:center;border:none;vertical-align:middle;">↓</td>
    </tr>
    <tr>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Les analyses affinent les performances de l'agent</td>
      <td style="background:none;text-align:center;border:none;vertical-align:middle;">←</td>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">L'agent compile un résumé de l'appel</td>
      <td style="background:none;text-align:center;border:none;vertical-align:middle;">←</td>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">L'agent continue d'écouter</td>
      <td style="background:none;text-align:center;border:none;vertical-align:middle;">←</td>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">L'agent envoie un DM Slack</td>
    </tr>
  </tbody>
</table>

1. **Initiation de l'appel&nbsp;:** David lance un appel découverte avec un prospect dans un appel Zoom. Zoom RTMS diffuse le son en direct au point de terminaison de transcription du serveur de signalisation.
2. **Transcription en temps réel&nbsp;:** Le serveur de signalisation reçoit le son, le transcrit en texte et publie un événement de plate-forme Segment de transcription dans Salesforce Platform.
3. **Écoute de l'agent et classification du contexte&nbsp;:** Salesforce reçoit l'événement de plate-forme et déclenche le flux Discovery Call Insights.
4. Le flux initie l'agent Réponse en temps réel à l'appel commercial qui reçoit le segment, identifie les questions (telles que « Le grille-pain 2XP s'intègre-t-il aux appareils mobiles ? ») et les classe dans la rubrique Appel d'assistance.
5. **Récupération des connaissances&nbsp;:** L'agent déclenche l'action Obtenir la spécification du produit et interroge les données Knowledge pour trouver des réponses correspondantes.
6. **Envoyer un DM Slack privé&nbsp;:** L'agent exécute Envoyer un aperçu Slack, en publiant dans le DM Slack de David : "Le _grille-pain 2XP_ peut être intégré à des appareils Apple et Android et se connecter via Bluetooth." Une fois l'application installée, il suffit de se connecter via Bluetooth et de faire fonctionner le grille-pain. Voici le lien vers le manuel."
7. **Suite en temps réel&nbsp;:** L'agent continue de recevoir le texte de la transcription ; si plusieurs insights émergent, il transmet des réponses Slack contextuelles sans interrompre le flux d'appel.
8. **Résumé après appel&nbsp;:** À la fin de la session, l'agent compile automatiquement un résumé : questions clés, actions exécutées et produits référencés.
9. **Amélioration continue&nbsp;:** Agentforce Analytics évalue la latence transcription-réponse, la précision de la correspondance produit et les résultats commerciaux pour affiner les instructions de rubrique au fil du temps.

### 3.4 Cas d'utilisation de l'agent autonome&nbsp;: Génération de pistes régionales

Un responsable commercial, Bob, charge un agent autonome d'un objectif : « Augmentez notre pipeline de ventes dans le secteur manufacturier californien de 5 millions de dollars dans les 60 prochains jours. »

- **Déclencheur :** Le responsable attribue l'objectif via une commande dans Slack.
- **Action de l'agent :** L'agent autonome commence sa boucle de planification et d'exécution.
- **Processus :**
  1. **Recherche :** L'agent interroge Salesforce Data 360 et des sources de données externes (via MuleSoft) pour identifier les entreprises du secteur manufacturier de Californie qui ne sont pas des clients actuels.
  2. **Qualifier :** Il analyse ces entreprises, en recherchant des signaux d'achat tels que des cycles de financement récents, de nouvelles embauches de cadres ou des offres d'emploi pertinentes. Il attribue un score et priorise les 20 meilleurs prospects.
  3. **Identifier les contacts :** Il trouve des contacts clés (comme les vice-présidents des opérations et les directeurs d'usine) dans ces entreprises.
  4. **Sensibilisation :** Il compose des e-mails de sensibilisation personnalisés pour chaque contact, référençant des actualités spécifiques de l'entreprise ou des points sensibles. Il planifie l'envoi de ces e-mails au cours de la semaine prochaine.
  5. **Suivi :** Il suit les ouvertures et les réponses aux e-mails. Une réponse positive d'un prospect déclenche une analyse de son calendrier pour suggérer des horaires de réunion, générant automatiquement un événement Salesforce et une nouvelle Opportunité dès confirmation.
  6. **Rapport :** Il fournit des rapports d'avancement hebdomadaires au responsable commercial dans Slack.

**Recette**

Il s'agit d'un scénario multi-agents dans lequel chaque agent exécute une tâche spécifique et transmet le contexte, les données et le contrôle à l'agent suivant. Nous utiliserons quelques agents headless personnalisés pour la recherche et la qualification, et l'agent Sales Development (SDR) prêt à l'emploi pour la sensibilisation et le suivi des prospects. Nous supposerons également que la société de Bob utilise ZoomInfo pour ses études de marché. La société reçoit également les données du réseau de fournisseurs qui sont conservées dans une base de données et contiennent des informations précieuses sur les sociétés avec lesquelles elle travaille en partenariat.

**Conception**

<ol>
  <li>
    Configurez l'architecture multi-agents.
    <table style="border:none">
      <tbody>
        <tr>
          <td style="background-color:rgb(201,218,248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Un agent de recherche recueille des renseignements</td>
          <td style="background:none;text-align:center;font-size:1.5em;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">L'agent de qualification attribue un score à la piste.</td>
          <td style="background:none;text-align:center;font-size:1.5em;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201,218,248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">L'agent SDR commence la sensibilisation</td>
        </tr>
      </tbody>
    </table>
    <ol>
      <li>Agent de recherche : Interroge Data 360 et des sources externes via MuleSoft</li>
      <li>Agent de qualification : Priorise, évalue et enrichit les pistes</li>
      <li>Agent SDR : Récupère les attributions de pistes, effectue la sensibilisation, assure le suivi et planifie des réunions. Suivez l'activité et la progression des agents DTS avec Agentforce Analytics pour agent DTS.</li>
    </ol>
  </li>
  <li>
    Découvrez et ingérez les nouvelles données d'entreprise.
    <table style="border:none">
      <tbody>
        <tr>
          <td style="background-color:rgb(201,218,248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créez un nouvel espace de données</td>
          <td style="text-align:center;font-size:1.5em;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Ingestionnez les données Salesforce CRM</td>
          <td style="text-align:center;font-size:1.5em;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201,218,248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Ingestion des données ZoomInfo</td>
          <td style="text-align:center;font-size:1.5em;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Ingestionnez les données de la base de données des fournisseurs</td>
        </tr>
      </tbody>
    </table>
    <ol>
      <li>Configurez un nouvel espace de données appelé Ventes et marketing. Ce nouvel espace de données contiendra toutes les données nécessaires aux agents autonomes.</li>
      <li>Utilisez des connecteurs Salesforce pour transmettre les données Piste, Compte, Contact et Opportunité CRM dans l'espace de données.</li>
      <li>Configurez un connecteur Data 360 pour ZoomInfo. Faites circuler les données vers l'espace de données Data 360 Sales and Marketing.</li>
      <li>Configurez le connecteur Anypoint Salesforce Data 360 pour vous connecter à la base de données des fournisseurs et ingérer les données dans Data 360.</li>
    </ol>
  </li>
  <li>
    Configurez un événement de plate-forme pour initier l'agent headless de recherche et de qualification.
    <table style="border:none">
      <tbody>
        <tr>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créez un événement de plate-forme</td>
        </tr>
      </tbody>
    </table>
    <ol>
      <li>Créez un événement de plate-forme <inlinecode>AgentGoal__e</inlinecode> avec l'<inlinecode>objectif</inlinecode> de champ qui capture l'objectif général de l'utilisateur humain.</li>
    </ol>
  </li>
  <li>
    Configurez un agent Orchestrateur d'objectif, un agent d'IA conversationnelle qui reçoit l'objectif de l'utilisateur et l'orchestre avec d'autres agents.
    <table style="border:none">
      <tbody>
        <tr>
          <td style="background-color:rgb(201,218,248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créer un agent à partir d'un modèle</td>
          <td style="text-align:center;font-size:1.5em;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Ajouter la rubrique « Objectif d'analyse »</td>
          <td style="text-align:center;font-size:1.5em;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201,218,248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Ajouter des instructions à la rubrique</td>
          <td style="text-align:center;font-size:1.5em;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Action Créer un événement d'objectif</td>
        </tr>
        <tr>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="text-align:center;font-size:1.5em;border:none;vertical-align:middle;">↓</td>
        </tr>
        <tr>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background-color:rgb(201,218,248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Ajouter une action à la rubrique</td>
        </tr>
      </tbody>
    </table>
    <ol>
      <li>Créez un agent à partir du <a href="https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&type=5">modèle Agentforce Employee Agent</a>.</li>
      <li>Ajoutez une nouvelle rubrique, Objectif d'analyse, avec la description indiquant que cet agent comprend l'intention de l'objectif et peut appeler des agents supplémentaires si nécessaire.
        <ul>
          <li>Ajoutez des instructions de rubrique pour analyser l'objectif et déclencher des événements pour d'autres agents.</li>
        </ul>
      </li>
      <li>Créez un événement Objectif, <inlinecode>AgentGoal__e</inlinecode>.</li>
    </ol>
  </li>
  <li>
    Configurez un agent de recherche et de qualification des pistes, déclenché par un agent orchestrateur
    <table style="border:none">
      <tbody>
        <tr>
          <td style="background-color:rgb(201,218,248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créer une rubrique Recherche</td>
          <td style="text-align:center;font-size:1.5em;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Action Créer une déduplication :</td>
          <td style="text-align:center;font-size:1.5em;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201,218,248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Action Créer un enrichissement de piste :</td>
          <td style="text-align:center;font-size:1.5em;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Action Créer un score de piste :</td>
        </tr>
        <tr>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="text-align:center;font-size:1.5em;border:none;vertical-align:middle;">↓</td>
        </tr>
        <tr>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background-color:rgb(201,218,248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Ajouter des actions à la rubrique</td>
          <td style="text-align:center;font-size:1.5em;border:none;vertical-align:middle;">←</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Action Créer une qualification de piste :</td>
        </tr>
      </tbody>
    </table>
    <ol>
      <li>Créez une rubrique Recherche de prospects avec la description "Recherche de nouvelles pistes dans une région ou un état".</li>
      <li>Créez des actions.
        <ul>
          <li>Action Apex Dédupliquer la piste : Vérifier et valider les nouvelles pistes par rapport aux clients existants</li>
          <li>Action Apex Enrichir les pistes : utilise un modèle de prompt. Examine les insights marketing non structurés et les données de la base de données des fournisseurs pour enrichir les informations sur les pistes.</li>
          <li>Action Score Piste : Attribuez proactivement un score à une piste à partir de données mises à jour.</li>
          <li>Action Qualifier la piste pour l'agent : En fonction du score, attribuez des paramètres qui qualifient la piste pour un agent SDR</li>
        </ul>
      </li>
    </ol>
  </li>
  <li>
    Configurez un agent SDR Agentforce pour effectuer la prospection, le nurturing des prospects et la planification de réunions.
    <table style="border:none">
      <tbody>
        <tr>
          <td style="background-color:rgb(201,218,248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créer un agent SDR à partir d'un modèle</td>
          <td style="text-align:center;font-size:1.5em;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Configurer la base de connaissances de l'agent</td>
          <td style="text-align:center;font-size:1.5em;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201,218,248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Configurer les paramètres de messagerie de l'agent</td>
          <td style="text-align:center;font-size:1.5em;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Définir des règles d'attribution de pistes</td>
        </tr>
        <tr>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="text-align:center;font-size:1.5em;border:none;vertical-align:middle;">↓</td>
        </tr>
        <tr>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background-color:rgb(201,218,248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Définir les critères de qualification des pistes</td>
        </tr>
      </tbody>
    </table>
    <ol>
      <li>Créez un agent SDR depuis la page Configuration en utilisant le <a href="https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_setup_agent_builder.htm&type=5">modèle Lead Nurture Agent</a> préconfiguré. Configurez les paramètres de messagerie et les règles d'attribution de prospects, en sélectionnant l'objet Prospect ou l'objet Contact, puis en définissant les critères de qualification (score seuil du prospect et nouveau prospect) pour les règles d'attribution.</li>
      <li><a href="https://help.salesforce.com/s/articleView?id=sales.einstein_sdr_setup.htm&type=5">Configurez Agentforce Lead Nurturing</a> en configurant l'agent, en attribuant des autorisations, et en configurant les règles de cadence et d'attribution.</li>
      <li><a href="https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_setup_data_cloud.htm&language=en_US&type=5">Configurez les connaissances nécessaires</a> pour permettre à l'agent SDR de répondre aux questions.</li>
    </ol>
  </li>
  <li>
    Configurez un nouveau flux pour vous abonner à l'événement publié <inlinecode>AgentGoal__e</inlinecode>.
    <table style="border:none">
      <tbody>
        <tr>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créer un flux déclenché par un événement</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Abonnez-vous à l'événement Agent Goal</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Ajoutez une action invocable d’agent</td>
        </tr>
      </tbody>
    </table>
    <ol>
      <li>Créez un flux déclenché par un événement de plateforme appelé Acheminer les objectifs vers les agents.</li>
      <li>Sélectionnez l'événement Objectif de l'agent auquel le flux doit s'abonner.</li>
      <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_custom_invocable_action_flow_set_up.htm&type=5">Configurez une action invocable d'agent personnalisé</a> dans Flow Builder, puis sélectionnez l'agent de recherche et de qualification des pistes</li>
    </ol>
  </li>
</ol>

**Flux de processus d'exécution d'agent**

Une fois l'agent configuré et déployé, la séquence d'étapes ci-dessous est exécutée à l'exécution.

<table style="border:none">
  <tbody>
    <tr>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">L'utilisateur attribue un objectif général</td>
      <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">L'agent Orchestrateur crée un événement</td>
      <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Le flux achemine l'objectif vers l'agent</td>
      <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Un agent de recherche qualifie une piste</td>
    </tr>
    <tr>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;text-align:center;border:none;vertical-align:middle;">↓</td>
    </tr>
    <tr>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Surveillez l'agent avec Analytics</td>
      <td style="background:none;text-align:center;border:none;vertical-align:middle;">←</td>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">L'agent SDR planifie une réunion</td>
      <td style="background:none;text-align:center;border:none;vertical-align:middle;">←</td>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">L'agent SDR commence la sensibilisation</td>
    </tr>
  </tbody>
</table>

- **Attribution d'objectifs :** Bob demande à un agent autonome « d’augmenter le pipeline en Californie de 5 millions de dollars en 60 jours. »
- **Orchestration d'objectifs :** L'agent Orchestrateur d'objectif autonome reçoit l'objectif, analyse l'intention et crée un événement de plate-forme, <inlinecode>ObjectifAgent__e</inlinecode>. L'agent Orchestrateur d'objectifs est conçu pour élargir continuellement ses capacités afin de gérer plusieurs objectifs. Vous pouvez l'agrandir pour ajouter des capacités d'orchestration supplémentaires ou demander à l'utilisateur des éclaircissements pour mieux comprendre l'intention et initier l'objectif.
- **Acheminement :** Le flux « Acheminer les objectifs vers les agents » se déclenche et appelle l'agent de recherche et de qualification des pistes.
- **Recherche :** L'agent de recherche et de qualification des pistes interroge Data 360 pour de nouvelles informations sur les pistes, les déduplique par rapport aux clients existants, extrait des données d'études de marché supplémentaires de Data 360 et enrichit la piste. Il évalue ensuite le score de la piste, identifie les contacts clés et qualifie la piste.
- **Sensibilisation :** Une fois la piste qualifiée, elle devient éligible pour l'agent SDR via les règles d'attribution des pistes. L'agent SDR effectue la première sensibilisation et entretient les conversations avec le contact en répondant aux questions relatives au produit.
- **Suivi :** À la fin de la cadence ou à la demande de la piste, l'agent demande une planification de réunion si la piste est qualifiée pour l'engagement du représentant de service. Il planifie ensuite la réunion et quitte le flux.
- **Agent Analytics :** Le tableau de bord [SDR Agent Analytics](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_analytics.htm&type=5) fournit des informations sur les performances de l'agent.

### 3.5 Cas d'utilisation de l'agent collaboratif : Escalade de service complexe

Un client de longue date rencontre un problème à plusieurs facettes : Le client de longue date a été surfacturé, la pièce de rechange qu'il a reçue était incorrecte et son service est maintenant déconnecté.

- **Déclencheur :** Le client initie un chat, et l'agent conversationnel initial reconnaît rapidement la complexité et escalade vers un essaim d'agents.
- **Action de l'agent :** Un agent orchestrateur prend les commandes.
- **Processus :**
  1. **Orchestrateur :** Maintient la conversation avec le client, en fournissant des mises à jour
  2. **L'orchestrateur délègue :** En utilisant l'implémentation du protocole A2A, l'orchestrateur découvre les « agents associés » (facturation, logistique et provisionnement) qui ont les capacités requises et répartit les tâches.
     - À **Agent de facturation :** « Examinez la facture #INV-7890 pour le client X. Y a-t-il des divergences ? »
     - À **Agent logistique :** « Vérifiez le numéro de suivi #TN-12345 pour le client X. Confirmez le numéro de pièce expédié et l'inventaire actuel de la pièce correcte. »
     - À **Agent de provisionnement :** « Vérifiez le statut de service du compte #ACC-5678\. Si vous êtes déconnecté, quel est le code de motif ? »
  3. **Les agents spécialisés exécutent :** Chaque agent reçoit la requête A2A, interroge son système respectif et formule une réponse.
  4. **Synthèse :** Les agents renvoient leurs conclusions à l'orchestrateur via des réponses A2A. L'Orchestrateur synthétise les informations : « Le client a effectivement été surfacturé de 50 $. La pièce incorrecte a été expédiée en raison d'une erreur d'entrepôt. Le service a été automatiquement déconnecté en raison du problème de facturation. »
  5. **Accusé de réception :** L'orchestrateur informe le client du problème et lui propose d'escalader le problème auprès d'un agent de service humain en lui indiquant clairement les étapes à suivre.
  6. **Résolution :** Il propose ensuite une solution complète à l'agent de service pour approbation. L'agent de service rejoint la conversation. L'agent de service examine rapidement toutes les données pertinentes au problème, y compris la solution recommandée par l'agent : « Créez une commande d'expédition pour la pièce appropriée avec l'expédition accélérée. Initier un retour pour la pièce incorrecte. Approuvez une remise de 10 % sur la nouvelle commande et vendez la pièce avec la dernière version améliorée. Mettez à jour les informations de paiement et proposez de configurer un arrangement de facturation récurrent. »

**Recette**

Cette recette décrit la mise en œuvre d'un système d'agent collaboratif conçu pour résoudre les problèmes complexes de service client impliquant plusieurs facettes. En utilisant un agent orchestrateur pour déléguer des tâches à des agents spécialisés (facturation, logistique et provisionnement) via un protocole A2A, puis en synthétisant leurs conclusions, le système fournit des solutions complètes et intègre de façon transparente les agents de service pour l'approbation finale et l'interaction avec les clients.

**Heure de conception**

<ol>
  <li>
    <a href="https://help.salesforce.com/s/articleView?id=service.miaw_setup_stages.htm&type=5">Configurez Chat avancé</a> comme point d'entrée de chat du client pour lui permettre d'ouvrir la fenêtre Agentforce sur la page Web.
  </li>
  <li>
    Configurez un agent de facturation Agentforce, un agent spécialisé sans interface utilisateur capable de traiter une commande ou une facture et d'effectuer une enquête de facturation.
    <table style="border:none">
      <tbody>
        <tr>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créer un agent à partir d'un modèle</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Définir la rubrique Demande de facturation</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créer une action de flux personnalisée</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Ajouter une action à la rubrique</td>
        </tr>
      </tbody>
    </table>
    <ol>
      <li>Activez Agentforce et créez un agent employé à partir du <a href="https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&type=5">Agentforce Employee Agent template</a>.</li>
      <li>Définissez une rubrique, Demande de facturation, avec la description « Enquêter sur les écarts de facture, les problèmes de paiement et les erreurs de facturation ».
        <ol>
          <li>Ajoutez une action de flux personnalisée, Vérifier les écarts de facture, avec une entrée <inlinecode>Numéro de facture</inlinecode>, <inlinecode>ID de client</inlinecode> et <inlinecode>Plage de dates</inlinecode>, et une sortie <inlinecode>Montant des écarts</inlinecode>, <inlinecode>Cause première</inlinecode> et <inlinecode>Transactions affectées</inlinecode>.</li>
        </ol>
      </li>
    </ol>
  </li>
  <li>
    Configurez un agent logistique Agentforce, un agent spécialisé headless capable de vérifier les expéditions, d'assurer le suivi des livraisons et de vérifier l'inventaire
    <table style="border:none">
      <tbody>
        <tr>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créer un agent à partir d'un modèle</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Définissez la rubrique Vérification de l'expédition</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créer une action de flux personnalisée</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Ajouter une action à la rubrique</td>
        </tr>
      </tbody>
    </table>
    <ol>
      <li>Activez Agentforce et créez un agent employé à partir du <a href="https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&type=5">Agentforce Employee Agent template</a>.</li>
      <li>Définissez une rubrique : Vérification de l'expédition, avec une description pour vérifier l'expédition pour facture.
        <ol>
          <li>Ajoutez une action de flux personnalisée, Vérifier les détails d'expédition, avec une entrée <inlinecode>Numéro de facture</inlinecode>, <inlinecode>ID de client</inlinecode> et <inlinecode>Plage de dates</inlinecode>, et une sortie <inlinecode>Pièce expédiée</inlinecode>, <inlinecode>Date</inlinecode> et <inlinecode>Statut d'inventaire</inlinecode>.</li>
        </ol>
      </li>
    </ol>
  </li>
  <li>
    Configurez un Agent de provisionnement Agentforce, un agent spécialisé headless capable de vérifier le provisionnement et le statut de service.
    <table style="border:none">
      <tbody>
        <tr>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créer un agent à partir d'un modèle</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Définissez la rubrique Contrôle du service.</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créer une action de flux personnalisée</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Ajouter une action à la rubrique</td>
        </tr>
      </tbody>
    </table>
    <ol>
      <li>Activez Agentforce et créez un agent employé à partir du <a href="https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&type=5">Agentforce Employee Agent template</a>.</li>
      <li>Définissez une rubrique, Contrôle du service, avec une description pour vérifier la connectivité du service et le statut du compte.
        <ol>
          <li>Ajoutez une action de flux personnalisée, Vérifier le service, avec une entrée <inlinecode>ID de client</inlinecode> et <inlinecode>ID d'actif</inlinecode>, et une sortie <inlinecode>Statut du service</inlinecode> et <inlinecode>Motif de l'exception</inlinecode> de service.</li>
        </ol>
      </li>
    </ol>
  </li>
  <li>
    Exposer les agents de facturation, de logistique et de provisionnement en tant que serveurs A2A, puis les enregistrer dans le Registre des agents.
    <table style="border:none">
      <tbody>
        <tr>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Exposer les agents via MuleSoft</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Enregistrer les agents dans le registre</td>
          <td style="background:none;border:none;"></td>
        </tr>
      </tbody>
    </table>
    <ol>
      <li>En l ' absence d ' un support direct de l ' A2A sur les agents Agentforce, des connecteurs MuleSoft peuvent être utilisés pour <a href="https://www.mulesoft.com/platform/ai/a2a-support">exposer les API des agents</a> en tant que serveurs A2A.</li>
      <li>Enregistrez ces serveurs A2A dans <a href="https://www.mulesoft.com/platform/exchange">Registre des agents</a>.</li>
      <li>Utilisez Anypoint Agent Fabric pour l'orchestration des agents.
        <ol>
          <li><a href="https://www.mulesoft.com/ai/agent-broker">MuleSoft Agent Broker</a> peut vous aider à orchestrer n'importe quel agent à travers les plates-formes en fonction des capacités des agents mentionnées dans les cartes de l'agent.</li>
        </ol>
      </li>
    </ol>
  </li>
  <li>
    Configurez un Agent d'aide Agentforce, un agent d'IA conversationnelle qui interagit avec les clients, évalue la complexité et coordonne avec plusieurs agents spécialisés pour résoudre le problème.
    <table style="border:none">
      <tbody>
        <tr>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créer un agent de service</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Définir la rubrique Investigation</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créer une action de notification</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Définir la rubrique Orchestration</td>
        </tr>
        <tr>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">↓</td>
        </tr>
        <tr>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Définir la rubrique Escalade</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">←</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créer l'action 'Créer une requête'</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">←</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créer une action Appeler un agent</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">←</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créer un flux d'orchestration d'agent</td>
        </tr>
        <tr>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">↓</td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
        </tr>
        <tr>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Créer un flux Omni-Channel</td>
          <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
          <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Connecter le flux pour l'escalade</td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
          <td style="background:none;border:none;"></td>
        </tr>
      </tbody>
    </table>
    <ol>
      <li>Activez Agentforce et <a href="https://help.salesforce.com/s/articleView?id=ai.service_agent_setup.htm&language=en_US&type=5">créez un agent</a> de service dans Agentforce Builder pour gérer les conversations et déclencher des actions personnalisées.</li>
      <li>Définissez une rubrique, Enquête de service, avec une description et des instructions afin de permettre à l'agent de reconnaître naturellement une <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_topics.htm&type=5">rubrique</a> complexe contenant généralement plusieurs problèmes simultanés.
        <ol>
          <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_custom.htm&type=5">Créez des actions d'agent personnalisées</a>.
            <ul>
              <li>Créer une action de notification de statut pour accuser réception du problème et fournir des mises à jour sur l'avancement.</li>
            </ul>
          </li>
        </ol>
      </li>
      <li>Définissez une rubrique Orchestration qui peut appeler d'autres agents via des actions.
        <ol>
          <li>Créez une action Agent d'appel qui appelle une action Flux. L'action Flux contient plusieurs actions d'agent et peut initier chaque agent headless : l'agent de facturation, l'agent logistique et l'agent de provisionnement.</li>
          <li>Créez une action Créer une requête qui crée une requête, ajoute des détails et définit le statut.</li>
        </ol>
      </li>
      <li>Définissez une rubrique Escalade avec une description à escalader pour un agent de service.</li>
      <li>Créez et activez un flux Omni-Channel sortant.
        <ul>
          <li>Ajoutez-le à l'onglet Connexions de l'agent pour l'escalade avec un message d'escalade.</li>
        </ul>
      </li>
    </ol>
  </li>
</ol>

**Flux du processus d'orchestration des agents**

Anypoint Code Builder prend désormais en charge la création de courtiers d'agents. Un agent broker est une couche d'acheminement et d'orchestration intelligente qui connecte les agents à travers les domaines et interagit avec les agents et les outils les plus adaptés. MuleSoft Dev Agent génère le code pour établir les bases du courtier.

Selon les capacités des agents mentionnées dans les cartes d'agent (serveurs A2A), qui étaient auparavant enregistrées dans le Registre des agents, d'autres configurations sont automatiquement effectuées par le Générateur de code Anypoint. Enfin, nous pouvons déployer ce courtier d'agents dans le cloud.

Lorsque le courtier d'agents est disponible pour la consommation, ces requêtes sont acheminées vers les agents appropriés. Un courtier reçoit une invite et utilise le modèle de langage (LLM) pour la décomposer en tâches et déterminer quel agent appeler en premier. Dans chaque boucle itérative, il détermine s'il a répondu avec succès à l'invite d'origine ou s'il doit travailler avec des agents supplémentaires pour réaliser le travail.

<table style="border:none">
  <tbody>
    <tr>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Agent d'aide Agentforce</td>
      <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Courtier d'agents MuleSoft</td>
      <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Agent de facturation en tant que serveur A2A</td>
      <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Agent logistique en tant que serveur A2A</td>
    </tr>
    <tr>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;text-align:center;border:none;vertical-align:middle;">↓</td>
    </tr>
    <tr>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">L'agent d'aide reçoit une réponse</td>
      <td style="background:none;text-align:center;border:none;vertical-align:middle;">←</td>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Le courtier agrège les réponses</td>
      <td style="background:none;text-align:center;border:none;vertical-align:middle;">←</td>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Agent d'approvisionnement en tant que serveur A2A</td>
    </tr>
  </tbody>
</table>

**Flux de processus d'exécution d'agent**

Une fois l'agent configuré et déployé, la séquence d'étapes ci-dessous est exécutée à l'exécution.

<table style="border:none">
  <tbody>
    <tr>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Le client démarre le chat</td>
      <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Le client déclare plusieurs problèmes</td>
      <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">L'agent examine les détails de la commande</td>
      <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">L'orchestrateur appelle des agents spécialisés.</td>
    </tr>
    <tr>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;text-align:center;border:none;vertical-align:middle;">↓</td>
    </tr>
    <tr>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Orchestrateur synthétise un plan de résolution</td>
      <td style="background:none;text-align:center;border:none;vertical-align:middle;">←</td>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">L'agent de provisionnement détecte un problème</td>
      <td style="background:none;text-align:center;border:none;vertical-align:middle;">←</td>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">L'agent logistique confirme l'erreur</td>
      <td style="background:none;text-align:center;border:none;vertical-align:middle;">←</td>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">L'agent de facturation constate une divergence</td>
    </tr>
    <tr>
      <td style="background:none;text-align:center;border:none;vertical-align:middle;">↓</td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
      <td style="background:none;border:none;"></td>
    </tr>
    <tr>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">L'agent transmet au représentant du service.</td>
      <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">Le représentant du service propose une solution.</td>
      <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">L'agent système exécute les tâches</td>
      <td style="background:none;text-align:center;border:none;vertical-align:middle;">→</td>
      <td style="background-color:rgb(201, 218, 248);padding:0.5em 1em;border-radius:6px;border:none;vertical-align:middle;">L'agent met à jour et ferme la requête</td>
    </tr>
  </tbody>
</table>

1. **Lancement du chat&nbsp;:** Un client ouvre le chat Agentforce (service incorporé). Le contexte de la session et du contact est chargé une fois le client connecté.
2. **Accueil et intention&nbsp;:** L'agent accueille le client. Le client, avec une frustration évidente, signale des frais excessifs, une pièce incorrecte et un service déconnecté.
3. **Consultation CRM :** L'agent déclenche l'action Obtenir la dernière commande et interroge Salesforce (résumé de commande/commandes) pour l'enregistrement le plus récent du client. L'agent confirme ensuite la commande dans son contexte et notifie le client qu'il enquêtera. Il recherche ensuite l'ID de facture, le numéro de suivi associé à la facture et l'ID d'actif associé au service.
4. **Activation de l'orchestrateur :** L'agent orchestrateur reçoit l'escalade et l'ID de commande, puis crée une requête. Il transmet les données contextuelles à et communique avec trois agents : l'agent de facturation, l'agent logistique et l'agent de provisionnement.
5. **Réponse de l'agent de facturation :** L'agent de facturation renvoie des détails sur la pièce, le coût unitaire et le coût total. Il note également une différence entre la pièce de la commande et la pièce de la facture. L'agent de facturation recherche le prix de la pièce dans la commande et les raisons du surcoût.
6. **Réponse de l'agent logistique :** L'agent logistique revient avec des détails sur la pièce expédiée et les notes d'exception créées par le système logistique indiquant que la pièce incorrecte aurait pu être envoyée en raison de problèmes de balisage. L'agent logistique vérifie également que le problème est maintenant corrigé et que la pièce correcte est disponible dans les versions originales et plus récentes.
7. **Réponse de l'agent de provisionnement :** L'agent de provisionnement renvoie des détails sur la déconnexion du service et le problème relatif aux informations de paiement expirées. Il fournit également les notifications envoyées pour conseiller au client de mettre à jour les informations de paiement.
8. **Synthèse de l'orchestrateur :** L'agent orchestrateur synthétise les réponses de tous ces agents et compose une solution en examinant les articles Knowledge pour chacune des problématiques. Tout d'abord, il recherche les informations sur la pièce incorrecte et initie un retour. Deuxièmement, il offre une remise pour le problème basée sur les documents de la politique de résolution et recommande également une mise à niveau vers une version plus récente que le client peut acheter (mais il existe une différence de prix). Troisièmement, il a besoin de nouvelles informations de paiement de la part du client, donc il transmet au représentant du service pour communiquer la résolution.
9. **Escalade :** L'agent orchestrateur transmet au représentant du service—en fournissant tout le contexte nécessaire, les notes d'enquête, les recommandations de résolution ainsi que les approbations requises—et fait intervenir le représentant du service dans l'appel.
10. **Humain dans la boucle :** L'agent de service remercie le client pour sa patience, s'excuse pour le problème et explique la situation. L'agent de service offre ensuite une remise de 10 % pour la pièce en compensation et informe également le client d'une nouvelle pièce mise à niveau et de ses avantages. Enfin, ils expliquent la déconnexion, récupèrent les nouvelles informations de paiement et mettent à jour le système.
11. **Restauration proactive :** L'agent IA regarde la conversation et agit proactivement pour restaurer le service, commander la pièce mise à niveau et créer une nouvelle facture avec la remise et le prix ajusté.
12. **Clôture de requête :** Enfin, il compile le résumé, met à jour le dossier et le clôt.

## Chapitre 4 : Schémas d'intégration pour les agents

Pour être efficace, un agent doit être capable de s'intégrer à un large ensemble de données et d'outils d'entreprise. Cela fournit le contexte essentiel dont un agent a besoin pour atteindre son objectif configuré. L ' infrastructure Agentforce fournit une architecture d ' intégration sophistiquée qui intègre des données à la fois **internes** à Salesforce et **externes** à Salesforce.

Cette section explore les modèles de connexion des agents à ces ressources. Ces schémas reposent sur deux approches fondamentales de l'intégration.

- **Intégration interne (accès aux données et accès aux outils) :** Pour les ressources de l'écosystème Salesforce, un agent a deux modes de fonctionnement.
  - **Accès aux données :** L'exécution principale Agentforce est profondément intégrée à Data 360, ce qui lui permet d'interroger _directement_ les services de données internes. Il peut formuler et exécuter nativement des requêtes sur **Graphiques de données** pour obtenir une vue complète du client, effectuer des recherches sémantiques via **RAG** pour comprendre Knowledge non structurée, et accéder à des informations en masse en utilisant l'**API Data 360 Query.** Ce parcours direct est optimisé pour la rapidité et la flexibilité de la récupération des données.
  - **Accès aux outils :** Lorsqu'une tâche implique une logique métier complexe ou des processus à plusieurs étapes, ou lorsqu'elle nécessite une gouvernance stricte, ses capacités sont encapsulées dans **Actions**. Élaborées avec Apex ou Flow, ces actions offrent à l'agent une interface sécurisée et réutilisable qui ne se contente pas de lire des données. Elles lui permettent de mettre à jour des enregistrements, de déclencher des événements de plate-forme ou d'exécuter n'importe quel processus métier établi.
- **Intégration externe (MCP/A2A) :** Lorsqu'un agent a besoin d'informations extérieures à Salesforce (par exemple, d'une application externe, d'un microservice ou d'un autre agent), il utilise le **Model Context Protocol (MCP).** Cette norme ouverte fournit un langage commun pour l'interopérabilité. Des serveurs MCP peuvent être ajoutés depuis [AgentExchange](https://agentexchange.salesforce.com/) ou un administrateur peut ajouter dans le Registre des agents ou un appel Apex au serveur MCP. Ensuite, l'action initie la requête à un serveur MCP externe, reliant les mondes interne et externe de façon structurée. De la même façon, lorsqu'un agent doit communiquer avec un autre agent, le protocole **Agent2Agent (A2A)** facilite cette interaction. Cela permet de créer des systèmes complexes et multi-agents dans lesquels des agents spécialisés peuvent collaborer pour résoudre des problèmes complexes, en favorisant la modularité et la réutilisation.

Les modèles suivants sont organisés autour des thèmes d'intégration de données spécifiques dont les agents ont besoin. Nous allons montrer comment ces modèles sont appliqués pour résoudre des défis distincts en matière de données, depuis la **connexion à des applications externes** en utilisant le MCP jusqu'à l'accès à **des données volumineuses** en masse dans Data 360, en passant par **les enregistrements transactionnels** en temps réel et **les contenus non structurés** en utilisant la puissante combinaison d'accès direct et d'actions formelles dans Data 360.

### 4.1 Modèles d'intégration d'outils

**Problème**

L'efficacité d'un agent dépend de sa capacité à utiliser des outils externes. Cependant, ces outils, des ERP hérités aux applications SaaS modernes, n'ont pas de langage commun. Chacun a une API, un modèle d'authentification et un format de données uniques. Cela oblige les développeurs à s'engager dans un cycle fragile et inévolutif d'élaboration et de gestion d'intégrations de point à point personnalisées pour chaque nouvel outil que l'agent doit utiliser.

**Context**

Prenons l'exemple d'un agent chargé de résoudre une requête d'expédition endommagée. Pour réussir, il doit interagir avec trois systèmes externes différents : il doit interroger **l'API d'**un fournisseur pour vérifier s'il n'y a pas d'inventaire de remplacement, appeler un **partenaire logistique** pour organiser une nouvelle livraison et accéder à un **système financier** pour traiter un crédit. Sans protocole commun, l'agent aurait besoin de trois intégrations distinctes et sur mesure, chacune représentant un point d'échec potentiel. [MCP](#2-interopérabilité-des-agents--a2a-et-mcp) fournit une couche de communication standardisée pour rendre ces interactions transparentes et fiables.

Voici des recettes d'intégration de services externes exposés via MCP à votre agent.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/agent-taxonomy-ambient-agents.png" alt="Recettes pour intégrer des outils MCP" />

**Recette 1:** **Activation des outils externes avec MCP**

**Problème**

Les organisations fonctionnent à la fois avec des systèmes ERP hérités et SaaS modernes, mais leur intégration à un agent est difficile, car il n'existe pas de protocole commun : chaque outil a ses propres API, authentification et modèle de données. Les développeurs finissent par élaborer et gérer des connecteurs point à point personnalisés pour chaque outil, produisant des intégrations fragiles, non évolutives et coûteuses.

**Modèle**

L'agent invoque un outil externe (exposé via MCP) via une action structurée, lui permettant d'utiliser des outils spécialisés au-delà de la plate-forme Salesforce.

**Context**

- L'agent agit en tant que proxy pour une série d'outils qui existent hors de Salesforce Platform.
- Ces outils externes peuvent avoir divers API, mécanismes d'authentification et formats de données.
- Un protocole de communication normalisé est requis pour permettre une interaction transparente entre l'agent et ces outils externes.
- La réutilisation est une préoccupation majeure, car les mêmes outils externes peuvent être utilisés par plusieurs agents à des fins différentes.

**Interactions**

1. **Déclencheur :** Une requête utilisateur ou un événement interne à Agentforce nécessite l'utilisation d'un outil externe.
2. **Intention d'agir :** L'agent Agentforce identifie l'intention et détermine qu'un outil externe basé sur MCP est requis.
3. **Planificateur (interne) :** Le planificateur de l'agent Agentforce sélectionne l'outil ou l'action MCP approprié en fonction de ses instructions configurées et des outils disponibles.
4. **Exécution :** L'agent Agentforce envoie une requête conforme MCP au serveur MCP externe (par exemple, via un appel Apex à un point de terminaison MuleSoft, qui achemine ensuite vers le serveur MCP externe).
5. **Traitement externe :** Le serveur MCP externe traite la requête, interagit avec l'application externe sous-jacente et prépare une réponse conforme MCP.
6. **Résultat**: Le serveur MCP externe renvoie la réponse à l'Agentforce Agent.
7. **Suivi :** L'Agent Agentforce traite la réponse, met à jour son état interne et poursuit sa tâche ou fournit des commentaires à l'utilisateur.

**Compromis**

<table>
  <thead>
    <tr>
      <th>Aspect</th>
      <th>Gain</th>
      <th>Coût</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Flexibilité</td>
      <td>Accès à diverses capacités externes</td>
      <td>Développement initial pour la couche serveur/intégration MCP</td>
    </tr>
    <tr>
      <td>Modularité</td>
      <td>Les capacités des agents sont découplées des outils externes</td>
      <td>Nécessite une conception d'API et une gestion des versions soignées</td>
    </tr>
    <tr>
      <td>Évolutivité</td>
      <td>Utilise l'évolutivité du système externe</td>
      <td>Les performances du système externe deviennent une dépendance</td>
    </tr>
    <tr>
      <td>Standardization</td>
      <td>Protocole normalisé (MCP)</td>
      <td>Adoption et/ou enveloppe</td>
    </tr>
    <tr>
      <td>Sécurité</td>
      <td>Sécurité centralisée pour l'accès externe</td>
      <td>Gestion des identifiants et des stratégies d'accès pour les systèmes externes</td>
    </tr>
    <tr>
      <td>Maintenabilité</td>
      <td>Les mises à jour des outils externes ne nécessitent pas de modification de l'agent. MCP peut signaler des changements</td>
      <td>Coût des changements fréquents</td>
    </tr>
  </tbody>
</table>

### 4.2 Modèles d'intégration de données

La logique de prise de décision d'un agent est aussi solide que ses données sous-jacentes. Pour agir intelligemment, un agent doit avoir une compréhension riche et en temps réel du monde qui l'entoure. Sans architecture d'ingestion de données définie, l'agent ne peut pas accéder ni traiter les informations en temps réel à haut volume qui sont essentielles à son fonctionnement.

<span id="data-integration-patterns"></span>

**Intégration de données transactionnelles avec des agents**

**Problème**

Les agents doivent souvent effectuer des opérations de lecture/écriture à faible latence sur des enregistrements individuels résidant dans des systèmes d'enregistrement (par exemple, mettre à jour une requête ou récupérer un statut de commande). Ces actions nécessitent l'intégrité et la fiabilité des données pour garantir la cohérence du modèle de données sous-jacent. Le principal défi architectural consiste à fournir un schéma sécurisé, en temps réel et évolutif pour cet accès aux données transactionnelles sans créer d'intégrations point à point fragiles.

**Context**

La connexion réussie d'un agent à ces enregistrements nécessite une architecture robuste composée de plusieurs **composants principaux.**

- **Systèmes transactionnels :** Ce sont les sources faisant autorité des données, telles que les systèmes d'enregistrement tels que **Salesforce**, **Workday** ou **SAP,** ou les services hébergés sur des plates-formes telles que **AWS.**
- **Couche d'intégration :** Une couche d'intégration puissante, généralement gérée par **MuleSoft,** est cruciale pour la connexion sécurisée à ces systèmes disparates, la transformation des données et leur exposition à la plate-forme Agentforce.
- **Serveurs MCP :** Pour garantir l'interopérabilité, les agents communiquent avec ces systèmes externes en utilisant la norme MCP. La couche d'intégration peut se connecter à divers **serveurs MCP MuleSoft, Heroku ou tiers** qui hébergent les services ou les agents externes.
- **Échange d'agents :** Ce composant agit comme un annuaire ou un standard téléphonique, permettant à l'agent Salesforce de découvrir et de se connecter en toute sécurité au service externe approprié ou à l'agent approprié pour réaliser sa tâche.

**Recette 1: Opérations directes d'enregistrement via MCP**

**Modèle**

L'agent utilise le protocole MCP pour se connecter à un système de données transactionnelles et effectue des opérations CRUD avec état sur des enregistrements spécifiques identifiés avec des exigences de cohérence immédiates.

**Context**

- Les agents conversationnels et collaboratifs doivent traiter les données du système d'enregistrement dans le flux de travail.
- Le système d'enregistrement est un système externe.
- Les transactions doivent être idempotentes.

**Composants clés**

- **Agentforce Agent&nbsp;:** Avec des rubriques et des instructions pour effectuer une mise à jour transactionnelle. Actions appelle un serveur MCP externe ou un serveur MCP enregistré Agentforce Exchange.
- **Serveur MCP&nbsp;:** Le serveur MCP qui expose les données et la fonction de la transaction (par exemple, <inlinecode>tool=billing.update_record</inlinecode> avec les données d’entrée)
- **Système d'enregistrement externe&nbsp;:** Le système dans lequel le changement d'état se produit

**Interactions**

1. **Déclencheur :** Une commande ou un événement nécessite une transaction dans un enregistrement.
2. **Intention d'agir&nbsp;:** Un Agent Agentforce identifie une intention de changement d'état.
3. **Planificateur (interne)&nbsp;:** Le planificateur choisit un outil MCP.
4. **Exécuter :** L'outil est exécuté après avoir passé les contrôles d'accès au niveau de la politique, de l'enregistrement et du champ.
5. **Résultat :** Le serveur MCP renvoie une réponse
6. **Suivi&nbsp;:** L'Agentforce Agent traite la réponse.

**Compromis&nbsp;:**

<table>
  <thead>
    <tr>
      <th>Aspect</th>
      <th>Gain</th>
      <th>Coût</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Vitesse</td>
      <td>Un appel d'outil</td>
      <td>Plus de frais généraux de gouvernance</td>
    </tr>
    <tr>
      <td>Idempotence et sécurité</td>
      <td>Essais en toute sécurité</td>
      <td>Mise en œuvre pour prendre en charge la déduplication et l'idempotence.</td>
    </tr>
    <tr>
      <td>Évolutivité</td>
      <td>Peut évoluer facilement</td>
      <td>Frais généraux de connexion</td>
    </tr>
    <tr>
      <td>Cohérence</td>
      <td>Clair et explicite</td>
      <td>Atomique</td>
    </tr>
    <tr>
      <td>Sécurité</td>
      <td>Des garde-fous et des politiques peuvent être mis en œuvre.</td>
      <td>Frais généraux d'exploitation pour cascader les changements de politique</td>
    </tr>
    <tr>
      <td>Observabilité</td>
      <td>La corrélation et l'audit sont disponibles pour l'exploitation.</td>
      <td>Augmentation des coûts de télémétrie</td>
    </tr>
  </tbody>
</table>

**Recette 2: Orchestration complexe via l'API MuleSoft**

**Modèle**

L'agent exploite l'API MuleSoft pour des transactions atomiques complexes, multi-étapes et inter-systèmes. Cela fournit un point de terminaison unique et régi, garantissant un traitement de bout en bout fiable et évitant les problèmes de cohérence, de fiabilité, de latence et de données associés aux appels directs à des systèmes individuels.

**Context**

- Les agents conversationnels et autonomes doivent souvent effectuer plusieurs opérations de manière fiable.
- Une transaction contient plusieurs systèmes transactionnels et opérations.
- Les workflows nécessitent des transactions/annulations, des réessais et l'application de politiques.
- Les besoins en transactions sont en temps réel, idempotents, observables et conformes.

**Interactions**

1. **Déclencheur :** Une commande ou un événement se produit, nécessitant une transaction complexe.
2. **Intention d'agir&nbsp;:** L'Agentforce Agent identifie l'intention.
3. **Planificateur (interne)&nbsp;:** Le planificateur choisit une [action invocable pour l'API ou l'action API](https://help.salesforce.com/s/articleView?id=platform.api_catalog_activate_agent_topics_and_agent_actions.htm&type=5).
4. **Exécution&nbsp;:** L'API est exécutée et une réponse renvoyée.
5. **Suivi&nbsp;:** L'Agentforce Agent traite la réponse.

**Compromis**

<table>
  <thead>
    <tr>
      <th>Aspect</th>
      <th>Gain</th>
      <th>Coût</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Vitesse</td>
      <td>Un appel pour plusieurs opérations distribuées</td>
      <td>Développement et frais généraux opérationnels</td>
    </tr>
    <tr>
      <td>Idempotence et sécurité</td>
      <td>Sécurité des tentatives / prise en charge SAGA</td>
      <td>Complexité</td>
    </tr>
    <tr>
      <td>Évolutivité</td>
      <td>Peut évoluer facilement, peut être asynchrone</td>
      <td>Cohérence éventuelle pour l'asynchrone.</td>
    </tr>
    <tr>
      <td>Sécurité</td>
      <td>Politiques dans la couche API</td>
      <td>Frais généraux d'exploitation pour cascader les changements de politique</td>
    </tr>
    <tr>
      <td>Observabilité</td>
      <td>Corrélation et audit disponibles pour le traçage</td>
      <td>Augmentation des coûts de télémétrie</td>
    </tr>
  </tbody>
</table>

**Intégration de données analytiques avec des agents**

**Problème**

Les organisations ont investi massivement dans l’infrastructure analytique (entrepôts de données et lacs, systèmes d’analyse en temps réel et plates-formes d’intelligence économique). Pourtant, les agents IA restent déconnectés de ces systèmes. Cela crée une lacune dans la capacité d'un agent à obtenir un contexte enrichi (par exemple, un client a retourné des pièces trois fois au cours du dernier trimestre) pour l'aider à prendre de meilleures décisions (dans le cas présent, l'escalade).

**Context**

L'intelligence opérationnelle d'un agent est dérivée de sa capacité à synthétiser des informations à partir de sources et de formats de données fondamentalement différents. Par conséquent, ce modèle architectural n'est pas conçu pour un cas d'utilisation unique, mais comme un cadre d'ingestion de données de base. Un agent efficace doit être équipé pour traiter des sources structurées afin d'effectuer une analyse logique pilotée par les données. Un agent doit avoir accès à des fils structurés à haut volume. Cela inclut l'intégration à des **lacs de données** d'entreprise (via l'intégration zéro copie à Data 360), le traitement de flux de données **transformés en middleware** ou l'ingestion de fichiers par lot tels que des **CSV**.

**Recette 1 : Lacs de données intégrés via Data 360 Zero-Copy**

**Problème :**

Les organisations doivent faire face à des coûts élevés en utilisant des pipelines de données traditionnels pour copier, gérer et transformer des données analytiques stockées dans des lacs de données (par exemple Snowflake). Historiquement, les analyses étaient en grande partie réalisées hors ligne, ce qui entraînait des occasions manquées d'intervenir en temps opportun.

**Modèle**

L'agent interroge les données zéro copie (et les connaissances calculées) disponibles dans Data 360 au lieu d'interroger les entrepôts de données externes pour des connaissances critiques. Cela aide les agents à fonder les données transactionnelles et analytiques pour une meilleure prise de décision.

**Context**

- Votre organisation stocke les données clients et opérationnelles dans des entrepôts de données et des lacs.
- Vos agents doivent avoir accès à des métriques agrégées, à des tendances historiques et à des connaissances analytiques.
- Le contexte de votre agent nécessite des données transactionnelles et analytiques (tenez compte du besoin d'un agent de recherche en données sur les tendances historiques).

**Interactions**

1. **Déclencheur :** Un agent reçoit une requête concernant une connaissance qui nécessite d'accéder à des données analytiques ou à une connaissance calculée.
2. **Exécution&nbsp;:** L'agent exécute une action qui appelle Data 360 Calculated Insights via l'API Query, et l'information calculée est renvoyée.
3. **Suivi&nbsp;:** L'Agentforce Agent traite la réponse.

**Compromis**

<table>
  <thead>
    <tr>
      <th>Aspect</th>
      <th>Gain</th>
      <th>Coût</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Mouvement de données</td>
      <td>Aucun; zéro copie</td>
      <td>Calculer le coût</td>
    </tr>
    <tr>
      <td>Latence</td>
      <td>Passant de jours ou de semaines à un temps quasi réel</td>
      <td>SLA</td>
    </tr>
    <tr>
      <td>Évolutivité</td>
      <td>Volume de données illimité</td>
      <td>Calculer le coût</td>
    </tr>
  </tbody>
</table>

**Recette 2 : Déclenchement d'actions à partir de flux de données**

**Problème**

Les organisations génèrent en permanence des informations précieuses à partir des activités commerciales telles que les visites de sites Web, les appels, les réunions, les chats et les données de capteurs. Cependant, lorsque ces interactions sont disponibles ou récupérées à partir d'entrepôts de données, les connaissances critiques sont perdues et l'opportunité d'intervention rapide est passée. Par conséquent, les organisations passent à côté de la majorité de l'intelligence actionnable requise en temps réel, qui est souvent enfouie dans ces flux éphémères. Cela entraîne des écarts, des opportunités d’accompagnement manquées et des décisions prises sans contexte complet.

**Modèle**

L'agent reçoit des connaissances en temps réel ou en temps quasi réel à partir de [connaissances en continu](https://help.salesforce.com/s/articleView?id=data.c360_a_create_streaming_insight.htm&language=en_US&type=5) ou d'une [connaissance en temps](https://help.salesforce.com/s/articleView?id=data.c360_a_create_real_time_insight.htm&language=en_US&type=5) réel dans Data 360 via une action de données, ou l'agent accède à une connaissance en continu en temps réel en interrogeant un serveur MCP qui s'interface avec un moteur de traitement en temps réel tel que Apache Flink.

**Context**

- Les systèmes de streaming tels que les événements de plate-forme, l'API Pub/Sub et RTEM génèrent d'énormes quantités de données de flux.
- Les systèmes de traitement de flux tels que Data 360 et Apache Flink traitent ces événements individuels à mesure qu'ils arrivent.
- Agentforce doit interroger les systèmes de flux (par exemple, la transcription la plus récente de 30 secondes pour la réunion en direct avec un contexte supplémentaire) ou est déclenché par une action de données (par exemple, la détection de fraude).
- Il faut agir en temps quasi réel et à faible latence.

**Interactions**

1. **Émettre un flux&nbsp;:** Le système source émet un flux continu de données.
2. **Traitement du flux&nbsp;:** Les moteurs de traitement de flux tels que Data 360 ou Apache Flink traitent les informations.
3. **Transformer&nbsp;:** Les connaissances sont agrégées, transformées et synthétisées en données sensibles aux agents dans un middleware (pour une transformation complexe) ou dans Data 360.
4. **Événement d'analyse de flux&nbsp;:** Une action Data 360 Data est déclenchée pour des données synthétisées (par exemple, une transcription d'un flux audio de 30 secondes).
5. **Enrichir :** Un agent ajoute un contexte et détecte une intention.
6. **Exécuter :** L'agent exécute l'action.
7. **Suivi&nbsp;:** L'agent attend la prochaine analyse en continu.

**Compromis**

<table>
  <thead>
    <tr>
      <th>Aspect</th>
      <th>Gain</th>
      <th>Coût</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Latence</td>
      <td>Disponible en quelques secondes</td>
      <td>Coût de calcul et d'implémentation</td>
    </tr>
    <tr>
      <td>Couplage</td>
      <td>Les producteurs sont indépendants des consommateurs.</td>
      <td>Plus difficile à déboguer et à tracer</td>
    </tr>
    <tr>
      <td>Évolutivité</td>
      <td>Peut évoluer</td>
      <td>Limites</td>
    </tr>
    <tr>
      <td>Commande</td>
      <td>Élaboration du contexte incrémentiel</td>
      <td>Arrivée hors ordre</td>
    </tr>
    <tr>
      <td>Valeur</td>
      <td>Insight en temps quasi réel</td>
      <td>Frais généraux de gouvernance et de conformité</td>
    </tr>
  </tbody>
</table>

**Intégrer des données sémantiques avec des agents**

Les organisations ont des artefacts métier (catalogues, manuels, politiques, graphes de connaissances, cartes des relations) sous différents formats et formes. Pour dépasser la simple exécution de tâches et s'engager dans un raisonnement sophistiqué, les agents doivent être capables de comprendre ces données là où sont stockées la plupart des Knowledge humaines.

**Recette 1: RAG: Libérer la puissance des données non structurées pour les agents**

**Problème**

Les organisations possèdent souvent des informations non accessibles à la recherche qui empêchent les agents d'y accéder en toute confiance. Cette lacune entraîne souvent des réponses incomplètes de la part des agents, n'ayant pas la profondeur contextuelle et les citations vérifiables nécessaires pour établir Trust. Par conséquent, il est clairement nécessaire d'adopter une méthode normalisée pour permettre aux agents de récupérer de façon cohérente des contenus pertinents et précis sur le plan sémantique.

**Modèle**

Ce schéma fournit l'architecture permettant aux agents d'ingérer et d'interpréter une grande variété d'informations non structurées, depuis les documents internes jusqu'aux contenus Web publics. Accorder à un agent l'accès à ces données est essentiel pour libérer des capacités avancées telles que l'analyse du sentiment du marché, le résumé des documents et l'étude des concurrents.

**Context**

- Les connaissances sont dans des fichiers sous différents formats et formes.
- Le contenu redondant est répandu dans ces documents.
- Un agent a besoin d'informations précises qui peuvent être citées.
- Knowledge change fréquemment. Par conséquent, les fichiers doivent être actualisés et réindexés.

**Interactions**

Le contenu ne peut pas être ingéré ou utilisé par l'agent en l'état. Le contenu doit être segmenté, incorporé, stocké dans une base de données vectorielle et indexé avant d'être récupéré et utilisé par les agents.

**Ingérer et préparer**

1. **Explorer et ingérer des sources :** Les sources peuvent être identifiées de deux façons : manuellement, par exemple en chargeant un fichier PDF, ou par leur emplacement, par exemple AWS S3.
2. **Chunking :** Le contenu ingéré est divisé en segments plus petits et faciles à gérer pour faciliter le traitement et la récupération efficaces. Il s'agit d'une étape cruciale pour le GCR, car elle garantit que seuls les éléments d'information les plus pertinents sont récupérés, plutôt que des documents complets.
3. **Embedding :** Chaque segment est ensuite converti en une représentation numérique appelée _incorporation_ en utilisant un modèle de langage spécialisé. Ces incorporations capturent le sens sémantique du texte, ce qui permet des recherches basées sur la similarité.
4. **Stockage vectoriel :** Les incorporations sont stockées dans un magasin de vecteurs Data 360, une base de données spécialisée optimisée pour les recherches de similarité très performantes. Cela permet à l'agent de retrouver rapidement le contenu associé.
5. **Indexation :** Le contenu et ses incorporations sont indexés dans le magasin vectoriel, ce qui facilite leur recherche.

**Fonctions du récupérateur Data 360**

- **Récupérer le contenu :** Cette fonction prend une requête en entrée et effectue une recherche sémantique dans le magasin vectoriel Data 360 pour trouver les segments de contenu les plus pertinents.
- **Filtrer le contenu :** Cette fonction permet de filtrer les contenus récupérés en fonction de métadonnées, telles que le type de document, l'auteur ou la date, afin d'affiner les résultats.
- **Classer le contenu :** Cette fonction classe les segments de contenu récupérés en fonction de leur score de similarité (recherche vectorielle), de leur score par mot-clé ou d'une combinaison des deux (recherche hybride).

**Récupérer et générer**

- **Requête :** Lorsqu'un agent a besoin d'informations, il formule une requête qui est également incorporée à un vecteur.
- **Recherche sémantique :** L'agent effectue une recherche sémantique par rapport au magasin vectoriel Data 360, en comparant l'incorporation de la requête aux incorporations des segments de contenu stockés. Cela récupère les segments les plus pertinents sur le plan sémantique en fonction du score vectoriel ou du score hybride (vecteur et mot-clé combinés).
- **Génération augmentée par récupération (RAG) :** Les segments de contenu récupérés sont ensuite fournis en contexte aux Agentforce avec la requête d'origine. Le LLM utilise ce contexte pour générer une réponse précise, exacte et citable.
- **Réponse et citation :** L'agent présente la réponse générée, souvent avec des citations aux documents sources ou aux liens Web d'origine, pour établir Trust et permettre la vérification.

**Compromis**

<table>
  <thead>
    <tr>
      <th>Aspect</th>
      <th>Gain</th>
      <th>Coût</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Précision</td>
      <td>Confiance accrue (réponses ancrées avec citation)</td>
      <td>Conservation et hygiène des documents</td>
    </tr>
    <tr>
      <td>Récupération</td>
      <td>Gère le langage naturel et les mots-clés</td>
      <td>Plus de stockage, effort de réglage</td>
    </tr>
    <tr>
      <td>Sécurité</td>
      <td>Peut imposer l'accès privilégié</td>
      <td>Charge d'exécution, complexité du cache</td>
    </tr>
    <tr>
      <td>Chunking</td>
      <td>Meilleure pertinence</td>
      <td>Prétraitement et réglage supplémentaires</td>
    </tr>
    <tr>
      <td>Versioning</td>
      <td>Filtre les connaissances obsolètes</td>
      <td>Coûts de maintenance et de gouvernance</td>
    </tr>
  </tbody>
</table>

**Recette 2: Graphiques de données: Données de graphes structurés pré-curatées pour les agents**

**Problème**

Les organisations possèdent souvent des données de relations cloisonnées qui empêchent un agent de les récupérer. Ce problème entraîne fréquemment des réponses incomplètes de la part des agents qui manquent de détails contextuels suffisants pour établir Trust sur la façon dont les différentes entités sont connectées, ou entraîne des délais lorsque les agents doivent récupérer des informations à partir de plusieurs bases de données.

**Modèle**

Ce schéma fournit l'architecture permettant aux agents d'ingérer et d'interpréter une grande variété d'informations sur les relations structurées et semi-structurées, depuis les données CRM internes jusqu'aux graphiques Knowledge externes. Accorder à un agent l'accès à ces données est la clé pour débloquer des capacités avancées telles que les vues Customer 360, l'analyse des dépendances complexes et l'élaboration dynamique du contexte.

**Context**

1. Les données des relations sont dispersées entre divers systèmes et formats.
2. Les agents doivent comprendre les connexions entre les entités (par exemple, un client, ses requêtes, ses commandes et les produits associés).
3. Les graphiques Knowledge et les modèles de données connectées sont essentiels pour comprendre les relations complexes.
4. L'agent a besoin d'informations précises sur les relations des entités qui peuvent être citées.

**Interactions**

Les données relationnelles doivent être harmonisées et représentées dans une structure graphique avant d'être interrogées et utilisées efficacement par les agents.

**Ingérer et préparer**

1. **Explorer et ingérer des sources :** Les sources de données (par exemple, systèmes CRM, ERP, API externes et fichiers CSV) sont identifiées et ingérées dans Data 360.
2. **Harmonisation :** Les données brutes sont mappées avec des objets modèle de données (DMO) dans Data 360, ce qui standardise leur structure et crée une vue unifiée.
3. **Résolution de l'identité :** Les profils clients dupliqués sont consolidés et les enregistrements associés liés pour créer une vue unique et précise de chaque client.
4. **Création de graphe de données :** Les objets modèle de données sont connectés pour former un graphique de données, qui représente les relations entre différentes entités (par exemple, un objet modèle de données client est connecté à un objet modèle de données requête, qui est connecté à un objet modèle de données produit). Ce graphe permet une traversée efficace des relations.
5. **Indicateurs calculés :** Les métriques agrégées et les attributs dérivés (par exemple, l'historique d'achat total d'un client) sont calculés et ajoutés au graphique des données pour un contexte plus riche.

**Récupérer et générer**

1. **Requête :** Lorsqu'un agent a besoin d'informations impliquant des relations entre des entités, il formule une requête dans le graphique de données (par exemple, « Quelles sont toutes les requêtes ouvertes pour ce client et quels produits lui sont associés ? »).
2. **Parcours de graphe et API de requête :** L'agent utilise l'API Data 360 Query pour traverser le graphique de données et récupérer les enregistrements connectés, les connaissances calculées et les attributs pertinents basés sur la requête.
3. **Génération contextuelle :** Les données sensibles aux relations récupérées sont ensuite fournies en contexte aux Agentforce avec la requête d'origine. Le LLM utilise ce contexte enrichi pour générer une réponse précise, exacte et pouvant être citée qui reflète l'interconnexion des données.
4. **Réponse et citation :** L'agent présente la réponse générée, souvent avec des références aux enregistrements ou aux relations spécifiques dans le graphique de données qui ont éclairé la réponse, afin d'instaurer Trust et de permettre la vérification.

**Compromis**

<table>
  <thead>
    <tr>
      <th>Aspect</th>
      <th>Gain</th>
      <th>Coût</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Précision</td>
      <td>Confiance accrue (réponses ancrées avec des relations vérifiables)</td>
      <td>Harmonisation des données et effort de modélisation des graphiques</td>
    </tr>
    <tr>
      <td>Récupération</td>
      <td>Gère les requêtes relationnelles complexes</td>
      <td>La traversée de graphe peut coûter cher en calcul pour des graphes très volumineux</td>
    </tr>
    <tr>
      <td>Sécurité</td>
      <td>Peut appliquer l'accès privilégié basé sur les relations</td>
      <td>Surcharge d'exécution, contrôle d'accès complexe</td>
    </tr>
    <tr>
      <td>Profondeur du contexte</td>
      <td>Compréhension riche et globale des entités et de leurs connexions</td>
      <td>Prétraitement et réglage supplémentaires pour l'optimisation des graphiques</td>
    </tr>
    <tr>
      <td>Maintenabilité</td>
      <td>Modèle de données centralisé pour les relations</td>
      <td>Alignement continu des objets modèle de données avec l'évolution des besoins métiers</td>
    </tr>
  </tbody>
</table>

## Conclusion

L’entreprise se situe à l’orée d’une nouvelle ère d’automatisation et d’intelligence, dirigée par les agents IA. De la gestion des simples requêtes des clients à l'exécution autonome de stratégies métiers complexes, les agents promettent de redéfinir la productivité et l'engagement des clients. La plate-forme Salesforce Agentforce offre les bases essentielles, de confiance, de cette transformation. Avec une solide suite d'outils déclaratifs et pro-code, une plate-forme de données unifiée, et un engagement envers des normes ouvertes via A2A et MCP, Agentforce fournit une fondation complète et de confiance pour élaborer chaque type d'agent. Cette architecture permet aux organisations de déployer des agents intelligents, orientés vers des objectifs, qui agissent en tant que partenaires connectés, et non de façon isolée, pour favoriser la réussite commerciale mesurable.

## Annexe

### Élaboration d'agents avancés avec Agentforce : Ce que vous devez savoir

Salesforce fournit un ensemble puissant et intégré d'outils, unifiés par la plate-forme Agentforce, qui servent de base à l'élaboration d'agents sophistiqués. Les recettes et les exemples de ce document supposent une familiarité avec les capacités de la plate-forme Agentforce et la façon dont les agents interopèrent. Cette section offre une mise à jour sur les composants clés que vous devez comprendre pour tirer le meilleur parti des recettes et des modèles de ce document.

### 1\. Capacités de la plate-forme Agentforce

Cette section présente les capacités de base de la plate-forme, qui sont essentielles pour les architectes et développeurs qui élaborent des agents sur Agentforce.

- **Flux Salesforce :** L'outil principal pour définir la logique de l'agent. Son interface visuelle déclarative est idéale pour orchestrer les étapes qu'un agent va suivre.
- **Apex :** Fournit la puissance d'une logique personnalisée complexe, la gestion des états pour les agents autonomes et des intégrations complexes
- **Événements de plate-forme :** Le système nerveux des agents proactifs et collaboratifs, servant de couche de transport pour le protocole A2A.
- **Data 360 :** la mémoire unifiée à long terme de l'agent. Il fournit le contexte nécessaire à une action intelligente et constitue la base de la génération augmentée de récupération (RAG).
- **MuleSoft :** Le pont de l'agent vers le monde extérieur, qui permet à la fois l'intégration système et la communication entre les agents de plate-forme via MCP.
- **Slack :** Une surface principale pour l'interaction homme-agent, y compris les tâches, les notifications et les approbations
- **Agentforce Chat Client:** L'interface personnalisable et intégrable pour les agents conversationnels destinés aux clients

### 2\. Interopérabilité des agents : A2A et MCP

Pour que les agents soient vraiment efficaces, ils ne peuvent pas exister dans un silo. Agentforce adopte deux schémas d'interopérabilité de base:

- **Communication Agent2Agent (A2A):** Ce protocole régit la communication entre les agents au sein de l'écosystème Salesforce. La plate-forme Agentforce agit à la fois en tant que **client A2A et** en tant que serveur, respectivement pour soumettre et écouter les requêtes, ce qui est crucial pour les essaims d'agents collaboratifs. Les agents peuvent être configurés avec des **agents associés** pour découvrir et invoquer d'autres agents avec des compétences spécifiques, créant ainsi un système dynamique et extensible. Les événements de plate-forme servent de mécanisme de transport durable et asynchrone pour ces messages A2A.

- **Model Context Protocol (MCP) :** Cette [norme](https://modelcontextprotocol.io/docs/getting-started/intro) garantit que les agents ne sont pas verrouillés sur une plate-forme unique. MCP définit un format de message commun qui permet aux agents de communiquer en s'appuyant sur différentes infrastructures. Dans ce modèle, **Agentforce agit en tant que client MCP.** Par exemple, un agent Salesforce peut interroger un agent externe spécialisé dans les calculs logistiques complexes en lui envoyant une requête conforme MCP. MuleSoft sert de passerelle, transformant la requête A2A interne en appel d'API externe au format MCP, ce qui garantit une interopérabilité transparente dans l'ensemble de l'entreprise.
