---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ffe3878778b0a739b4274c7ea6890d0bc45010c3b4b9b18ba829437bad504edb
title: La plateforme d’aperçus et les types d’aperçus dans Tableau Pulse
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/pulse_insights_platform_insight_types.md
canonical_url: https://help.tableau.com/current/online/fr-ca/pulse_insights_platform_insight_types.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c969082d655f9172a0be3a8113c50f40b5986524c27f1e98a7e65a3b2a5c0b1c
description: Understand the insight types detected by Tableau Pulse.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# La plateforme d’aperçus et les types d’aperçus dans Tableau Pulse

Lorsque vous créez une métrique dans Tableau Pulse, vous obtenez automatiquement les connaissances que Tableau Pulse détecte pour chaque métrique. La plateforme d’aperçus dans Tableau Pulse détecte les facteurs, les tendances, les contributeurs et les valeurs aberrantes des métriques. Il signale et décrit de manière proactive les aperçus importants à l’aide d’un langage naturel et d’explications visuelles. Les principaux aperçus pour chaque métrique sont affichés avec la métrique.

Tableau Pulse génère également des questions pour les connaissances qu’il détecte pour une métrique. Cette expérience guidée de questions-réponses révèle progressivement des aperçus dans le contexte de la métrique. Lorsque vous cliquez sur les propositions de questions sur les données, les réponses sont présentées dans des graphiques, avec des connaissances sur les données sous-jacentes.

