---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 80c46a6ac5808f533683caa280b19fd4dc8e82f03d5f9ffcc743461f81379639
title: Plate-forme Insights et types d’insights dans Tableau Pulse
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/pulse_insights_platform_insight_types.md
canonical_url: https://help.tableau.com/current/online/fr-fr/pulse_insights_platform_insight_types.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d52050260f1a520bf7acf1b6455ec20e932c5ab5649c7d8f94b5980a837aa535
description: Understand the insight types detected by Tableau Pulse.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Plate-forme Insights et types d’insights dans Tableau Pulse

Lorsque vous créez une métrique dans Tableau Pulse, vous obtenez automatiquement les insights que Tableau Pulse détecte pour chaque métrique. La plate-forme Insights de Tableau Pulse détecte les facteurs déterminants, les tendances, les contributeurs et les valeurs atypiques pour les métriques. Elle signale et décrit de manière proactive les insights en utilisant le langage naturel et des explications visuelles. Les principales insights pour chaque métrique sont affichés avec la métrique.

Tableau Pulse propose également des questions pour chaque insight qu’il détecte dans une métrique. Cette expérience guidée de questions/réponses révèle progressivement des insights dans le contexte de la métrique. Lorsque vous cliquez sur les questions suggérées relatives à vos données, les réponses sont révélées dans des graphiques comportant des insights sur les données sous-jacentes.

