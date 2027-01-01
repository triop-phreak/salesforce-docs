---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 9d1c83d9626aae5963fdaf42657298d2b8847c479c1771c0e5e74bf06f150004
title: Excellence opérationnelle
collection: architect
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/architect/next/fr-fr/well-architected/guides/operational-excellence.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/operational-excellence.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: e6e3f3553812283dfed8072eb0323961c18a1a82a47f495be0fd6f3e8cbf7682
products:
  - Infrastructure bien architecturée
  - Architect Site Content Repo
---
# Excellence opérationnelle

<img style="width:100%;margin:1rem 0" src="https://architect.salesforce.com/ns-assets/well-architected/operational-excellence-banner.png" alt="Excellence opérationnelle">

## Vue d'ensemble

Les excellentes solutions Salesforce ne sont pas élaborées une seule fois, elles sont affinées en permanence. Incorporez l'excellence opérationnelle à vos systèmes en surveillant les performances de vos solutions et en affinant leur fonctionnement, afin qu'elles génèrent de la valeur métier de façon prévisible et se rétablissent rapidement en cas de rupture.

Négliger l'excellence opérationnelle a des conséquences prévisibles sur les solutions. Les processus de déploiement manuel deviennent des goulets d'étranglement qui ralentissent la livraison des fonctionnalités et augmentent le risque d'erreur. Une surveillance inadéquate retarde la détection des incidents jusqu'à ce que les utilisateurs signalent les problèmes, prolongeant ainsi la durée de l'impact et érodant Trust. Une automatisation manquante nécessite que les équipes opérationnelles grandissent proportionnellement à la complexité des solutions, créant des trajectoires de coût insoutenables. Une tâche par lot mal surveillée qui échoue peut corrompre les données ou les processus en aval avant que quiconque ne s'en aperçoive.

Les solutions conçues pour l'excellence opérationnelle permettent aux équipes d'observer le comportement du système grâce à une surveillance complète, de déployer les modifications en toute sécurité en utilisant des pipelines automatisés, de répondre efficacement aux incidents avec des procédures prédéfinies et d'apprendre de l'expérience opérationnelle grâce à des examens irréprochables. Ces capacités se multiplient au fil du temps. Les équipes qui investissent tôt dans les fondations opérationnelles offrent des fonctionnalités plus rapides et plus fiables que les équipes qui reportent les problèmes opérationnels jusqu'à ce que des problèmes de production forcent un investissement réactif.

L'excellence opérationnelle se connecte directement à d'autres piliers architecturaux. [La fiabilité](https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/reliability.html) dépend de la surveillance qui détecte les pannes et de l'automatisation qui permet une reprise rapide. [Trust](https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/trust.html) exige des pratiques sûres de cycle de vie du développement et des pistes d ' audit pour les changements opérationnels. L'optimisation des ressources bénéficie d'une amélioration continue éclairée par la télémétrie opérationnelle. L'optimisation des coûts nécessite une efficacité de déploiement et une automatisation qui empêchent la croissance des dépenses opérationnelles. Ensemble, ces piliers créent des solutions qui génèrent une valeur commerciale continue avec des investissements opérationnels durables.

Salesforce exploite l'infrastructure : les serveurs, la base de données, l'exécution et le réseau. Ce que vous exploitez est tout ce qui est construit dessus : les métadonnées qui définissent votre solution, la configuration qui régit son comportement, les données qui y transitent, les intégrations qui la connectent et les agents qui agissent en son sein.

Cette répartition des responsabilités détermine chaque décision opérationnelle que vous prenez. Salesforce garantit la disponibilité, la performance et la sécurité de la plate-forme, mais vous devez concevoir des solutions observables, déployables, automatisables et récupérables. L'architecture multi-locataires de la plate-forme signifie que les problèmes opérationnels de votre solution peuvent déclencher des limitations du gouverneur qui échouent à des transactions individuelles, et des verrous de ligne ou des conflits de ressources qui se répercutent sur votre organisation. Après coup, vous ne pouvez pas vous attaquer à l'observabilité, à la sécurité du déploiement ou à la préparation aux incidents sans effort supplémentaire ni remaniement.

Dans ce guide, vous apprendrez à concevoir et à implémenter les pratiques opérationnelles (surveillance, automatisation du déploiement, réponse aux incidents et amélioration continue) qui transforment les solutions Salesforce en systèmes fiables et durables.

## Principes de conception

Utilisez ces principes pour guider vos décisions architecturales en vue de l'excellence opérationnelle sur la plate-forme.

- **Évoluez avec observabilité.** Concevez une observabilité complète à partir de la version initiale plutôt que de moderniser l'instrumentation de façon réactive après l'apparition de problèmes. Les systèmes observables révèlent leur comportement réel, ce qui permet des améliorations architecturales pilotées par les données et un diagnostic rapide des problèmes. L'observabilité est une préoccupation architecturale qui façonne la conception des solutions dès le départ. L'instrumentation, la surveillance et les décisions de collecte de télémétrie impactent les modèles de données, les modèles d'intégration et les frontières des composants.

- **Uniformiser les procédures opérationnelles.** Configuration des versions et procédures opérationnelles dans le contrôle du code source avec le code de l'application. Les opérations codifiées permettent des déploiements Salesforce DX automatisés, une automatisation de l'actualisation des sandbox et des déploiements de métadonnées qui s'exécutent de façon cohérente entre les environnements. Tribal Knowledge sur la configuration de l'organisation se transforme en scripts exécutables que n'importe quel membre de l'équipe peut exécuter. Lorsque les procédures vivent dans le contrôle de version, elles évoluent à travers les mêmes cycles de révision et d'amélioration que les fonctionnalités de l'application, créant des modèles opérationnels reproductibles qui réduisent considérablement les écarts de configuration. Implémentez un Centre d'excellence.

- **Adoptez une culture DevOps.** Éliminer les cloisonnements organisationnels entre les équipes de développement, d'exploitation et commerciales. La responsabilité partagée des résultats de la solution remplace le fait de jeter le travail par-dessus les murs. La culture DevOps réduit les frictions, accélère les boucles de rétroaction et crée une responsabilité pour l'impact opérationnel. Les architectes permettent aux DevOps par des choix technologiques qui favorisent la collaboration et par un plaidoyer organisationnel qui élimine les obstacles structurels au partage des responsabilités.

- **Automatisez pour plus d'efficacité.** Automatisez les tâches opérationnelles répétitives pour éliminer le travail manuel, réduire les erreurs humaines et adapter les opérations tout en optimisant les coûts et l'utilisation des ressources. Les opérations manuelles fréquemment répétées sont de bons candidats pour l'automatisation. Mesurez la valeur de l'automatisation à travers les heures gagnées, la réduction des erreurs et la capacité opérationnelle créée.

- **Apprenez de tous les événements opérationnels.** Extraire l'apprentissage organisationnel des incidents, des anomalies de performance, des quasi-échecs et des opérations réussies. Les post-mortems irréprochables se concentrent sur les améliorations du système plutôt que sur la faute individuelle, créant ainsi une sécurité psychologique pour une évaluation honnête. La télémétrie opérationnelle révèle des modèles d'incidents permettant une prévention proactive. La culture de l'apprentissage transforme l'expérience opérationnelle en capacité organisationnelle qui se complique au fil du temps.

## Opérations de plate-forme : Ce que Salesforce gère

Comprendre les opérations de Salesforce permet de concentrer les efforts de conception opérationnelle sur les éléments que vous contrôlez. La plate-forme gère les problèmes d'infrastructure qui nécessiteraient des équipes dédiées dans les environnements informatiques traditionnels :

- **Fiabilité et performance de l'infrastructure :** Salesforce surveille et gère la capacité du serveur, les performances de la base de données, la disponibilité du réseau et les systèmes de stockage dans toutes les instances. Le statut de la plate-forme est affiché sur [status.salesforce.com](http://status.salesforce.com) avec des mises à jour en temps réel des incidents et des fenêtres de maintenance planifiées.
- **Mises à jour et correctifs de la plate-forme :** Trois versions majeures par an (Spring, Summer, Winter) offrent de nouvelles fonctionnalités, des correctifs de sécurité et des améliorations des performances. Salesforce gère le calendrier de publication, la prise en charge et la dépréciation des versions d'API, et la gestion des modifications au niveau de la plate-forme. Vous testez votre solution par rapport aux versions dans des environnements sandbox avant le déploiement en production.
- **Gestion des ressources multilocataires :** Des limites de gouverneur existent pour maintenir l'infrastructure partagée équitable. Puisque vous utilisez les mêmes ressources que d'autres clients, Salesforce applique des limites à des éléments tels que le temps processeur, la taille de la pile, les requêtes SOQL (Salesforce Object Query Language), les instructions DML (Data Manipulation Language) et les appels d'API afin qu'aucun locataire ne puisse surconsommer de la capacité. Bien que Salesforce suive l'utilisation globale et permette aux clients de demander des allocations plus élevées pour certaines limites (comme les appels d'API) via des niveaux de licence, les limites du gouverneur Apex par transaction sont elles-mêmes fixes et appliquées de la même façon pour tout le monde.
- **Opérations de sécurité de la plate-forme principale :** Les équipes de sécurité de Salesforce surveillent les menaces, gèrent la divulgation et le correctif des vulnérabilités, gèrent les certifications de sécurité et répondent aux incidents de sécurité au niveau de la plate-forme. Cette sécurité de base crée la base sur laquelle vous élaborez des contrôles de sécurité spécifiques à la solution.
- **Reprise après sinistre et continuité des opérations :** Salesforce gère les centres de données géographiquement répartis, teste les procédures de reprise après sinistre et gère les systèmes redondants qui permettent le basculement sans intervention du client. La récupération au niveau de la plate-forme se fait de façon transparente lors de défaillances d'infrastructure.

Ces opérations de plate-forme créent les fondations sur lesquelles vous vous appuyez. Vous ne provisionnez pas de serveurs, ne corrigez pas les bases de données et ne concevez pas de reprise après sinistre pour l'infrastructure. Vous restez cependant responsable de tout ce que vous élaborez et configurez en plus de cette fondation.

## Opérations de solution : Ce que vous concevez et gérez

Le modèle de responsabilité partagée signifie que vous êtes propriétaire de l'excellence opérationnelle pour tout ce que vous créez dans Salesforce. Les opérations de plate-forme activent votre travail, mais ne le remplacent pas. Vos responsabilités opérationnelles couvrent cinq domaines interconnectés :

### Observabilité et surveillance

L'observabilité est la capacité à comprendre l'état interne du système à partir de sorties externes. Les solutions Salesforce observables permettent aux opérateurs de répondre à des questions sur le comportement du système, de diagnostiquer les défaillances et de valider des hypothèses sans déployer de nouvelles instruments pour chaque enquête. La distinction entre la surveillance (répondre à des questions connues avec des tableaux de bord prédéfinis) et l'observabilité (répondre à des questions arbitraires avec une télémétrie complète) est importante, car les systèmes de production génèrent des comportements inattendus qui dépassent ce que vous aviez prévu lors de la conception.

#### Infrastructure d'observabilité complète

Pour les solutions Salesforce, l'observabilité couvre trois types de signal complémentaires adaptés au modèle multi-tenant de la plate-forme :

