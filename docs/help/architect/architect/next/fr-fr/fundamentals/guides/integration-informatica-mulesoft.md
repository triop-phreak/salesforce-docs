---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 075d27f45dddbd250cf597e1d40db51c3cb4337a232e01ca2f6f7ed68d684c28
title: Exploiter MuleSoft et Informatica
collection: architect
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/architect/next/fr-fr/fundamentals/guides/integration-informatica-mulesoft.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/fr-fr/fundamentals/guide/integration-informatica-mulesoft.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 067dedea962a97c4c625463bd9d06dd32f0661fe1839fe746d8bea35bedd7c47
products:
  - Fondamentaux
  - Architect Site Content Repo
updated_at: 2026-04-01T00:00:00Z
---
# Tirer parti de MuleSoft et Informatica : « Mieux ensemble »

Ce document fournit une infrastructure pour la connectivité des applications en temps réel et la gestion des données en utilisant MuleSoft et Informatica.

## Infrastructure pour la connectivité des applications en temps réel et la gestion des données

## Vue d'ensemble

MuleSoft et Informatica constituent les piliers fondamentaux d'une stratégie d'intégration moderne et performante. Bien que les deux résident dans le même écosystème, ils résolvent des défis architecturaux distincts. Les grandes entreprises déploient ces plates-formes en parallèle afin de créer un cadre complet « Better Together » qui répond à l'éventail complet des besoins en données et en applications.

Les organisations les plus agiles réussissent en découplant la gestion des données de la connectivité des applications. MuleSoft et Informatica agissent en tant que partenaires spécialisés. MuleSoft offre des expériences applicatives sécurisées, performantes et interactives via une architecture basée sur le service, tandis qu'Informatica garantit l'intégrité, la qualité et la gouvernance des données à grande échelle. Les architectes tirent parti des deux pour appliquer le moteur approprié à chaque modèle d'intégration, optimisant à la fois la performance et l'évolutivité à long terme.

## Produits concernés

<table style="border:none;width:100%">
  <tbody>
    <tr style="border:none">
      <td style="text-align:center;vertical-align:middle;border:none;padding:0.25rem 0"><img style="border:none;margin:2rem 0rem;width:52px;height:52px;object-fit:contain" src="https://architect.salesforce.com/ns-assets/logos/mulesoft-new.png" alt="MuleSoft"></td>
      <td style="vertical-align:middle;border:none;padding:0.25rem 0"><a href="https://www.salesforce.com/mulesoft/">MuleSoft</a> est la plate-forme d'intégration leader de Salesforce. Elle permet aux organisations de connecter des applications, des données et des appareils entre des environnements sur site et cloud. MuleSoft fournit aux TI les outils nécessaires pour déverrouiller les données entre les systèmes, développer des infrastructures d'intégration et d'automatisation évolutives, et créer rapidement des expériences connectées et différenciées.</td>
    </tr>
    <tr style="border:none">
      <td style="text-align:center;vertical-align:middle;border:none;padding:0.25rem 0"><img style="border:none;margin:2rem 0rem;width:52px;height:52px;object-fit:contain" src="https://architect.salesforce.com/ns-assets/logos/informatica.png" alt="Informatica"></td>
      <td style="vertical-align:middle;border:none;padding:0.25rem 0"><a href="https://www.informatica.com/salesforce.html">Informatica</a> est une plate-forme leader de gestion et d'intégration de données d'entreprise. Il aide les organisations à collecter, gérer, intégrer et analyser les données de diverses sources. Il utilise des processus ETL (Extract, Transform, Load) pour fournir les données connectées et fiables nécessaires à l'alimentation des analytiques modernes et des agents IA autonomes.</td>
    </tr>
  </tbody>
</table>

## Points à retenir

