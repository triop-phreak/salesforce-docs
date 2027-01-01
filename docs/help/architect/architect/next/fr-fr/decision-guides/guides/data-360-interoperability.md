---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: ab51f026a3f569b068203a3aaa1a019b67d19193e0006b881004afb53deabf9b
title: Interopérabilité de Data 360
collection: architect
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/architect/next/fr-fr/decision-guides/guides/data-360-interoperability.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/fr-fr/decision-guides/guide/data-360-interoperability.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 543b2e618229acd34f72594f375e83b4c552d65215119641a61eba625ccf6b2b
products:
  - Guides de décision
  - Architect Site Content Repo
updated_at: 2026-07-01T00:00:00Z
---
# Interopérabilité de Data 360

Les entreprises stockent souvent des données dans Salesforce et d'autres lacs de données externes (par exemple, _Snowflake_, _Google BigQuery_, _Databricks_, _Redshift_ ou le stockage d'objets tel que _Amazon S3_). Le cloisonnement des données à travers plusieurs systèmes crée un défi pour les entreprises qui souhaitent exploiter toute la valeur de leurs données afin d’optimiser les expériences pilotées par l’IA. Salesforce _Data 360_ est la couche d'intelligence fondamentale que chaque agent IA Agentforce utilise pour accéder au contexte approprié au moment opportun.

Les architectes qui travaillent pour regrouper des données à travers plusieurs lacs de données doivent prendre des décisions architecturales importantes sur la meilleure façon d'intégrer ces données. _Data 360_ fournit plusieurs options d'intégration de données, chacune offrant divers avantages et inconvénients.

## Présentation du guide

Ce guide fournit un cadre qui permet d'évaluer le modèle le plus adapté à vos exigences en matière de latence, de coût, d'évolutivité, de gouvernance et de complexité lors de l'intégration de données, en vous aidant à choisir quand utiliser l'ingestion de données, la fédération de données Zero Copy ou une approche hybride. Le guide vous aidera également à sélectionner entre différentes méthodes d'ingestion de données et de fédération de données, chacune répondant à un besoin différent.