- **Journaux :** capturez des événements discrets avec des informations contextuelles complètes. Event Monitoring fournit des fichiers journaux d'événements qui capturent les appels d'API, les événements de connexion, l'exécution Apex, les requêtes SOQL, les pages Visualforce, les pages Lightning et les exécutions de rapports avec le contexte de la requête, notamment l'identité de l'utilisateur, l'horodatage, la durée et le résultat. Les journaux répondent à des questions telles que « Quels utilisateurs ont rencontré cette erreur ? » et "Qu'est-ce qui a changé entre les exécutions réussies et échouées ?"
- **Métriques -** Mesures numériques agrégées au fil du temps révélant des tendances et des modèles. Les métriques comprennent les taux de consommation d'API, les distributions de temps processeur Apex, les taux de réussite des tâches par lot, les percentiles de latence d'intégration et les taux de réalisation de flux utilisateur. Les métriques répondent à des questions telles que « Les performances se dégradent-elles au fil du temps ? » et "On approche des limites du gouverneur ?"
- **Traces :** affichez les chemins de requête à travers les systèmes distribués en révélant les sources de latence et les points d'échec. Pour les solutions Salesforce, les traces peuvent connecter des appels d'API synchrones à des chaînes de traitement asynchrones, des événements de plate-forme à des exécutions d'abonnés et des requêtes d'intégration à des réponses système externes. Les traces répondent à des questions telles que « Où la latence s'accumule-t-elle dans ce flux ? » et « Quel composant a échoué dans ce processus à plusieurs étapes ? »

Conception pour l'observabilité à partir de l'architecture initiale. Les décisions concernant les types d'événement Surveillance des événements à activer, comment structurer les charges de travail Événement de plate-forme pour la visibilité opérationnelle, où placer les points de contrôle d'intégration et la consignation personnalisée à implémenter déterminent l'opérabilité à long terme de la solution. La modernisation de l'observabilité dans les solutions existantes nécessite des changements d'instrumentation qui touchent la plupart des composants et risquent d'introduire des bogues pendant les travaux d'amélioration opérationnelle.

| Phase | Aspect | Compromis |
| :---- | :---- | :---- |
| **Lean Optimized** : vitesse de livraison élevée avec zéro charge de configuration | Journaux de surveillance des événements de plate-forme standard et journaux d'erreur natifs | Convient aux implémentations standard. À mesure que la complexité augmente, par exemple des opérations asynchrones ou des transactions entre plusieurs objets, plus d'efforts sont déployés pour assembler des informations déconnectées. |
| **Optimisé à l'**échelle : reconnaissance des modèles, isolation des seuils et exécution traçable | Infrastructures de consignation personnalisées, ingestion standardisée du Journal des événements dans des vues centralisées et configuration de mécanismes de corrélation uniques entre les événements de plate-forme, les charges utiles d'intégration et les chaînes asynchrones | Expose proactivement les tendances des performances systémiques et les risques de limitation du gouverneur, et identifie le nœud d'échec dans l'exécution à plusieurs étapes. À mesure que l'empreinte augmente, il exige une discipline cohérente pour les développeurs afin d'incorporer ces hooks à chaque nouvel actif, ce qui détourne la bande passante de la livraison de fonctionnalités. |
| **Gouvernance optimisée** — Observabilité vérifiable et responsable au-delà des frontières | La télémétrie reste soumise à une obligation définie, contrôlée par l'accès et inviolable, avec la résidence des données du journal et la corrélation inter-organisations préservées à travers les frontières de l'équipe et de la conformité | Produit un historique de niveau audit et indique qui a fait quoi, quand et qui l'a vu. Nécessite une orchestration continue entre les différentes équipes d'ingénierie pour préserver les clés et la rétention, ce qui entraîne des frais généraux de gouvernance importants. |

#### Capacités de surveillance de la plate-forme

Salesforce fournit des capacités de surveillance spécialement conçues que les architectes doivent concevoir dès le départ.

**La Surveillance des événements** capture des données opérationnelles détaillées dans l'ensemble de votre organisation. Les types d'événement comprennent l'utilisation d'API, l'activité de connexion, les événements de déconnexion, l'exécution Apex, les requêtes SOQL, les chargements de page Visualforce, les vues de page Lightning, les exécutions de rapports, les pièces jointes de documents, les transferts de contenu et les événements personnalisés que vous définissez. Event Monitoring fournit les bases de l'analyse de la sécurité, de l'optimisation des performances, de la planification des capacités et des rapports de conformité.

Activez la Surveillance des événements pour les environnements de production et établissez une exportation automatisée des fichiers journaux d'événements vers des plates-formes d'agrégation externes. La rétention native est limitée pour la plupart des types d'événement, insuffisante pour l'analyse des tendances, la planification des capacités et les exigences de conformité. L'agrégation externe permet l'analyse historique, la corrélation avec la télémétrie d'entreprise à partir d'autres systèmes, des analytiques avancées et des périodes de rétention correspondant aux exigences réglementaires.

**Proactive Monitoring** évalue en permanence les risques de performance et d'évolutivité de votre organisation, en alertant sur les signaux prédéfinis avant qu'ils ne deviennent des incidents visibles par les utilisateurs. Proactive Monitoring détecte des modèles, notamment des pics de limite en requêtes d'API proches de l'allocation quotidienne, des échecs d'exécution Apex simultanés indiquant une contention en ressources partagées, des limites en lignes SOQL proches des seuils du gouverneur et une contention en verrous de ligne suggérant des améliorations de conception.

Proactive Monitoring utilise une série de seuils d'avertissement et d'alerte prédéfinis gérés par Salesforce. Pour les organisations qui ont besoin d'une meilleure visibilité des performances et qui souhaitent examiner les niveaux de référence et les tendances, le Centre d'échelle fournit des analytiques d'exécution détaillées couvrant les expirations de processeur, les verrouillages de ligne et de simultanéité, les erreurs de limitation du gouverneur et les performances de la base de données.

La **Détection des données** (nécessite Salesforce Shield) analyse les champs d'objet standard et personnalisés afin d'identifier, de catégoriser et de corriger les données confidentielles - par exemple, les Informations d'identification personnelle (PII) - dans les champs de texte, de texte enrichi et cryptés. Il utilise le traitement natif de la plate-forme avec la correspondance de schéma et des regex personnalisés pour minimiser les faux positifs. Exécutez des analyses récurrentes (hebdomadaires ou mensuelles) ciblant des enregistrements nouveaux ou modifiés, avec des exclusions pour les champs déjà classés ou dépréciés.

Utilisez les conclusions pour piloter la gouvernance en aval afin de mettre à jour les classifications de conformité, d'appliquer Shield Platform Encryption, de déclencher des stratégies de sécurité Event Monitoring ou d'appliquer le masquage des données sandbox.

**Scale Center** fournit une visibilité au niveau des transactions sur les opérations à long terme, les modèles de débit, les points chauds d'exception et la consommation limite du gouverneur. Le Centre d'échelle indique quelles opérations consomment le plus de ressources, quelles transactions approchent les seuils d'expiration et où l'investissement en optimisation aurait l'impact opérationnel le plus important.

Établissez les niveaux de référence du Centre d'échelle pendant la stabilisation de la solution et revisitez les niveaux de référence après chaque version majeure. Les performances sans contexte sont difficiles à interpréter. La comparaison de référence indique si les modifications ont amélioré ou dégradé les performances, guidant les décisions d'optimisation ultérieures.

- **Piste d'audit de configuration :** suit les changements de configuration, notamment les modifications d'autorisations, les déploiements de métadonnées, les actions administratives et les mises à jour de paramètres de sécurité, avec une rétention jusqu'à 180 jours en natif. Le Journal d'audit de configuration prend en charge les enquêtes de sécurité, la validation de la conformité et les incidents post-mortem en révélant qui a changé quelle configuration et quand. Exportez les entrées du Journal d'audit de configuration pour les conserver au-delà de 180 jours lorsque la conformité ou les exigences contractuelles exigent des périodes historiques plus longues.
- **Piste d'audit des champs :** (nécessite Salesforce Shield) suit les modifications historiques des valeurs de champ. Activez le Journal d'audit des champs de façon sélective pour les champs qui contiennent des données confidentielles, des données réglementées nécessitant un historique des modifications ou des données métiers critiques lorsque la compréhension des valeurs historiques facilite les opérations et les rapports de conformité.
- **Contrôle d'intégrité :** fournit une évaluation automatisée de la configuration de la sécurité en comparant les paramètres actuels aux recommandations de référence de sécurité de Salesforce. Planifiez des examens de contrôle d'intégrité trimestriels et corrigez les résultats en fonction de la priorité des risques pour votre environnement. Les constatations ne nécessitent pas toutes une correction si vous avez des contrôles compensatoires ou des tolérances au risque différentes de celles des recommandations par défaut, mais chaque constatation mérite un examen délibéré.

#### Surveillance des applications et de l'intégration

La surveillance de la plate-forme révèle l'intégrité de l'organisation, mais passe à côté de problèmes spécifiques à l'application. Surveillez l'intégrité de l'application du point de vue des utilisateurs en instrumentant les parcours métiers critiques :

Définissez des processus utilisateur critiques basés sur l'impact métier et surveillez les taux de réussite de bout en bout, le temps de réalisation, les points d'abandon et les taux d'erreur. Les flux critiques comprennent généralement des activités génératrices de chiffre d'affaires (soumission de commande, exécution de contrat, fermeture d'opportunité), des activités à haut volume (connexion des utilisateurs, opérations de recherche, création d'enregistrements) et des activités liées à la conformité (capture du consentement, respect des droits de la personne concernée, workflows sensibles à l'audit).

Processus d'instruments avec des repères de jalon indiquant le début, la fin, l'abandon et l'échec à chaque étape significative. Alertez lorsque les taux de réussite du flux passent sous les seuils acceptables ou lorsque la durée dépasse les objectifs de latence. La surveillance au niveau du processus révèle des problèmes invisibles dans la surveillance au niveau du composant, car un parcours utilisateur touchant plusieurs classes Apex, plusieurs flux, trois événements de plate-forme et deux intégrations externes peut échouer à n'importe quel point de transition.

Surveillez l'intégrité de l'intégration dans les deux sens. Suivez les appels sortants à des systèmes externes pour les taux de réussite, la latence, les modèles de nouvelle tentative et les types d'erreur. Suivez les appels entrants de systèmes externes pour les modèles de volume, les échecs d'authentification, les erreurs de validation des données et la durée de traitement. La surveillance de l'intégration révèle souvent des problèmes système externes avant que leurs opérateurs ne les détectent, ce qui permet une escalade proactive.

Établissez des accords de niveau de service d'intégration avec des partenaires externes et surveillez les performances réelles par rapport aux objectifs engagés. En cas d'infraction à un accord de niveau de service (SLA), la télémétrie détermine si les problèmes proviennent de Salesforce, de la couche d'intégration, du chemin réseau ou du système externe. Cette distinction est importante lors de l'escalade d'incidents et des négociations de contrat.

#### Indicateurs et objectifs de niveau de service

Les indicateurs de niveau de service (SLI) sont des métriques soigneusement sélectionnées qui représentent la qualité perçue par les utilisateurs. Les objectifs de niveau de service (SLO) sont des valeurs cibles pour les SLI qui concilient les attentes des utilisateurs et l'investissement opérationnel. Pour les solutions Salesforce, les SLI efficaces comprennent :

- **Disponibilité :** Pourcentage de temps pendant lequel la solution répond avec succès aux demandes des utilisateurs. Mesurez la disponibilité du point de vue des utilisateurs, pas du point de vue de l'infrastructure. Une solution dans laquelle la plate-forme est disponible, mais les utilisateurs ne peuvent pas se connecter en raison d'une mauvaise configuration de l'authentification unique (SSO), n'est pas disponible, quel que soit le temps de fonctionnement de la plate-forme.
- **Latence :** Temps entre l'initiation de l'action utilisateur et la réponse visible. Définissez des objectifs de latence à des percentiles spécifiques (p50, p90, p99) plutôt que des moyennes, car les moyennes masquent les terribles expériences subies par les requêtes les plus lentes. Une latence p99 de 8 secondes signifie que 1 requête sur 100 prend plus de 8 secondes, ce qui peut représenter des milliers de mauvaises expériences quotidiennes dans des solutions à fort trafic.
- **Taux de réussite :** Pourcentage d'opérations terminées sans erreur visible par l'utilisateur. Distinguez les erreurs causées par l'utilisateur (saisie non valide, autorisations insuffisantes) et les erreurs causées par le système (échecs de limite du gouverneur, expirations d'intégration, exceptions non gérées). Seules les erreurs causées par le système sont prises en compte dans les SLO de taux de réussite.
- **Débit :** Volume d'opérations terminées par unité de temps. Le débit est important pour le traitement par lot, les importations de données, les tâches planifiées et les opérations en masse, où le respect des délais métiers dépend de la capacité de traitement.