**Tirez parti de MuleSoft et Informatica en tant que partenaires spécialisés.** MuleSoft et Informatica sont deux piliers fondamentaux d'une stratégie d'intégration moderne. Les entreprises sophistiquées ont besoin des deux pour répondre à des besoins architecturaux complexes. Ces plateformes offrent une valeur maximale lorsqu'elles sont utilisées côte à côte. Cette approche combinée dissocie la connectivité des applications de la gestion des données, ce qui garantit que les architectes choisissent la plate-forme et le schéma appropriés pour l'évolutivité à long terme.

**MuleSoft est leader dans les modèles de connectivité applicative :**

* **Médiation et gouvernance des API en temps réel**: MuleSoft fournit les bases d'une approche de connectivité pilotée par l'API. Il gère et sécurise les interactions synchrones et asynchrones via des API d'expérience, de processus et système.

* **Gestion et orchestration des événements**: MuleSoft consomme et publie des événements à travers Salesforce et des files d'attente externes. Il orchestre des processus métiers complexes à plusieurs étapes dans lesquels le flux de contrôle, la latence et la justesse transactionnelle sont essentiels.

* **Fiabilité transactionnelle :** MuleSoft garantit l'intégrité des données dans les transactions de courte durée (par exemple, la création d'un enregistrement client à travers les systèmes CRM et ERP) lorsque les échecs nécessitent une restauration immédiate ou un traitement spécifique des erreurs.

* **Automatisation des agents IA et des workflows :** MuleSoft Agent Fabric prend en charge plusieurs piliers pour l'entreprise agentique (découverte, orchestration, gouvernance et observabilité) avec des produits inclus dans sa plate-forme MuleSoft Anypoint.

**Informatica est leader sur les modèles de gestion des données.**

* **Mouvement et transformation des données à grande échelle**: Informatica optimise les processus Extraire, Transformer, Charger (ETL) ou Extraire, Charger, Transformer (ELT) pour des jeux de données massifs, le domaine traditionnel de l'entreposage de données et de l'ingestion de lac de données.

* **Qualité des données, lignage et gouvernance**: Informatica fournit des capacités de niveau entreprise pour la qualité des données et le profilage. Il suit la filiation des données de la source à la consommation et applique des stratégies de gouvernance des données de longue durée dans l'ensemble de l'entreprise.

* **Gestion des données principales (MDM)**: Informatica crée et gère la « source de vérité unique » des entités de données clés (client, produit, fournisseur, et autres) en consolidant les données de systèmes différents.

**Stratégie d'intégration**: Lors de la sélection de MuleSoft ou d'Informatica, une entreprise doit d'abord évaluer la stratégie d'intégration requise pour le cas d'utilisation. Ils doivent déterminer si le projet priorise la cohérence des données ou l'exposition au service. La réponse détermine quelle plate-forme fournit la base du cadre de capacité d'intégration.

**Sélection de la plate-forme**: Les architectes doivent évaluer l'exigence principale du cas d'utilisation. Les processus interactifs composés à partir de services indépendants nécessitent MuleSoft. Inversement, le mouvement, la transformation et la gestion de données en masse nécessitent Informatica. Les architectures complexes peuvent nécessiter les deux.

## MuleSoft et Informatica : Mieux ensemble

Pour réussir dans la nouvelle ère agentique, les entreprises doivent répondre à deux exigences critiques:

1. **Connectivité dynamique :** C'est là que MuleSoft excelle. Il fournit la couche d'orchestration en temps réel. Il gère la connexion d'état des applications, des API et des agents pour prendre en charge les processus métiers. MuleSoft permet à l'ensemble de l'écosystème de réagir immédiatement à un moment clé pour l'entreprise.
2. **Contexte de confiance (données fiables) :** C'est la force d'Informatica. Informatica fournit la couche de gestion des données. Il exécute l'ingestion et la réplication à grande échelle des données, tout en fournissant la couche Trust cruciale - la gouvernance, la maîtrise et la garantie de la haute qualité et de la fiabilité des données.

<img src="https://architect.salesforce.com/ns-assets/better-together-slide.png" alt="Diagramme MuleSoft et Informatica mieux ensemble" style="width:100%;border:1px solid #e5e5e5;margin-top:1rem;margin-bottom:1rem" />

