---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: e00f41d1cca9d30347707188b10a26ba73680685e6d57c96569283676aac5d27
title: Amélioration continue - Modèles
collection: architect
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/architect/next/fr-fr/well-architected/guides/operational-excellence-continuous-improvement-patterns.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/operational-excellence-continuous-improvement-patterns.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: c7114395040467cae0a377b5c3a84d8f7ba8d26d4db6c4073579014410f14fef
products:
  - Infrastructure bien architecturée
  - Architect Site Content Repo
---
# Amélioration continue - Modèles

En savoir plus sur l'[excellence opérationnelle](https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/operational-excellence.html) bien archivée → [Amélioration continue](https://staging.architect.salesforce.com/docs/architect/fr-fr/well-architected/guide/operational-excellence.html#continuous-improvement)

## Métriques opérationnelles et DORA

**Modèles**

| Où chercher | À quoi ressemble le bien |
| --- | --- |
| Plate-forme \| DORA | ✅ La fréquence de déploiement est suivie; les équipes les plus rapides déploient à la demande, souvent plusieurs fois par jour |
| Plate-forme \| DORA | ✅ Le délai de mise en œuvre des modifications est mesuré depuis l'engagement du code jusqu'au déploiement en production ; le délai de mise en œuvre sous-journalier indique une livraison très performante et une capacité exceptionnelle |
| Plate-forme \| DORA | ✅ Le taux d'échec de modification est suivi en tant que pourcentage de déploiements entraînant des incidents de production nécessitant une correction, et maintenu constamment bas |
| Plate-forme \| DORA | ✅ Le temps de récupération du déploiement échoué est mesuré; la récupération sous une heure indique la maturité de livraison |
| Plate-forme \| DORA | ✅ Le taux de reprise de déploiement est suivi en tant que ratio de déploiements imprévus résultant d'incidents de production |
| Plate-forme \| DORA | ✅ Les métriques sont organisées en facteurs de débit (délai de mise en œuvre, fréquence de déploiement, temps de reprise après échec du déploiement) et d'instabilité (taux d'échec de modification, taux de reprise) |
| Plate-forme \| Métriques | ✅ Les métriques DORA sont mesurées en continu et orientées au fil du temps, avec une trajectoire d’amélioration plus lourdement pondérée que les valeurs absolues |
| Plate-forme \| Tableaux de bord | ✅ Les métriques sont suivies dans des tableaux de bord opérationnels visibles par l'ensemble de l'organisation, ce qui crée une transparence sur les performances opérationnelles |

**Anti-modèles**

| Où chercher | À quoi ressemble mal |
| --- | --- |
| Plate-forme \| DORA | ⚠️ La faible fréquence de déploiement reflète la douleur que les équipes évitent de déployer, créant un cercle vicieux où les déploiements peu fréquents rendent chaque déploiement plus risqué |
| Plate-forme \| DORA | ⚠️ Les délais de mise en œuvre longs reflètent des surcharges de processus excessives, une automatisation insuffisante ou un dysfonctionnement organisationnel |
| Plate-forme \| DORA | ⚠️ Un taux d’échec de modification élevé reflète un test insuffisant, une validation de déploiement inadéquate ou des modifications précipitées sans contrôles de qualité appropriés |
| Plate-forme \| DORA | ⚠️ Les longs délais de récupération reflètent une validation insuffisante du déploiement, un manque d’annulation automatisée ou une appropriation imprécise des incidents de production |
| Plate-forme \| DORA | ⚠️ Un taux de reprise élevé montre que des incidents de production entraînent régulièrement des déploiements d’urgence, signalent des écarts dans les tests de préproduction, la validation de version ou la gestion des changements |
| Plate-forme \| Métriques | ⚠️ Les métriques sont capturées sous forme de clichés instantanés plutôt que de tendances au fil du temps, cachant si les performances opérationnelles s’améliorent ou se dégradent |

## Rétrospectives et critiques

**Modèles**