Définissez des SLO basées sur les besoins des utilisateurs, pas sur les capacités techniques. La question n'est pas « à quelle vitesse pouvons-nous le faire ? » mais plutôt, "à quelle vitesse cela doit-il être pour que les utilisateurs atteignent leurs objectifs?" Une cible de chargement de page de 200ms n'a aucun sens si les utilisateurs peuvent tolérer deux secondes. Inversement, une cible de deux secondes n'a aucun sens si les utilisateurs abandonnent après 500ms. La recherche des utilisateurs, les analytiques de session et les exigences métiers déterminent des objectifs de SLO réalistes.

Surveillez le taux de combustion SLI pour détecter quand les infractions SLO accumulées épuisent les budgets d'erreur. Les budgets d'erreur représentent des taux d'échec acceptables qui concilient expérience utilisateur et investissement opérationnel. Lorsque le taux de combustion dépasse les niveaux durables, arrêtez le travail de fonctionnalité et concentrez-vous sur l'amélioration de la fiabilité jusqu'à la récupération des SLO. Cette discipline empêche le schéma courant où les équipes ignorent la fiabilité dégradante tout en poursuivant les échéances de fonctionnalité jusqu'à ce que des pannes catastrophiques forcent une intervention d'urgence.

#### Architecture d'alerte

Les alertes notifient les personnes lorsque des systèmes automatisés détectent des problèmes nécessitant un jugement ou une action humaine. Une alerte efficace équilibre la couverture (détection des problèmes réels) avec la précision (évitement des fausses alertes). Une mauvaise alerte manque des incidents (trop peu d'alertes, seuils trop élevés) ou crée une fatigue des alertes (trop d'alertes, seuils trop bas) où les opérateurs apprennent à ignorer les notifications.

Concevez des alertes sur l'actionnabilité. Chaque alerte doit répondre à trois questions :

1. Qu'y a-t-il ?
2. Pourquoi ça compte ?
3. Que dois-je faire ?

Les alertes sans réponse claire entraînent les opérateurs à les ignorer. Par exemple, une alerte indiquant « les appels d'API ont dépassé 80 % de la limite » sans contexte sur l'API, l'intégration ou l'action à exécuter ne fournit pas suffisamment d'informations pour répondre.

Implémentez des niveaux de sévérité d'alerte correspondant aux procédures d'escalade opérationnelles :

- **Alertes critiques :** indiquent une dégradation du service pour les utilisateurs nécessitant une réponse immédiate, quelle que soit l'heure du jour. Ingénieurs d'astreinte de la page des alertes critiques. Par exemple, les échecs de connexion qui dépassent le seuil défini, les flux générateurs de chiffre d'affaires inférieurs à la SLO de disponibilité ou la détection des pertes de données.
- **Alertes d'avertissement :** indiquent les problèmes qui deviendront critiques sans intervention, mais qui n'affectent pas encore les utilisateurs. Les avertissements génèrent des tickets pour l'enquête pendant les heures ouvrables. Par exemple, la consommation d'API tend vers des limites quotidiennes, les tâches par lot qui réalisent des objectifs d'accord de niveau de service, mais qui manquent, ou les erreurs d'intégration qui augmentent mais restent inférieures au seuil d'échec.
- **Alertes informatives :** sensibiliser aux changements opérationnels sans nécessiter d'action. Les alertes d'information sont affichées dans les tableaux de bord de surveillance, mais ne génèrent pas de notification. Par exemple, des déploiements réussis, une maintenance planifiée ou des changements de configuration.

Établissez une cadence d'examen des alertes pour évaluer la qualité des alertes et ajuster les seuils en fonction des modèles d'incident réels. Suivez les métriques des alertes, notamment le taux de vrais positifs (alertes indiquant des problèmes réels), le taux de faux positifs (alertes sans problème) et le délai de résolution (rapidité avec laquelle les alertes ont conduit à la résolution des incidents). Les taux élevés de faux positifs indiquent des seuils trop sensibles qui doivent être ajustés pour restaurer la Trust des opérateurs.

### Pratiques DevOps

La culture DevOps combine les responsabilités de développement et d'exploitation au sein d'équipes unifiées qui s'approprient les résultats des solutions depuis l'engagement initial du code jusqu'à l'exploitation en production. DevOps permet une livraison plus rapide, une meilleure qualité et de meilleurs résultats opérationnels par rapport aux organisations cloisonnées traditionnelles où les développeurs s'occupent des équipes opérationnelles qui n'ont pas le contexte pour les exécuter efficacement.

| Phase | Aspect | Compromis |
| :---- | :---- | :---- |
| **Lean Optimized** — Expédiez rapidement avec un minimum de surcharge du pipeline | Métadonnées contrôlées par la source déployées manuellement via l'interface de ligne de commande (CLI) ou un environnement de développement intégré géré (IDE) / outil. La validation et l'annulation sont manuelles, l'annulation étant une annulation manuelle des modifications et un redéploiement de la version précédente. | Les frais généraux du pipeline les plus bas et le chemin le plus rapide vers la production pour une petite surface. À mesure que le nombre d'équipes et de composants augmente, le déploiement manuel devient le goulot d'étranglement et la qualité dépend entièrement de la discipline individuelle plutôt que d'une barrière imposée. |
| **Optimisé à l'**échelle : changement répétitif et fermé à une cadence sûre | Intégration/déploiement continu automatisé. Chaque validation est élaborée et testée dans un nouvel environnement, une branche principale protégée bloque les fusions jusqu'à ce que les contrôles réussissent, et les modifications sont promues à travers les niveaux sandbox avec une validation avant la production. | Changement répétitif et fermé à une cadence sûre plus rapide, avec des régressions détectées avant la fusion. Demande à l'ingénierie d'élaborer et d'exploiter le pipeline, de gérer les séries de tests dont il dépend et de garder les niveaux sandbox à jour. |
| **Gouvernance optimisée** : version vérifiable et contrôlée dans toute l'entreprise | Libération contrôlée. Portes d'approbation et exposition progressive au-dessus du pipeline, changement régi de façon cohérente à travers plusieurs organisations et systèmes, avec chaque déploiement auditable et réversible par rapport à une norme définie. | Changement prouvable, responsable, réversible à l'échelle de l'entreprise. Contre la pondération d'approbation et d'audit qui ralentit chaque modification et l'orchestration pour maintenir une gouvernance de version cohérente entre les organisations. |

#### Développement piloté par la source

Le développement piloté par la source traite tous les artefacts de solution (métadonnées, configuration, code, documentation) comme des fichiers sources contrôlés par la version plutôt que comme une configuration par pointer-cliquer qui ne réside que dans les organisations. Le contrôle de la source permet des builds reproductibles, le développement collaboratif, le suivi des modifications et des pipelines de déploiement automatisés.

Salesforce DX fournit la chaîne d'outils pour le développement piloté par la source. L'API de métadonnées expose la configuration de l'organisation sous forme de fichiers XML. Les organisations tests fournissent des environnements de développement jetables créés à partir du contrôle du code source. Les outils CLI permettent le déploiement scripté et la manipulation de l'organisation. Les systèmes de contrôle de version, y compris Git, suivent les modifications et activent les workflows collaboratifs.

Structurez délibérément les métadonnées pour permettre la collaboration de l'équipe. Les structures de packages modulaires permettent aux équipes de travailler de façon indépendante sans conflits de fusion. Séparez les composants partagés (présentations de page, ensembles d'autorisations et champs personnalisés) des composants spécifiques à une fonctionnalité (classes Apex, flux et composants Lightning). Des frontières claires en matière de propriété empêchent le chaos de tout changer.

#### Révision du code

La révision du code fournit un contrôle qualité, le partage Knowledge et des opportunités d'apprentissage avant que les modifications n'arrivent en production. Des examens de code efficaces permettent d'équilibrer minutie et rapidité, en fournissant des commentaires pertinents sans devenir des obstacles au déploiement.

Établissez des critères d'examen clairs. Les évaluateurs vérifient :

- Exactitude - Le code fait-il ce qu'il prétend ?
- Maintenabilité - Les futurs développeurs peuvent-ils comprendre et modifier cela ?
- Performance - Cette approche est-elle adaptée?
- Sécurité - Existe-t-il des risques d'injection ou des contournements d'autorisation ?
- Cohérence - Correspond-il aux modèles et aux normes du projet?

Sans critères explicites, les examens deviennent subjectifs ou superficiels.

Demandez deux approbations pour les modifications en production. L'approbation par un examinateur unique crée des silos Knowledge et passe à côté des problèmes que les perspectives alternatives attraperaient. L'exigence de deux réviseurs distribue Knowledge, maintient le facteur bus au-dessus de un et détecte plus de défauts. Équilibrez les exigences d'approbation par rapport à la taille de l'équipe : exiger trois approbations dans une équipe de cinq personnes crée des goulets d'étranglement.

Gardez les requêtes d'extraction (PR) petites. Les relations publiques avec des centaines de lignes modifiées sont examinées sommairement, car les examinateurs sont confrontés à une charge cognitive écrasante. Les RP qui changent une fonctionnalité sur 200-400 lignes reçoivent un examen approfondi qui détecte les problèmes subtils. Divisez les fonctionnalités volumineuses en segments révisables qui offrent des performances incrémentielles.

Automatisez les contrôles mécaniques. La mise en forme du code, la conformité à la convention de nommage, les exigences de couverture de test et les contrôles d'analyse statique doivent être exécutés automatiquement au lieu de consommer l'attention des examinateurs. Les examinateurs doivent se concentrer sur les questions de logique, de conception et de maintenabilité qui nécessitent un jugement humain.