Pour plus d’informations, consultez [Tableau Pulse : réponses proactives à vos questions courantes sur l’entreprise grâce aux insights automatisés](https://www.tableau.com/fr-fr/blog/tableau-pulse-automated-business-insights) et [Comment Tableau Pulse aborde le traitement en langage naturel avec des questions-réponses utiles pour tous](https://www.tableau.com/fr-fr/blog/how-tableau-pulse-approaches-nlp-with-qa).

## Types d’insights détectés par Tableau Pulse

On peut regrouper les questions que les utilisateurs posent généralement sur les métriques en des modèles d’analyse bien connus : description, diagnostic, prédiction et prescription.

- Questions descriptives : qu’est-il arrivé à ma métrique ?
- Questions de diagnostic : pourquoi est-ce arrivé ?
- Questions prédictives : que va-t-il probablement se passer ensuite ?
- Questions prescriptives : quelles actions dois-je entreprendre ?

La plate-forme Insights de Tableau Pulse a pour objectif d’aider les utilisateurs à répondre aux questions descriptives de base qu’ils se posent sur leurs métriques, telles que :

- Dans quelle mesure une valeur de métrique a-t-elle changé depuis la dernière période ou la même période l’année dernière ?
- Quelle est l’évolution d’une métrique au fil du temps ?
- Quels membres d’une dimension contribuent le plus à une valeur de métrique ?
- Quelles autres dimensions ont un impact positif sur une valeur de métrique ?

Les insights de Tableau Pulse peuvent alerter les utilisateurs des changements ou anomalies cachés dans les métriques Tableau Pulse et les aident à diagnostiquer les problèmes. Par exemple :

- La valeur de la métrique est-elle supérieure ou inférieure à la normale ?
- La valeur de la métrique est-elle inhabituellement concentrée dans quelques entités d’une dimension ?
- La tendance de la métrique a-t-elle changé récemment ?
- Existe-t-il des valeurs inhabituellement élevées ou des valeurs atypiques qui ont un impact sur la valeur de la métrique ?

## Types d’insights dans Tableau Pulse

Les types d’insights suivants sont utilisés dans Tableau Pulse :

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 40%;"><col style="width: 40%;"></colgroup><tbody class="table--plain"><tr><td><b>Type d’insight</b></td><td><b>Description</b></td><td><b>Configurable&nbsp;?</b></td></tr><tr><td><p>Évolution d’une période à l’autre</p></td><td><p>Montre comment une métrique a évolué entre deux périodes.</p><p>Cet insight s’affiche pour chaque métrique.</p></td><td><p>Toujours activé par défaut</p><p>Tableau Pulse prend en compte les informations sur l’évolution d’une période à l’autre dans ses résumés d’insights.</p></td></tr><tr><td>Métriques corrélées (édition de licence Tableau+ requise)</td><td>Affiche la relation entre deux métriques selon les candidates prises en compte pour la corrélation.</td><td>Peut être activé ou désactivé sur l’onglet Insights dans les paramètres de définition des métriques. Nécessite la sélection de cinq candidates de corrélation possibles au maximum à comparer avec une seule définition de métrique. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#configure-insights" target="_blank" class="xref">Configurer les insights</a>.</td></tr><tr><td><p>Valeurs atypiques au niveau des enregistrements</p></td><td><p>Affiche les valeurs extrêmement élevées ou faibles pour une métrique, dans le contexte des valeurs au niveau des lignes de la métrique sur une période donnée.</p></td><td><p>Peut être activé ou désactivé sur l’onglet Insights dans les paramètres de définition des métriques. Nécessite de sélectionner un champ d’identifiant d’enregistrement. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#configure-insights" target="_blank" class="xref">Configurer les insights</a>.</p></td></tr><tr><td><p>Prévision (édition sous licence Tableau+ requise)</p></td><td><p>Affiche les valeurs attendues d’une métrique pour le reste de la période, ainsi qu’une plage de confiance des prévisions. Les prévisions sont calculées sur la base des données historiques de métriques et apparaissent sur le graphique de vue d’ensemble d’une métrique uniquement si Tableau Pulse a confiance dans la prévision. La qualité des données, la variance et la récence, ainsi que le nombre de périodes de dates à soumettre à la prévision, affectent le degré de fiabilité des prévisions. Vous pouvez voir une prévision de faible niveau de fiabilité en utilisant le bouton Demander sur la page d’exploration des insights d’une métrique.</p></td><td><p>Peut être activé ou désactivé sur l’onglet Insights dans les paramètres de définition des métriques.</p></td></tr><tr><td><p>Tendance actuelle</p></td><td><p>Affiche les tendances actuelles pour communiquer le taux de changement, la direction et les fluctuations de la valeur de la métrique.</p></td><td><p>Peut être activé ou désactivé sur l’onglet Insights dans les paramètres de définition des métriques.</p></td></tr><tr><td><p>Alerte de changement de tendance</p></td><td><p>Affiche les nouvelles tendances qui s’écartent considérablement de la tendance actuelle. Ces insights communiquent le taux de changement, la direction et les fluctuations de la valeur de la métrique.</p></td><td><p>Peut être activé ou désactivé sur l’onglet Insights dans les paramètres de définition des métriques.</p></td></tr><tr><td><p>Valeurs inattendues</p></td><td><p>Indique quand la valeur d’une métrique pour une plage de temps donnée est supérieure ou inférieure à la plage attendue en fonction des observations historiques de la métrique.</p></td><td><p>Peut être activé ou désactivé sur l’onglet Insights dans les paramètres de définition des métriques.</p><p>Désactivez cet aperçu pour masquer la description textuelle et la plage attendue (bande ombrée bleue dans le graphique) pour l’insight Valeurs inattendues.</p><p>Tableau Pulse prend en compte les insights de valeurs inattendues pour les résumés d’insights.</p></td></tr><tr><td><p>Répartition des objectifs et des seuils</p></td><td><p>Affiche la progression vers l’objectif ou le seuil sur le graphique de répartition d’une métrique.</p></td><td><p>Peut être activé ou désactivé sur l’onglet Insights dans les paramètres de définition des métriques.</p></td></tr><tr><td><p>Progression vers l’objectif (édition de licence Tableau+ requise)</p></td><td><p>Indique si une métrique contenant une agrégation de somme ou de total est en bonne voie pour atteindre son objectif d’ici la fin de la période. Nécessite que l’insight Prévision soit activé.</p></td><td><p>Peut être activé ou désactivé sur l’onglet Insights dans les paramètres de définition des métriques. Si vous désactivez l’insight Prévision, l’insight Progression vers l’objectif est également désactivé.</p></td></tr><tr><td><p>Principaux facteurs contributeurs</p></td><td><p>Affiche les valeurs des membres de dimension qui ont le plus changé dans le même sens que la modification observée dans la métrique.</p></td><td><p>Peut être activé ou désactivé sur l’onglet Insights dans les paramètres de définition des métriques.</p></td></tr><tr><td><p>Principaux facteurs inverses</p></td><td><p>Affiche les valeurs des membres de dimension qui ont le plus changé dans la direction opposée à la modification observée dans la métrique.</p></td><td><p>Peut être activé ou désactivé sur l’onglet Insights dans les paramètres de définition des métriques.</p></td></tr><tr><td><p>Alerte de contribution concentrée (monopole risqué)</p></td><td><p>S’affiche lorsqu’un petit nombre de membres de dimension constituent la majorité (50&nbsp;% ou plus) de la contribution à une métrique.</p></td><td><p>Peut être activé ou désactivé sur l’onglet Insights dans les paramètres de définition des métriques.</p></td></tr><tr><td><p>Principaux contributeurs</p></td><td><p>Affiche les valeurs les plus élevées d’une dimension pour une métrique au cours d’une période donnée.</p><p>Un contributeur principal est un membre de dimension qui se classe parmi les N premiers en termes de contribution à la valeur de la métrique étendue, agrégée sur une période spécifiée.</p></td><td><p>Toujours activé par défaut</p><p>Tableau Pulse utilise l’insight Principaux contributeurs dans les métriques pour les répartitions.</p></td></tr><tr><td><p>Contributeurs ayant le moins d’impact</p></td><td><p>Affiche les valeurs les plus basses d’une dimension pour une métrique dans une plage de temps donnée.</p><p>Un contributeur ayant le moins d’impact est un membre de dimension qui se classe parmi les N inférieurs en termes de contribution à la valeur de la métrique étendue, agrégée sur une plage de temps spécifiée.</p></td><td><p>Peut être activé ou désactivé sur l’onglet Insights dans les paramètres de définition des métriques.</p></td></tr></tbody></table>

## Comment Tableau Pulse génère et gère des insights fiables

La plate-forme Insights génère de plusieurs manières des insights d’entreprise automatisés auxquels les utilisateurs peuvent faire confiance :

- Le service Insights de Tableau Pulse commence par utiliser des modèles statistiques standardisés et déterministes pour détecter des faits sur des métriques dont l’exactitude est garantie. Ces faits servent de vérités fondamentales lors de la génération d’insights.
- Chaque insight généré est limité au contexte de sécurité des données (tel que les paramètres RLS) de l’utilisateur qui a effectué la demande. Cette approche garantit que les utilisateurs ne peuvent voir que les données qu’ils sont autorisés à voir.
- Les analystes peuvent activer ou désactiver la détection de différents insights pour une métrique afin de pouvoir contrôler ce qui est fourni à leurs utilisateurs.

Voici comment Tableau Pulse rassemble toutes ces informations : le service statistique de la plateforme Insights utilise le contexte analytique de la métrique suivie ou visualisée pour exécuter une analyse statistique automatique qui génère des faits sur la métrique. Ces faits répondent aux différentes questions en utilisant le contexte de sécurité des données de l’utilisateur.

Les résumés d’insights sont générés en utilisant le langage naturel fondé sur des vérités statistiques. Les faits les plus pertinents sont traités par IA dans Tableau. Ces faits sont utilisés comme vérités fondamentales pour contextualiser la génération du langage. Les faits générés sont regroupés et apparaissent dans plusieurs fonctionnalités de Tableau Pulse sous forme de résumés d’insights lorsque IA dans Tableau est activé pour un site.

## Comment la plate-forme Insights détermine la pertinence

Pour réduire le bruit, Tableau Pulse affiche uniquement les insights les plus pertinents et les plus utiles et évite d’afficher des résultats confus ou parasites. La plate-forme Insights prend en compte les facteurs suivants pour garantir que les insights vus par les utilisateurs sont pertinents et utiles :

- **Le contexte analytique des insights est basé sur la définition des métriques Tableau Pulse**. Contrairement à d’autres solutions qui recherchent des insights dans toutes les colonnes de données, la plate-forme Insights limite son analyse aux mesures et dimensions référencées par la définition de la métrique, telle que sélectionnée par les analystes. De plus, seul le contexte filtré de la métrique que l’utilisateur consulte ou suit est pris en compte lors de la génération d’insights.
- **Les insights sont classés en fonction de leur impact sur la métrique**. Chaque fait détecté par la plate-forme Insights se voit attribuer un score en fonction de son impact sur la valeur de la métrique. Seuls les faits déterminés comme ayant le plus d’impact statistique sur la valeur de la métrique sont renvoyés en premier.
- **Les commentaires contribuent à personnaliser les insights**. Les utilisateurs peuvent émettre un avis positif ou négatif sur les insights qu’ils voient afin d’indiquer si ces derniers sont utiles. La plate-forme Insights en tire des leçons pour mieux personnaliser les types d’insights qu’elle présente à un utilisateur.
    
    **Remarque** : lorsque le paramètre de site de classement personnalisé des insights est activé pour votre site Tableau, les utilisateurs peuvent émettre un avis positif ou négatif sur les insights. Ce paramètre est activé par défaut. Pour plus d’informations, voir [Désactiver le classement personnalisé des insights](https://help.tableau.com/current/online/fr-fr/pulse_set_up.htm#PersonalizedInsightRankingSet).

Lorsqu’ils sont appliqués ensemble, ces facteurs garantissent que, parmi toutes les insights détectés pour une métrique, seuls ceux qui sont jugés les plus utiles sont présentés aux utilisateurs dans Tableau Pulse.

## Comment IA dans Tableau met en évidence des insights dans Tableau Pulse

Lorsque les paramètres de site requis pour IA dans Tableau sont activés, plusieurs fonctionnalités de Tableau Pulse présentent des insights sous forme de résumés en langage naturel et offrent une expérience conversationnelle d’exploration des données.

### Les résumés d’insights mettent en évidence les métriques qui présentent un intérêt particulier

Lorsque les résumés d’insights sont activés et que vous suivez deux métriques ou plus, Tableau Pulse fournit une vue d’ensemble pour vous aider à visualiser les insights les plus récents parmi vos métriques. Ce résumé d’insights apparaît en haut des synthèses et sur la page d’accueil de Tableau Pulse. Pour plus d’informations sur l’activation des résumés d’insights, consultez [Activer les résumés d’insights des métriques](https://help.tableau.com/current/online/fr-fr/pulse_set_up.htm#pulse-insight-summaries).

Tableau Pulse examine les métriques que vous suivez et utilise IA dans Tableau pour résumer les changements les plus importants. Les changements d’une période à l’autre et les valeurs inattendues sont les types d’insights pris en compte pour les résumés d’insights.

Les résumés d’insights s’appuient sur un modèle de langage de grande taille pour fournir un aperçu personnalisé en langage ordinaire. IA dans Tableau repose sur la Couche de confiance Einstein, ce qui signifie qu’il permet des expériences basées sur une IA fiable, éthique et ouverte, sans compromettre la sécurité et la confidentialité des données. Pour plus d’informations, consultez [IA dans Tableau pour Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_set_up.htm#tableau-ai) et [IA générative Einstein pour Tableau](https://help.tableau.com/current/tableau/fr-fr/about_tableau_gai.htm).

### Tableau Agent dans Pulse présente des insights pertinents pour des groupes de métriques

Lorsqu’il est activé, Tableau Agent dans Pulse s’affiche sur la page d’accueil de Tableau Pulse pour les métriques regroupées par source de données, définition ou plage de temps. La sélection d’une question vous amène à une page qui contient des insights clés, des visualisations pertinentes, des références de sources et des questions de suivi suggérées. L’expérience étant optimisée par IA dans Tableau, vous pouvez poser des questions avec vos propres mots et obtenir des réponses en langage naturel sur vos données.

Tableau Agent dans Pulse est une fonctionnalité Tableau+ qui doit être activée dans les paramètres de site Tableau Cloud. Pour plus d’informations, consultez [Poser des questions et découvrir des insights dans Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_ask_discover_qa.htm) et [Activer Tableau Agent dans Pulse](https://help.tableau.com/current/online/fr-fr/pulse_set_up.htm#tableau-enhancedQA-discover).