| Où chercher | À quoi ressemble le bien |
| --- | --- |
| Plate-forme \| Processus | ✅ Des rétrospectives Sprint sont régulièrement organisées (tous les sprints ou tous les mois) créant un rythme de réflexion plutôt que d’attendre les crises |
| Plate-forme \| Processus | ✅ Les rétrospectives utilisent des formats structurés (Début/Arrêt/Continuer, Mad/Triste/Content, Chronologie) qui encouragent la participation et les résultats actionnables |
| Plate-forme \| Processus | ✅ Les animateurs sont permutés pour empêcher toute personne seule de dominer la discussion |
| Plate-forme \| Processus | ✅ Les connaissances rétrospectives sont converties en éléments d'action concrets avec des propriétaires et des dates de réalisation, produisant un petit nombre d'améliorations par session |
| Plate-forme \| Processus | ✅ L’exécution des éléments d’action est suivie à travers les rétrospectives, ce qui tient les équipes responsables du suivi |
| Plate-forme \| Opérations | ✅ Les examens opérationnels évaluent la santé opérationnelle globale tous les trimestres ou tous les mois, en examinant les données de tendance et en les comparant aux objectifs |
| Plate-forme \| Opérations | ✅ Les examens opérationnels engagent le leadership pour obtenir des ressources pour le travail d'amélioration opérationnelle qui concurrence le développement de fonctionnalités |
| Plate-forme \| Opérations | ✅ Les examens comprennent des métriques opérationnelles : disponibilité par rapport à l'objectif par parcours, tendances de latence par percentile, nombre d'incidents par gravité avec temps moyen de détection et de résolution, fréquence de déploiement et taux de réussite, et charge opérationnelle telle que pages d'astreinte et heures de labeur |

**Anti-modèles**

| Où chercher | À quoi ressemble mal |
| --- | --- |
| Plate-forme \| Processus | ⚠️ Les rétrospectives attendent les crises plutôt que de se produire à un rythme régulier |
| Plate-forme \| Processus | ⚠️ Les rétrospectives génèrent de longues discussions mais aucune action, perte de temps et cynisme nourricier |
| Plate-forme \| Processus | ⚠️ Les éléments d’action sont définis sans propriétaire ni date de réalisation. Par conséquent, les améliorations sont discutées mais jamais implémentées |
| Plate-forme \| Processus | ⚠️ La réalisation des éléments d’action n’est jamais suivie à travers les rétrospectives, laissant le suivi inconnu |
| Plate-forme \| Opérations | ⚠️ Les opérations sont traitées comme un travail de fond invisible qui ne reçoit l’attention que pendant les crises, sans examen opérationnel régulier |
| Plate-forme \| Opérations | ⚠️ Les examens opérationnels manquent d’engagement de la direction. Par conséquent, le travail d’amélioration perd au profit du développement de fonctionnalités lorsque les ressources sont allouées |

## Examen de la préparation opérationnelle

**Modèles**