Les sections suivantes montrent comment MuleSoft et Informatica travaillent ensemble à travers les piliers fondamentaux clés : intégration, gestion des données, orchestration et gouvernance des agents.

### Intégration : Combler le fossé entre les applications et les silos de données

Pour chaque entreprise moderne, la réussite des opérations repose sur l'intégration d'applications et de plans de données. Les plates-formes d'intégration d'applications et d'intégration de données sont complémentaires, pas interchangeables. Tenter de tirer parti de l'un sans l'autre crée des angles morts opérationnels et des blocages.

Les lacunes des approches d'intégration cloisonnées sont évidentes.

**1\. Intégration d ' applications sans gouvernance robuste des données**

La connexion d'applications, ou intégration d'applications, permet à l'entreprise de déplacer rapidement les processus et les transactions entre les systèmes. Cependant, si cette couche d'exécution n'a pas une vue unifiée, régie et fiable des données sous-jacentes, les actions qui en résultent, quelle que soit la vitesse, seront basées sur des informations fragmentées, incohérentes ou obsolètes.

Les organisations peuvent orchestrer des processus rapidement, mais sans données de confiance, les décisions restent à haut risque. Les interactions incohérentes des clients, la gestion des stocks et les rapports financiers découlent de l'absence de « source de vérité unique », ce qui entraîne des inefficacités et une exposition réglementaire.

MuleSoft atténue ce risque en fournissant une conformité prête à l'emploi pour les industries hautement réglementées, avec des certifications actives telles que FedRAMP, ISMAP, HITRUST, SOC 1/2/3 et ISO 27001\. Cependant, même lorsque la couche d'application communique en toute sécurité, elle peut partager des données incohérentes.

**2\. Intégration et gestion des données sans intégration d’application agile**

La priorité accordée aux plates-formes d'intégration et de gestion des données, notamment via un puissant entrepôt de données ou un système de gestion des données principales (MDM), est essentielle pour nettoyer, standardiser et unifier les données. Ces plates-formes créent une source de vérité unique : une vue fiable et globale d'entités telles que des clients, des produits ou des fournisseurs.

Bien que les données soient propres, consolidées et fiables, les mécanismes permettant de réinjecter son intelligence dérivée dans les processus métiers live et les applications accessibles aux clients sont lents ou inexistants. Sans intégration d'applications, l'entreprise ne peut pas traduire une seule source de vérité en action en temps réel. Des données de grande qualité sont en arrière-plan, incapables d'influencer une décision commerciale immédiate, une interaction de service personnalisée ou un ajustement critique de la chaîne d'approvisionnement. Le renseignement existe, mais le pipeline opérationnel reste bloqué.

**La solution globale : MuleSoft et Informatica ensemble**

MuleSoft et Informatica offrent un cadre unifié de premier plan pour les opérations commerciales pilotées par les données.

Cet alignement architectural garantit :

* **Action en temps réel**: MuleSoft fournit le mécanisme agile pour exposer ces données approuvées via des API sécurisées. Grâce à la connectivité pilotée par l'API, il intègre la source de vérité unique d'Informatica directement dans les applications et les processus métiers critiques. Cela permet à l'entreprise d'agir en temps réel sur la base de la source de vérité unique fournie par Informatica.

* **Contexte de confiance**: Informatica, en tant que leader de la gestion des données cloud, garantit que les données qui transitent dans l'entreprise sont propres, cohérentes, régies et conformes. Il crée un contexte de confiance en maîtrisant les données, en activant l'assurance qualité et en facilitant la gouvernance des données d'entreprise.

##### Le moment « Data-to-Agent »

Cette intégration permet aux clients de s'approprier le moment Data-to-Agent. C'est l'objectif ultime: lorsqu'un employé (un agent) ou un système automatisé doit agir, le système fournit instantanément le contexte complet, fiable et en temps réel nécessaire pour réussir. Cette puissante synergie transforme les données d'un simple actif historique en flux d'intelligence dynamique et actionnable, qui génère des résultats commerciaux supérieurs et un avantage concurrentiel.

