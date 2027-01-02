---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2ff6eb2a4ec11264f9665b6effd27b54fcd33b38ea63af77428c39a2ab9c8746
title: Utilisation de l’IA dans Tableau
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/tableau/tableau_gai_usage.md
canonical_url: https://help.tableau.com/current/tableau/fr-ca/tableau_gai_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5e26e517d52c551b4bed4788058243f4243dd66ac841d3cabf58eb480cd71d80
description: Explains how AI in Tableau uses Einstein credits, Audit Trail setup, and Data 360 consumption tracking.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Utilisation de l’IA dans Tableau

> [!WARNING]
> 
> Le 14 octobre 2025, Data Cloud a été rebaptisé Data 360. Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

**Remarque** : Depuis octobre 2025, l’IA dans Tableau ne consomme plus de crédits Einstein Request pour son utilisation de l’IA. D’autres services, comme les services Data 360, peuvent néanmoins consommer d’autres types de crédits. Pour plus d’informations, consultez [FAQ sur les mises à jour des fiches de tarification des requêtes Einstein et des crédits Flex](https://help.salesforce.com/s/articleView?id=005197697&type=1) et [Considérations relatives à la facturation des données d’audit et des commentaires](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5).

L’IA dans Tableau est optimisé par l’IA générative Einstein. Pour optimiser l’utilisation de l’IA générative dans Tableau et accéder à la couche de confiance Einstein, vous devez suivre plusieurs étapes dans votre organisation Salesforce et sur votre site Tableau Cloud.

Lors de la configuration de votre organisation Salesforce, vous pouvez activer la collecte et le stockage des données Einstein (également appelé piste d’audit) pour stocker vos données d’audit et de commentaires de l’IA générative Einstein dans Data 360. Cette fonctionnalité facultative vous permet de suivre l’utilisation de l’IA générative dans vos sites Tableau et votre organisation Salesforce. Si vous activez cette fonctionnalité, elle consommera des crédits Data 360. Le type et la quantité de crédits consommés dépendent de la licence achetée par votre organisation.

## Crédits Data 360

L’utilisation des fonctionnalités d’IA dans Tableau ne consomme pas directement de crédits Data 360. Ces crédits sont plutôt consommés par la couche de confiance Einstein sur laquelle repose l’IA dans Tableau une fonctionnalité de données d’audit d’IA générative (également appelée piste d’audit).

La piste d’audit permet à vos équipes de sécurité de l’information de surveiller les fonctionnalités de la couche de confiance Einstein, notamment le masquage des données basés sur des schémas et la détection de la toxicité. Cette fonctionnalité utilise des crédits Data 360 (alloués lors de l’achat de l’IA dans Tableau) pour l’ingestion, le stockage et le traitement des données d’utilisation de l’IA.

La piste d’audit aide à maintenir la sécurité et l’exactitude des réponses générées par l’IA. Elle conserve l’invite et la réponse de chaque appel d’API au GML ainsi que d’autres données d’audit pendant un maximum de 30 jours dans votre instance Salesforce Data 360. Pour plus d’informations sur les types de données collectées par la fonctionnalité Audit et commentaires de l’IA générative, consultez [Données d’audit et de commentaires de l’IA générative](https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback_about.htm&type=5) dans l’aide de Salesforce.

Les crédits Data Services sont consommés lorsque la piste d’audit ingère des données lors d’un appel d’API au GML. Un appel d’API au GML ingère 24 lignes de données de piste d’audit dans Data 360 et utilise le type d’utilisation Data Pipeline par lot.

**Remarque** : La consommation de crédits Data 360 provient également d’un pool de crédits alloués. Par exemple, lorsque vous générez un rapport sur les données d’audit et de commentaires de l’IA générative Einstein, vous utilisez des Requêtes de données et consommez des crédits Data 360. Si vous utilisez d’autres fonctionnalités Salesforce Cloud qui consomment des crédits Data 360, cela peut également affecter les crédits disponibles dans votre pool. Pour plus d’informations, consultez les sections [Types d’utilisation facturables dans Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&type=5) et [Accéder aux rapports et tableaux de bord des données d’audit et de commentaires de l’IA générative Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_install_report.htm&type=5) dans l’aide de Salesforce.

Pour estimer le nombre de crédits Data 360, consultez [Multiplicateurs Data Cloud](https://www.salesforce.com/data/rates/multipliers/). Pour plus d’informations sur les types d’utilisation pour l’audit et les commentaires, consultez [Considérations de facturation pour l’audit et les commentaires](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) dans l’aide de Salesforce.

Vous pouvez également utiliser Tableau pour interroger Data 360 et créer des visualisations de vos données d’audit et de commentaires de l’IA. Pour plus d’informations, consultez [Afficher la consommation de crédits](https://help.tableau.com/current/tableau/fr-ca/tableau_gai_usage_view.htm).

## Considérations de facturation pour l’IA dans Tableau

**Remarque** : Si vous recherchez des détails concernant l’utilisation de l’IA dans Tableau Next, consultez [Considérations relatives à la facturation pour Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_usage_types.htm&type=5) dans le centre d’aide de Salesforce.

L’IA dans Tableau a recours aux types de consommation suivants. Le portefeuille numérique vous permet de suivre votre utilisation. Il s’agit d’un outil gratuit de gestion de compte dans Salesforce Data 360 qui fournit des données de consommation en temps quasi réel pour les produits activés.

Vous verrez le nombre total de crédits Data 360, ainsi que votre solde restant. Votre portefeuille numérique peut néanmoins afficher un solde pour les requêtes Einstein. Cependant, les requêtes Einstein ne seront plus consommées par les fonctionnalités de l’IA dans Tableau à partir d’octobre 2025.

Le portefeuille numérique propose également des tableaux de bord prédéfinis indiquant le nombre d’utilisateurs, le nombre de demandes et d’autres détails. Vous pouvez également vous connecter aux tables du portefeuille numérique dans Data 360 depuis Tableau et créer des visualisations pour vos données de consommation. Pour plus d’informations, consultez [Afficher la consommation de crédits](https://help.tableau.com/current/tableau/fr-ca/tableau_gai_usage_view.htm).

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col><col></colgroup><tbody><tr><td><b>Fiche Portefeuille numérique</b></td><td><b>Type d’utilisation </b></td><td><b>Description du type d’utilisation</b></td><td><b>Remarques</b></td></tr><tr><td>Services de données</td><td>Data Pipeline par lot</td><td><p>L’utilisation est calculée en fonction du nombre de lignes de données traitées par lots par les flux de données Data&nbsp;360 sur tous les connecteurs, à l’exception des données structurées ingérées par le Data Pipeline interne.</p><p>Pour en savoir plus, consultez <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&amp;type=5" target="_blank">Considérations de facturation pour l’audit et les commentaires</a> dans l’aide de Salesforce.</p></td><td><p>Les données d’audit et de commentaires sont ingérées dans les flux de données Data&nbsp;360 et l’utilisation est calculée en fonction du volume de données ingérées.</p><p>En moyenne, chaque aller-retour vers le grand modèle de langage (GML) génère l’ingestion de 24&nbsp;enregistrements dans Data&nbsp;360.</p><p>Le volume de données ingérées est le principal facteur de consommation de crédits parmi les trois types d’utilisation.</p></td></tr></tbody></table>

## Autres articles de cette section