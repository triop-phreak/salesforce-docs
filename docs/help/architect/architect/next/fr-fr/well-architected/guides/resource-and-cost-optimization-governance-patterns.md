---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 92af0eed59ab26496cb8e7357af84dcbfa87099aa6bad45554b373206a55d23c
title: Gouvernance des coûts et prise de décision - Modèles
collection: architect
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/architect/next/fr-fr/well-architected/guides/resource-and-cost-optimization-governance-patterns.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/resource-and-cost-optimization-governance-patterns.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: c13b1c58dc0b9af5586d9a2f05c407f6360bb078f40a5da4ee4593c5c781147f
products:
  - Infrastructure bien architecturée
  - Architect Site Content Repo
---
# Gouvernance des coûts et prise de décision - Modèles

En savoir plus sur l’[optimisation des ressources](https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/resource-and-cost-optimization.html) et des coûts bien archivée → [Suivi des coûts et gouvernance](https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/resource-and-cost-optimization.html#cost-monitoring-and-governance)

## Surveillance des coûts et visibilité

**Modèles**

| Où chercher | À quoi ressemble le bien |
| --- | --- |
| **Configuration** → Paramètres de la société → Vue d'ensemble du système<br>**Rapports et tableaux** de bord → Dossier d'utilisation des coûts | ✅ **Modèle**: Créer un tableau de bord exécutif montrant un investissement annuel de 2,1 millions de dollars dans Salesforce réparti entre 1200 licences (68 % actives par semaine), 450 Go de stockage (72 % de capacité) et 15 sandbox (11 activement utilisées)<br>✅ Le tableau de bord révèle une opportunité d'optimisation de 400 000 $ dans les licences inactives et les sandbox inutilisées à travers des métriques opérationnelles |
| **Rapports et tableaux** de bord → Tableau de bord d'investissement<br>**Configuration** → Informations sur la société | ✅ **Modèle**: Les tableaux de bord d'investissement affichent les dépenses par unité commerciale ou centre de coût, les coûts sandbox et environnementaux par équipe de développement, les coûts des produits complémentaires avec des métriques d'utilisation<br>✅ Dépenses de projet basées sur les tendances de croissance actuelles permettant des discussions sur la responsabilité budgétaire et l'allocation |

**Anti-modèles**

| Où chercher | À quoi ressemble mal |
| --- | --- |
| **Système comptable** → Enregistrements de facture uniquement | ⚠️ **Anti-modèle**: L'équipe financière a une visibilité des factures montrant les dépenses totales, mais aucune métrique opérationnelle ne révèle les modèles d'utilisation ou les opportunités d'optimisation<br>⚠️ Impossible d’identifier les licences inactives, les sandbox inutilisées ou le gaspillage de capacité sans tableaux de bord opérationnels |

## Contrôles budgétaires et alerte

**Modèles**

| Où chercher | À quoi ressemble le bien |
| --- | --- |
| **Rapports et tableaux** de bord → Alertes de budget de licence<br>**Configuration** → Allocations de licence | ✅ **Modèle**: Les budgets de licence établissent des objectifs d'allocation par service avec des alertes à l'approche de la capacité<br>✅ Empêcher le provisionnement incontrôlé créant des dépassements de budget découverts uniquement au moment du renouvellement grâce au Proactive Monitoring |
| **Configuration** → Utilisation du stockage → Règles d'alerte<br>**Flux** → Automatisation des avertissements de stockage | ✅ **Modèle**: Déclencheurs d'alerte automatisés à 70 % d'utilisation du stockage, délai de mise en œuvre de la stratégie d'archivage de 4 mois avant d'atteindre les limites<br>✅ Empêche la suppression des données d'urgence ou les frais de dépassement coûteux grâce à une notification proactive avec un temps de réponse approprié |
| **Vue d'ensemble** → Alertes d'utilisation d'API<br>**Surveillance des événements** → Avertissements de seuil d'API | ✅ **Modèle**: Les budgets d'API suivent la consommation par rapport aux limites avec des alertes à des seuils d'utilisation tels que 70 % et 85 %<br>✅ Activer l'optimisation proactive plutôt que les réponses d'urgence réactives après que les limites entraînent des échecs d'intégration ou une interruption de l'utilisateur |
| **Configuration** → Gestion sandbox → Contrôles budgétaires<br>**Flux** → Demande d'approbation sandbox | ✅ **Modèle**: Les budgets sandbox contrôlent la prolifération de l'environnement à travers des limites d'allocation et des processus d'approbation pour des environnements supplémentaires<br>✅ Empêcher les équipes de créer des environnements temporaires illimités qui passent au statut permanent sans justification |

**Anti-modèles**

| Où chercher | À quoi ressemble mal |
| --- | --- |
| **Aucun contrôle budgétaire** → Dépenses non contrôlées | ⚠️ **Anti-modèle**: Aucun budget de licence ou workflow d'approbation permettant un provisionnement illimité entre les services sans visibilité sur les modèles de dépenses<br>⚠️ Dépassements budgétaires découverts lors du renouvellement lorsque les dépenses cumulées dépassent de 30 à 40 % les investissements prévus en raison d’une croissance incontrôlée |
| **Aucune alerte stockage** → Surcharges réactives | ⚠️ **Anti-modèle**: Un excédent de stockage découvert lors d’une négociation de renouvellement nécessitant un achat immédiat au prix supérieur sans délai pour l’évaluation archivistique<br>⚠️ Absence d’avertissement préalable qui permettrait la mise en œuvre d’archives avant l’apparition de dépassements, entraînant des coûts 2 à 3 fois plus élevés |

## Allocation de coûts et rétrofacturation

**Modèles**

| Où chercher | À quoi ressemble le bien |
| --- | --- |
| **Rapports et tableaux** de bord → Rapport de présentation<br>**Rapports** → Coût par unité commerciale | ✅ **Modèle**: Un rapport trimestriel de démonstration montre que Sales Cloud consomme 45 % des investissements en licences, Service Cloud 30 % et Operations 25 %<br>✅ Permet à la direction de discuter de l'alignement de la distribution des investissements sur les priorités de valeur métier et les domaines d'intervention stratégiques |
| **Système financier** → Allocation de rétrofacturation<br>**Rapports** → Allocation des coûts du département | ✅ **Modèle**: Les règles d'allocation répartissent les coûts de façon appropriée : coûts de licence par attribution de service utilisateur, coûts sandbox par propriétaire d'équipe de développement<br>✅ Coûts d'intégration alloués par processus métier consommateur de services d'intégration, coûts de développement en demandant la source de financement du projet |
| **Rapports et tableaux** de bord → Rapport sur les coûts sandbox<br>**Configuration** → Utilisation de sandbox par équipe | ✅ **Modèle**: Coûts sandbox et environnementaux alloués par l'équipe de développement propriétaire créant une responsabilité directe pour la gestion de l'environnement<br>✅ Les équipes voient leur investissement en sandbox leur permettre de prendre des décisions informées sur les demandes d'environnement et la gestion du cycle de vie |

**Anti-modèles**

| Où chercher | À quoi ressemble mal |
| --- | --- |
| **Budget TI uniquement** → Aucune visibilité d'unité commerciale | ⚠️ **Anti-modèle**: Tous les coûts Salesforce alloués au budget TI sans visibilité de l'unité commerciale<br>⚠️ Les parties prenantes commerciales traitent la plate-forme comme « gratuite » et formulent des demandes sans sensibilisation aux coûts ni discussions sur la priorité des investissements |
| **Aucune attribution utilisation** → Impossible d'optimiser | ⚠️ **Anti-modèle**: Dépenses totales visibles, mais pas attribuées à des unités commerciales, des projets ou des équipes rendant les décisions d'optimisation impossibles<br>⚠️ Impossible d’identifier les investissements qui génèrent de la valeur et ceux qui consomment du budget sans retour proportionnel |

## FinOps et culture du coût

**Modèles**

| Où chercher | À quoi ressemble le bien |
| --- | --- |
| **Collaboration** → Équipe FinOps<br>**Réunions** → Révision du coût mensuel | ✅ **Modèle**: La collaboration interfonctionnelle entre les parties prenantes financières, architecturales et commerciales garantit que les décisions relatives aux coûts prennent en compte la valeur métier avec l'impact sur les dépenses<br>✅ FinOps apporte son expertise financière aux discussions sur l'architecture et sa compréhension technique à la planification budgétaire pour créer des décisions équilibrées |
| **Calendrier** → Optimization Reviews<br>**Processus** → Cadence régulière | ✅ **Modèle**: Cadence d'optimisation continue avec examen mensuel des anomalies, audit trimestriel de l'utilisation et évaluation complète annuelle du TCO<br>✅ Des cycles d'examen réguliers empêchent la dérive des coûts et vérifient que la croissance des dépenses correspond à la croissance de la valeur de l'entreprise par une analyse systématique |
| **Outils** → Calculateur de coût de licence<br>**Architecture** → Modèles TCO | ✅ **Modèle**: L'équipe FinOps fournit aux architectes un calculateur de coût de licence montrant les implications TCO des différentes sélections de types de licence<br>✅ Permet de prendre des décisions de conception sensibles aux coûts pendant la phase d'architecture plutôt que de découvrir les coûts après le déploiement lorsque les modifications sont coûteuses |
| **Formation** → Programme de sensibilisation aux coûts<br>**Documentation** → Consignes relatives à l'impact sur les coûts | ✅ **Modèle**: La sensibilisation aux coûts permet aux équipes de comprendre l'impact des décisions architecturales sur le coût total de propriété<br>✅ Les architectes conçoivent de meilleures solutions équilibrant capacité et investissement; les développeurs écrivent une automatisation plus efficace respectant les limites du gouverneur et la consommation d'API |
| **Automatisation** → Scripts de surveillance des coûts<br>**Tableaux de bord** → Rapports automatiquement générés | ✅ **Modèle**: La surveillance automatisée de l'utilisation, des opportunités d'optimisation et des rapports sur les dépenses réduit les efforts manuels<br>✅ Évolue avec une complexité organisationnelle sans croissance linéaire des effectifs, ce qui permet une prise de conscience des coûts à travers l'empreinte croissante de la plate-forme |

**Anti-modèles**

| Où chercher | À quoi ressemble mal |
| --- | --- |
| **Annuel uniquement** → Sans boucle de commentaire | ⚠️ **Anti-modèle**: Visibilité des coûts limitée aux discussions annuelles de renouvellement sans boucle de rétroaction<br>⚠️ Les équipes d’architecture ne peuvent pas comprendre ni optimiser les schémas de dépenses pendant la phase de conception lorsque les changements sont les moins coûteux |
| **Décisions cloisonnées** → Aucune entrée interfonctionnelle | ⚠️ **Anti-modèle**: Décisions d'architecture prises sans apport financier, décisions budgétaires prises sans compréhension technique<br>⚠️ Engendre des solutions qui dépassent le budget sans justification métier ou des coupes budgétaires qui éliminent les capacités fournissant une valeur critique |
| **Éducation gratuite** → Décisions non informées | ⚠️ **Anti-modèle**: Les équipes prennent des décisions architecturales sans comprendre les implications en termes de coûts, car aucune formation ni visibilité n'existe<br>⚠️ Accumule les déchets à travers des milliers de micro-décisions qui, individuellement, semblent mineures mais compliquées par des dépenses importantes |

## Intégration des coûts de révision de l'architecture

**Modèles**

| Où chercher | À quoi ressemble le bien |
| --- | --- |
| **Documentation** → Enregistrement de décision d'architecture<br>**Processus** → Modèle ADR | ✅ **Modèle**: L'enregistrement de décision d'architecture pour le portail client inclut l'analyse des licences : 10 000 utilisateurs externes détenteurs de licences Customer Community Plus (6 € par utilisateur et par mois = 720 000 € par an)<br>✅ Compare par rapport à l'application Web personnalisée avec l'intégration d'API (250 000 $ initial + 50 000 $ de maintenance annuelle), recommandant une application personnalisée avec un remboursement de 2 ans |
| **Gouvernance** → Conseil d'examen de l'architecture<br>**Processus** → Critères d'examen des coûts | ✅ **Modèle**: Le Comité d'examen de l'architecture inclut une perspective de coût avec des exigences fonctionnelles et non fonctionnelles produisant des décisions d'investissement mieux alignées<br>✅ Le coût est l'une des entrées dans les décisions architecturales garantissant que les organisations investissent de façon appropriée dans les capacités importantes tout en évitant le gaspillage |
| **Documentation** → Section des coûts ADR<br>**Modèles** → Projection TCO | ✅ **Modèle**: Inclure une évaluation de l'impact sur le coût dans les enregistrements de décision d'architecture documentant les principaux choix de conception<br>✅ Exiger une projection TCO pour les solutions dépassant les seuils d’investissement définis (100 000 $ ou politique organisationnelle) avec des hypothèses documentées |
| **Processus** → Examen de l'impact de la licence<br>**Architecture** → Analyse des fonctionnalités Premium | ✅ **Modèle**: Évaluer les implications des licences pendant la conception de solutions afin de déterminer si la conception nécessite des licences Premium ou des compléments<br>✅ Évaluer les implications des coûts d'intégration avant de s'engager dans des modèles affectant la consommation d'API ou les exigences de licence middleware |

**Anti-modèles**

| Où chercher | À quoi ressemble mal |
| --- | --- |
| **Considérations sans coût** → Refonte d'urgence | ⚠️ **Anti-modèle**: Architecture conçue sans considération de coût, découvrant lors de la planification de l'implémentation que l'approche proposée nécessite un investissement annuel de 720 000 $<br>⚠️ Entraîne une reconception d’urgence sous pression temporelle avec des résultats inférieurs à la conception soucieuse du coût dès le départ |
| **Découverte des coûts** après conception → Effort gaspillé | ⚠️ **Anti-modèle**: Architecture terminée avant que l'approche de révélation de l'analyse des coûts dépasse le budget de 3 fois<br>⚠️ Gaspillage des efforts de conception et retard de livraison pendant que l’équipe reconçoit dans les limites budgétaires connues dès le début du projet |

## Infrastructure de décision Élaborer par rapport à Acheter

**Modèles**

| Où chercher | À quoi ressemble le bien |
| --- | --- |
| **AppExchange** → Évaluation de la solution<br>**Analyse** → Comparaison TCO | ✅ **Modèle**: Évaluation de la solution de génération de documents : Option AppExchange à 15$ par utilisateur et par mois (18K$ annuels pour 100 utilisateurs) versus développement personnalisé à 80K$ en build initial + 15K$ en maintenance annuelle<br>✅ AppExchange atteint le seuil de rentabilité en 5 ans avec un déploiement plus rapide et un risque moindre pour la capacité des produits de base |
| **AppExchange** → Stratégique vs Matières premières<br>**Architecture** → Classification des capacités | ✅ **Modèle**: Capacités des produits de base (génération de documents, signature électronique, enrichissement d'adresse) achetées sur AppExchange où les solutions sont matures avec de forts avis<br>✅ Algorithme de tarification propriétaire fournissant un avantage concurrentiel construit sur mesure avec un contrôle total sur la feuille de route et la différenciation |
| **Feuille de calcul** → Modèle TCO 3-5 ans<br>**Analyse** → Projection des coûts | ✅ **Modèle**: Élaborer des modèles TCO projetant des coûts totaux sur 3 à 5 ans révélant un tableau complet des investissements au-delà des dépenses initiales<br>✅ AppExchange offre un abonnement annuel composé, mais inclut la maintenance; personnalisé nécessite un développement unique plus 15-20% de maintenance annuelle |
| **Analyse de l'intégration** → Personnalisé vs Plate-forme<br>**TCO** → Comparaison de l'intégration | ✅ **Modèle**: Développement de l'intégration personnalisée : Version initiale de 150 000 $ + maintenance annuelle de 30 000 $ + courbe d'apprentissage en équipe par rapport à la licence MuleSoft : 75 000 $ annuels + livraison d'intégration plus rapide<br>✅ MuleSoft fournit des modèles réutilisables à travers toutes les intégrations réduisant le coût par intégration à mesure que le portefeuille augmente |
| **Documentation** → Build vs Buy ADR<br>**Processus** → Cadre d'évaluation | ✅ **Modèle**: Évaluation de l'élaboration et de l'achat de documents d'enregistrement de décision d'architecture avec la pondération de matrice de score, la valeur stratégique, le TCO, la chronologie, la capacité et les coûts de sortie<br>✅ Crée un journal d'audit pour une réévaluation future lorsque les exigences évoluent ou lorsque le paysage des fournisseurs change |

**Anti-modèles**

| Où chercher | À quoi ressemble mal |
| --- | --- |
| **Toujours construire** → Développement gaspillé | ⚠️ **Anti-modèle**: Élaboration d'une solution de génération de documents personnalisée car « nous avons des développeurs disponibles » sans modéliser le TCO 5 ans<br>⚠️ AppExchange offre un meilleur rapport qualité-prix pour la capacité en produits de base ; le développement personnalisé gaspille la capacité en fonctionnalités indifférenciées |
| **Toujours acheter** → Différenciation manquante | ⚠️ **Anti-modèle**: Achat de toutes les capacités depuis AppExchange incluant les différenciateurs stratégiques car "plus rapide à déployer"<br>⚠️ Les concurrents qui utilisent les mêmes solutions AppExchange obtiennent les mêmes capacités éliminant l’avantage concurrentiel de l’investissement de la plate-forme |
| **Décision de réunion** unique → Aucune analyse | ⚠️ **Anti-modèle**: Élaboration d'une décision par rapport à une décision d'achat prise en réunion unique basée sur une comparaison initiale des coûts sans évaluation systématique ni documentation<br>⚠️ Évaluation de la valeur stratégique manquante, projection du TCO, exigences de calendrier, évaluation des capacités et analyse des coûts de sortie |
| **Modèle de coût** incomplet → Coûts masqués | ⚠️ **Anti-modèle**: Élaboration d'une intégration personnalisée car « nous avons déjà des développeurs » sans modéliser la charge de maintenance sur 5 ans<br>⚠️ La maintenance consomme généralement 15 à 20 % du coût de développement initial par an plus l’effort de compatibilité de la plate-forme non visible dans la décision initiale |

## Évaluation systématique du cadre de décision

**Modèles**

| Où chercher | À quoi ressemble le bien |
| --- | --- |
| **Processus** → Évaluation de la valeur stratégique<br>**Analyse** → Matrice de différenciation | ✅ **Modèle**: Systématiser les décisions d'élaboration et d'achat grâce à une évaluation cohérente empêchant les décisions ad hoc basées sur une analyse incomplète<br>✅ Évaluez d'abord la valeur stratégique: les principaux différenciateurs concurrentiels justifient un investissement personnalisé; les capacités des produits de base favorisent l'achat de solutions éprouvées à moindre coût total |
| **AppExchange** → Examen de la maturité des solutions<br>**Analyse** → Contrôle de stabilité du fournisseur | ✅ **Modèle**: Évaluer les options AppExchange disponibles en examinant la maturité des solutions, les évaluations des clients, la stabilité des éditeurs de logiciels, l'alignement des fonctionnalités et les modèles de tarification<br>✅ Les solutions immatures avec peu de clients présentent un risque plus élevé; priorisez les solutions éprouvées avec des examens rigoureux et des finances de fournisseur stables |
| **Tableur** → Analyse de sensibilité<br>**TCO** → Documentation sur les hypothèses | ✅ **Modèle**: Modèle 3-5 ans TCO pour les options viables, y compris toutes les catégories de coût: licences/abonnements, effort d'implémentation, charge de maintenance, développement d'améliorations, compatibilité de la plate-forme<br>✅ Utiliser une feuille de calcul qui active l'analyse de sensibilité dans les hypothèses montrant l'évolution du résultat si les taux de croissance ou l'utilisation diffèrent des projections |
| **Chronologie** → Analyse du calendrier du marché<br>**Stratégie** → Évaluation du délai de mise en valeur | ✅ **Modèle**: Évaluer les exigences de la chronologie montrant le développement personnalisé nécessite des mois à des années selon la complexité pendant le déploiement AppExchange en semaines<br>✅ Le calendrier du marché peut influencer la décision d'achat malgré un coût à long terme plus élevé lorsque la pression concurrentielle ou l'opportunité commerciale nécessite une capacité immédiate |
| **Analyse** → Évaluation du coût de sortie<br>**Risque** → Évaluation du verrouillage du fournisseur | ✅ **Modèle**: Évaluer les coûts de sortie et le risque de concentration des fournisseurs en demandant dans quelle mesure le basculement est difficile si l'option choisie s'avère inadéquate<br>✅ Prendre en compte le risque d'acquisition ou d'arrêt de fournisseur et la portabilité des solutions si les exigences changent, en préférant des coûts de sortie inférieurs offrant une flexibilité stratégique |
| **Capacité** → Évaluation honnête<br>**Équipe** → Examen de la capacité de maintenance | ✅ **Modèle**: Examiner honnêtement la capacité organisationnelle en évaluant si des solutions personnalisées peuvent être maintenues à long terme<br>✅ Les solutions personnalisées nécessitent une expertise interne permanente pour la maintenance et l'évolution; les organisations qui n'ont pas cette capacité devraient acheter malgré un coût potentiellement plus élevé |

**Anti-modèles**

| Où chercher | À quoi ressemble mal |
| --- | --- |
| **Aucun cadre** → Décisions incohérentes | ⚠️ **Anti-modèle**: Les décisions d'élaboration et d'achat varient selon les préférences de l'équipe de projet sans critères d'évaluation cohérents<br>⚠️ Certaines équipes construisent toujours, d’autres achètent toujours, créant une incohérence architecturale et un investissement total sous-optimal sur l’ensemble de la plate-forme |
| **Tout construire** → Effort indifférencié | ⚠️ **Anti-modèle**: Construire tout sur mesure parce que « nous voulons le contrôle » sans faire de distinction entre les capacités des produits de base et les différenciateurs stratégiques<br>⚠️ Capacité de développement des déchets sur les fonctionnalités indifférenciées que les solutions AppExchange matures fournissent à moindre coût total |
| **Coût initial uniquement** → Analyse incomplète | ⚠️ **Anti-modèle**: Décision basée uniquement sur la comparaison des coûts initiaux : « AppExchange est à 20 000 $, la construction personnalisée est à 15 000 $, donc nous allons construire »<br>⚠️ TCO manquant 3-5 ans montrant les coûts de solution personnalisés 15K$ initial + 3K$ de maintenance annuelle alors que AppExchange inclut toute la maintenance dans l’abonnement |
| **Capacité Optimiste** → Échec de la maintenance | ⚠️ **Anti-modèle**: Choisir un développement personnalisé en considérant que l'équipe peut maintenir la solution malgré l'absence de capacité ou d'expertise actuelle<br>⚠️ La dette technique s’accumule au fur et à mesure que la maintenance est reportée ; la solution devient finalement inmaintenable nécessitant un remplacement coûteux |