#### Stratégie de test

Les tests permettent de s'assurer que les solutions fonctionnent correctement et continuent de fonctionner à mesure que les modifications s'accumulent. Un test efficace équilibre la couverture (la quantité d'exercices de test de code et de fonctionnalité) avec la vitesse d'exécution (la vitesse à laquelle les séries de tests sont terminées) et la charge de maintenance (la quantité d'efforts requis pour maintenir les tests).

- **Tests unitaires :** valider des composants individuels isolément. Les tests unitaires Apex valident les méthodes et les classes isolément des données existantes de l'organisation et des dépendances externes. Les tests de composants Web Lightning valident la logique et le rendu des composants sans API back-end. Des tests unitaires bien conçus sont exécutés en quelques secondes, ce qui fournit un retour instantané pendant le développement. Cible supérieure à 75 % de couverture de code d'exigence minimum pour les tests unitaires seuls, en traitant la couverture comme plancher et non plafond.
- **Essais d'intégration :** valider les interactions entre les composants. Les tests d'intégration exercent des opérations de base de données réelles, de véritables appels externes à des systèmes externes fictifs et un comportement de limitation du gouverneur authentique. Les tests d'intégration détectent les hypothèses que les tests unitaires ignorent (états de données inattendus, problèmes d'autorisation, limites en opérations en masse et dépendances aux ordres de déclenchement). Les tests d'intégration sont exécutés en secondes à minutes par test.
- **Essais de bout en bout (E2E):** valider les parcours utilisateur complets depuis la connexion jusqu'à la réalisation des tâches. Les tests E2E sont exécutés sur des environnements Sandbox Full, en exerçant des interactions d'interface utilisateur, des processus back-end, des opérations asynchrones et des points de contact d'intégration. Les tests E2E détectent les problèmes qui apparaissent uniquement lorsque le système complet est exécuté : conditions de course, workflows utilisateur inattendus, problèmes de configuration de l'environnement. Les tests E2E sont exécutés en quelques minutes à quelques heures pour des suites complètes.
- **Essais de performance :** valider le comportement de la solution en cours de chargement. Les tests de performance mesurent les temps de réponse, le débit, la consommation de ressources et la proximité des limites du gouverneur sous des modèles de trafic réalistes. Les tests de performance empêchent la publication de modifications qui dégradent les performances, capturent les modèles de requête N+1 avant la production et valident la capacité avant les hautes saisons. Les tests de performance nécessitent des volumes de données de type production et sont exécutés dans des environnements de test dédiés.

Implémentez une stratégie pyramidale test : de nombreux tests unitaires rapides, moins de tests d'intégration, des tests E2E sélectifs ainsi que des tests de performance validés séparément en charge. Cet équilibre permet une itération rapide (les tests unitaires rapides fournissent un retour immédiat) tout en garantissant le fonctionnement correct des points d'intégration (les tests d'intégration détectent les problèmes inter-composants) et l'expérience utilisateur reste acceptable (les tests E2E valident les parcours complets).

Automatisez l'exécution de tests dans les pipelines CI. N'exécutez pas manuellement des séries de tests avant les validations, mais laissez CI exécuter automatiquement des séries de tests avant chaque validation. Les tests automatisés détectent immédiatement les régressions, appliquent des normes de qualité cohérentes et empêchent la dégradation progressive de la qualité qui se produit lorsque les tests manuels deviennent facultatifs pendant la pression de l'échéance.

#### Pipelines CI/CD

Les pipelines d'intégration continue (CI) et de déploiement continu (CD) automatisent le parcours depuis l'engagement de code jusqu'au déploiement en production. CI/CD réduit les erreurs humaines, accélère les commentaires, fournit des contrôles de qualité cohérents et active une cadence de publication rapide.

- L'**intégration continue** élabore, teste et valide automatiquement chaque validation de code. Lorsque les développeurs appliquent automatiquement des engagements au contrôle de version, les systèmes CI font tourner de nouvelles organisations, déploient les modifications, exécutent des séries de tests automatisés, effectuent une analyse de code statique, vérifient les exigences de couverture de test et renvoient les résultats en quelques minutes. Les commentaires rapides permettent aux développeurs de corriger les problèmes lorsque le contexte est nouveau plutôt que de les découvrir quelques jours plus tard lors de tests d'intégration manuelle.

Demandez la réussite de CI avant d'autoriser les fusions à la branche principale. Cette discipline (souvent appelée "protect main") empêche l'accumulation de code rompu dans les branches partagées où elle bloque les autres développeurs. Les branches protégées avec des portes CI gardent la branche principale déployable à tout moment, ce qui permet la libération à la demande plutôt que la libération lorsque la branche principale se rend au travail.

- Le **déploiement continu** déploie automatiquement les modifications validées à travers les environnements vers la production. Une fois que CI a validé les modifications dans des environnements isolés, les pipelines CD sont déployés vers des organisations sandbox d'intégration, exécutent des tests supplémentaires, sont déployés vers staging, exécutent la validation finale et éventuellement sont déployés en production automatiquement ou après des portes d'approbation manuelles.

Implémentez des stratégies de déploiement progressif qui limitent le rayon d'explosion pendant les déploiements en production :

- **Déploiement bleu-vert :** maintient deux environnements de production identiques. Les itinéraires de trafic vers l'environnement bleu tandis que l'environnement vert reçoit un nouveau déploiement. Après validation, le trafic bascule vers l'environnement vert. L'environnement bleu reste actif en tant que cible de restauration instantanée.
- **Déploiement Canary :** publie les modifications apportées au petit sous-ensemble utilisateur avant le déploiement complet. Initial canary reçoit un faible pourcentage du trafic tout en surveillant les taux d'erreur, la latence et le comportement des utilisateurs. Les canaris réussis se développent progressivement (par exemple, de 5% à 25%, puis 50%, puis 100%). Les problèmes détectés lors du déploiement de Canary abandonnent la version avant d'affecter tous les utilisateurs. Le déploiement de Canary fonctionne bien pour les solutions Salesforce avec des couches d'acheminement externes ou des indicateurs de fonctionnalité qui activent l'exposition sélective aux fonctionnalités.
- **Indicateurs de fonctionnalité :** activez le contrôle à l'exécution de la visibilité des fonctionnalités indépendamment du calendrier de déploiement. Les nouvelles fonctionnalités sont déployées en production, mais restent cachées derrière les indicateurs jusqu'à leur activation explicite. Les indicateurs de fonctionnalité prennent en charge le déploiement canari, le test A/B, le déploiement progressif et l'annulation instantanée en basculant les indicateurs plutôt qu'en déployant le code.

*Note*: Les modèles de déploiement Canary et bleu-vert s'appliquent aux applications personnalisées hébergées sur Heroku ou MuleSoft déployées sur CloudHub 2.0 via des contrôles d'allocation de ressources et de distribution du trafic. Les déploiements de métadonnées de plate-forme Salesforce de base sont des transactions tout-ou-rien.

#### Infrastructure en tant que code

Infrastructure as code (IaC) traite la définition d'un environnement (forme de l'organisation, métadonnées, dépendances, ainsi que la configuration et les données initiales qui le rendent opérationnel) comme une source contrôlée par la version plutôt que comme une configuration manuelle dans chaque organisation. Dans Salesforce, il n'y a pas de serveur à provisionner. Par conséquent, IaC détermine comment un environnement est assemblé, pas le matériel sous-jacent. Les environnements codifiés sont reproductibles, comparables et jetables, et c'est exactement ce qui les empêche de dériver.

Les environnements sont définis à partir de la source plutôt que de la configuration manuelle. Un fichier de définition d'organisation test spécifie l'édition, les fonctionnalités activées et les paramètres. Par conséquent, tout le monde, ou un pipeline, peut créer une organisation jetable identique à la demande. Les sandbox prennent un chemin différent : ils sont provisionnés à partir d'une définition qui nomme le type de copie et le modèle, puis héritent de la configuration de l'organisation de production qu'ils clonent, offrant ainsi des environnements plus fidèles pour l'intégration et la mise en scène. Les définitions de package déclarent les composants et les dépendances d'une solution, ce qui rend les builds reproductibles à partir de la source au lieu de dépendre de l'état accumulé d'une organisation de longue durée.

La base de référence que chaque environnement considère comme étant basée sur des versions. Les métadonnées personnalisées, la configuration d'identifiants nommés et les définitions de paramètres personnalisés sont déployées en tant que métadonnées, tandis que les valeurs de définition et les enregistrements de référence sont chargés à partir des données initiales versionnées. En gardant les deux contrôles de code source, chaque environnement part d'une base connue et cohérente plutôt que d'une base configurée manuellement.

La codification des environnements de cette façon attaque la dérive de configuration à la source. Lorsque la définition d'un environnement réside dans le contrôle de version, les différences entre les environnements apparaissent sous forme de différences visibles plutôt que de divergences silencieuses, et la reconstruction d'un environnement propre est plus rapide que le débogage d'un environnement dérivé. Le reprovisionnement à partir de la source raccourcit la récupération lorsqu'un environnement est corrompu, et permet aux pipelines de tenir des environnements jetables à chaque modification sans configuration manuelle.

#### Stratégie sandbox

Les sandbox offrent des environnements isolés pour le développement, les tests et la formation sans risquer les données de production ou la configuration. Une stratégie sandbox efficace permet d'équilibrer la fidélité à l'environnement (l'adéquation des sandbox à la production) avec le coût et la fréquence d'actualisation.

- Les **organisations sandbox Developer** offrent des environnements isolés légers pour le développement de fonctionnalités individuelles. Les développeurs créent des organisations tests à partir du contrôle de la source pour le travail quotidien, en utilisant des sandbox Developer pour les tests d'intégration avec des dépendances partagées. Les organisations sandbox et test Developer s'actualisent fréquemment en synchronisant la configuration avec la production.
- Les **sandbox d'intégration** (pro Developer ou copie partielle) fournissent des environnements partagés dans lesquels plusieurs fonctionnalités s'intègrent et interagissent. Les sandbox d'intégration contiennent suffisamment de données de production pour tester des workflows réalistes sans le coût et la complexité des copies de données complètes. Les tests d'intégration sont exécutés sur des sandbox d'intégration avant la promotion en staging.
- **Les sandbox intermédiaires** (copie complète) reflètent la configuration et les données de production, fournissant une validation finale avant le déploiement en production. Les organisations sandbox intermédiaires reçoivent des versions avant la production, ce qui permet de tester de façon production les procédures de déploiement, les caractéristiques de performance et les scripts de migration des données. Les sandbox intermédiaires sont actualisées tous les trimestres ou avant les versions majeures.
- Les **organisations sandbox de formation** offrent des environnements réalistes pour la formation et la démonstration des utilisateurs sans exposer de véritables données clients. Les sandbox d'entraînement peuvent contenir des données synthétisées ou des données de production anonymisées. Les environnements de formation restent stables pendant de longues périodes pour prendre en charge des supports de formation et des processus de certification cohérents.

Automatisez l'actualisation des sandbox et le chargement des données. L'actualisation manuelle des sandbox devient un goulot d'étranglement qui empêche les tests fréquents avec des données de production. Les procédures d'actualisation automatisées combinées à des scripts de chargement de données permettent la réinitialisation de l'environnement à la demande, prenant en charge les pipelines d'intégration continue et les besoins de test manuel.

Remarque : "Sandbox" a deux significations distinctes dans une entreprise agentique. Les sandbox ci-dessus sont des environnements : copies isolées d'une organisation dans laquelle les équipes élaborent et testent avant que les modifications n'arrivent en production. La mise en sandbox des actions d'un agent est différente. C'est la limite d'exécution qui limite l'emplacement et la méthode d'exécution d'une action autonome, via des autorisations étendues, un accès limité aux objets et à l'intégration, et une exécution contrôlée. Par conséquent, l'agent ne peut pas dépasser sa portée prévue. Les deux sont complémentaires : une Developer Sandbox est l'endroit où vous validez les actions d'un agent par rapport aux données de non production, et l'action sandboxing est ce qui contient ces actions en production.

#### Pratiques de déploiement sûres

Même avec des pipelines automatisés, les déploiements comportent des risques. Les pratiques de déploiement sûres réduisent les risques par la validation, la surveillance et l'exécution contrôlée :

- **Validation du déploiement :** exécute le déploiement en exécution sèche sans valider les modifications. La validation détecte les erreurs de déploiement (dépendances manquantes, conflits de composants, références non valides) avant le déploiement réel. Salesforce prend en charge les déploiements de validation via l'interface utilisateur et la CLI, ce qui permet la validation en production pendant les heures ouvrables, même lorsque le déploiement réel attend des fenêtres de maintenance.
- **Surveillance du déploiement :** observe les métriques clés pendant et après le déploiement. Surveillez les taux d'erreur, les métriques de performance, les taux de réussite du flux utilisateur et la consommation d'API. Des changements soudains après le déploiement indiquent une régression qui nécessite une enquête et peut-être une restauration. La surveillance automatisée compare les métriques avant et après le déploiement, en alertant lorsque l'écart statistique dépasse les seuils.
- **Runbooks de déploiement :** procédures de déploiement de documents, notamment les prérequis, les étapes d'exécution, les contrôles de validation, les procédures de restauration et le plan de communication. Les runbooks transforment les déploiements des cérémonies tribales Knowledge stressantes en procédures de routine que tout le monde peut exécuter. Les runbooks évoluent à travers des rétrospectives de déploiement qui capturent les leçons apprises et évitent les problèmes récurrents.
- **Capacité de restauration :** fournit un chemin d'échappement lorsque les déploiements échouent. La restauration des métadonnées Salesforce nécessite de redéployer la version précédente plutôt que des commandes de restauration natives, ce qui rend le contrôle des versions critique. Gérez les packages de déploiement pour chaque version de production afin de permettre un redéploiement rapide. Pour les modifications de données, maintenez les sauvegardes préalables au déploiement qui activent la restauration. Pour les modifications de configuration, suivez les valeurs précédentes dans Journal d'audit de configuration.

Planifiez des déploiements pendant les périodes à faible trafic lorsque l'impact du déploiement affecte moins d'utilisateurs. Les déploiements le week-end et le soir réduisent les risques métiers, mais augmentent la charge opérationnelle. Équilibrez l'impact des utilisateurs avec la durabilité de l'équipe. Les solutions avec des pratiques de déploiement robustes et une surveillance complète peuvent être déployées en toute sécurité pendant les heures ouvrables, mais les solutions non éprouvées bénéficient d'un déploiement en dehors des heures de bureau jusqu'à ce que la confiance s'instaure.

#### Gestion de la configuration

La configuration est une métadonnées qui détermine le comportement de la solution : paramètres, fonctionnalités, autorisations, intégrations et personnalisation de l'organisation. Les changements de configuration affectent immédiatement les solutions en cours d'exécution sans déploiement de code, ce qui rend la gestion de la configuration essentielle à la stabilité opérationnelle.

Configuration de version dans le contrôle de code source avec code. Les définitions de profil, les attributions d'ensembles d'autorisations, les paramètres personnalisés, les définitions d'événements de plate-forme, les identifiants nommés et les paramètres de site distant appartiennent tous au contrôle des versions. La configuration des versions active l'automatisation du déploiement, le suivi des modifications, la cohérence de l'environnement et la capacité de restauration.

Détecter et corriger les écarts de configuration. Au fil du temps, les organisations de production s'écartent de la configuration documentée, car les administrateurs effectuent des modifications directes, les correctifs contournent les processus de déploiement normaux et les contournements non documentés s'accumulent. La comparaison automatisée entre la configuration de production et le contrôle de version révèle une dérive. Planifiez la détection des dérives trimestrielles et la résolution des problèmes afin d'éviter que la dette de configuration ne s'accumule au point que les déploiements deviennent imprévisibles.

Documentez les décisions de configuration et leur justification. Les futurs responsables doivent comprendre non seulement ce qui est configuré, mais aussi pourquoi. La définition des paramètres par défaut de l'organisation sur Privé pour Compte mais Public pour Contact nécessite une documentation expliquant les exigences métiers qui ont motivé cette décision. Sans justification documentée, les futurs changements risquent de rompre les hypothèses enfouies dans les processus métiers.

### Automatisation et efficacité

L'automatisation élimine les tâches manuelles répétitives, réduit les erreurs humaines et permet d'adapter les opérations sans augmentation proportionnelle des effectifs. Pour les solutions Salesforce, les opportunités d'automatisation couvrent les fonctionnalités déclaratives de la plate-forme, l'automatisation par programmation et les procédures opérationnelles.

#### Automatisation Déclaration-Première

Les outils d'automatisation déclarative de Salesforce Flow Builder, Champs de formule, Règles de validation, Processus d'approbation permettent aux non-développeurs d'implémenter une logique métier complexe sans code. L'automatisation déclarative offre des avantages en matière de gouvernance (les administrateurs peuvent modifier sans déploiement), de transparence (documents de conception visuelle eux-mêmes) et d'optimisation de la plate-forme (les opérations déclaratives sont souvent exécutées plus efficacement qu'un code équivalent).

- **Flow Builder :** automatise les processus complexes combinant l'interaction des utilisateurs, la manipulation des données, la logique métier et l'intégration. Les flux gèrent des modèles courants, notamment la création d'enregistrements avec des références dépendantes, l'acheminement des approbations conditionnelles, les importations de données à plusieurs étapes, les tâches de nettoyage planifiées et les workflows de notification d'erreur. Les flux lancés automatiquement sont exécutés lors de changements d'enregistrement, d'intervalles planifiés ou d'une invocation explicite à partir d'un code. Les flux d'écran guident les utilisateurs à travers les processus à plusieurs étapes avec une logique de branchement basée sur l'entrée de l'utilisateur.

Concevez des flux de réutilisation et de maintenance. Les flux secondaires encapsulent des modèles communs (tels que le traitement des erreurs ou la logique de verrouillage des enregistrements) que plusieurs flux parents réutilisent. Des variables de flux bien nommées et des descriptions explicites créent une logique d'auto-documentation que les futurs responsables comprennent. La conception de flux modulaire permet de tester des composants individuels avant l'intégration.

- **Champs de formule :** calculer dynamiquement des valeurs à partir d'autres champs sans code ni mise à jour de la base de données. Les formules prennent en charge les calculs complexes, la logique conditionnelle, l'arithmétique de date et la manipulation de texte. Les champs de formule fonctionnent dans les rapports, les vues de liste, les règles de validation et les flux, ce qui fournit des calculs cohérents dans différents contextes. Les formules sont exécutées efficacement, car elles ne consomment pas de stockage dans la base de données et calculent sur-le-champ pendant l'accès aux enregistrements.
- **Règles de validation :** forcer la qualité des données à l'enregistrement. Les règles de validation identifient les erreurs de saisie de données, appliquent des règles métiers et empêchent les transitions d'état non valides. Placez des règles de validation sur des objets standard et personnalisés pour détecter les erreurs, quelle que soit la source de données (interface utilisateur, API, Data Loader, intégration). Des messages d'erreur de règle de validation bien conçus guident les utilisateurs à corriger les problèmes plutôt que de les frustrer avec des messages techniques cryptiques.
- **Processus d'approbation :** acheminez les enregistrements à travers les approbations requises avant l'avancement du statut. Les processus d'approbation implémentent des hiérarchies d'autorités de signature, des examens de conformité, des approbations légales et des workflows de consentement multipartie. Les processus d'approbation fournissent automatiquement des pistes d'audit, enregistrant qui a approuvé quoi et quand sans développement personnalisé.

#### Modèles d'automatisation par programmation

Si l'automatisation déclarative gère de nombreux scénarios, des exigences complexes ou des contraintes de performance nécessitent parfois dans Apex une automatisation par programmation. Une automatisation Apex efficace concilie puissance et flexibilité avec les défis de maintenabilité et de gouvernance.

- Les **infrastructures de déclencheur** fournissent une structure cohérente pour la logique de déclencheur de base de données. Des infrastructures de déclencheur bien conçues séparent les préoccupations (quand la logique s'exécute, quelle logique s'exécute, comment les dépendances s'organisent), activent/désactivent des gestionnaires individuels sans changement de code et évitent les problèmes de récursion avec le suivi du contexte. Les frameworks de déclencheurs rendent l'automatisation Apex plus maintenable en empêchant l'anti-modèle "one big trigger" où une logique non associée s'accumule en monolithes non maintenables.
- **Apex par lot** traite les volumes de données importants de façon asynchrone par segments, en respectant les limites du gouverneur, tout en exécutant des opérations qui expirent en exécution synchrone. Les tâches par lot gèrent le nettoyage des données, les mises à jour en masse qui franchissent les limites des objets, les calculs complexes qui nécessitent plusieurs requêtes par enregistrement et les opérations de migration des données. Concevez des tâches par lot pour l'idempotence : exécuter deux fois la même tâche devrait produire le même résultat sans travail en double ni corruption.
- **Apex Queueable** enchaîne les travaux asynchrones à travers des séquences de tâches explicites. Là où les méthodes futures s'enflamment et s'oublient, Apex Queueable active des séquences structurées où une réalisation de tâche déclenche la suivante. Les tâches en file d'attente prennent en charge l'orchestration complexe, y compris les appels d'API suivis de traitement des données, les transformations de données à plusieurs étapes et la logique de nouvelle tentative avec un recul exponentiel.
- **Apex planifié** exécute les tâches à intervalles fixes. Les tâches planifiées gèrent le nettoyage périodique, la synchronisation nocturne des données, les sondages d'intégration horaires et le traitement de fin de journée. Planifiez des tâches pendant les périodes à faible trafic et implémentez une surveillance pour détecter les exécutions manquées. Déterminez si les intervalles planifiés répondent réellement aux besoins métiers ou si le déclenchement piloté par l'événement répondrait plus rapidement.

Concevez une automatisation par programmation pour la visibilité opérationnelle. Consigner les heures de début/fin, le nombre d'enregistrements traités, les erreurs rencontrées et les métriques de performance. Lorsque les tâches par lot échouent en silence, elles passent souvent inaperçues jusqu'à ce que les utilisateurs remarquent des problèmes de données quelques jours plus tard. La consignation proactive et les alertes transforment les échecs silencieux en incidents diagnostiqués.

#### Événements de plate-forme pour l'architecture pilotée par les événements

Les événements de plate-forme activent l'architecture pilotée par les événements dans laquelle les producteurs publient des événements sans connaître les consommateurs, et les consommateurs s'abonnent aux événements sans dépendre des producteurs. L'architecture pilotée par l'événement découple les composants, active le traitement asynchrone et prend en charge les modèles d'intégration multilingue.

- **Publication d'événements de plate-forme :** notifie les abonnés intéressés des événements commerciaux importants. Le passage de commande, le traitement du paiement, la réalisation, la violation de contrat de niveau de service et les conditions d'erreur représentent tous des événements qui méritent d'être publiés. Les charges de travail d'événements contiennent un contexte suffisant pour permettre aux abonnés de réagir correctement sans requête supplémentaire. Publiez des événements à partir de déclencheurs, de flux, Apex ou d'appels d'API, ce qui offre une flexibilité dans l'approvisionnement en événements.
- **Abonnements aux événements de plate-forme :** réagir aux événements publiés via des déclencheurs Apex, des flux ou des plates-formes d'intégration externes. Les abonnés traitent les événements de façon asynchrone, ce qui signifie que les éditeurs n'attendent pas la fin de l'abonnement. Le traitement piloté par l'événement respecte les limites du gouverneur en distribuant le travail dans des contextes d'exécution séparés plutôt que de consommer des limites dans des transactions synchrones massives.
- **Relecture de l'événement :** permet aux abonnés de traiter les événements historiques. Utilisez ID de relecture d'événement de plate-forme pour relire des événements à partir d'un point spécifique. Les abonnés externes doivent gérer leur propre état Replay ID. Comme la livraison est au moins une fois, le traitement en double est possible, gérez-le dans une logique d'abonné. Configurez la rétention des événements en fonction des exigences de reprise des abonnés : 72 heures pour les événements de plate-forme à haut volume et 24 heures pour les événements standard hérités suffisent pour une reprise rapide. Une rétention plus longue prend en charge les scénarios de reprise après sinistre.

Concevez des événements pour la stabilité. Les schémas d'événements deviennent des contrats entre producteurs et consommateurs. Les changements de schéma nécessitent une coordination entre plusieurs équipes et systèmes. Ajoutez de nouveaux champs au lieu de modifier les champs existants lors de l'extension d'événements. Les événements de version explicites lorsque des modifications sont rompues deviennent inévitables.

| Phase | Aspect | Compromis |
| :---- | :---- | :---- |
| **Lean Optimized** : logique standard avec automatisation sans code | Automatisation déclarative pour la logique métier. Les flux, les champs de formule, les règles de validation et les processus d'approbation gèrent les modèles standard. Les humains gèrent manuellement les exceptions dans les exécutions. | Plus rapide à élaborer et modifiable sans déploiement. À mesure que le volume et la complexité augmentent, l'automatisation déclarative atteint les limites de performance et de maintenabilité, et la logique non documentée s'accumule plus vite qu'elle ne peut être régie. |
| **Optimisé à l'**échelle : exécutez des travaux complexes et volumineux sans effort manuel | Automatisation programmatique et pilotée par l'événement pour ce que le déclaratif ne peut pas transporter. Les cadres de déclenchement, les tâches par lot et les tâches pouvant être mises en file d'attente en toute sécurité, et les événements de plate-forme dissocient les producteurs des consommateurs, chacun construit idempotent et instrumenté. | Gère les tâches asynchrones, à haut volume et à plusieurs étapes qui consommeraient des limites ou échoueraient à l'échelle. Demande à l'ingénierie de le construire sûr en masse et idempotent, et à l'instrumentation d'empêcher l'échec silencieux de se cacher dans l'exécution asynchrone. |
| **Gouvernance optimisée** — Gouvernez l'automatisation de façon fiable dans toute l'entreprise | Automatisation orchestrée et régie. Des contrats d'événement stables et avec versions, l'activation contrôlée des exécutions et des normes d'automatisation cohérentes appliquées dans l'ensemble d'une entreprise, le tout auditable. | Une autonomie fiable à l'échelle de l'entreprise avec un contrôle prouvable sur ce qui est exécuté. Contre la coordination pour maintenir les contrats d'événements entre les équipes et le poids de gouvernance qui ralentit le changement de toute automatisation partagée. |

### Gestion des incidents

Les incidents sont des interruptions ou des dégradations imprévues du service qui nécessitent une intervention pour rétablir le fonctionnement normal. Une gestion efficace des incidents détecte rapidement les problèmes, les achemine vers des intervenants qualifiés, les résout efficacement et extrait l'apprentissage pour éviter qu'ils ne se reproduisent.

#### Détection et réponse aux incidents

- **Vitesse de détection :** détermine la durée de l'impact de l'incident. Plus vous détectez rapidement les problèmes, moins les dégâts s'accumulent avant le début de la réponse. Les mécanismes de détection comprennent des alertes de surveillance automatisées (à partir de systèmes d'observabilité), des rapports utilisateur (tickets de support et escalade directe) et une surveillance externe (vérification des transactions synthétiques et des services de temps de fonctionnement hors de votre réseau).

Priorisez les incidents par impact utilisateur plutôt que par sévérité technique. Par exemple, une erreur d'API affectant des tâches par lot internes a une urgence différente que les échecs de connexion empêchant tous les utilisateurs d'accéder.

La sévérité de l'incident guide le calendrier de réponse et les parcours d'escalade :

| Niveau de sévérité | Description | Exemple |
| :---- | :---- | :---- |
| Sévérité 1 | Les incidents qui empêchent les fonctions métiers critiques, affectent tous les utilisateurs ou la plupart d'entre eux, entraînent des pertes de données ou présentent des urgences de sécurité. Les incidents de gravité 1 déclenchent une réponse immédiate, notamment une notification de la direction, une coordination de la salle de guerre et une réponse directe jusqu'à leur résolution. | Échec complet de la connexion, détection d'une violation de données ou panne du système de revenu |
| Sévérité 2 | Incidents qui dégradent des fonctions critiques ou affectent des populations d'utilisateurs importantes. Les incidents de sévérité 2 nécessitent une intervention rapide, mais ne justifient pas l'arrêt du sommeil ou l'annulation de tout autre travail. | Recherchez des résultats partiels, des rapports qui expirent ou des échecs d'intégration avec des solutions de contournement. |
| Sévérité 3 | Incidents qui affectent des fonctionnalités limitées ou de petites populations d'utilisateurs. Les incidents de gravité 3 reçoivent une attention pendant les heures ouvrables. | Utilisateur unique rencontrant des problèmes, des problèmes d'interface utilisateur cosmétiques ou des incohérences mineures dans les données. |

Définissez des procédures claires de réponse aux incidents, notamment qui répond, comment escalader, quelle cadence de communication maintenir et comment coordonner entre les équipes. Documentez les procédures dans des runbooks que les ingénieurs d'astreinte peuvent suivre lors d'incidents de stress élevé. Knowledge tribale non documentée crée des délais de réponse pendant que les gens déterminent qui appeler et les étapes à suivre.

#### Astreinte et escalade

- **Astreinte :** répartit la charge opérationnelle entre les membres de l'équipe au lieu de brûler quelques héros qui répondent à chaque incident. Les rotations d'astreintes concilient les exigences de couverture (toujours quelqu'un de disponible), l'équité (tout le monde partage le fardeau) et la durabilité (les gens ont besoin de temps de récupération après des incidents intenses).

Structurez les rotations d'astreintes avec des transferts clairs et des responsabilités documentées. L'astreinte principale gère la réponse initiale, l'astreinte secondaire fournit une escalade lorsque l'astreinte principale a besoin d'aide ou prend le relais si l'astreinte principale n'est pas disponible. Les postes de garde doivent être de bonne taille. Par exemple, les postes de travail commencent avec une semaine et ne dépassent pas deux semaines : les postes de travail plus courts créent un basculement constant du contexte, tandis que les postes de travail plus longs augmentent le risque d'épuisement professionnel. Planifier des rotations permettant de planifier à l'avance les obligations personnelles.

- **Parcours d'escalade :** définir quand et comment impliquer des ressources supplémentaires. Des critères d'escalade clairs empêchent deux modes d'échec : une escalade prématurée, qui fait perdre du temps aux ingénieurs supérieurs sur les problèmes que les juniors peuvent gérer, et une escalade retardée, où les juniors doivent faire face à des problèmes qui dépassent leur expérience alors que l'assistance des experts reste inactive. Généralement, les critères d'escalade se divisent en trois catégories : les déclencheurs temporels, tels que 30 minutes sans progression; les déclencheurs de complexité, tels que les problèmes qui nécessitent une expertise non disponible actuellement; et les déclencheurs de sévérité, tels que les incidents de gravité 1, qui grimpent toujours jusqu'au leadership.

Offrez aux ingénieurs de garde l'accès, les outils et les informations nécessaires. Le statut d'astreinte sans accès en production crée de la frustration et prolonge la durée de l'incident pendant que les personnes attendent l'accès. Les boîtes à outils d'astreinte comprennent les identifiants d'accès en production, l'accès au runbook, la surveillance des liens des tableaux de bord, les contacts d'escalade, les procédures de support fournisseur et les modèles de communication.

Rémunérer équitablement les astreintes. Le travail de garde perturbe le temps personnel et crée du stress. Les méthodes de rémunération comprennent une rémunération supplémentaire, un congé en remplacement ou des crédits de permutation réduisant d'autres responsabilités. Sans rémunération équitable, les rotations d'astreintes créent du ressentiment et les ingénieurs de qualité partent dans les organisations en respectant l'équilibre entre vie professionnelle et vie privée.

#### Examens postérieurs à l'incident

- **Post-mortems irréprochables :** extraire un maximum d'apprentissage des incidents sans créer de peur qui empêche une discussion honnête. La culture irréprochable reconnaît que les gens font des erreurs dans des systèmes complexes et se concentre sur les améliorations du système qui empêchent les incidents futurs plutôt que de punir les individus pour les incidents passés.

Effectuer des post-mortems pour tous les incidents de sévérité-1 et de sévérité-2 et pour tout incident révélant de nouveaux modèles ou des problèmes systémiques. Le calendrier post-mortem est critique : effectuer l'examen trop tôt risque d'entraîner des informations incomplètes, alors que le faire trop tard risque d'estomper les souvenirs. Planifiez des post-mortems dans un délai raisonnable (24 à 48 heures) après la résolution de l'incident, ce qui laisse le temps de collecter des données tant que les détails restent à jour.

Documentez les post-mortems sous un format cohérent en capturant :

- **Chronologie :** Séquence chronologique des événements depuis la détection initiale jusqu'à la résolution. Indiquez les dates et les heures, les mesures prises, les résultats observés et les décisions prises. La reconstruction de la chronologie révèle l'efficacité des réponses et identifie les retards.
- **Cause première :** Faiblesse sous-jacente du système qui a permis la survenue d'incidents. Dépassez la cause immédiate (le déclencheur immédiat) à la cause systémique (l'écart de conception ou de processus qui a rendu le déclencheur conséquent). "Ingénieur déployé mauvais code" est la cause immédiate. « Le pipeline de déploiement manque de tests automatisés pour détecter cette classe d'erreur » en est la cause systémique.
- **Impact :** Durée de l'impact utilisateur, nombre d'utilisateurs affectés, impact sur le chiffre d'affaires, problèmes d'intégrité des données et atteinte à la réputation. L'impact quantifié guide la priorisation des travaux de prévention : la prévention des incidents ayant un impact de 100 000 $ mérite plus d'investissement que la prévention des incidents ayant un impact de 1 000 $.
- **Prévention :** Éléments d'action spécifiques empêchant la récurrence. Les éléments de prévention efficaces sont concrets et comprennent l'action, le bénéficiaire et la réalisation planifiée. Par exemple, ajoutez test de fumée d'intégration au pipeline CI, propriétaire : Jane, et compléter par : prochain sprint. Les éléments de prévention vagues, tels que « améliorer les tests », sont ignorés parce que personne ne sait quelle action prendre.
- **Amélioration de la détection :** Comment détecter plus rapidement des incidents similaires. Les incidents découverts dans les rapports des utilisateurs indiquent des lacunes dans la surveillance. Les éléments d'amélioration peuvent inclure de nouvelles alertes, une meilleure instrumentation ou une surveillance synthétique des parcours critiques.

Partagez largement les résultats post-mortem. L'apprentissage organisationnel nécessite un partage au-delà de l'équipe immédiate. Postmortems partagés à l'échelle de l'entreprise distribuer Knowledge sur le comportement du système, les modèles d'échec communs, et des procédures de réponse efficaces. Les post-mortems publics (publiés en externe) font preuve de transparence et aident les clients à comprendre l'engagement en matière de qualité du service.

| Phase | Aspect | Compromis |
| :---- | :---- | :---- |
| **Lean Optimized** : résolvez les incidents par une appropriation claire. | Une personne est propriétaire de la réponse aux incidents, travaillant à partir de runbooks pour les principaux modes d'échec. La détection est alerte et pilotée par l'utilisateur, l'escalade passe par le support de la plate-forme. | La charge opérationnelle la plus faible, pas de rotation du personnel. La récupération dépend de la disponibilité et de la Knowledge d'une personne, ce qui crée un point d'échec unique. |
| **Échelle optimisée** : répondez de façon prévisible, quelle que soit la personne de garde. | Une rotation d'astreinte partagée avec des niveaux de sévérité définis, des objectifs de temps de réponse par niveau, des déclencheurs d'escalade documentés, et un accès et un outillage d'astreinte provisionnés à l'avance. | Réponse prévisible découplée de tout individu, avec des mécanismes d'escalade. Demande le personnel nécessaire pour maintenir la rotation et la discipline afin de tenir les livres d'exécution et d'accéder à jour. |
| **Gouvernance optimisée** : atteignez les objectifs de redressement engagés et mettez-les en œuvre. | La récupération mesurée par rapport aux objets temporels de récupération engagés, le traitement des incidents et les communications consignées et auditables, la réponse coordonnée dans l'ensemble de l'entreprise et la notification réglementaire ou contractuelle intégrée à la procédure. | Recouvrement prouvable par rapport à l'engagement et à l'obligation respectés dans le cadre de l'audit. Contre la charge de travail de coordination de la réponse à l'échelle de l'entreprise et le poids du processus que la gouvernance formelle des incidents ajoute à chaque événement. |

### Amélioration continue

L'excellence opérationnelle est une pratique continue qui nécessite un investissement continu dans la mesure, l'apprentissage et l'amélioration. Les équipes qui traitent les opérations comme une configuration unique se dégradent au fil du temps à mesure que les systèmes se complexifient et que Knowledge opérationnelle se diffuse. Les équipes qui adoptent l'amélioration continue renforcent la capacité opérationnelle, en augmentant la valeur avec un effort durable.

#### Métriques opérationnelles et DORA

 Les métriques DORA, issues du programme DevOps Research and Assessment (DORA), basées sur le rapport 2025 State of AI-Assisted Software Development Report, fournissent des mesures validées par la recherche de livraison de logiciels et de performance opérationnelle. Les équipes qui ont de bonnes performances de livraison affichent de meilleurs résultats mesurables avec les cinq métriques clés suivantes :

DORA organise ces cinq métriques en deux facteurs : débit et instabilité. **Le débit** comprend le délai de mise en œuvre des modifications, la fréquence de déploiement et le délai de reprise après échec du déploiement. Il mesure le temps nécessaire pour que les modifications progressent vers la production. L'**instabilité** inclut les métriques de taux d'échec de modification et de taux de reprise restantes, qui mesurent le déroulement de ces déploiements.

- **Fréquence de déploiement :** mesure la fréquence de publication en production. Les équipes les plus dynamiques se déploient à la demande, souvent plusieurs fois par jour. Les déploiements fréquents permettent d'obtenir rapidement des commentaires, réduisent les risques de déploiement grâce à de petites modifications et accélèrent la livraison des fonctionnalités. Une faible fréquence de déploiement indique des difficultés de déploiement que les équipes évitent, créant un cercle vicieux où des déploiements peu fréquents rendent chaque déploiement plus risqué.
- **Délai de modification :** mesure le temps entre l'engagement du code et le déploiement en production. Le délai de livraison inférieur à la journée est un signal fort de livraison performante et le délai de livraison inférieur à l'heure indique une capacité de livraison exceptionnelle. Les délais courts permettent de répondre rapidement aux besoins des utilisateurs, aux menaces concurrentielles et aux failles de sécurité. Les délais de mise en œuvre importants indiquent des surcharges de processus, une automatisation insuffisante ou un dysfonctionnement organisationnel.
- **Taux d'échec de modification :** mesure le pourcentage de déploiements entraînant des incidents de production nécessitant une correction. Les équipes les plus fiables gardent ce taux constamment bas, une petite fraction de tous les déploiements. Un taux d'échec élevé indique des tests insuffisants, une validation de déploiement inadéquate ou des modifications rapides sans contrôle de qualité approprié.
- **Délai de récupération du déploiement échoué (FDRT) :** mesure la rapidité avec laquelle vous vous remettez d'un échec de déploiement qui nécessite une intervention immédiate. La récupération sous une heure est un signal fort de maturité de livraison. Des temps de récupération courts indiquent une réponse mature aux incidents, des capacités de restauration efficaces et des runbooks bien pratiqués. Les longs délais de récupération indiquent une validation insuffisante du déploiement, l'absence d'annulation automatisée ou une appropriation imprécise des incidents de production.
- **Taux de reprise du déploiement :** mesure la fréquence des déploiements imprévus dus à un incident de production. Un faible taux de reprise indique des versions stables et bien testées qui ne génèrent pas de travail de restauration en aval. Un taux de reprise élevé indique que les incidents de production entraînent régulièrement des déploiements d'urgence, signalant des écarts dans les tests de préproduction, la validation de version ou les pratiques de gestion des changements.

Mesurez les métriques DORA en permanence et observez des tendances au fil du temps. Les trajectoires d'amélioration sont plus importantes que les valeurs absolues. Une équipe qui passe de déploiements mensuels à hebdomadaires tout en maintenant la qualité démontre les progrès. Suivez des métriques dans des tableaux de bord opérationnels visibles pour l'ensemble de l'organisation, afin de créer une transparence sur les performances opérationnelles et la progression vers les objectifs d'amélioration.

#### Rétrospectives et critiques

- **Rétrospectives sprint :** extraire des enseignements des travaux récents, notamment les incidents opérationnels, les défis de déploiement, les frictions des processus et la dynamique de l'équipe. Des rétrospectives doivent avoir lieu régulièrement (tous les sprints ou tous les mois) créant un rythme de réflexion continue plutôt que d'attendre des crises.

Organisez des rétrospectives en utilisant des formats structurés qui encouragent la participation et des résultats actionnables. Les formats courants comprennent :

- Démarrer/Arrêter/Continuer - que devons-nous commencer à faire, arrêter de faire, continuer à faire?
- Mad/Triste/Heureux - réflexion émotionnelle sur les expériences récentes
- Chronologie : reconstituez les événements de sprint et identifiez les modèles).

