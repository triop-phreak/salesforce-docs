---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 27365679eafc61e2bedd32dfbc8143903aa6b26efea6d0740868869ad4a19e81
title: Réglage des performances
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server/perf_tuning.md
canonical_url: https://help.tableau.com/v0.0/server/fr-fr/perf_tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fd24f91f14c23ab49e5d4df56307f54af0d9b9434685ebfc31f5c14ba6a51604
description: Use collected performance data to identify ways to tune Tableau Server.
---
[Passer au contenu principal](#main-content)

# Réglage des performances

Cette section explique comment utiliser les données de performances que vous collectez en vue d’identifier les manières d’améliorer les performances de Tableau Server. Chaque environnement serveur étant unique, nous ne pouvons pas énoncer des règles rigides de réglage des performances du serveur. Cependant, vous pouvez tirer des conclusions sur les performances des modèles dans les données collectées.

Par exemple, y a-t-il des pics récurrents ? L’une des tendances que vous remarquez dans les vues administratives correspond-elle à des tendances similaires dans l’Analyseur de performances Windows ? L’observation de modèles comme celui-ci peut vous aider pour les tests et les réglages incrémentiels.

La plupart des réglages de performances dans Tableau Server peuvent être ramenés à deux approches générales :

- **[Optimisation du trafic utilisateur](https://help.tableau.com/v0.0/server/fr-fr/perf_optimize_user_traffic.htm):** Ce réglage permet au serveur de répondre aux demandes des utilisateurs et d’afficher les vues plus rapidement.
- **[Optimisation des extraits](https://help.tableau.com/v0.0/server/fr-fr/perf_optimize_extracts.htm):** Ce réglage permet au serveur d’actualiser des extraits pour les sources de données publiées. Vous souhaiterez peut-être optimiser les actualisations d’extrait si votre organisation dispose d’une grande quantité de données et que ces dernières doivent être mises à jour dès que possible.
- **[Optimisation pour les environnements soumis à une forte charge de requêtes d’extraits](https://help.tableau.com/v0.0/server/fr-fr/perf_tuning_long_queries_for_extracts.htm):** Cette configuration serveur spécialisée permet d’optimiser les performances d’interrogation des classeurs utilisant des extraits comme source de données.

Le rendu des vues et l’actualisation des extraits sont les tâches qui font supporter la plus lourde charge au serveur. Vous devriez donc optimiser pour la tâche qui intéresse le plus votre organisation.

Une meilleure pratique consiste à optimiser les performances de vos classeurs. Pour plus d’informations et de ressources sur l’optimisation de vos classeurs, consultez [Optimiser les performances du classeur](https://help.tableau.com/current/pro/desktop/fr-fr/performance_tips.htm).

## Autres articles de cette section