#### MuleSoft pour l'intégration d'applications

MuleSoft fournit un cycle de vie d'intégration complet piloté par l'IA. Avec MuleSoft Vibes, les développeurs peuvent utiliser des invites en langage naturel pour concevoir des API, élaborer des intégrations et générer des tests unitaires. La plate-forme prend en charge le développement dans n'importe quel IDE, y compris Cursor ou VSCode, en utilisant des serveurs MCP locaux pour accélérer la livraison.

L'architecture est centrée sur la connectivité extensible : un pont universel qui connecte les agents IA, les applications SaaS, les systèmes hérités et les partenaires. Cette plate-forme unique garantit que n'importe quel actif peut soutenir l'entreprise en temps réel, quel que soit son emplacement.

La connectivité sans surveillance crée un risque. C'est pourquoi nous permettons aux équipes d'enregistrer, de sécuriser et d'observer chaque actif et application. En offrant un ensemble d’outils IA complet, nous donnons à l’informatique une visibilité et des garde-fous pour gérer le cycle de vie des applications en toute confiance.

MuleSoft prend également en charge l'écosystème élargi avec les échanges B2B et EDI au niveau de l'entreprise. Cette intégration simplifie la gestion des partenaires tout en préservant la conformité de bout en bout.

En fin de compte, MuleSoft garantit que chaque partie de l'entreprise est non seulement connectée, mais gouvernée et prête à agir en temps réel.

#### Informatica pour l'intégration de données

La vélocité des affaires requiert une base de confiance. Informatica garantit que l'entreprise agit sur des données fiables et de haute qualité, évitant ainsi les risques liés à des insights rapides mais peu fiables.

La plate-forme Informatica peut transformer des données brutes en actifs prêts pour l'entreprise. Son environnement à faible code facilite la mise à l'échelle instantanée sans augmenter les effectifs. Avec plus de 300 connecteurs prédéfinis prenant en charge tous les styles d’intégration, y compris ETL, ELT et ETL inverse, il peut intégrer, gouverner et préparer pratiquement toutes les données existantes pour des initiatives pilotées par l’IA.

### Trusted Data Management Foundation pour l’IA

Informatica est la puissance de la gestion des données, essentielle à la réussite de l’IA. Il fournit une suite complète de capacités, du catalogage à la gouvernance, qui transforme les organisations riches en données en organisations guidées par l'analyse.

L’IA est aussi efficace que les données qui l’alimentent. Pour la plupart des organisations, ces données sont cloisonnées, dupliquées et incohérentes. Cela représente un risque important, car les données « sales » entraînent un rendement IA peu fiable.

C'est là qu'Informatica MDM excelle. Au lieu de simplement connecter des données, nous les unifions. Il brise les silos déconnectés pour créer une vue à 360° des clients, des produits et des fournisseurs, établissant une source de vérité unique et fiable. Cette vue unifiée permet aux équipes de prendre en toute confiance des décisions pilotées par l’IA sans débattre de la précision des données.

Informatica est essentiel pour initier l’IA et faire évoluer une fondation Intelligence artificielle approuvée dans l’ensemble de l’entreprise.

Mieux encore, Informatica a automatisé les opérations de levage. Avec CLAIRE GPT, la plate-forme rationalise les processus de correspondance, de fusion et de gouvernance. Cela offre une source de vérité unique aux clients à une vitesse fulgurante tout en éliminant les efforts manuels.

Parvenir à une source de vérité unique est la première étape. À mesure que les données circulent dans les analytiques, les applications et l’IA, une préoccupation critique émerge pour les CDO et les DSI : « Peut-on vraiment faire confiance à ces données partout où elles sont consommées ? »