L'intégration de maisons de lac de données externes à _Data 360_ nécessite d'examiner attentivement les compromis entre l'actualisation des données, la gouvernance et l'efficacité du pipeline. Par exemple, l'utilisation de requêtes live de fédération de données Zero Copy optimise l'actualisation des données, mais peut réduire l'efficacité du pipeline à mesure que de nouvelles données circulent sur le réseau. Pour la plupart des implémentations réelles, la combinaison de l'ingestion et de la fédération dans un écosystème de maison de lac multi-cloud est la voie optimale. Cette approche hybride garantit une architecture évolutive, régie et interopérable qui prend en charge les charges de travail opérationnelles à faible latence (par exemple, la personnalisation en temps réel et la détection des fraudes) et analytiques (par exemple, les rapports réglementaires et l'analyse des tendances historiques). Ce guide vous aide à déterminer comment naviguer ces compromis en utilisant une stratégie appropriée.

## Principaux points à retenir

- **L'ingestion de données** copie les données dans Salesforce _Data 360_ et crée des modèles de données gouvernés et canoniques. C'est idéal lorsque vous devez :
  - **Élaborez un Customer 360 complet** qui permet d'unifier et de transformer des sources différentes en un profil unique et fiable.
  - **Satisfaire à la conformité réglementaire stricte.** Vous pouvez ainsi créer une copie auditable et centralisée afin de contrôler étroitement l'accès aux données et le lignage.
- **Zero Copy Federation** interroge les sources externes en temps réel sans duplication, ce qui permet la personnalisation en temps réel, des tableaux de bord live et une intégration rapide des sources. Cette approche offre deux options principales, mais il y a des compromis qui doivent être équilibrés&nbsp;:
  - **Live Query&nbsp;:** Utilisez-le pour des analyses interactives et des tableaux de bord de données en temps réel qui vivent sur des plates-formes de données externes (par exemple, _Snowflake_, _BigQuery_, _Redshift_ ou _Databricks_). Cela permet d'éviter les duplications de données lentes et coûteuses en envoyant automatiquement le traitement des requêtes au système source et en renvoyant uniquement les résultats nécessaires. Cette approche est optimisée pour les requêtes peu fréquentes ou ponctuelles dans lesquelles la fraîcheur est essentielle. Il est adapté aux charges de travail à faibles _requêtes par seconde (QPS)_&nbsp; (les coûts de requête peuvent augmenter considérablement lorsque le QPS est élevé).
  - **Mise en cache (requête accélérée)&nbsp;:** Utilisez-le pour les requêtes de données fréquentes qui ne changent pas souvent. Les requêtes accélérées conservent un cache local qui est mis à jour à intervalles configurables (15 minutes à 7 jours), ce qui réduit les accès sources répétés. Cette approche équilibre les performances et les coûts des tableaux de bord, la segmentation et les charges de travail BI lorsque des résultats légèrement obsolètes sont acceptables. Ce n'est pas adapté à la prise de décision en moins d'une seconde.
  - **Fédération de fichiers&nbsp;:** Utilisez-le pour le traitement par lot à grande échelle et l'entraînement au modèle IA des données du lac de données de votre cloud (par exemple, _S3_ ou _ADLS_). Cette approche évite l'ingestion lente et coûteuse en interrogeant directement les fichiers sous des formats de tableau ouvert, ce qui déverrouille les jeux de données ETL massifs et les charges de travail de science des données.
- Les **modèles hybrides** combinent l'ingestion pour les _profils unifiés_ et la fédération pour la fraîcheur, qui prend en charge l'engagement multicanal, les actions pilotées par Agentforce et la formation IA/ML.

### Considérations importantes

- **Employez une architecture hybride.** La combinaison de l'ingestion et de la fédération des données est souvent nécessaire.
  - Utilisez _l'Ingestion de données_ sur des données critiques pour des modèles de données canoniques et la gouvernance de base.
  - Utilisez _Zero Copy_ pour toutes les autres fédérations de données afin de préserver l'actualité et de réduire les coûts opérationnels liés à l'élaboration et à la maintenance de pipelines d'ingestion de données.
- **La fréquence d'ingestion de données compte.** Choisissez la fréquence en fonction de la valeur métier, des besoins en latence et de la complexité opérationnelle.
  - Utilisez le _temps réel_ pour les workflows urgents (par exemple, personnalisation, tableaux de bord live et actions Agentforce).
  - Utilisez le _temps quasi réel_ pour des processus modérément urgents (par exemple, campagnes et rapports opérationnels).
  - Utilisez le traitement par lot pour des jeux de données historiques ou à faible vitesse.
- **Associez les modèles de fédération aux exigences de latence et de performance.** Choisissez l'option la plus adaptée à vos modèles d'accès et exigences en matière de fraîcheur, de performance et de coût.
  - Utilisez _Live Query_ pour les tableaux de bord opérationnels et la personnalisation en temps réel lorsque la faible latence est critique.
  - Utilisez la _mise en cache (requête accélérée)_ lorsque les requêtes sont fréquentes et que les résultats légèrement périmés sont acceptables, ce qui permet d'équilibrer les performances et les coûts.
  - Utiliser _la Fédération de fichiers_ pour des analytiques ou des charges de travail par lot à grande échelle et lourdes en débit, ce qui est idéal pour des jeux de données historiques ou moins urgents.
- **Alignez la gouvernance sur les exigences de résidence des données.**
  - Utilisez l'_ingestion_ lorsque la gouvernance centralisée est essentielle.
  - Utiliser la _fédération_ lorsque la gouvernance décentralisée est acceptable, tout en appliquant une gouvernance stricte à la source externe.
  - Utilisez _Zero Copy_ en ce qui concerne les stratégies au niveau source (par exemple, _sécurité au niveau ligne_ et masquage des données).
- **Donnez la priorité à l'ingestion pour les workflows à forte valeur ajoutée.** Appliquez l'ingestion de façon sélective à des processus critiques (par exemple, résolution de l'identité, rapports réglementaires et activation opérationnelle).
- **Le coût et la complexité déterminent les décisions.** L'ingestion en temps réel peut être coûteuse et complexe. Par conséquent, il est important pour les architectes de comparer le coût d'intégration, de stockage et de transformation des données au coût d'interrogation directe via _Zero Copy_.

Le choix du modèle d'intégration approprié (_Ingestion de données_, _Zéro copie_ ou approche _hybride_) impacte directement la latence, la gouvernance, l'efficacité opérationnelle et le coût sur les plates-formes multicloud. Cette décision détermine comment les connaissances en temps réel, l'activation pilotée par l'IA et l'engagement personnalisé sont fournis de façon fiable et à grande échelle.

## Comparaison des produits

Le tableau ci-dessous compare les modèles _Ingestion de données_ et _Zéro copie_ dans Salesforce _Data 360_, en se concentrant sur les capacités, les compromis et les avantages, ainsi que sur les cas d'utilisation et les résultats de l'entreprise. Utilisez-le comme référence pour concevoir des plates-formes de données hybrides et multicloud qui concilient performance, coût et conformité.

<table>
  <thead>
    <tr>
      <th align="left" valign="top"><strong>Type de modèle</strong></th>
      <th align="left" valign="top"><strong>Mode/Outil</strong></th>
      <th align="left" valign="top"><strong>Prestations</strong></th>
      <th align="left" valign="top"><strong>Considérations</strong></th>
      <th align="left" valign="top"><strong>Résultats</strong></th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td align="left" valign="top"><strong>Ingestion de données</strong></td>
      <td align="left" valign="top">
        <strong>En temps réel :</strong>
        <ul>
          <li>Ingestion à latence inférieure à une seconde via des API d'ingestion prenant en charge le CDC.</li>
          <li>Pipelines en continu.</li>
        </ul>
      </td>
      <td align="left" valign="top">
        <ul>
          <li>Fournit des informations immédiates.</li>
          <li>Prend en charge les cas d'utilisation opérationnels et de personnalisation à faible latence.</li>
          <li>Prend en charge les workflows pilotés par des événements.</li>
        </ul>
      </td>
      <td align="left" valign="top">
        <ul>
          <li>Coût élevé</li>
          <li>Architecture complexe</li>
          <li>Exigences du système source à faible latence.</li>
          <li>Les sources à haut volume peuvent entraîner une diffusion excessive, ce qui entraîne la saturation des pipelines</li>
          <li>E/S intensives</li>
          <li>Les champs sélectifs et le filtrage peuvent aider à réduire les frais généraux</li>
        </ul>
      </td>
      <td align="left" valign="top">
        <strong>Agentforce :</strong>
        <ul>
          <li>Alertes de fraude en temps réel, personnalisation de la vente au détail et alertes opérationnelles</li>
        </ul>
        <strong>Analytics&amp;nbsp;:</strong>
        <ul>
          <li>Tableaux de bord actualisés en moins d'une seconde et surveillance des indicateurs de performance clés.</li>
        </ul>
        <strong>Conformité&amp;nbsp;:</strong>
        <ul>
          <li>Mises à jour continues des enregistrements clients pour les workflows réglementés.</li>
        </ul>
      </td>
    </tr>
    <tr>
      <td align="left" valign="top"></td>
      <td align="left" valign="top">
        <strong>Streaming&amp;nbsp;:</strong>
        <ul>
          <li>Ingestion par microbatch toutes les 1 à 3 minutes via des connecteurs natifs</li>
        </ul>
      </td>
      <td align="left" valign="top">
        <ul>
          <li>Équilibre coût et fraîcheur</li>
          <li>Présente une architecture plus simple que celle du temps réel.</li>
          <li>Prend en charge les mises à jour incrémentielles</li>
        </ul>
      </td>
      <td align="left" valign="top">
        <ul>
          <li>Légère latence</li>
          <li>Peut ne pas convenir pour des décisions critiques en moins d'une seconde</li>
          <li>La taille du lot a un impact sur la mémoire et le calcul.</li>
          <li>Modérer les E/S</li>
          <li>Convient pour des modèles de mise à jour prévisibles et répétitifs</li>
          <li>L'agrégation fenêtrée peut aider à réduire la charge de traitement</li>
        </ul>
      </td>
      <td align="left" valign="top">
        <strong>Agentforce :</strong>
        <ul>
          <li>Déclencheurs de campagne au moment opportun et engagement en direct.</li>
        </ul>
        <strong>Analytics&amp;nbsp;:</strong>
        <ul>
          <li>Moteurs de recommandation et tableaux de bord en direct</li>
        </ul>
        <strong>Conformité&amp;nbsp;:</strong>
        <ul>
          <li>Mises à jour fréquentes avec auditabilité</li>
        </ul>
      </td>
    </tr>
    <tr>
      <td align="left" valign="top"></td>
      <td align="left" valign="top">
        <strong>Lot :</strong>
        <ul>
          <li>Fournit des chargements planifiés à grand volume via des connecteurs ou des API.</li>
          <li>Prend en charge le stockage d'objets et les pipelines ETL/ELT.</li>
        </ul>
      </td>
      <td align="left" valign="top">
        <ul>
          <li>Permet d'optimiser les coûts pour les jeux de données massifs.</li>
          <li>Implémentation aisée.</li>
          <li>Assure une fiabilité pour les analyses historiques.</li>
        </ul>
      </td>
      <td align="left" valign="top">
        <ul>
          <li>Latence des données</li>
          <li>Inadapté aux opérations sensibles au temps.</li>
          <li>E/S intensives pendant les fenêtres de chargement</li>
          <li>Le débit réseau peut devenir un goulot d'étranglement pour les fichiers volumineux</li>
          <li>Convient aux workflows d'agrégation historique ou de rapports réglementés.</li>
        </ul>
      </td>
      <td align="left" valign="top">
        <strong>Agentforce :</strong>
        <ul>
          <li>Tickets de support informatique (Jira/ServiceNow) et workflows agrégés.</li>
        </ul>
        <strong>Analytics&amp;nbsp;:</strong>
        <ul>
          <li>Analyse historique et évaluation des tendances</li>
        </ul>
        <strong>Conformité :</strong>
        <ul>
          <li>Rapports réglementaires et agrégation des données patients/réclamations.</li>
        </ul>
      </td>
    </tr>
    <tr>
      <td align="left" valign="top"><strong>Zéro copie</strong></td>
      <td align="left" valign="top">
        <strong>Live Query&amp;nbsp;:</strong>
        <ul>
          <li>Fournit des requêtes directes sur des systèmes externes et un schéma en lecture seule sans duplication des données</li>
        </ul>
      </td>
      <td align="left" valign="top">
        <ul>
          <li>Fournit une fraîcheur maximale</li>
          <li>Offre une surcharge de stockage minimale.</li>
          <li>Prend en charge les informations opérationnelles en temps réel.</li>
        </ul>
      </td>
      <td align="left" valign="top">
        <ul>
          <li>Selon les performances de la source</li>
          <li>Un volume de requête élevé peut affecter la latence</li>
          <li>Convient pour les requêtes avec pushdown de prédicats et agrégation afin de minimiser les E/S.</li>
          <li>Éviter d'utiliser des requêtes non filtrées dans des jeux de données massifs</li>
        </ul>
      </td>
      <td align="left" valign="top">
        <strong>Agentforce :</strong>
        <ul>
          <li>Workflows dynamiques qui s'adaptent à l'activité en direct</li>
        </ul>
        <strong>Analytics :</strong>
        <ul>
          <li>Tableaux de bord opérationnels et rapports en direct</li>
        </ul>
        <strong>Conformité :</strong>
        <ul>
          <li>Respecte la sécurité au niveau de la ligne et le masquage à la source.</li>
        </ul>
      </td>
    </tr>
    <tr>
      <td align="left" valign="top"></td>
      <td align="left" valign="top">
        <strong>Requête accélérée (mise en cache)&amp;nbsp;:</strong>
        <ul>
          <li>Fournit des copies locales mises en cache pour les requêtes fédérées qui peuvent être configurées de 15 min à 7 jours.</li>
          <li>Fournit une exécution de requête optimisée</li>
        </ul>
      </td>
      <td align="left" valign="top">
        <ul>
          <li>Réduit la latence</li>
          <li>Coûte moins cher que les requêtes en direct répétitives</li>
          <li>Améliore les performances des modèles d'accès fréquents</li>
        </ul>
      </td>
      <td align="left" valign="top">
        <ul>
          <li>Gestion du cache requise</li>
          <li>L'immobilité dépend des intervalles de cache</li>
          <li>Convient aux requêtes à haute fréquence</li>
          <li>Ne convient pas à la prise de décision sub-seconde.</li>
          <li>L'actualisation incrémentielle prend en charge uniquement les mises à jour/insertions. Les enregistrements supprimés ne sont pas retirés du cache.</li>
          <li>Nécessite périodiquement une actualisation complète manuelle pour garder le cache synchronisé avec la source</li>
        </ul>
      </td>
      <td align="left" valign="top">
        <strong>Agentforce :</strong>
        <ul>
          <li>Métriques d'engagement préagrégées pour une prise de décision rapide</li>
        </ul>
        <strong>Analytics :</strong>
        <ul>
          <li>Tableaux de bord BI, segmentation et rapports analytiques</li>
        </ul>
        <strong>Conformité :</strong>
        <ul>
          <li>Tableaux de bord réglementés de façon cohérente avec des journaux d'audit.</li>
        </ul>
      </td>
    </tr>
    <tr>
      <td align="left" valign="top"></td>
      <td align="left" valign="top">
        <strong>Fédération de fichiers :</strong>
        <ul>
          <li>Permet d'accéder directement à des jeux de données historiques volumineux dans des magasins d'objets ou des lacs (par exemple, <em>S3</em>, <em>Iceberg</em>, <em>Google BigQuery</em> et <em>Redshift</em>).</li>
        </ul>
      </td>
      <td align="left" valign="top">
        <ul>
          <li>Traite les jeux de données à grande échelle.</li>
          <li>Nécessite un stockage minimal dans <em>Data 360</em></li>
          <li>Prend en charge les charges de travail IA/ML.</li>
        </ul>
      </td>
      <td align="left" valign="top">
        <ul>
          <li>Lecture seule</li>
          <li>Les performances des requêtes dépendent du débit système externe</li>
          <li>Convient pour les tâches lourdes en lots et exigeantes en débit.</li>
          <li>Ne convient pas aux tableaux de bord en temps réel</li>
        </ul>
      </td>
      <td align="left" valign="top">
        <strong>Agentforce :</strong>
        <ul>
          <li>Pas typique (traitement par lots intensif)</li>
        </ul>
        <strong>Analytics&amp;nbsp;:</strong>
        <ul>
          <li>Entraînement ML/IA, analytiques historiques et rapports à l'échelle du pétaoctet</li>
        </ul>
        <strong>Conformité&amp;nbsp;:</strong>
        <ul>
          <li>Gouverne l'accès aux jeux de données externes sans duplication</li>
        </ul>
      </td>
    </tr>
  </tbody>
</table>

## Modèles d'intégration Data 360

Il existe trois principaux modèles d'intégration pour Data 360 : l'ingestion de données, la fédération de données zéro copie et une approche hybride.

### Ingestion de données

Avec l'_Ingestion de données_, les données sont physiquement copiées dans _Data 360_ et entièrement régies, contrairement à _Zero Copy_ où les données restent à la source. En d'autres termes, le calcul des transformations est effectué dans _Data 360_, qui fournit une gouvernance et un audit centralisés.

#### Cas d'utilisation d'ingestion de données

Utilisez l'_Ingestion de données_ pour stocker des jeux de données canoniques et gouvernés dans Salesforce _Data 360_ à des fins de conformité et de contrôle opérationnel. Utilisez l'ingestion lorsqu'un contrôle total, un audit et une traçabilité sont requis. L'ingestion de données est idéale pour les workflows réglementés ou à valeur élevée dans lesquels le calcul centralisé et la gouvernance sont essentiels.

L'ingestion est adaptée à l'élaboration d'une base de confiance pour la résolution de l'identité, les rapports réglementaires, et les workflows critiques pilotés par l'IA et l'engagement des clients.

<img src="https://a.sfdcstatic.com/developer-website/prod/images/architect/df25_dc_images/Data Ingestion and Zero Copy - Data 360  Ingestion.png" alt="Vue d&apos;ensemble de l&apos;ingestion de données" />

#### Méthodes d'ingestion de données

Les méthodes d'_ingestion de données_ peuvent varier selon le connecteur que vous utilisez pour ingérer vos données. Certains connecteurs offrent diverses méthodes d'ingestion, tandis que d'autres fonctionnent uniquement en mode par lot ou streaming. Pour consulter la liste complète des connecteurs _Data 360_ et des méthodes disponibles, consultez [Data 360: Integrations and Connectors](https://help.salesforce.com/s/articleView?id=data.c360_a_sources_targets.htm&type=5).

- **En temps réel&nbsp;:**
  - Fournit une ingestion en moins d'une seconde à l'aide de la _Capture de données de modification (CDC)_
  - Convient aux workflows sensibles au temps (par exemple, détection de fraude, personnalisation et tableaux de bord opérationnels).
  - Fonctionne avec des transformations push et des agrégations dans _Data 360_, ce qui permet de réduire les entrées/sorties en aval et d'optimiser l'utilisation du calcul
  - Prend en charge l'utilisation du CDC incrémentiel pour minimiser le mélange de données
- **Streaming&nbsp;:**
  - Ingestion toutes les 1 à 3 minutes par petits incréments
  - Équilibre fraîcheur et coût
  - Convient pour l'orchestration de campagnes, l'engagement en direct et les rapports opérationnels
  - Prend en charge l'utilisation de microbatchs pour contrôler les pics d'E/S
  - Agrége les données à la source (si possible) pour réduire les volumes de transfert et optimiser le stockage
- **Lot (chargements planifiés)&nbsp;:**
  - Fournit une ingestion périodique de jeux de données volumineux (par exemple, horaire, quotidien et hebdomadaire)
  - Offre une rentabilité et une fiabilité pour les jeux de données historiques, les rapports réglementaires et les cas d'utilisation de conformité
  - Garantit que la localisation du calcul se situe dans la même région que le stockage source pour améliorer les performances et optimiser les coûts

#### Architect Playbook

- **Cas d'utilisation d'ingestion de données&nbsp;:**
  - **Générer des profils unifiés Customer 360.** Élaborer une source de vérité unique pour les identités et les attributs des clients.
  - **Maintenir les jeux de données de conformité réglementaire.** Appliquer la gouvernance, la filiation et l'auditabilité des données confidentielles.
  - **Centraliser l'orchestration des campagnes.** Assurer que le marketing, les ventes et le service fonctionnent tous à partir de jeux de données cohérents et fiables.
- **Pratiques de conception&nbsp;:**
  - Adaptez l'ingestion par lot aux besoins historiques ou tolérants à une faible latence (par exemple, rapports d'archives ou clichés instantanés périodiques).
  - Utilisez des API CDC ou streaming pour actualiser les workflows opérationnels et de personnalisation afin de garantir des mises à jour en temps quasi réel.
  - Contrôlez le stockage et calculez la croissance en appliquant des charges incrémentielles pour optimiser le coût et l'efficacité (au lieu de recharger des jeux de données complets).
  - Alignez les pipelines d'ingestion avec la localisation du calcul et le traitement incrémentiel afin de réduire les entrées/sorties réseau.
  - Appliquez des transformations dans _Data 360_ pour éviter de déplacer inutilement des données brutes.
- **Considérations relatives aux coûts&nbsp;:**
  - L ' **ingestion en temps** réel entraîne les coûts de calcul et de pipeline les plus élevés, ce qui peut se justifier pour des workflows importants et urgents (par exemple, personnalisation, tableaux de bord opérationnels ou actions pilotées par Agentforce).
  - **L'ingestion en continu** entraîne des coûts de calcul et de stockage modérés, qui peuvent convenir pour des mises à jour fréquentes tolérant de légers retards (par exemple, orchestration de campagne ou rapports opérationnels).
  - L'**ingestion par lot** offre des coûts de calcul réduits et un stockage prévisible, qui convient aux jeux de données historiques ou aux mises à jour à basse fréquence. L'ingestion de données par lot à partir d'organisations Salesforce en utilisant certains connecteurs est gratuite.
  - **Mode d'actualisation** Permet de sélectionner le mode d'_actualisation incrémentielle_, ce qui réduit les coûts totaux d'ingestion et de calcul. Chez Salesforce, nous recommandons d'utiliser l'_actualisation incrémentielle_ dans la mesure du possible afin d'optimiser l'efficacité dans tous les types d'ingestion.
  - **Le coût** est également impacté par le volume d'E/S depuis la source vers _Data 360_. L'optimisation de la taille des lots, des partitions et de l'alignement régional réduit les coûts de transfert et améliore les performances.
- **Scénarios de l'industrie&nbsp;:**
  - **Finance:** Les jeux de données d'ingestion sont requis pour _connaître votre client (KYC)_, _Anti Money Laundering (AML)_ et la détection des fraudes lorsque l'auditabilité et la conformité ne sont pas négociables.
  - **Santé&nbsp;:** Utilisez l'ingestion pour la résolution de l'identité des patients et les enregistrements conformes HIPAA, qui permettent des vues sécurisées et unifiées.
  - **Retail:** Consolidez les données des _points de vente_, du commerce électronique et du programme de fidélité dans des profils unifiés pour la segmentation et la personnalisation.
  - **Telecom:** Soutenez la prévention du churn et l'analyse de l'utilisation grâce à des données d'abonnés canoniques et gouvernées.

#### Critères de décision de la méthode d'ingestion de données

| Fonctionnalité                              | Ingestion en temps réel                                                                                                                                                                         | Ingestion en continu                                                                                                                                           | Ingestion par lot                                                                                                                                                                            |
| :----------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Latence et fraîcheur**            | Ingestion de latence inférieure à la seconde via des API Ingestion avec prise en charge de la _Capture des données_ modifiées. Fournit des pipelines en continu. Convient aux cas d'utilisation opérationnels à faible latence. | Ingestion par microbatch toutes les 1 à 3 minutes via des connecteurs natifs. Prend en charge les mises à jour incrémentielles. Une légère latence est attendue.                             | Une latence des données est attendue. Autorise les chargements planifiés à grand volume. Ingestion périodique (horaire, quotidienne et hebdomadaire). Ne convient pas aux opérations temporelles.                        |
| **Cas d'utilisation principaux**                | Idéal pour les cas d'utilisation opérationnels et de personnalisation à faible latence. Utilisé pour des workflows sensibles au temps. Prend en charge les workflows pilotés par l'événement. Utilisé pour les alertes de fraude et les alertes opérationnelles en temps réel.  | Convient aux processus modérément urgents. Utilisé pour l'orchestration de campagnes, l'engagement en direct et les rapports opérationnels. Utilisé pour déclencher des campagnes au moment opportun.  | Rentable pour des jeux de données massifs. Fiable pour les analytiques historiques. Utilisé pour les workflows d'agrégation historique ou de rapports réglementés. Convient aux jeux de données historiques ou à faible vitesse. |
| **Complexité architecturale et E/S** | Inclut un coût élevé et une architecture complexe. Nécessite des systèmes sources à faible latence. E/S intensives. Les sources à haut volume peuvent entraîner la saturation des pipelines.                                         | Présente une architecture plus simple que celle du temps réel. Le volume des E/S est modéré. Convient pour des modèles de mise à jour prévisibles et répétés. La taille du lot impacte la mémoire et le calcul. | Facile à implémenter. Des E/S intensives pendant les fenêtres de chargement. Le débit réseau peut devenir un goulot d'étranglement pour les lots volumineux.                                                                        |
| **Considérations relatives aux coûts**              | Inclut les coûts de calcul et de pipeline les plus élevés. Justifiable uniquement pour les workflows de grande valeur et sensibles au temps.                                                                                 | Inclut des coûts de calcul et de stockage modérés. Fournit une approche coût/fraîcheur équilibrée. Convient pour les mises à jour fréquentes qui peuvent tolérer de légers retards.   | Présente des coûts de calcul réduits et un stockage prévisible. Recommandé pour les jeux de données historiques ou les mises à jour à basse fréquence. L'ingestion via des pipelines internes Salesforce est gratuite.                   |
| **Pratiques de conception**                 | Utilisez le CDC incrémentiel pour limiter le mélange de données. Filtrez et utilisez des champs sélectifs pour réduire les frais généraux.                                                                                         | Utilisez des micro-batchs pour contrôler les pics d'E/S. Envisagez l'agrégation fenêtrée pour réduire la charge de traitement.                                                             | Utilisé pour les rapports d'archives ou les clichés instantanés périodiques. Assurez-vous que la localisation du calcul est dans la même région que le stockage source pour optimiser les coûts.                                              |

### Fédération de données Zero Copy

#### Cas d'utilisation Zero Copy

Utilisez _Zero Copy_ pour interroger en temps réel des systèmes externes sans duplication des données afin de permettre l'agilité, la fraîcheur et l'accès évolutif à des jeux de données volumineux ou transitoires. Il convient aux tableaux de bord live, aux analytiques exploratoires, à l'entraînement au modèle IA/ML et à l'engagement client en temps réel directement via Salesforce _Data 360_.

<img src="https://a.sfdcstatic.com/developer-website/prod/images/architect/df25_dc_images/Data Ingestion and Zero Copy - Data 360 Zero Copy.png" alt="Vue d&apos;ensemble de la fédération de données Zero Copy" />

#### Méthodes Zero Copy

En utilisant _Zero Copy_, les architectes doivent choisir entre trois méthodes de fédération de données disponibles, chacune offrant ses propres compromis entre fraîcheur, performance et coût.

- **Requête en direct**
  - Exécute des requêtes directement sur des systèmes externes (par exemple, _Snowflake_, _Google BigQuery_, _Redshift_, _Databricks_, etc.) sans duplication de données.
  - Réduit les mouvements de données sur le réseau et les entrées/sorties dans le calcul Salesforce _Data 360_, ce qui est optimal lorsque les prédicats et les agrégations peuvent être déplacés vers le bas.
  - Convient pour les connaissances en temps réel et les tableaux de bord opérationnels à faible latence.
  - Selon les performances du système externe.
- **Mise en cache (requête accélérée)**
  - Stocke temporairement des copies mises en cache de données fédérées dans Salesforce _Data 360_.
  - Réduit les coûts des requêtes répétées et la latence des jeux de données fréquemment accédés avec une durée configurable (minutes à jours).
  - Les données ne sont pas copiées en permanence ni entièrement régies. Par conséquent, l'actualisation planifiée à partir de la source permet de gérer l'actualisation.
  - L'_actualisation incrémentielle_ prend en charge uniquement les mises à jour/insertions. Les enregistrements supprimés ne sont pas retirés du cache.
  - Effectuez périodiquement une actualisation complète pour vous assurer que le cache reste synchronisé avec la source.
  - **Note :** Le connecteur _Snowflake_ prend en charge la fonction _Unload_, qui améliore les taux d'accélération en utilisant un compartiment intermédiaire initié par Snowflake. Elle est activée par défaut, mais peut être désactivée en modifiant la connexion.
- **Fédération de fichiers**
  - Fournit un accès direct en lecture seule aux jeux de données à grande échelle dans les magasins d'objets (par exemple, _S3_ et _GCS_ avec _Iceberg_).
  - Convient aux charges de travail IA/ML, aux analytiques historiques et aux rapports à l'échelle du pétaoctet sans déplacer les données.
  - Les performances des requêtes dépendent fortement du format des objets, du partitionnement et des entrées/sorties réseau. Les analyses volumineuses peuvent générer des entrées/sorties importantes si elles ne sont pas optimisées.

#### Guide pour architectes

- **Cas d'utilisation**
  - La **personnalisation en temps réel et les workflows adaptatifs** offrent des offres dynamiques, des recommandations et des actions Next Best à mesure que les comportements des clients changent.
  - Les **tableaux de bord live et les analytiques opérationnelles** pilotent les tableaux de bord et les indicateurs de performance clés critiques de l'entreprise directement depuis des entrepôts externes.
  - **L ' entraînement aux modèles IA/ML avec de grands jeux de données externes** exploite les données à l ' échelle du pétaoctet des lacs de données et des entrepôts sans les déplacer par fédération de fichiers.
- **Scénarios sectoriels**
  - **Retail/Media&nbsp;:** Activez des recommandations personnalisées et l'engagement client en temps réel en fédérant les données de flux de clics ou d'interaction de contenus.
  - **Finance&nbsp;:** Exécutez la détection des fraudes et le score de risque en temps quasi réel en interrogeant des entrepôts externes sans dupliquer les données confidentielles.
  - **Tech/Entreprise&nbsp;:** Prenez en charge les rapports inter-clouds, les tableaux de bord de service TI et les analytiques opérationnelles lorsque les jeux de données résident dans plusieurs systèmes.
- **Pratiques de conception**
  - **Requête en direct**
    - Utilisez pour les requêtes à QPS élevé et à faible latence lorsque la fraîcheur est critique.
    - Envoyez automatiquement des prédicats et des agrégations au système externe afin de réduire le transfert de données sur le réseau.
    - Évitez les requêtes qui analysent inutilement des volumes de données importants.
    - Envisagez plutôt l'élagage des partitions et les filtres.
  - **Fédération de fichiers**
    - Accédez aux jeux de données à l'échelle du pétaoctet dans les magasins d'objets sans ingestion.
    - Réduisez les coûts de latence et de sortie en gardant le stockage d'objets dans la même région Cloud que le calcul Salesforce.
    - Utilisez des formats partitionnés et colonnaires (Parquet/ORC) et des filtres pushdown pour réduire les entrées/sorties et le transfert réseau.
    - Exploitez le pushdown des requêtes et des prédicats pour filtrer et agréger les données à la source, ce qui réduit le mouvement des données.
    - Évitez l'accès aux données inter-régions, sauf si c'est absolument nécessaire, car cela augmente les entrées/sorties, la latence et les coûts.
  - **Caching (Accelerated Query)**
    - Mettez en cache les jeux de données fréquemment accédés pour équilibrer les coûts et les performances.
    - Configurez des intervalles d'actualisation pour équilibrer la fraîcheur et le coût des requêtes.
  - **Conformité&nbsp;:** Appliquez la gouvernance à la source en exploitant la _sécurité au niveau ligne_ et en masquant les politiques directement dans les systèmes fédérés.
    - Voici quelques pratiques recommandées pour uniformiser le RLS et le masquage entre les plates-formes :
      - **Utilisez un ID d'entreprise centralisé.** Mappez des utilisateurs et des entités dans Salesforce _Data 360_ avec un identifiant d'entreprise unique et centralisé qui correspond aux identités dans des systèmes externes.
      - **Alignez les stratégies de sécurité.** Assurez-vous que les stratégies RLS et de masquage dans les systèmes fédérés sont appliquées en fonction de l'identité mappée. Cela préserve la conformité lors de l'interrogation de données externes.
      - **Standardisez les schémas d'identité.** Maintenez des attributs d'identité cohérents (e-mail, ID d'utilisateur, ID de client, etc.) entre toutes les sources de données afin d'éviter les incohérences et les violations d'accès.
- **Considérations relatives aux coûts**
  - **Live Query&nbsp;:** Dans le modèle de paiement par requête, les coûts augmentent pour le calcul externe du lakehouse, ce qui peut entraîner des pics avec un QPS élevé. Cela convient aux cas d'utilisation critiques pour la fraîcheur où la valeur est supérieure à la variabilité du coût.
  - **Requête accélérée (mise en cache)&nbsp;:** Cette méthode réduit le coût des requêtes (par rapport à _Live Query)_ en réduisant les accès au système source. Cependant, elle augmente les coûts d'ingestion de données par lot pour remplir et actualiser le cache. Convient aux jeux de données fréquemment accédés.
  - **Fédération de fichiers :** Cette option de stockage est la moins chère en tant que données dans Object Store. Cependant, les coûts de requête dépendent de la taille du fichier, du partitionnement et de l'élagage. Convient pour les données historiques ou en masse à l'échelle du pétaoctet.

#### Critères de décision de la méthode Zero Copy

| Point de décision           | Live Query                                                                                                                                                                                                                    | Mise en cache (requête accélérée)                                                                                                                                | Fédération de fichiers                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| :----------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Emplacement de la source de données** | Maisons de lac de données externes (par exemple, _Snowflake_, _Google BigQuery_, _Redshift_ et _Databricks_)                                                                                                                         | Maisons de lac de données externes (par exemple, _Snowflake_, _Google BigQuery_, _Redshift_ et _Databricks_)                                                      | Les magasins d'objets ou les lacs de données Cloud (par exemple, _S3_, _ADLS_ et _GCS_), qui utilisent souvent des formats de tableau ouverts tels que _Iceberg_.                                                                                                                                                                                                                                                                                                                                                     |
| **Objectif/cas d'utilisation**     | Convient pour l'analyse interactive et les tableaux de bord en temps réel. Convient pour la personnalisation en temps réel et les workflows dynamiques.                                                                                                     | Convient lorsque les requêtes sont fréquentes, mais que les résultats légèrement périmés sont acceptables. Convient pour les tableaux de bord BI et la segmentation.                            | Convient pour le traitement par lot à grande échelle et l'entraînement au modèle IA/ML. Convient pour les analytiques historiques et les rapports à l'échelle des pétaoctets.                                                                                                                                                                                                                                                                                                                                              |
| **Fraîcheur/Latence**    | Fournit une fraîcheur maximale en exécutant les requêtes directement en temps réel. Prend en charge la prise de décision en moins d'une seconde lorsque le système source est optimisé pour les requêtes à faible latence avec un pushdown des prédicats efficace.                                 | Utiliser lorsque les résultats légèrement périmés sont acceptables. La fraîcheur dépend de l'intervalle de mise en cache, qui peut être configuré de 15 minutes à 7 jours.                  | Convient pour les tâches lourdes en lots et exigeantes en débit. Ne convient pas aux tableaux de bord en temps réel.                                                                                                                                                                                                                                                                                                                                                                                    |
| **Modèle d'accès**       | Convient aux requêtes peu fréquentes ou ponctuelles où la fraîcheur est critique et le volume de requête faible. Les coûts augmentent considérablement lorsque le QPS est élevé. Par conséquent, il est important d'évaluer la mise en cache (requête accélérée) lorsque la fréquence des requêtes est élevée. | Convient aux scénarios de lecture à haute fréquence. Améliore les performances des modèles d'accès fréquents.                                                             | Fournit un accès *en lecture seule*. Convient aux jeux de données à l'échelle du pétaoctet sans ingestion.                                                                                                                                                                                                                                                                                                                                                                                             |
| **Facteurs de performance**  | Très dépendant des performances du système source externe. Convient lorsque les prédicats et les agrégations peuvent être poussés vers la source.                                                                                     | Réduit la latence par rapport aux requêtes live répétées. Les performances dépendent de la gestion du cache et des intervalles.                                             | Les performances dépendent fortement du format de l'objet, du partitionnement et du débit système externe. Utilisez des formats partitionnés et colonnaires (Parquet/ORC).                                                                                                                                                                                                                                                                                                                                     |
| **Incidences sur les coûts**    | Il s'agit d'un modèle de paiement par requête. Par conséquent, les coûts s'accumulent dans les calculs lakehouse externes. Il est économique pour les requêtes peu fréquentes, mais les dépenses peuvent augmenter avec un volume de QPS élevé.                                                  | Le coût est inférieur aux requêtes en direct répétées. Il réduit la nécessité d'interroger régulièrement la source externe, mais ajoute un espace de stockage cache et une actualisation supplémentaire. | Cette option de stockage est la moins chère. Pour des configurations AWS de même région et de même cloud (par exemple, _S3_ dans US-East-1 avec un locataire _Data Cloud_ également dans US-East-1), les crédits ne sont pas consommés pour les lignes accédées. Les configurations inter-régions ou inter-clouds (par exemple, _Azure_, _GCS_ ou différentes régions _AWS_) entraînent une consommation de crédit pour les lignes accédées. Les coûts de requête dépendent également de la taille du fichier, du partitionnement et de l'optimisation pushdown des prédicats. |
| **Considération clé**    | Évitez les requêtes non filtrées qui analysent inutilement des volumes de données importants.                                                                                                                                                        | Cette approche nécessite la gestion du cache. Non adapté à la prise de décision en moins d'une seconde.                                                                          | Les performances des requêtes dépendent fortement de l'optimisation via le partitionnement et la pushdown des prédicats.                                                                                                                                                                                                                                                                                                                                                                                        |

### Approche hybride

Les architectures hybrides permettent aux architectes d'ancrer des jeux de données critiques dans _Data 360_ pour une gouvernance centralisée, tout en exploitant les requêtes fédérées pour l'actualisation, la réduction des duplications et l'accès évolutif à des jeux de données externes volumineux. Cette approche concilie les exigences d'E/S, de localisation du calcul, de coût et de conformité.

#### Cas d'utilisation hybrides

Utilisez une approche hybride pour une gouvernance équilibrée, la fraîcheur et l'efficacité opérationnelle en combinant l'ingestion de données et la copie zéro pour fournir des connaissances en temps réel et actionnables. Utilisez l'ingestion pour des jeux de données réglementés de grande valeur où la traçabilité, le RLS et le masquage sont requis, et la fédération pour des jeux de données éphémères ou à haut volume où la fraîcheur et les performances sont essentielles.

<img src="https://a.sfdcstatic.com/developer-website/prod/images/architect/df25_dc_images/Data Ingestion and Zero Copy - Copy of Hybrid.png" alt="Vue d&apos;ensemble de l&apos;approche hybride" />

#### Guide de l'architecte

- **Cas d'utilisation**
  - **Engagement omnicanal :** Combinez les données clients historiques avec un comportement en temps réel pour offrir des expériences cohérentes et sensibles au contexte.
  - **Pipelines IA/ML :** Entraînez les modèles sur des jeux de données organisés et canoniques tout en les enrichissant avec des signaux bruts ou en temps réel provenant de sources externes.
  - **Besoins mixtes de conformité et d'agilité :** Appliquez une gouvernance stricte pour les données confidentielles et une fédération pour l'agilité opérationnelle.
- **Scénarios de secteur d'activité**
  - **Commerce de détail :** Utilisez l'_ingestion_ pour la résolution de l'identité et l'unification des profils, et _la fédération_ pour les offres en temps réel et la personnalisation.
  - **Soins de santé :** Gérez les enregistrements de patient dorés via _l'ingestion_ tout en utilisant _la fédération sur_ les flux d'appareils Internet des objets et les données des capteurs pour un contexte immédiat.
  - **Services financiers :** Ingérez des données réglementées dans un lac régi par la conformité en utilisant _la fédération_ pour des requêtes externes de détection des fraudes et de surveillance des risques.
- **Pratiques de conception**
  - **Ancrage de la gouvernance avec l'ingestion :** Ingérez des données de grande valeur ou réglementées dans des modèles canoniques pour garantir Trust et conformité.
  - **Utilisez la fédération pour la fraîcheur :** Permet aux maisons de lac externes de fournir un accès aux données en temps réel ou à grande échelle sans duplication.
  - **Équilibrer le coût et la performance :** Profilez les charges de travail afin de déterminer quand utiliser l'_ingestion_ par rapport à _la fédération_, ce qui réduit les coûts inutiles de stockage et de requête.
  - **Appliquer la gouvernance en couches :** Appliquer la gouvernance centralisée pour les données ingérées tout en tirant parti des contrôles de sécurité des systèmes fédérés (par exemple, RLS et masquage).
  - **Note :** Lorsque vous concevez des pipelines hybrides, il est important d'assurer l'ingestion incrémentielle pour les jeux de données historiques et d'envoyer automatiquement des agrégations ou des filtres à des sources fédérées afin d'optimiser les entrées/sorties et de calculer l'utilisation.
- **Considérations relatives aux coûts**
  - Évaluez le coût total par rapport aux performances en combinant l'_ingestion_ pour la conformité ou des données critiques avec _la fédération_ lorsque la fraîcheur est nécessaire.
  - Tenez compte de la répartition des E/S et du calcul lors du mélange de l'_ingestion_ et de la _fédération_. Pour réduire les coûts de calcul des requêtes répétées par rapport aux systèmes sources, utilisez la mise en cache (requête accélérée) pour les jeux de données fédérés fréquemment accédés et très lus.
  - Utilisez cette règle pour guider la décision d'ingestion par rapport à la fédération : Lorsque les données sont accédées fréquemment, mais changent rarement, la _requête accélérée_ est généralement plus économique. Cependant, lorsque les données changent fréquemment (par rapport à la fréquence d'accès), _Live Query_ ou _ingestion_ est plus approprié. Voici quelques exemples de coûts :
    - **L'accélération l'emporte :** Un tableau de bord élaboré à partir de 1 million d'enregistrements et mis à jour quotidiennement avec environ 10 000 modifications est visualisé 20 fois par jour. Les coûts d'_accélération_ s'élèvent à environ 600 crédits par mois, contre environ 4 200 crédits par mois pour _Live Queries_.
    - **Live Query l'emporte :** Segments publiés 20 fois par jour en utilisant des données qui changent toutes les 30 minutes. Les _requêtes live_ coûtent environ 4 200 crédits par mois contre 28 800 crédits par mois pour l'_accélération_ à cette fréquence d'actualisation.

## Guide de décision des cas d'utilisation

Examinons de plus près quelques archétypes courants qui illustrent comment appliquer cette logique.

- **L'archétype « Source unique de vérité » : Centraliser et gouverner**
  - **Scénario :** Vous devez élaborer des profils _Client 360_ conformes et unifiés pour l'ensemble de votre entreprise mondiale. Les données proviennent d’une douzaine de systèmes différents, elles doivent respecter des réglementations strictes _RGPD_ et _CCPA_, et elles serviront de source de vérité pour toutes les interactions marketing et de service.
  - **Schéma recommandé :** **Ingestion de données.** La priorité ici est la gouvernance, la confiance et le contrôle. L'ingestion des données dans _Data 360_ est le seul moyen de créer un profil canonique entièrement auditable, isolé des systèmes sources.
- **L'archétype « Connaissances en temps réel » : Analyser sans déplacer**
  - **Scénario :** Votre équipe de science des données doit exécuter des requêtes exploratoires sur un tableau de transactions massif et constamment mis à jour dans _Snowflake_. En même temps, votre équipe de direction souhaite un tableau de bord _BI_ live piloté par ces mêmes données. Le déplacement quotidien de pétaoctets de données est lent et coûteux.
  - **Modèle recommandé :** **Zero Copy Federation.** La priorité ici est la rapidité, l'agilité et la rentabilité à l'échelle. _Zero Copy_ vous permet de tirer parti de la puissance de votre entrepôt de données existant pour les requêtes en temps réel, sans surcharge ni latence de la duplication des données.
- **L'archétype « Intelligence hybride » : Gouverner le cœur, fédérer la périphérie**
  - **Scénario :** Vous souhaitez enrichir vos profils clients gouvernés et ingérés avec des signaux comportementaux en temps réel (par exemple, des clics sur un site Web) à partir d'un lac de données. Vous avez besoin de la stabilité du profil principal, mais de l'immédiateté des données live pour piloter la personnalisation instantanée.
  - **Modèle recommandé :** **A Hybrid Approach.** Utilisez l'_Ingestion de données_ afin de créer un noyau stable et gouverné pour vos données clients. Utilisez _Zero Copy_ pour fédérer les données « edge » volatiles en temps réel, puis joignez-les au moment de la requête pour une vue complète et actualisée.

## La voie à suivre

La stratégie de données d'entreprise ne se concentre plus sur le choix d'un modèle d'intégration unique, mais sur l'architecture d'une flexibilité contrôlée dans un écosystème de données interopérable. L'approche correcte associe chaque système source au modèle le plus adapté à ses exigences en matière de fraîcheur, de gouvernance, de coût et d'accès :

- Ingérez des jeux de données réglementés critiques dans Salesforce _Data Cloud_ pour la conformité, la résolution de l'identité et les workflows opérationnels.
- Fédérez des données via _Zero Copy_ pour des analytiques live, exploratoires et pilotées par l’IA sans dupliquer le stockage.
- Appliquer la _mise en cache (requête accélérée)_ pour réduire la charge du système source et la consommation de crédits lorsque la fréquence de requête est élevée et la fréquence de modification des données faible

Salesforce _Data 360_ sur _Hyperforce_ offre une résilience et une évolutivité multi-régions. Ses portes ouvertes avec des tables _Iceberg_ permettent la séparation des calculs et l'interopérabilité avec des plates-formes telles que _Snowflake_, _Databricks_ et _S3 Iceberg, qui_ forment l'épine dorsale d'un écosystème de données multicloud véritablement interopérable.

À mesure que les écosystèmes de données évoluent, nous devons constamment équilibrer fraîcheur, coût, performance et conformité pour maintenir l'agilité architecturale. Par conséquent, il est important de pérenniser votre plate-forme en unifiant les données ingérées et régies avec un accès fédéré. Cela permet l'intelligence en temps réel, l'activation de l'IA et la personnalisation à l'échelle de l'entreprise à travers les Clouds, les régions et les domaines métiers.

Notez que les solutions universelles ne conviennent pas à la plupart des entreprises. La stratégie optimale associe le modèle correct au levier métier approprié.

## À propos des auteurs

**Yugandhar Bora** est architecte en génie logiciel chez Salesforce, spécialiste de l'architecture de données sur la plate-forme Data and Intelligence Applications. Il dirige les initiatives du comité d’examen de l’architecture d’_entreprise (EARB)_ qui se concentrent sur la gouvernance des données et les modèles de données unifiés tout en contribuant à des solutions de provisionnement de plate-forme automatisées.

**Jan Fernando**, architecte principal au _bureau de l’architecte_ en chef (OCA) chez Salesforce, a rejoint Salesforce en 2012 et apporte une riche expérience de son expérience dans l’écosystème des startups. Avant de se joindre à l’OCA, il a passé plus d’une décennie au sein de l’organisation _Plate-forme_, où il a dirigé plusieurs transformations technologiques clés.
