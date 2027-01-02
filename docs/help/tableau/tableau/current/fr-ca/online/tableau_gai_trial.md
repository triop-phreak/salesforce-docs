---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1db7812e9705b0b319d7adaac5b6da1e233e312a880b05c3020ceded06f7d2b6
title: Essayer Tableau Agent dans Pulse
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/tableau_gai_trial.md
canonical_url: https://help.tableau.com/current/online/fr-ca/tableau_gai_trial.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9d18de5546b16c494f01cc27925fc717a55537d095f8c64f11447f39688ac799
description: Try Tableau Agent in Pulse for a limited time on an existing Tableau Cloud site.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Essayer Tableau Agent dans Pulse

**Remarque :** La fonctionnalité « Q et R enrichies » (Découverte) s’appelle désormais Tableau Agent dans Pulse.Son fonctionnement reste inchangé.Seul le nom a changé.Le nouveau nom apparaîtra dans les prochaines versions.

« Essayer l’IA » est une version d’évaluation de 60 jours de certaines fonctionnalités de Tableau Agent pour les sites Tableau Cloud existants.Tableau Agent dans Pulse est inclus dans cette version d’évaluation.Avec Tableau Agent dans Pulse, vos utilisateurs peuvent explorer des groupes de métriques de manière conversationnelle et obtenir des connaissances.La version d’évaluation ne limite pas le nombre de questions que vos utilisateurs pourront poser.Pour plus d’informations sur Tableau Agent dans Pulse, consultez [Poser des questions et découvrir des connaissances dans Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_ask_discover_qa.htm).

En dehors de la période d’évaluation, Tableau Agent dans Pulse requiert une édition de licence Tableau+.À la fin de la période d’évaluation, contactez votre représentant commercial pour acheter une édition de licence Tableau+ et donner à vos utilisateurs un accès continu.