À l’ère de l’IA, la gouvernance et la qualité des données sont essentielles. Ils doivent être automatisés et intrinsèquement intégrés, une capacité qu'Informatica est conçue pour offrir. Informatica incorpore une couche de Trust, garantissant la précision et la conformité des données avant qu'elles n'atteignent un tableau de bord ou un modèle IA.

Informatica suit non seulement les données, mais leur lignage, en montrant précisément leur origine et l'historique d'accès pour établir la confiance dans leur fiabilité. Cette certitude est requise pour fonctionner à l'échelle.

En fin de compte, Informatica connecte les métadonnées au contexte métier. Lorsqu'un client lance un projet IA, il ne se contente pas d'avancer rapidement, il avance avec une certitude absolue.

### Déverrouillez l'entreprise agentique

MuleSoft et Informatica offrent des capacités d'agent complémentaires. MuleSoft Agent Fabric sert de plan de contrôle unifié, offrant une gouvernance, une orchestration et une observabilité de bout en bout. Les agents de données et les serveurs MCP d'Informatica se connectent à ce tissu, offrant un accès aux données de confiance et des actions de données régies, telles que l'alimentation de l'écosystème en données MDM ou en métadonnées de catalogue.

Ensemble, ils permettent aux clients de faire évoluer leurs investissements de manière transparente. Pour exploiter cet écosystème intégré à l'échelle de l'entreprise, MuleSoft Agent Fabric fournit une infrastructure systématique à quatre piliers :

1. **Découvrez :** Bénéficiez d'une visibilité complète sur l'écosystème de vos agents. Le Registre des agents et les scanners intégrés synchronisent et cataloguent automatiquement chaque agent A2A et serveur MCP, y compris les actifs Informatica et les agents externes Amazon Bedrock ou Google Vertex, ce qui garantit la découverte et la réutilisation instantanées.
2. **Orchestrez :** Coordonnez les agents et les API pour exécuter des workflows complexes. Le courtier de l'agent achemine dynamiquement les tâches vers l'agent ou l'outil approprié, éliminant les transferts manuels et transformant les agents individuels dispersés en une force de travail fiable et coordonnée.
3. **Gouverner :** Appliquez un contrôle sécurisé piloté par la politique à chaque interaction. Trusted Agent Identity et Flex Gateway appliquent les contrôles de conformité et d'accès à trois niveaux : interactions de bout en bout, requêtes LLM au niveau de la couche modèle et actions au niveau de la couche exécution.
4. **Observer :** Suivez en temps réel le raisonnement, les performances et la collaboration des agents. Le Visualiseur de l'agent et la surveillance centralisée offrent une transparence totale, permettant aux équipes informatiques de valider les décisions, de détecter les anomalies et d'optimiser les résultats des agents.

L'intégration du plan de contrôle de MuleSoft et des agents de données d'Informatica fournit une infrastructure unifiée pour une action régie et en temps réel. Cette synergie propulse l’entreprise agentique en ancrant l’orchestration agile dans un contexte de confiance.

## En savoir plus sur MuleSoft et Informatica

Pour construire une entreprise agentique résiliente, les organisations doivent aller au-delà du traitement isolé de l'intégration de données et de l'intégration d'applications. En exploitant Informatica pour régir les actifs de données à haut volume et MuleSoft pour orchestrer les workflows d'applications et d'agents en temps réel, les entreprises établissent une fondation sécurisée et évolutive.

Explorez les ressources dédiées à chaque plate-forme pour approfondir votre compréhension. Pour plus d'informations sur la connectivité des applications en temps réel, l'intégration pilotée par l'API et l'orchestration MuleSoft Agent Fabric pour l'IA, explorez la page officielle du produit [MuleSoft](https://www.salesforce.com/mulesoft/). Pour plus d'informations sur la gestion des données, la gouvernance et les capacités de Gestion des données principales, visitez la plate-forme de ressources [Informatica](https://www.informatica.com/salesforce.html). Vous trouverez des spécifications détaillées sur les fonctionnalités de chaque plate-forme, qui vous aideront à mapper l'architecture appropriée avec votre environnement spécifique.