| Où chercher | À quoi ressemble le bien |
| --- | --- |
| Plate-forme \| Opérations | ✅ Les examens de préparation opérationnelle évaluent si de nouvelles fonctionnalités ou de nouveaux systèmes répondent aux exigences opérationnelles avant le lancement en production |
| Plate-forme \| Opérations | ✅ Des examens sont effectués avant le lancement en production de nouvelles solutions, de fonctionnalités majeures ou de modifications architecturales ayant des implications opérationnelles |
| Plate-forme \| Opérations | ✅ Le calendrier d'examen est équilibré afin que la mise en œuvre soit suffisamment complète pour évaluer sans que les préoccupations opérationnelles arrivent trop tard pour être résolues |
| Plate-forme \| Surveillance | ✅ L'examen confirme que des métriques suffisantes sont instrumentées, que des alertes existent pour les scénarios d'échec et que les tableaux de bord indiquent l'état de santé |
| Plate-forme \| Documentation | ✅ L'examen confirme l'existence de livres d'exécution pour les opérations courantes, l'architecture est documentée pour les intervenants et les procédures d'escalade sont claires |
| Plate-forme \| Déploiement | ✅ L'examen confirme que le déploiement est exécuté de façon fiable, qu'une procédure de restauration existe et que le déploiement a été validé dans l'étape intermédiaire |
| Plate-forme \| Performance | ✅ L'examen confirme que les objectifs de performance sont validés sous une charge réaliste, que la marge de manœuvre existe pour la croissance et que les risques de limitation du gouverneur sont évalués |
| Plate-forme \| Sécurité | ✅ L'examen confirme que les contrôles de sécurité sont terminés, que les exigences d'audit sont remplies et que le contrôle d'accès correspond aux exigences |
| Plate-forme \| Dépendances | ✅ L'examen confirme que des dépendances externes sont identifiées, que des partenaires d'intégration ont des accords de niveau de service et qu'un comportement de repli existe pour les échecs de dépendance |
| Plate-forme \| Gouvernance | ✅ Le lancement en production est fermé à la fin de l'examen, ce qui rend les exigences de déploiement des préoccupations opérationnelles plutôt que de faire de gros efforts. |

**Anti-modèles**

| Où chercher | À quoi ressemble mal |
| --- | --- |
| Plate-forme \| Gouvernance | ⚠️ De nouvelles fonctionnalités sont lancées en production sans évaluation de la préparation opérationnelle, accumulant la dette opérationnelle qui rend l’excellence opérationnelle future de plus en plus difficile |
| Plate-forme \| Opérations | ⚠️ L’examen est effectué trop tard, de sorte que les préoccupations opérationnelles se sentent comme des bloqueurs de déploiement et créent une pression pour ignorer les correctifs |
| Plate-forme \| Gouvernance | ⚠️ La préparation opérationnelle est traitée comme un effort agréable à avoir plutôt que comme une exigence de déploiement |

## Boucles de rétroaction et culture de l'apprentissage

**Modèles**

| Où chercher | À quoi ressemble le bien |
| --- | --- |
| Plate-forme \| Culture | ✅ La sécurité psychologique permet de discuter honnêtement des problèmes, des erreurs et des quasi-échecs sans crainte de punition |
| Plate-forme \| Culture | ✅ La sécurité psychologique est construite à travers des post-mortems irréprochables, célébrant la découverte de problèmes et la vulnérabilité de modélisation du leadership en discutant de leurs propres erreurs |
| Plate-forme \| Métriques | ✅ La mesure rend l'état opérationnel visible à travers des métriques opérationnelles, des tendances des incidents, des indicateurs DORA et des scores de satisfaction utilisateur, ce qui permet de prioriser objectivement le travail d'amélioration |
| Plate-forme \| Opérations | ✅ La capacité d'ingénierie est délibérément réservée à l'amélioration opérationnelle, à la réduction de la dette technique, et à l'investissement dans l'outillage et l'automatisation |
| Plate-forme \| Opérations | ✅ Les boucles de rétroaction connectent l'expérience opérationnelle aux décisions de conception. Par conséquent, les incidents entraînent des améliorations architecturales, la surveillance entraîne l'optimisation et les échecs de déploiement entraînent des améliorations de la couverture de test |

**Anti-modèles**

| Où chercher | À quoi ressemble mal |
| --- | --- |
| Plate-forme \| Culture | ⚠️ Les équipes en manque de sécurité psychologique cachent les problèmes jusqu’à ce qu’ils deviennent catastrophiques, empêchant ainsi une intervention précoce |
| Plate-forme \| Opérations | ⚠️ Les équipes dépensent toute leur capacité sur des fonctionnalités sans temps pour l’amélioration opérationnelle, accumulant la dette technique et opérationnelle qui force éventuellement la réponse à la crise |
| Plate-forme \| Opérations | ⚠️ L’expérience opérationnelle n’est pas répercutée dans la conception. Par conséquent, les mêmes faiblesses se reproduisent et les opérations se dégradent progressivement au lieu de s’améliorer |