« Essayer l’IA » est la seule façon d’essayer Tableau Agent dans Pulse sur un site Tableau existant.Il ne donne pas accès à d’autres fonctionnalités de l’IA dans Tableau, comme Tableau Agent dans la création Web ou Tableau Agent dans les tableaux de bord.La seule façon de tester ces fonctionnalités de l’IA dans Tableau est de tester un nouveau site Tableau Cloud.Il n’existe aucun moyen de tester ces fonctionnalités sur un site Tableau existant.Pour plus d’informations, consultez [Activer l’IA dans Tableau avec une version d’évaluation du nouveau site Tableau Cloud](https://help.tableau.com/current/online/fr-ca/setup_tabAI_site_setting.htm#GenAI_trial).

Les deux fonctionnalités supplémentaires de l’IA dans Tableau pour Tableau Pulse sont les résumés de connaissances et la correspondance sémantique lors de l’interrogation.Ces fonctionnalités sont disponibles sans édition de licence Tableau+. Vous n’avez donc pas besoin d’utiliser le paramètre Tester l’IA pour les activer.

## Comment l’IA dans Tableau protège vos données

Tableau Agent dans Pulse repose sur la couche de confiance Salesforce Einstein, qui assure la sécurité de vos données.De plus, Tableau Agent dans Pulse utilise Azure OpenAI pour la résidence des données et la mise à l’échelle géographique.La couche de confiance Einstein détecte les données sensibles, comme les données personnelles identifiables (DPI), et masque automatiquement ces DPI avant d’envoyer des invites au grand modèle de langage (GML).Vos données ne sont pas conservées par le fournisseur de GML ni utilisées pour entraîner ce GML.Pour en savoir plus sur la façon dont l’IA dans Tableau sécurise vos données, consultez [IA dans Tableau et l’utilisation des données](https://help.tableau.com/current/tableau/fr-ca/tableau_gai_data.htm), [IA dans Tableau et la confiance](https://help.tableau.com/current/tableau/fr-ca/tableau_gai_einstein_trust.htm) et [IA dans Tableau et la couche de confiance Einstein](https://help.tableau.com/current/tableau/fr-ca/tableau_gai_einstein_trust_layer.htm).

La couche de confiance Einstein collecte les données des requêtes et des réponses, ainsi que les données de commentaires.Ces informations sont stockées en toute sécurité dans Salesforce Data 360 à des fins d’audit, mais ne sont pas partagées avec le fournisseur du GML.Pour en savoir plus sur les données collectées par la couche de confiance Einstein, consultez [À propos des données d’audit et de commentaires de l’IA générative](https://help.salesforce.com/s/articleView?language=fr_ca&id=ai.generative_ai_feedback_about.htm&type=5).

## Démarrer votre version d’évaluation de Tableau Agent dans Pulse

Avant de démarrer la version d’évaluation, vérifiez que Tableau Pulse est déjà installé sur votre site.Pour savoir comment activer Tableau Pulse, consultez [Configurer votre site pour Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_set_up.htm).

Une fois démarrée, la version d’évaluation ne pourra pas être mise en pause.Même si vous désactivez Tableau Agent dans Pulse ou que vous désactivez complètement Tableau Pulse, la version d’évaluation continuera de fonctionner.

1. Dans le volet de navigation de Tableau Cloud, sélectionnez Paramètres.
2. Sous IA dans Tableau > Essayer l’IA, sélectionnez Démarrer gratuitement la version d’évaluation.Le démarrage de la version d’évaluation active Tableau Agent dans Pulse et Tableau Agent dans Tableau Prep pour votre site.Pour plus d’informations sur Tableau Agent dans Tableau Prep, consultez [Prise en main de Tableau Agent](https://help.tableau.com/current/prep/fr-ca/prep_einstein.htm#launch-tableau-agent).
3. En haut de la page Paramètres, cliquez sur Enregistrer.

Aucune autre configuration n’est requise pour la version d’évaluation.L’IA dans Tableau est optimisée par l’IA générative Einstein dans Salesforce, mais vous n’avez pas besoin de connecter votre site Tableau à Salesforce pendant la durée de la version d’évaluation.La version d’évaluation se connecte automatiquement à une organisation Salesforce partagée, de la même manière que les résumés des connaissances de Tableau Pulse sont générés.

### Prochaines étapes au terme de la version d’évaluation

Les utilisateurs n’auront plus accès à Tableau Agent dans Pulse au terme de la version d’évaluation.Si les utilisateurs interagissent avec d’anciennes synthèses par courriel contenant des liens vers Tableau Agent dans Pulse, ces liens n’ouvriront plus l’expérience Tableau Agent dans Pulse.Pendant la version d’évaluation, lorsque Tableau Agent dans Pulse répond à une question, elle crée automatiquement des métriques et suggère aux utilisateurs de suivre ces métriques.Les utilisateurs continueront d’accéder à toutes les métriques créées pendant la version d’évaluation.

Vous pouvez acheter une édition de licence Tableau+ pour permettre à vos utilisateurs d’accéder en permanence à Tableau Agent dans Pulse.Si vous achetez une édition de licence Tableau+, vous aurez accès à une organisation Salesforce dédiée pour alimenter Tableau Agent dans Pulse.À ce stade, vous connecterez votre site Tableau à votre organisation Salesforce dédiée.Pour plus d’informations sur la configuration de votre organisation Salesforce et sa connexion à Tableau au terme de la version d’évaluation, consultez [Configuration des sites Tableau Cloud pour l’IA](https://help.tableau.com/current/online/fr-ca/setup_tabAI_site_setting.htm#GenAI_config_SF_Tab).

## Limiter la version d’évaluation à des groupes d’utilisateurs spécifiques (facultatif)

Par défaut, Tableau Agent dans Pulse est accessible à tous les utilisateurs de votre site.Si vous souhaitez que seul un sous-ensemble de vos utilisateurs puisse tester Tableau Agent dans Pulse, limitez l’accès à des groupes d’utilisateurs spécifiques.

1. Dans le volet de navigation de Tableau Cloud, sélectionnez Paramètres.
2. Sous IA dans Tableau > Paramètres d’IA par fonctionnalité, sélectionnez le menu Actions (...) pour Tableau Agent dans Pulse : Découvrez des connaissances plus poussées grâce à l’analytique conversationnelle.
3. Sélectionnez Accès des utilisateurs.
4. Sélectionnez les groupes d’utilisateurs auxquels limiter l’accès, puis cliquez sur Appliquer.
5. En haut de la page Paramètres, cliquez sur Enregistrer.

## Intégrer vos utilisateurs

Pour permettre à vos utilisateurs de tirer le meilleur parti de Tableau Agent dans Pulse, assurez-vous qu’ils suivent des métriques qu’ils peuvent explorer et aidez-les à comprendre les types de questions qu’ils peuvent poser.

- Pour savoir comment créer des définitions de métriques et des métriques, consultez [Créer des métriques avec Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm).
- Pour plus d’informations sur l’ajout d’abonnés aux métriques, consultez [Gérer les abonnés](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#Manage).
- Pour savoir comment accéder à Tableau Agent dans Pulse, consultez [Explorer des groupes de métriques avec Tableau Agent dans Pulse](https://help.tableau.com/current/online/fr-ca/pulse_ask_discover_qa.htm#Explore).
- Pour plus d’informations sur les types de questions auxquelles Tableau Agent dans Pulse peut répondre, consultez [Exemples de questions pour Tableau Agent dans Pulse](https://help.tableau.com/current/online/fr-ca/pulse_ask_discover_qa.htm#example-questions).