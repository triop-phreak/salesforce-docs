---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5b97524cdcef2d586d684c6f8c520386b409f5a2bdb325057080f1c9a850431d
title: Évaluation de Tableau Agent dans Pulse
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/tableau_gai_trial.md
canonical_url: https://help.tableau.com/current/online/fr-fr/tableau_gai_trial.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2fb292f0c727202ca4cfa49c9d4b05a55aaf41c175be616b91f15aa2593bbb2b
description: Try Tableau Agent in Pulse for a limited time on an existing Tableau Cloud site.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Évaluation de Tableau Agent dans Pulse

**Remarque :** Q&R avancé (Découverte) a été renommé Tableau Agent dans Pulse.Les fonctionnalités restent identiques.Seul le nom a changé.Vous verrez le changement de nom dans les prochaines versions.

« Essayer l’IA » est une version d’évaluation de 60 jours d’une sélection de fonctionnalités Tableau Agent pour les sites Tableau Cloud existants.Tableau Agent dans Pulse est inclus dans cette version d’évaluation.Grâce à Tableau Agent dans Pulse, vos utilisateurs ont un moyen conversationnel d’explorer des groupes de métriques et d’obtenir des insights.Avec la version d’évaluation, il n’y a pas de limite au nombre de questions que vos utilisateurs peuvent poser.Pour plus d’informations sur Tableau Agent dans Pulse, consultez [Poser des questions et découvrir des insights dans Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_ask_discover_qa.htm).

En dehors de la version d’évaluation, Tableau Agent dans Pulsenécessite une édition sous licence de Tableau+.Au terme de la version d’évaluation, contactez votre représentant commercial pour acheter une édition de licence Tableau+ et fournir à vos utilisateurs un accès continu.