Pour plus d’informations, consultez [Tableau Pulse: Proactive Answers to Your Common Business Questions with Automated Insights](https://www.tableau.com/fr-ca/blog/tableau-pulse-automated-business-insights) et [How Tableau Pulse approaches NLP with Q&A to empower everyone](https://www.tableau.com/fr-ca/blog/how-tableau-pulse-approaches-nlp-with-qa).

## Types de découvertes détectés par Tableau Pulse

Les questions que les utilisateurs posent généralement sur les métriques peuvent être regroupées en tendances d’analyse bien connus : descriptif, diagnostique, prédictif et prescriptif.

- Questions descriptives : Qu’est-il arrivé à ma métrique?
- Questions diagnostiques : Pourquoi est-ce arrivé?
- Questions prédictives : Quelle est la suite possible?
- Questions prescriptives : Quelles actions dois-je entreprendre?

La plateforme d’aperçus de Tableau Pulse vise à aider les utilisateurs à répondre aux questions descriptives de base qu’ils se posent sur leurs métriques, telles que :

- Dans quelle mesure une valeur de métrique a-t-elle changé depuis la dernière période ou la même période l’année dernière ?
- Quelle est la tendance d’une métrique dans le temps?
- Quels membres d’une dimension contribuent le plus à une valeur de métrique?
- Quelles autres dimensions font évoluer une valeur de métrique dans une direction favorable?

Les connaissances de Tableau Pulse peuvent alerter les utilisateurs des changements ou anomalies cachés dans les métriques Tableau Pulse afin qu’ils puissent mieux diagnostiquer les problèmes. Par exemple :

- La valeur de métrique est-elle supérieure ou inférieure à la normale?
- La valeur de métrique est-elle inhabituellement concentrée dans quelques entités d’une dimension?
- La tendance de la métrique a-t-elle changé récemment?
- Existe-t-il des enregistrements inhabituellement volumineux ou des valeurs aberrantes qui ont un impact sur la valeur de métrique?

## Types d’aperçus dans Tableau Pulse

Les types d’aperçus suivants sont utilisés dans Tableau Pulse :

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 40%;"><col style="width: 40%;"></colgroup><tbody class="table--plain"><tr><td><b>Type de connaissance</b></td><td><b>Description</b></td><td><b>Configurable?</b></td></tr><tr><td><p>Changement d’une période à l’autre</p></td><td><p>Montre comment une métrique a changé entre deux périodes.</p><p>Cette découverte est affichée dans le cadre de chaque métrique.</p></td><td><p>Toujours activé par défaut.</p><p>Tableau Pulse tient compte de la découverte d’une période à l’autre pour générer les résumés des aperçus.</p></td></tr><tr><td>Métriques corrélées (édition de licence Tableau+ requise)</td><td>Montre une relation entre deux métriques en fonction des candidats retenus pour la corrélation.</td><td>Peut être activé ou désactivé dans l’onglet Aperçus des paramètres de définition des métriques. Nécessite la sélection d’un maximum de cinq candidats de corrélation possibles à comparer avec une seule définition de métrique. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#configure-insights" target="_blank" class="xref">Configurer les aperçus</a>.</td></tr><tr><td><p>Valeurs aberrantes au niveau de l’enregistrement</p></td><td><p>Présente les valeurs très élevées ou très faibles d’une métrique, dans le contexte des valeurs au niveau des lignes de la métrique au cours d’une période.</p></td><td><p>Peut être activé ou désactivé dans l’onglet Aperçus des paramètres de définition des métriques. Requiert la sélection d’un champ d’identifiant d’enregistrement. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#configure-insights" target="_blank" class="xref">Configurer les aperçus</a>.</p></td></tr><tr><td><p>Prévisions (édition de licence Tableau+ requise)</p></td><td><p>Affiche les valeurs attendues d’une métrique pour le reste de la période, ainsi qu’une plage de confiance des prévisions. Les prévisions sont calculées sur la base de données de métriques historiques et apparaissent sur le graphique de synthèse d’une métrique uniquement si Tableau Pulse est fiable dans la prévision. La qualité des données, la variance et la récence, ainsi que le nombre de périodes de dates à soumettre à la prévision, affectent la confiance des prévisions. Vous pouvez voir une prévision de faible niveau de confiance en utilisant le bouton Demander sur la page d’exploration des connaissances d’une métrique.</p></td><td><p>Peut être activé ou désactivé dans l’onglet Aperçus des paramètres de définition des métriques.</p></td></tr><tr><td><p>Tendance actuelle</p></td><td><p>Affiche les tendances actuelles pour communiquer le taux de changement, la direction et les fluctuations de la valeur de métrique.</p></td><td><p>Peut être activé ou désactivé dans l’onglet Aperçus des paramètres de définition des métriques.</p></td></tr><tr><td><p>Alerte de changement de tendance</p></td><td><p>Affiche de nouvelles tendances considérablement différentes de la tendance actuelle. Cette découverte communique le taux de changement, la direction et les fluctuations de la valeur de métrique.</p></td><td><p>Peut être activé ou désactivé dans l’onglet Aperçus des paramètres de définition des métriques.</p></td></tr><tr><td><p>Valeurs inattendues</p></td><td><p>Indique quand la valeur d’une métrique pour une période donnée est supérieure ou inférieure à la plage attendue en fonction des observations historiques de la métrique.</p></td><td><p>Peut être activé ou désactivé dans l’onglet Aperçus des paramètres de définition des métriques.</p><p>Désactivez cette connaissance pour masquer le texte descriptif et la plage attendue (bande ombrée bleue dans le graphique) pour la connaissance Valeurs inattendues.</p><p>Tableau Pulse tient compte de la connaissance Valeurs inattendues pour générer les résumés des connaissances.</p></td></tr><tr><td><p>Ventilation des objectifs et des seuils</p></td><td><p>Affiche la progression vers l’objectif ou le seuil sur le graphique de ventilation d’une métrique.</p></td><td><p>Peut être activé ou désactivé dans l’onglet Aperçus des paramètres de définition des métriques.</p></td></tr><tr><td><p>Progression vers l’objectif (édition de licence Tableau+ requise)</p></td><td><p>Indique si une métrique comportant une agrégation par somme ou en nombre est en bonne voie d’atteindre son objectif d’ici la fin de la période. Les prévisions doivent être activées.</p></td><td><p>Celles-ci peuvent-être activées ou désactivées dans l’onglet Connaissances des paramètres de définition des métriques. Si vous désactivez les prévisions, la connaissance Progression vers l’objectif est également désactivée.</p></td></tr><tr><td><p>Plus grands moteurs</p></td><td><p>Affiche les valeurs des membres de dimension qui ont le plus changé dans le même sens que la modification observée dans la métrique.</p></td><td><p>Peut être activé ou désactivé dans l’onglet Aperçus des paramètres de définition des métriques.</p></td></tr><tr><td><p>Plus grands détracteurs</p></td><td><p>Affiche les valeurs des membres de dimension qui ont le plus changé dans le sens opposé de la modification observée dans la métrique.</p></td><td><p>Peut être activé ou désactivé dans l’onglet Aperçus des paramètres de définition des métriques.</p></td></tr><tr><td><p>Alerte de contribution concentrée (monopole risqué)</p></td><td><p>Signale lorsqu’un petit nombre de membres de dimension constituent la majorité (50&nbsp;% ou plus) de la contribution à une métrique.</p></td><td><p>Peut être activé ou désactivé dans l’onglet Aperçus des paramètres de définition des métriques.</p></td></tr><tr><td><p>Plus grands contributeurs</p></td><td><p>Affiche les valeurs les plus élevées d’une dimension pour une métrique au cours d’une période donnée.</p><p>Un plus grand contributeur est un membre de dimension qui se classe parmi les N plus grands en termes de contribution à la valeur de la métrique étendue, agrégée sur une période spécifiée.</p></td><td><p>Toujours activé par défaut.</p><p>Tableau&nbsp;Pulse utilise l’aperçu Plus grands contributeurs dans les métriques pour les ventilations.</p></td></tr><tr><td><p>Plus petits contributeurs</p></td><td><p>Affiche les valeurs les plus basses d’une dimension pour une métrique au cours d’une période donnée.</p><p>Un plus petit contributeur est un membre de dimension qui se classe parmi les N plus petits en termes de contribution à la valeur de la métrique étendue, agrégée sur une période spécifiée.</p></td><td><p>Peut être activé ou désactivé dans l’onglet Aperçus des paramètres de définition des métriques.</p></td></tr></tbody></table>

## Comment Tableau Pulse génère et conserve des aperçus fiables

Voici quelques façons dont la plateforme d’aperçus génère des connaissances commerciales automatisées auxquelles les utilisateurs peuvent avoir confiance :

- Le service des aperçus de Tableau Pulse commence par utiliser des modèles statistiques et déterministes standardisés pour détecter des faits sur des métriques dont l’exactitude est garantie. Ces faits servent de vérité lors de la génération des aperçus.
- Chaque aperçu généré est limité au contexte de sécurité des données (tel que les paramètres RLS) de l’utilisateur qui a fait la demande. Cette approche garantit que les utilisateurs peuvent voir seulement les données qu’ils sont autorisés à voir.
- Les analystes peuvent activer ou désactiver la détection de différents aperçus pour une métrique afin de pouvoir contrôler ce qui est fourni à leurs utilisateurs.

Voici comment Tableau Pulse rassemble tout cela : le service statistique de la plateforme de connaissances utilise le contexte analytique de la métrique suivie ou visualisée pour exécuter une analyse statistique automatique qui génère des faits sur cette métrique. Ces faits répondent aux différentes questions en utilisant le contexte de sécurité des données de l’utilisateur.

Les résumés des aperçus sont générés en utilisant un langage naturel fondé sur des vérités statistiques. Les faits les plus pertinents sont traités par l’IA dans Tableau. Ces faits sont utilisés comme vérités pour mettre en contexte la génération de langage. Les faits générés sont regroupés et signalés dans plusieurs fonctionnalités de Tableau Pulse sous forme de résumés de connaissances lorsque l’IA dans Tableau est activé pour un site.

## Comment la plateforme d’aperçus détermine la pertinence

Pour réduire le bruit, Tableau Pulse affiche uniquement les aperçus les plus pertinents et les plus utiles et évite d’afficher des résultats bruyants ou fallacieux. La plateforme de connaissances tient compte des facteurs suivants pour garantir que les connaissances que les utilisateurs consultent sont pertinentes et utiles :

- **Le contexte analytique des aperçus est basé sur la définition des métriques Tableau Pulse**. Contrairement à d’autres solutions qui recherchent des aperçus dans toutes les colonnes des données, la plateforme d’aperçus limite son analyse aux mesures et dimensions référencées par la définition de la métrique, telles que sélectionnées par les analystes. De plus, seul le contexte filtré de l’utilisateur de la métrique qu’il consulte ou suit est pris en compte lors de la génération d’aperçus.
- **Les aperçus sont classés en fonction de leur impact sur la métrique**. Chaque fait détecté par la plateforme d’aperçus est noté en fonction de son impact sur la valeur de métrique. Seuls les faits déterminés comme ayant le plus d’impact statistique sur la valeur de métrique sont retournés en premier.
- **Utiliser les commentaires pour mieux personnaliser les aperçus**. Les utilisateurs peuvent mettre un commentaire positif (pouce vers le haut) ou négatif (pouce vers le bas) sur les aperçus qu’ils consultent afin d’indiquer si ceux-ci sont utiles. La plateforme d’aperçus s’inspire de ces commentaires pour personnaliser davantage les types d’aperçus qu’elle présente à l’utilisateur.
    
    **Remarque** : Lorsque le paramètre de site permettant le classement personnalisé des aperçus est activé pour votre site Tableau, les utilisateurs peuvent fournir des commentaires positifs (pouce vers le haut) ou négatifs (pouce vers le bas) sur les aperçus. Ce paramètre est activé par défaut. Pour plus d’informations, consultez [Désactiver le classement personnalisé des aperçus](https://help.tableau.com/current/online/fr-ca/pulse_set_up.htm#PersonalizedInsightRankingSet).

La combinaison de ces facteurs garantit que les utilisateurs voient uniquement les aperçus considérés comme les plus utiles dans Tableau Pulse, parmi tous les aperçus détectés pour une métrique.

## Comment l’IA dans Tableau met les connaissances en évidence dans Tableau Pulse

Lorsque les paramètres de site IA dans Tableau sont activés, Tableau Pulse présente des connaissances sous forme de résumés en langage naturel et offre une expérience conversationnelle d’exploration des données.

### Les résumés des aperçus mettent en évidence les métriques d’intérêt

Lorsque les résumés de connaissances sont activés et que vous suivez au moins deux métriques, Tableau Pulse vous propose une vue d’ensemble qui vous permet de consulter les récentes connaissances sur vos métriques. Ce résumé des connaissances apparaît en haut des synthèses et sur la page d’accueil de Tableau Pulse. Pour plus d’informations sur l’activation des résumés de connaissances, consultez [Activer les résumés des connaissances sur les métriques](https://help.tableau.com/current/online/fr-ca/pulse_set_up.htm#pulse-insight-summaries).

Tableau Pulse examine les métriques que vous suivez et utilise l’IA dans Tableau pour résumer les changements les plus importants. Les changements d’une période à l’autre et les valeurs inattendues sont les types d’aperçus pris en compte pour les résumés des connaissances.

Les résumés des connaissances utilisent un grand modèle de langage pour fournir une vue d’ensemble personnalisée en langage simple. L’IA dans Tableau repose sur la couche de confiance Einstein, qui permet des expériences utilisant l’IA fiables, éthiques et ouvertes, sans compromettre la sécurité et la confidentialité des données. Pour plus d’informations, consultez [IA dans Tableau pour Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_set_up.htm#tableau-ai) et [IA générative Einstein pour Tableau](https://help.tableau.com/current/tableau/fr-ca/about_tableau_gai.htm).

### Tableau Agent dans Pulse présente des connaissances pertinentes concernant des groupes de métriques

Lorsque Tableau Agent dans Pulse est activé, il apparaît sur la page d’accueil de Tableau Pulse pour les métriques regroupées par source de données, définition ou plage de temps. La sélection d’une question vous mène à une page qui vous présente des connaissances clés, des visualisations pertinentes, des références sources et des questions de suivi suggérées. La fonctionnalité étant alimentée par l’IA dans Tableau vous pouvez poser les questions dans vos propres mots pour obtenir des réponses sur vos données en langage naturel.

Tableau Agent dans Pulse est une fonctionnalité de Tableau+ qui doit être activée dans les paramètres du site Tableau Cloud. Pour plus d’informations, consultez [Poser des questions et découvrir des connaissances dans Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_ask_discover_qa.htm) et [Activer Tableau Agent dans Pulse](https://help.tableau.com/current/online/fr-ca/pulse_set_up.htm#tableau-enhancedQA-discover).