Convertissez les connaissances rétrospectives en éléments d'action concrets avec des propriétaires et des dates de réalisation. Les rétrospectives qui génèrent de longues discussions, mais aucune action, font perdre du temps et engendrent le cynisme. Des rétrospectives efficaces produisent 2 à 3 améliorations actionnables par session. Suivez l'exécution des éléments d'action à travers les rétrospectives en tenant les équipes responsables du suivi. Assurez-vous de permuter les animateurs afin d'éviter qu'une seule personne domine la discussion.

- **Examens opérationnels :** évaluer la santé opérationnelle globale par le biais d'examens trimestriels ou mensuels de l'activité. Les examens opérationnels examinent les données de tendance, comparent aux objectifs, identifient les opportunités d'amélioration et allouent les investissements en amélioration. Ces examens mobilisent également le leadership, en sécurisant des ressources pour des travaux d'amélioration opérationnelle qui concurrencent le développement de fonctionnalités.

Inclure des métriques opérationnelles dans les examens :

- **Disponibilité :** Réel par rapport à cible, par parcours utilisateur et global
- **Performance :** Tendances de latence, par percentile et flux critiques
- **Incidents :** Décompte par gravité, temps moyen de détection, temps moyen de résolution
- **Santé du déploiement :** Fréquence, taux de réussite, fréquence de restauration
- **Charge opérationnelle :** Pages d'astreinte, interventions manuelles, heures de labeur

