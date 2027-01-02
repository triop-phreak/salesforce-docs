---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd1530f0ec5097e3ed114615485a42996f01b1af728340d6b4a4203176d15046
title: Utilisation d’IA dans Tableau
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/tableau/tableau_gai_usage.md
canonical_url: https://help.tableau.com/current/tableau/fr-fr/tableau_gai_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e817cc402d9df6b5c11f3e96e15c7c703a3f328c6e47ed8b707ac87bb99ea25e
description: Explains how AI in Tableau uses Einstein credits, Audit Trail setup, and Data 360 consumption tracking.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Utilisation d’IA dans Tableau

> [!WARNING]
> 
> Depuis le 14 octobre 2025, Data Cloud a été rebaptisé « Data 360 ». Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

**Remarque** : à compter d’octobre 2025, la fonctionnalité IA dans Tableau ne consomme plus de crédits Requêtes Einstein pour l’utilisation de l’IA. D’autres services, tels que les services Data 360, peuvent, quant à eux, continuer à consommer d’autres types de crédits. Pour plus d’informations, consultez [FAQ sur les mises à jour de la grille tarifaire des requêtes Einstein et des crédits flexibles](https://help.salesforce.com/s/articleView?id=005197697&type=1) et [Considérations relatives à la facturation pour l’audit et les commentaires](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5).

L’IA dans Tableau est optimisée par l’IA générative Einstein. Pour tirer pleinement parti de l’IA générative dans Tableau et accéder à la couche de confiance Einstein, vous devez effectuer plusieurs étapes à la fois dans votre organisation Salesforce et sur votre site Tableau Cloud.

Au cours de la configuration de votre organisation Salesforce, vous pouvez activer la collecte et le stockage des données Einstein (également appelé Piste d’audit) pour stocker vos données d’audit et de commentaires sur l’IA générative Einstein dans Data 360. Cette fonctionnalité facultative vous permet de suivre l’utilisation de l’IA générative dans vos sites Tableau et votre organisation Salesforce. Si vous activez cette fonctionnalité, elle consomme des crédits Data 360. Le type et la quantité de crédits consommés dépendent de la licence achetée par votre organisation.

## Crédits Data 360

Les crédits Data 360 ne sont pas directement consommés par l’utilisation des fonctionnalités d’IA dans Tableau. Au lieu de cela, ces crédits sont consommés par la couche de confiance Einstein, sur laquelle repose l’IA dans Tableau, via une fonctionnalité de données d’audit d’IA générative (également appelée Piste d’audit).

La piste d’audit permet à vos équipes de sécurité informatique de surveiller les fonctionnalités de la couche de confiance Einstein, notamment le masquage des données basés sur les tendances et la détection de la toxicité. Cette fonctionnalité utilise les crédits Data 360 (alloués lors de l’achat d’IA dans Tableau) pour l’ingestion, le stockage et le traitement des données d’utilisation de l’IA.

Le suivi d’audit aide à maintenir la sécurité et la précision des réponses générées par l’IA. Il stocke l’invite et la réponse pour chaque appel d’API LLM ainsi que d’autres données d’audit pendant un maximum de 30 jours dans votre instance Salesforce Data 360. Pour plus d’informations sur les types de données d’audit collectées par la fonctionnalité d’audit et de commentaires sur l’IA générative, consultez [Données d’audit et de commentaires sur l’IA générative](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_about.htm&type=5) dans l’aide de Salesforce.

Les crédits de services de données sont consommés lorsque la piste d’audit ingère des données lors d’un appel d’API LLM. 1 appel d’API LLM ingère 24 lignes de données de piste d’audit dans Data 360 et applique le type d’utilisation Pipeline de données par lots.

**Remarque** : la consommation de crédits Data 360 provient également d’un pool de crédits alloués. Par exemple, si vous générez un rapport concernant les données d’audit et de commentaires sur l’IA générative Einstein, ce dernier applique le type d’utilisation Requêtes de données et consomme des crédits Data 360. Si d’autres fonctionnalités Salesforce Cloud consomment des crédits Data 360, cela peut également avoir un impact sur les crédits disponibles dans votre pool. Pour plus d’informations, consultez [Types d’utilisation facturables de Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&type=5) et [Accès aux rapports et aux tableaux de bord des données de commentaires et d’audit de l’IA générative Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_install_report.htm&type=5) dans l’aide de Salesforce.

Pour estimer le nombre de crédits Data 360, consultez [Multiplicateurs Data Cloud](https://www.salesforce.com/data/rates/multipliers/). Pour plus d’informations sur les types d’utilisation pour l’audit et les commentaires, consultez [Considérations relatives à la facturation pour l’audit et les commentaires](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) dans l’aide de Salesforce.

Vous pouvez également utiliser Tableau pour interroger Data 360 et créer des visualisations de vos données d’audit et de commentaires sur l’IA. Pour plus d’informations, consultez [Afficher la consommation de crédits](https://help.tableau.com/current/tableau/fr-fr/tableau_gai_usage_view.htm).

## Considérations relatives à la facturation d’IA dans Tableau

**Remarque**: si vous recherchez des détails sur l’utilisation de l’IA dans Tableau Next, consultez [Considérations relatives à la facturation pour Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_usage_types.htm&type=5) dans le Centre d’aide de Salesforce.

La fonctionnalité IA dans Tableau utilise les types de consommation suivants. Pour vous aider à suivre votre utilisation, vous pouvez utiliser le portefeuille numérique, un outil de gestion de compte gratuit dans Salesforce Data 360 qui offre des données de consommation quasiment en temps réel pour les produits activés.

Vous pouvez voir le nombre total de crédits Data 360 consommés, ainsi que votre solde. Il se peut également qu’il y ait un solde de requêtes Einstein dans votre portefeuille numérique. Par contre, les requêtes Einstein ne seront plus utilisées par les fonctionnalités IA dans Tableau à compter d’octobre 2025.

Le portefeuille numérique propose également des tableaux de bord prédéfinis indiquant le nombre d’utilisateurs, le nombre de requêtes et d’autres détails. Vous pouvez également vous connecter aux tables du portefeuille numérique dans Data 360 depuis Tableau et créer des visualisations pour vos données de consommation. Pour plus d’informations, consultez [Afficher la consommation de crédits](https://help.tableau.com/current/tableau/fr-fr/tableau_gai_usage_view.htm).

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col><col></colgroup><tbody><tr><td><b>Carte du portefeuille numérique</b></td><td><b>Type d’utilisation </b></td><td><b>Description du type d’utilisation</b></td><td><b>Remarques</b></td></tr><tr><td>Services de données</td><td>Pipeline de données par lots</td><td><p>L’utilisation est calculée en fonction du nombre de lignes de données traitées en lots par les flux de données Data&nbsp;360 sur tous les connecteurs, à l’exception des données structurées ingérées par le pipeline de données interne.</p><p>Pour en savoir plus, consultez <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&amp;type=5" target="_blank">Considérations relatives à la facturation pour l’audit et les commentaires</a> dans l’aide de Salesforce.</p></td><td><p>Les données d’audit et de commentaires sont ingérées dans les flux de données Data&nbsp;360 et l’utilisation est basée sur la quantité de données ingérées.</p><p>En moyenne, chaque aller-retour vers le modèle de langage de grande taille (LLM) aboutit à l’ingestion de 24&nbsp;enregistrements dans Data&nbsp;360.</p><p>Le volume de données ingérées est le premier contributeur à la consommation de crédits parmi les trois types d’utilisation.</p></td></tr></tbody></table>

## Autres articles de cette section