« Essayer l’IA » est le seul moyen de tester Tableau Agent dans Pulse sur un site Tableau existant.« Essayer l’IA » ne donne pas accès à d’autres fonctionnalités d’IA dans Tableau, telles que Tableau Agent dans la création Web ou Tableau Agent dans les tableaux de bord.La seule façon de tester ces fonctionnalités d’IA dans Tableau est de tester un nouveau site Tableau Cloud.Il n’existe aucun moyen de tester ces fonctionnalités sur un site Tableau existant.Pour plus d’informations, consultez [Activer IA dans Tableau avec une version d’évaluation sur un nouveau site Tableau Cloud](https://help.tableau.com/current/online/fr-fr/setup_tabAI_site_setting.htm#GenAI_trial).

Les deux fonctionnalités supplémentaires d’IA dans Tableau pour Tableau Pulse sont les résumés d’insights et la correspondance sémantique lorsque l’utilisateur pose des questions.Ces fonctionnalités sont disponibles sans édition de licence Tableau+, vous n’avez donc pas besoin de l’option Essayer l’IA pour les activer.

## Comment IA dans Tableau protège vos données

Tableau Agent dans Pulse repose sur la couche de confiance Salesforce Einstein pour assurer la sécurité de vos données.Il utilise en outre Azure OpenAI pour garantir la résidence des données et la mise à l’échelle géographique.La couche de confiance Einstein détecte les données sensibles telles que les données à caractère personnel (PII) et masque automatiquement ces PII avant d’envoyer des invites au modèle de langage de grande taille (LLM).Vos données ne sont pas conservées par le fournisseur de LLM ni utilisées pour entraîner le LLM.Pour en savoir plus sur la façon dont IA dans Tableau sécurise vos données, consultez [L’IA dans Tableau et l’utilisation des données](https://help.tableau.com/current/tableau/fr-fr/tableau_gai_data.htm), [IA dans Tableau et la confiance](https://help.tableau.com/current/tableau/fr-fr/tableau_gai_einstein_trust.htm)et [L’IA dans Tableau et la couche de confiance Einstein](https://help.tableau.com/current/tableau/fr-fr/tableau_gai_einstein_trust_layer.htm).

La couche de confiance Einstein collecte les données d’invite et de réponse, ainsi que les données de commentaires.Ces informations sont stockées en toute sécurité dans Salesforce Data 360 à des fins d’audit, mais ne sont pas partagées avec le fournisseur LLM.Pour en savoir plus sur les données collectées par la couche de confiance Einstein, consultez [À propos des données d’audit et de commentaires sur l’IA générative](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_about.htm&type=5).

## Démarrer votre version d’évaluation de Tableau Agent dans Pulse

Avant de démarrer la version d’évaluation, vérifiez que Tableau Pulse est déjà installé sur votre site.Pour savoir comment activer Tableau Pulse, consultez [Configurer votre site pour Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_set_up.htm).

Il n’est pas possible de mettre l’essai en pause une fois qu’il a démarré.Même si vous désactivez Tableau Agent dans Pulse ou désactivez complètement Tableau Pulse, la version d’évaluation continue de s’exécuter.

1. Dans le volet de navigation Tableau Cloud, sélectionnez Paramètres.
2. Sous IA dans Tableau > Essayer l’IA, sélectionnez Démarrer l’essai gratuit.Le démarrage de la version d’évaluation active Tableau Agent dans Pulse ainsi que Tableau Agent dans Tableau Prep pour votre site.Pour plus d’informations sur Tableau Agent dans Tableau Prep, consultez [Prise en main de Tableau Agent](https://help.tableau.com/current/prep/fr-fr/prep_einstein.htm#launch-tableau-agent).
3. En haut de la page Paramètres, cliquez sur Enregistrer.

Aucune autre configuration n’est requise pour la version d’évaluation.Le fonction IA dans Tableau est pilotée par l’IA générative d’Einstein dans Salesforce, mais vous n’avez pas besoin de connecter votre site Tableau à Salesforce pendant la durée de la période d’essai.La version d’évaluation se connecte automatiquement à une organisation Salesforce partagée, utilisant les mêmes moyens que ceux qui alimentent les résumés d’insights de Tableau Pulse.

### Prochaines étapes après la fin de la version d’évaluation

Les utilisateurs perdent l’accès à Tableau Agent dans Pulse à l’expiration de la version d’évaluation.Si les utilisateurs interagissent avec d’anciennes synthèses par e-mail contenant des liens vers Tableau Agent dans Pulse, ces liens ne lanceront plus l’expérience Tableau Agent dans Pulse.Pendant la période d’évaluation, lorsque Tableau Agent dans Pulse répond à une question, il crée automatiquement des métriques et suggère aux utilisateurs de suivre ces métriques.Les utilisateurs conservent l’accès à toutes les métriques créées pendant la période d’évaluation.

Vous pouvez acheter une édition de licence Tableau+ pour permettre à vos utilisateurs de continuer à accéder à Tableau Agent dans Pulse.Si vous achetez une édition de licence Tableau+, vous disposerez d’une organisation Salesforce dédiée pour piloter Tableau Agent dans Pulse.À ce stade, vous connecterez votre site Tableau à votre organisation Salesforce dédiée.Pour plus d’informations sur la configuration de votre organisation Salesforce et sa connexion à Tableau après la période d’essai, consultez [Configurer les sites Tableau Cloud pour l’IA](https://help.tableau.com/current/online/fr-fr/setup_tabAI_site_setting.htm#GenAI_config_SF_Tab).

## Limiter la version d’évaluation à des groupes d’utilisateurs spécifiques (facultatif)

Par défaut, Tableau Agent dans Pulse est disponible pour tous les utilisateurs de votre site.Si vous souhaitez que seul un sous-ensemble de vos utilisateurs puisse tester Tableau Agent dans Pulse, limitez l’accès à des groupes d’utilisateurs spécifiques.

1. Dans le volet de navigation Tableau Cloud, sélectionnez Paramètres.
2. Sous IA dans Tableau > Paramètres d’IA par fonctionnalité, sélectionnez le menu Actions (...) pour Tableau Agent dans Pulse : découvrir des insights approfondis à l’aide de l’analytique conversationnelle.
3. Sélectionnez Accès utilisateur.
4. Sélectionnez les groupes d’utilisateurs auxquels limiter l’accès, puis sélectionnez Appliquer.
5. En haut de la page Paramètres, cliquez sur Enregistrer.

## Intégrer vos utilisateurs

Pour que vos utilisateurs puissent tirer le meilleur parti de Tableau Agent dans Pulse, assurez-vous qu’ils suivent des métriques qu’ils peuvent explorer et aidez-les à comprendre les types de questions qu’ils peuvent poser.

- Pour plus d’informations sur la création de définitions et de métriques, consultez [Créer des métriques avec Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm).
- Pour plus d’informations sur l’ajout d’abonnés à des métriques, consultez [Gérer les abonnés](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#Manage).
- Pour plus d’informations sur l’accès à Tableau Agent dans Pulse, consultez [Explorer des groupes de métriques avec Tableau Agent dans Pulse](https://help.tableau.com/current/online/fr-fr/pulse_ask_discover_qa.htm#Explore).
- Pour plus d’informations sur les types de questions auxquelles Tableau Agent dans Pulse peut répondre, consultez [Exemples de questions pour Tableau Agent dans Pulse](https://help.tableau.com/current/online/fr-fr/pulse_ask_discover_qa.htm#example-questions).