Les examens créent une responsabilité pour l'excellence opérationnelle plutôt que de traiter les opérations comme un travail de fond invisible qui ne reçoit l'attention que pendant les crises. Des examens opérationnels réguliers témoignent de l'engagement de l'organisation envers des opérations durables.

#### Examens d'ingénierie

Les rétrospectives font le point sur les travaux récents et les examens opérationnels font état de la santé globale des dirigeants. Les examens techniques sont la cadence récurrente dans laquelle l'équipe transforme les signaux opérationnels en décisions de livraison. Ils se situent entre les deux, connectant les tableaux de bord, les tendances des incidents et les budgets d'erreur générés par le système aux plans de publication et aux priorités du backlog que l'équipe s'engage à respecter. L'exécution de cet examen permet de garder la santé opérationnelle sous la responsabilité des personnes qui effectuent le travail, ce qui en fait une partie intégrante de la planification plutôt qu'une réflexion a posteriori.

- **Planification de version :** Traitez la préparation opérationnelle comme une entrée de première classe avec l'étendue des fonctionnalités, séquencez les changements pour limiter le rayon d'explosion et mettez en attente les versions lorsque le budget d'erreur est épuisé. Ainsi, la discipline de déploiement et les priorités métiers sont délibérément réconciliées, sans être soumises à des contraintes de délai.
- **Triage du backlog :** Placez le travail opérationnel (par exemple, les éléments d'action en cas d'incident, les tâches de prévention, la dette technique, les lacunes en matière de surveillance) dans le même arriéré que le travail de fonctionnalité afin qu'il rivalise de capacité. Le tri régulier attribue les propriétaires et la priorité, fermant la boucle depuis les post-mortems vers les travaux engagés.

#### Examens de la préparation opérationnelle

- Les **examens de préparation** opérationnelle (ORR) évaluent si de nouvelles fonctionnalités ou de nouveaux systèmes répondent aux exigences opérationnelles avant le lancement en production. Les ORR préviennent les catastrophes opérationnelles en repérant les lacunes opérationnelles pendant le développement lorsque les correctifs sont moins chers que les correctifs postérieurs au lancement.

Effectuez des ORR avant le lancement en production de nouvelles solutions, de fonctionnalités majeures ou de modifications architecturales ayant des implications opérationnelles. Le calendrier ORR est important : trop tôt et la mise en œuvre reste incomplète, trop tard et les préoccupations opérationnelles semblent être des obstacles au déploiement qui entraînent des pressions pour ignorer les correctifs.

Voici quelques préoccupations et questions à prendre en compte lors d'un ORR :

- **Surveillance et alerte :** Des métriques suffisantes sont-elles instrumentées ? Existe-t-il des alertes pour les scénarios d'échec ? Les tableaux de bord configurés affichent-ils l'état de santé ?
- **Documentation :** Existe-t-il des runbooks pour des opérations courantes ? L'architecture est-elle documentée, ce qui permet aux intervenants de comprendre le système? Les procédures d'escalade sont-elles claires ?
- **Déploiement et restauration :** Le déploiement peut-il être exécuté de façon fiable ? Existe-t-il une procédure de restauration ? Le déploiement a-t-il été validé dans staging ?
- **Performances et évolutivité :** Les objectifs de performance ont-ils été validés sous une charge réaliste ? Y a-t-il une marge de croissance? Y a-t-il des risques de limitation du gouverneur ?
- **Sécurité et conformité :** Les contrôles de sécurité ont-ils été effectués ? Les exigences d'audit sont-elles remplies ? Le contrôle d'accès répond-il aux exigences ?
- **Dépendances :** Les dépendances externes sont-elles identifiées ? Les partenaires d'intégration ont-ils des accords de niveau de service ? Existe-t-il un comportement de repli pour les échecs de dépendance ?

Lancement de la production de portail à la fin de l'ORR. Les équipes prennent les préoccupations opérationnelles au sérieux lorsqu'elles deviennent des exigences de déploiement plutôt que des efforts incontournables. Les portes ORR empêchent l'accumulation de dettes opérationnelles qui rendent l'excellence opérationnelle future de plus en plus difficile.

#### Boucles de rétroaction et culture de l'apprentissage

Les organisations apprenantes capturent systématiquement l'expérience opérationnelle et la convertissent en pratiques améliorées. La culture de l'apprentissage dépend de : sécurité psychologique, afin que les gens puissent signaler des problèmes sans crainte; mesure, afin que les données révèlent des modèles; et engagement, afin que le leadership alloue du temps pour l'amélioration.

- **Sécurité psychologique :** permet de discuter honnêtement des problèmes, des erreurs et des quasi-échecs sans craindre d'être puni. Les équipes qui manquent de sécurité psychologique cachent les problèmes jusqu'à ce qu'ils deviennent catastrophiques, empêchant une intervention précoce. Développez la sécurité psychologique par des post-mortems irréprochables, en célébrant la découverte de problèmes et en modélisant la vulnérabilité des dirigeants en discutant de leurs propres erreurs.
- **Mesure :** rend l'état opérationnel visible. Les métriques opérationnelles, les tendances des incidents, les indicateurs DORA et les scores de satisfaction utilisateur révèlent les performances réelles des opérations par rapport aux performances souhaitées. La mesure permet de prioriser objectivement les travaux d'amélioration en fonction de l'impact plutôt que des plaintes les plus bruyantes ou des incidents les plus récents.
- **Temps d'amélioration :** reconnaît que l'excellence opérationnelle nécessite un investissement. Les équipes qui dépensent 100 % de leur capacité en fonctionnalités n'ont pas le temps de s'améliorer sur le plan opérationnel, créant ainsi une dette technique et opérationnelle qui finit par forcer la réponse à la crise. Réserver délibérément la capacité d'ingénierie pour l'amélioration opérationnelle, la réduction de la dette technique, l'outillage et l'investissement dans l'automatisation. Cette discipline empêche la dégradation à long terme tout en permettant une vélocité des caractéristiques durable.

Créez des boucles de rétroaction reliant l'expérience opérationnelle aux décisions de conception. Lorsque des incidents révèlent des faiblesses architecturales, priorisez les améliorations architecturales afin d'éviter des incidents similaires. Lorsque la surveillance révèle une dégradation des performances, priorisez le travail d'optimisation. Lorsque les échecs de déploiement révèlent des écarts dans les tests, priorisez les améliorations de la couverture de test. Les boucles de rétroaction créent des cercles vertueux dans lesquels les opérations s'améliorent continuellement au lieu de se dégrader progressivement.

| Phase | Aspect | Compromis |
| :---- | :---- | :---- |
| **Lean Optimized -** Améliorez votre expérience opérationnelle directe. | Examen informel. Rétrospectives après incidents et versions, améliorations suivies en backlog, état opérationnel jugé à partir de signaux natifs et observation directe. | Le coût le plus faible, l'apprentissage se fait à proximité du travail. L'amélioration est réactive et inégale, dépend de qui se souvient de quoi, et la dégradation est invisible jusqu'à ce qu'elle apparaisse en tant qu'incident. |
| **Échelle optimisée :** améliorez à partir des tendances mesurées. | Amélioration mesurée. DORA et les métriques opérationnelles ont évolué au fil du temps, des examens opérationnels planifiés par rapport aux objectifs et un ORR qui permet de nouveaux lancements. | Priorisation objective à partir des données de tendance et des écarts opérationnels détectés avant le lancement. Demande l'instrumentation nécessaire pour calculer les métriques et le temps debout pour les examiner et agir en conséquence. |
| **Gouvernance optimisée -** améliorez-vous pour atteindre une norme engagée dans l'ensemble de l'entreprise. | Amélioration régie. Les métriques opérationnelles rapportées à la direction par rapport aux objectifs fixés, une allocation de capacité protégée pour le travail opérationnel et des normes d'amélioration appliquées de façon cohérente dans l'entreprise. | Une amélioration durable et responsable exige un investissement et un engagement continus. |

## Liste de contrôle récapitulative

L'excellence opérationnelle nécessite de concevoir des solutions pour l'observabilité, de déployer à travers des pipelines automatisés, de réagir efficacement aux incidents et d'apprendre en permanence à partir de l'expérience opérationnelle. Consultez cette liste de contrôle pour évaluer votre maturité opérationnelle :

**Observabilité et surveillance**

- La solution inclut une consignation complète qui capture les ID de corrélation pour le traçage distribué
- Surveillance des événements activée et exportation des fichiers journaux d'événements vers une plate-forme externe pour rétention au-delà des limites natives
- Proactive Monitoring configuré avec des seuils ajustés à la base de l'organisation
- Références du Centre d'échelle établies et révisées après chaque version
- Exportations du Journal d'audit de configuration pour la rétention au-delà de 180 jours
- Journal d'audit des champs activé pour les champs de données confidentiels et réglementés ]
- Les analyses Data Detect identifient et catégorisent les données confidentielles dans les champs, avec des résultats qui déterminent la classification de la conformité et la correction
- Contrôle d'intégrité examiné tous les trimestres par rapport à la base de sécurité avec les constatations corrigées par priorité de risque
- Processus utilisateur critiques instrumentés avec des marqueurs de jalon et la surveillance du taux de réussite
- La surveillance de l'intégration suit l'intégrité bidirectionnelle de toutes les dépendances externes
- Objectifs de niveau de service définis pour la disponibilité, la latence, le taux de réussite et le débit
- L'architecture d'alerte inclut des niveaux de sévérité, un contexte actionnable et une escalade claire

**Pratiques DevOps**

- Toutes les versions de métadonnées contrôlées activant les builds reproductibles à partir de la source
- Les organisations tests ou sandbox Developer prennent en charge le développement isolé
- Les modifications de configuration suivent le même processus de révision que les modifications de code
- La détection des dérives de configuration est exécutée tous les trimestres avec une correction documentée
- La stratégie sandbox inclut des environnements de développeur, d'intégration, de mise en scène et de formation
- Actualisation sandbox et chargement de données automatisé
- Le pipeline CI valide chaque validation avec des tests automatisés
- La branche principale protégée nécessite la réussite de l'assurance-chômage avant la fusion
- Déploiement du pipeline CD à travers des environnements avec validation progressive
- La validation du déploiement est exécutée avant le déploiement en production
- La surveillance du déploiement suit les métriques clés pendant et après les déploiements
- Les livres d'exécution de déploiement documentent les procédures, la validation et l'annulation
- La pyramide de tests comprend des tests unitaires, des tests d'intégration et des tests de bout en bout
- Exécution de tests automatisée dans le pipeline CI
- La révision du code nécessite deux approbations avec des critères de révision explicites
- Extraire les requêtes en petites quantités (200 à 400 lignes) pour un examen approfondi

**Automatisation et efficacité**

- Automatisation déclarative utilisée le cas échéant (flux, formule, validation, approbations)
- Flux conçus de façon modulaire avec des flux secondaires réutilisables
- L'infrastructure de déclencheur fournit une structure cohérente pour l'automatisation Apex
- Les tâches par lot implémentent l'idempotence et la consignation complète
- Tâches planifiées exécutées pendant les périodes à faible trafic avec la surveillance
- Les événements de plate-forme activent l'architecture pilotée par l'événement pour le traitement asynchrone
- Schémas d'événements conçus pour la stabilité avec une stratégie de gestion des versions
- La visibilité opérationnelle de l'automatisation inclut la consignation, la surveillance et les alertes

**Gestion des incidents**

- La surveillance automatisée fournit la détection primaire des incidents
- Niveaux de sévérité des incidents définis avec des exigences de temps de réponse claires
- Procédures de réponse aux incidents documentées dans des runbooks
- La rotation des astreintes répartit équitablement la charge opérationnelle entre les équipes
- Effacement des chemins d'escalade avec des déclencheurs temporels et complexes
- Les ingénieurs d'astreinte ont accès, outils et informations nécessaires
- Astreinte rémunérée équitablement
- Des post-mortems irréprochables pour tous les incidents de gravité 1 et 2
- Le document post-mortem documente la chronologie, la cause première, l'impact, l'amélioration de la détection et des actions de prévention spécifiques
- Partage général des résultats post-mortem pour l'apprentissage organisationnel

**Amélioration continue**

- Métriques DORA suivies en continu (fréquence de déploiement, délai, taux d’échec de modification, délai de restauration, taux de reprise)
- Des rétrospectives Sprint sont régulièrement organisées avec un format structuré et des résultats actionnables
- Les examens opérationnels évaluent la santé globale tous les trimestres ou tous les mois
- Les examens de préparation opérationnelle déclenchent le lancement en production de nouvelles fonctionnalités
- La sécurité psychologique permet de discuter honnêtement des problèmes et des erreurs
- Capacité d'ingénierie délibérément réservée à l'amélioration opérationnelle
- Des boucles de rétroaction connectent l'expérience opérationnelle aux améliorations de la conception
- L'excellence opérationnelle considérée comme la responsabilité de tous, pas seulement de l'équipe opérationnelle


<p align="center"><a href="https://docs.google.com/forms/d/e/1FAIpQLScacjCLn1mSuhkcjsaqqhDZv36Dw1R-LD8QV1k-i5s5mSjeXQ/viewform">Partagez vos commentaires sur l'infrastructure bien archivée.</a></p>
