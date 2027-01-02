---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 078e66a9a2905d8a9ec225ad69ecd881a0a6b06160a7d9859c29d31dc32b1c3b
title: Notes de version de Tableau Pulse
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/pulse_intro.md
canonical_url: https://help.tableau.com/current/online/fr-ca/pulse_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 89c20387c416b656eeb9066ad961b56f455cd2f1b9f0cbe0f49f2209ab780321
description: Release notes for Tableau Pulse.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Notes de version de Tableau Pulse

Découvrez les nouveautés des récentes versions de Tableau Pulse.Pour des informations plus générales sur Tableau Pulse, consultez [À propos de Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_about.htm).Les notes de version publiées sur cette page sont spécifiques à Tableau Pulse.Pour les autres fonctionnalités sur Tableau Cloud, consultez [Notes de version de Tableau Cloud](https://help.tableau.com/current/online/fr-ca/whatsnew_online.htm).

## Notes de version

### Ajouté le 23 octobre 2026

#### Demander à Tableau Agent dans Pulse quelles sont les dates de vos données (Tableau+ ou Essayer l’IA requis)

Tableau Agent dans Pulse filtre les données pour répondre à votre question, qu’elle remonte à trois jours ou à trois ans, sans qu’il soit nécessaire de créer un calendrier personnalisé ou une comparaison.Vous pouvez explorer toute date figurant dans votre source de données, ainsi toute date de comparaison.Jusqu’ici, vos questions se limitaient aux périodes proposées dans les filtres de métriques : temps cumulés depuis le début de la période, période complète ou périodes continues.

Tableau Agent dans Pulse utilise des connaissances pré-calculées pour générer des réponses sur ces dates. Vous pouvez ainsi vous fier à des connaissances issues de la même analyse statistique que les autres connaissances de Tableau Pulse.Toutefois, Tableau Agent dans Pulse n’associe une source de métrique à une connaissance que si une métrique peut être générée pour cette période, c’est-à-dire lorsque celle-ci correspond aux filtres disponibles : temps cumulés depuis le début de la période, période complète ou périodes continues.

Pour savoir comment accéder à Tableau Agent dans Pulse, consultez [Poser des questions avec Tableau Agent dans Pulse](https://help.tableau.com/current/online/fr-ca/pulse_ask_discover_qa.htm#quick-query).

![Tableau Agent dans Pulse comparant la part de marché d’août et de septembre à celle de juin et de juillet](/tableau/current/fr-ca/online/fr-ca/Img/pulse_agent_specific_time_period.png)

### Ajouté le 8 octobre 2026

#### Ajouter des liens vers les membres de dimension d’une métrique

Aidez les utilisateurs qui consultent les métriques à obtenir davantage d’informations ou à passer à l’action en ajoutant des liens vers des graphiques à barres de ventilation et de connaissance des métriques.Vous ajoutez des liens vers les dimensions affichées sur ces graphiques dans le cadre de l’étape « Connaissances » de la création ou de la modification d’une définition de métrique.Les liens que vous définissez peuvent inclure des dimensions en tant que variables afin de créer des liens dynamiques spécifiques aux membres de dimension individuels.Par exemple, si vous avez des flux de travail uniques pour différents territoires de produits, vous pouvez insérer une variable pour diriger les Viewers des métriques vers le flux de travail approprié pour chaque territoire.Pour plus d’informations, consultez [Ajouter des liens aux dimensions](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#dimension-links).

Lorsque vous survolez une barre dans un graphique, vous pouvez voir si ce membre de dimension comporte des liens associés.Cliquez sur la barre pour accéder aux liens.Si un membre de dimension ne comporte aucun lien, cliquer sur la barre vous dirigera vers une métrique filtrée sur ce membre de dimension.Si un membre de dimension comporte des liens, une option apparaît au-dessus des liens, vous permettant d’accéder à la métrique filtrée.

![Un lien vers les commentaires de satisfaction client (CSAT) sur le membre « Burger » de la dimension « Catégorie de menu »](/tableau/current/fr-ca/online/fr-ca/Img/pulse_insight_link.png)

#### Obtenez une image complète de vos métriques dans Slack

Vous n’avez pas besoin de quitter Slack pour enquêter et collaborer avec des métriques.Désormais, lorsque vous partagez un lien de métrique dans Slack, ce lien se déploie pour afficher la métrique complète, y compris les principales connaissances et toutes les alertes.Cliquez sur la métrique pour afficher davantage de détails ainsi que l’historique des conversations.Dans l’onglet « Conversations », vous voyez tous les fils de discussion publics dans lesquels le lien de la métrique a été partagé. Cela vous permet de rester à jour et rend les discussions sur les données transparentes pour tous les membres de votre organisation.Pour plus d’informations, consultez [Partager des métriques dans Slack](https://help.tableau.com/current/online/fr-ca/pulse_explore_metrics.htm#slack-share).

![La métrique « Part de marché » déployée dans Slack avec le volet Détails ouvert pour afficher les filtres, sa valeur et ses comparaison, son état, les alertes et les connaissances](/tableau/current/fr-ca/online/fr-ca/Img/pulse_slack_unfurling.png)

### Ajouté le 26 août 2026

#### Recevoir des synthèses et des alertes de métriques dans Microsoft Teams

Tableau Pulse vous aide à surveiller vos données dans votre flux de travail.Vous pouvez désormais obtenir des mises à jour importantes sur les métriques qui vous sont envoyées dans Microsoft Teams.Les synthèses et les alertes Tableau Pulse apparaissent dans vos messages. Vous n’avez donc pas besoin d’ouvrir l’application pour voir les performances de vos métriques.Pour en savoir plus sur l’application Tableau pour Microsoft Teams, consultez [Accéder au contenu Tableau dans Microsoft 365](https://help.tableau.com/current/online/fr-ca/teams_explore.htm).

![Synthèse Tableau Pulse envoyée sous forme de message Microsoft Teams contenant trois métriques de vente](/tableau/current/fr-ca/online/fr-ca/Img/pulse_teams_digest.png)

Pour recevoir des synthèses et des alertes dans Microsoft Teams, vous devez utiliser l’application Tableau au moins une fois et suivre au moins une métrique.Ces synthèses sont distribuées en fonction des préférences que vous avez définies sur le site Web de Tableau Pulse.Si vous souhaitez recevoir des synthèses à une fréquence différente, ne recevoir que vos métriques préférées dans les synthèses ou désactiver les alertes pour des métriques spécifiques, sélectionnez Gérer la synthèse pour accéder au site Web de Tableau Pulse et mettre à jour vos préférences.Pour plus d’informations, consultez [Gérer votre synthèse Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_explore_metrics.htm#manage-digest) et [Désactiver les alertes pour une métrique](https://help.tableau.com/current/online/fr-ca/pulse_alerts.htm#turn-off).

#### Organiser les métriques avec des balises

Vous pouvez désormais ajouter jusqu’à 10 balises à une définition de métrique lorsque vous configurez la définition de base.Pour en savoir plus, consultez [Configurer la définition de base](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#create).Les balises que vous ajoutez apparaissent dans la définition et dans les métriques basées sur cette définition.Avec ces balises, vous pouvez trier les métriques et filtrer leurs définitions.

Pour trier vos métriques, dans l’onglet Suivant de la page d’accueil de Tableau Pulse, sélectionnez le menu Trier par, puis Balises.

![Métriques sur la page d’accueil de Tableau Pulse triées en fonction de la balise Responsables des ventes](/tableau/current/fr-ca/online/fr-ca/Img/pulse_sort_tags.png)

Les balises apparaissent également comme filtres dans l’onglet Parcourir les métriques de la page d’accueil de Tableau Pulse.Pour filtrer les définitions de métriques par balise, sélectionnez l’une des balises en haut de la liste des définitions.

![Une liste de définitions de métriques filtrées en fonction de la balise Responsables des ventes](/tableau/current/fr-ca/online/fr-ca/Img/pulse_browse_tags.png)

#### Demander à Tableau Agent dans Pulse quels sont les premiers ou derniers membres de dimension (Tableau+ ou Essayer l’IA requis)

Vous souhaitez savoir quels produits se vendent le mieux ou quels comptes sont problématiques?Demandez à Tableau Agent dans Pulse quels sont les principaux ou les plus petits contributeurs, détracteurs ou facteurs d’une dimension.Si des objectifs ou des seuils peuvent être ventilés pour cette dimension, vous pouvez demander comment les membres de la dimension se comportent par rapport à l’objectif ou au seuil.

Par défaut, Tableau Agent dans Pulse signale les sept premiers ou derniers membres de dimension si vous ne spécifiez pas le nombre.Vous pouvez connaître jusqu’à 50 membres de dimension en précisant le nombre dans votre question.Pour savoir comment accéder à Tableau Agent dans Pulse, consultez [Poser des questions avec Tableau Agent dans Pulse](https://help.tableau.com/current/online/fr-ca/pulse_ask_discover_qa.htm#quick-query).

![Graphique à barres présentant les 20 principaux représentants commerciaux selon leur part de marché](/tableau/current/fr-ca/online/fr-ca/Img/pulse_discover_top_n.png)

#### Démarrer une conversation avec Tableau Agent dans Pulse à partir d’une synthèse par courriel (Tableau+ ou Essayer l’IA requis)

Examinez les métriques dans votre synthèse par courriel en sélectionnant les questions s’affichant à côté des noms de groupes de métriques.Ces questions ouvrent Tableau Agent dans Pulse, où vous pouvez poursuivre la conversation pour découvrir d’autres connaissances sur ce groupe de métriques.Pour que ces questions s’affichent dans votre synthèse par courriel, vous devez trier vos métriques par source de données ou par définition de métrique.

![Une synthèse par courriel contenant la question « Qu’est-ce qui explique ces changements? »Demandez à Tableau Agent dans Pulse.](/tableau/current/fr-ca/online/fr-ca/Img/tableau_email_digest_hook.png)

### Ajouté le 2 juillet 2026

#### Afficher vos métriques en mode foncé

Tableau Pulse utilise désormais le thème que vous avez défini pour Tableau Cloud.Vous pouvez définir votre thème sur la page des paramètres de votre compte Tableau Cloud.

1. Pour définir votre thème, accédez à la page d’accueil de Tableau Cloud.Si vous consultez Tableau Pulse, pour revenir à Tableau Cloud, sélectionnez l’icône de flèche à côté du titre Tableau Pulse dans l’en-tête.
2. Sélectionnez l’icône de votre profil dans le coin supérieur droit.
3. Cliquez sur Paramètres de Mon compte.
4. Sous Accessibilité, pour le thème, sélectionnez Foncé.
5. Sélectionnez Enregistrer les modifications.

![Page d’accueil de Tableau Pulse, affichant des métriques en mode foncé](/tableau/current/fr-ca/online/fr-ca/Img/pulse_dark_mode.png)

#### Obtenir de meilleures réponses avec une mise à niveau de Tableau Agent dans Pulse (Q et R enrichies)

Tableau Agent dans Pulse (anciennement connu sous le nom de Q et R enrichies ou Découverte) est désormais optimisé par GPT-5.2.Ce grand modèle de langage mis à niveau permet à Tableau Agent dans Pulse de traiter des données plus complexes et de répondre à vos questions avec une plus grande précision.Pour plus d’informations sur Tableau Agent dans Pulse, consultez [Poser des questions et découvrir des connaissances dans Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_ask_discover_qa.htm).

Le modèle GPT-5.2 a été sélectionné, car il est le mieux adapté pour fournir des réponses fiables et dignes de confiance avec Tableau Agent dans Pulse.Notez que ce modèle n’analyse pas vos données.Il s’appuie plutôt sur des connaissances précalculées issues d’analyses statistiques effectuées par Tableau pour répondre aux questions sur vos métriques.

#### Découvrir qui a modifié une définition de métrique

La nouvelle étiquette « Dernière modification par » indique l’utilisateur qui a modifié le plus récemment la définition d’une métrique.Cette étiquette apparaît dans l’onglet Parcourir les métriques de la page d’accueil, sur la page qui répertorie les métriques basées sur une définition et dans les informations des métadonnées d’une métrique.

![Colonne Dernière modification sur la liste des définitions de métriques](/tableau/current/fr-ca/online/fr-ca/Img/pulse_last_modified_browse.png)

![Dernière modification indiquée dans les métadonnées des détails de la métrique](/tableau/current/fr-ca/online/fr-ca/Img/pulse_last_modified_details.png)

### Ajouté le 18 juin 2026

#### Essayer gratuitement Tableau Agent dans Pulse (Q et R enrichies) sur votre site Tableau existant

Si vous êtes un administrateur de site Tableau, vous pouvez désormais activer une version d’évaluation de Tableau Agent dans Pulse (Q et R enrichies) à l’aide du paramètre de site Essayer l’IA.L’utilisation du paramètre Tester l’IA est la seule façon de tester les fonctionnalités d’IA sur un site Tableau existant.Pour démarrer la version d’évaluation, il suffit d’activer ce paramètre sur Tableau Cloud, sans qu’il soit nécessaire de configurer une organisation Salesforce.La version d’évaluation dure 60 jours. Vous pouvez limiter l’accès à Tableau Agent dans Pulse (Q et R enrichies) à certains groupes d’utilisateurs ou le rendre accessible à tous les utilisateurs d’un site.Pour en savoir plus, consultez [Essayer Tableau Agent dans Pulse](https://help.tableau.com/current/online/fr-ca/tableau_gai_trial.htm).

#### Limiter l’accès à Tableau Agent dans Pulse (Q et R enrichies)

En tant qu’administrateur de site Tableau, lorsque vous activez Tableau Agent dans Pulse (Q et R enrichies), vous pouvez limiter l’accès à des groupes d’utilisateurs spécifiques.Ce paramètre permet à un sous-ensemble d’utilisateurs d’explorer facilement Tableau Agent dans Pulse avant son déploiement pour l’ensemble des utilisateurs du site.Pour savoir comment ajuster les paramètres du site, consultez [Activer Tableau Agent dans Pulse](https://help.tableau.com/current/online/fr-ca/pulse_set_up.htm#tableau-enhancedQA-discover).

**Remarque :** La fonctionnalité « Q et R enrichies » (Découverte) s’appelle désormais Tableau Agent dans Pulse.Son fonctionnement reste inchangé.Seul le nom a changé.Le nouveau nom apparaîtra dans les prochaines versions.

### Ajouté le 4 juin 2026

#### Créer des métriques Dans le temps pour suivre les instantanés de vos données

Dans la définition d’une métrique, le nouveau paramètre de temporalité propose deux options : dans le temps et dernier point dans le temps.Ce paramètre de temporalité détermine si une valeur de métrique sera cumulée au cours de la période entière ou si elle reflète un instantané des données à la date la plus récente.Pour en savoir plus sur la configuration de la définition de la métrique de base, consultez [Définir la valeur de la métrique](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#Define).

![Paramètre de temporalité dans la définition de la métrique de base](/tableau/current/fr-ca/online/fr-ca/Img/pulse_point_in_time_setting.png)

Lorsque la temporalité est définie sur le dernier point dans le temps, la valeur de la métrique est l’agrégation des données à la date la plus récente de la période.Si les points sur le graphique de la métrique couvrent plus qu’une seule journée, la valeur de chaque point correspond à la date la plus récente dans la période que ce point représente.Ce paramètre est pratique pour les données dont le cumul des valeurs des métriques n’aurait aucun sens, par exemple les données d’inventaire.Un badge « Dernier point dans le temps » s’affiche sur les métriques de ce type.

![Badge « Point dans le temps » sur la page des détails de la métrique](/tableau/current/fr-ca/online/fr-ca/Img/pulse_point_in_time_badge.png)

La temporalité par défaut est Dans le temps.La valeur des métriques avec une temporalité « Dans le temps » est cumulée au cours de la période entière. Par contre, sur un graphique de métriques non cumulatives, chaque point est la valeur agrégée au cours de la période couverte par ce point.Avant l’ajout du paramètre de temporalité, toutes les métriques avaient une temporalité « Dans le temps », à moins d’utiliser l’éditeur avancé pour calculer une métrique Dans le temps.

### Ajouté le 14 avril 2026

#### Surveiller les métriques Pulse sur votre écran d’accueil

Pour surveiller de plus près vos métriques Pulse préférées, ajoutez le widget Tableau à votre écran d’accueil.Pour que le widget affiche les métriques Pulse, vous devrez ajouter des métriques en tant que favoris et ajuster les paramètres de l’application afin que le widget puisse accéder à vos données.Pour savoir comment configurer les paramètres et sélectionner les métriques pour le widget, consultez [Configurer le widget Tableau pour afficher les métriques sur votre écran d’accueil](https://help.tableau.com/current/mobile/mobile-user/fr-ca/tableau_mobile_interact.htm#widget).

![Widget affichant des métriques pour le temps de conversation et l’attente](/tableau/current/fr-ca/online/fr-ca/Img/pulse_mobile_widget.png)

### Ajouté le 26 mars 2026

#### Filtrer les métriques Pulse sur les tableaux de bord

L’objet Pulse vous permet d’ajouter des métriques aux tableaux de bord en plus des visualisations.Vous pouvez désormais configurer l’objet Pulse afin qu’il réponde lorsque vous sélectionnez un filtre d’entrée sur le tableau de bord.Pour que l’objet Pulse réponde à un filtre, le filtre doit être une dimension provenant de la même source de données que celle à laquelle la définition de métrique se connecte, et cette dimension doit être un filtre de métrique ajustable sur la définition de métrique.Pour plus d’informations sur la configuration de l’objet Pulse et sur le fonctionnement des filtres avec l’objet Pulse, consultez [Ajouter des métriques à un tableau de bord](https://help.tableau.com/current/online/fr-ca/pulse_dashboard.htm#dashboard-object).

![Option de filtre d’objet du tableau de bord Pulse](/tableau/current/fr-ca/online/fr-ca/Img/pulse_dashboard_object_filters.png)

#### Voir les métriques Pulse dans l’abonnement au tableau de bord et exporter des images

Si vous recevez un abonnement à un tableau de bord contenant une image, ou si vous exportez une image d’un tableau de bord, les métriques Pulse sont désormais incluses dans l’image du tableau de bord.Veuillez noter que les exportations de tableaux de bord aux formats PDF et PowerPoint ne prennent pas encore en charge les métriques Pulse.Pour plus d’informations sur l’abonnement à un tableau de bord, consultez [Créer un abonnement à une vue ou à un classeur](https://help.tableau.com/current/online/fr-ca/subscribe_user.htm).

![Métriques de vente Pulse dans une image d’abonnement par courriel](/tableau/current/fr-ca/online/fr-ca/Img/pulse_dashboard_subscription.png)

### Ajouté le 12 mars 2026

#### Obtenez une vue d’ensemble de vos métriques grâce à des synthèses simplifiées distribuées par courriel

Les synthèses Tableau Pulse envoyées par courriel sont présentés dans un nouveau format qui vous permet de prendre rapidement connaissance de vos métriques.Grâce à cette présentation compacte, vous pouvez voir à l’écran davantage d’informations clés concernant vos métriques.Pour vous assurer de recevoir les synthèses par courriel, consultez [Gérer votre synthèse Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_explore_metrics.htm#manage-digest).

![Une liste compacte de métriques dans une synthèse par courriel](/tableau/current/fr-ca/online/fr-ca/Img/pulse_digest_redesign.png)

#### Comprendre les enseignements apportées par les Q et R améliorées avec des visualisations intégrées (édition de licence Tableau+ requise)

En apportant des réponses à vos questions, les Q et R enrichies fournissent un résumé des connaissances avec des citations pour chaque source d’information.Ce résumé de connaissances est maintenant illustré par une visualisation intégrée de la source d’information la plus critique.Auparavant, vous deviez cliquer sur chaque citation pour voir la source d’information.S’il existe plusieurs sources d’information, vous pouvez cliquer sur le numéro de chaque citation pour afficher les autres sources d’information et leurs visualisations.Pour plus d’informations sur la fonctionnalité Q et R enrichies, consultez [Explorer des groupes de métriques avec Tableau Agent dans Pulse](https://help.tableau.com/current/online/fr-ca/pulse_ask_discover_qa.htm#Explore).

![Un graphique à barres intégré présentant une information à propos du chiffre d’affaires total](/tableau/current/fr-ca/online/fr-ca/Img/pulse_inline_viz.png)

### Ajouté le 6 février 2026

#### Accédez facilement à vos données depuis votre page d’accueil Tableau Pulse (édition sous licence Tableau+ requise)

Le nouveau bouton Découverte avec l’IA de la page d’accueil de Tableau Pulse vous permet de bénéficier rapidement de l’expérience d’utilisation de la fonctionnalité « Q et R enrichies ».La fonctionnalité « Q et R enrichies », également appelée Découverte, est un moyen de conversation basé sur l’IA pour explorer vos données.Posez une question en langage naturel, et la fonctionnalité « Q et R enrichies » examinera les métriques d’un groupe pour trouver des connaissances.Pour que le bouton Analyser avec l’IA s’affiche sur votre page d’accueil, vos métriques doivent être triées par source de données ou par définition.Pour plus d’informations sur la fonctionnalité « Q et R enrichies », consultez [Explorer des groupes de métriques avec Tableau Agent dans Pulse](https://help.tableau.com/current/online/fr-ca/pulse_ask_discover_qa.htm#Explore).

![Bouton Analyser avec l’IA au-dessus d’un groupe de métriques](/tableau/current/fr-ca/online/fr-ca/Img/pulse_discover_quick_query.png)

### Ajouté le 29 janvier 2026

#### Désactiver les alertes pour une métrique

Vous recevez une alerte lorsqu’une métrique que vous suivez franchit une plage de seuil défavorable ou présente une nouvelle tendance défavorable.Si vous ne souhaitez pas recevoir d’alertes pour une métrique spécifique, désactivez les alertes pour cette métrique.Pour désactiver les alertes, sélectionnez le menu Actions (⋮ ou ⋯) de cette métrique, puis sélectionnez Désactiver les alertes.

![Option de menu permettant de désactiver les alertes pour une métrique](/tableau/current/fr-ca/online/fr-ca/Img/pulse_turn_off_alert.png)

Pour consulter la liste des métriques dont vous avez désactivé les alertes, sélectionnez votre icône d’utilisateur dans le coin supérieur droit d’une page Tableau Pulse.Sélectionnez Préférences, puis cliquez sur l’onglet Alertes.Si vous souhaitez de nouveau recevoir des alertes, cliquez sur une métrique dans cette liste pour l’ouvrir, sélectionnez le menu Actions, puis cliquez sur Activer les alertes.

![Liste des métriques avec des alertes désactivées](/tableau/current/fr-ca/online/fr-ca/Img/pulse_alert_preferences.png)

#### Donner un nom personnalisé à votre objectif ou à votre seuil

Si l’étiquette par défaut de l’« objectif » ou du « seuil » ne représente pas les données de votre organisation, vous pouvez entrer une étiquette personnalisée qui sera visible pour les utilisateurs qui ont accès à la métrique.Vous pouvez définir une étiquette personnalisée pour les objectifs et les seuils de la source de données, ainsi que pour les objectifs et les seuils manuels.Pour plus d’informations sur la définition des objectifs et des seuils, consultez [Configure les objectifs et les seuils de la source de données](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#ds-goal) et [Définir des objectifs et des seuils manuels avec Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_goals.htm).

![Option d’étiquette d’objectif personnalisée](/tableau/current/fr-ca/online/fr-ca/Img/pulse_custom_goal_label.png)

Cette étiquette personnalisée s’affiche sur l’indicateur de progression de l’objectif ou du seuil, dans le graphique de la métrique et dans les connaissances.Par exemple, un objectif avec l’étiquette personnalisée « cible » indique le montant de la cible atteinte.

![Étiquette personnalisée indiquant le montant de l’objectif atteint](/tableau/current/fr-ca/online/fr-ca/Img/pulse_custom_goal_progress.png)

#### En savoir plus sur les métriques corrélées avec la fonctionnalité « Q et R enrichies » (édition sous licence Tableau+ requise)

Vous pouvez désormais interroger la fonctionnalité « Q et R enrichies » sur les similitudes entre les métriques.La fonctionnalité « Q et R enrichies » fournit des connaissances sur la force et la direction de la corrélation et indique si cette corrélation est positive ou négative.Pour accéder aux « Q et R enrichies », sélectionnez le bouton « Demander » pour une métrique, puis sélectionnez une question de la fonctionnalité « Q et R enrichies ».Autrement, sur la page d’accueil de Pulse, sélectionnez l’une des questions de Q et R enrichies pour un groupe de métriques.

![Le résumé de connaissances sur les métriques corrélées montre la relation entre le CPV et le prix unitaire des marchandises](/tableau/current/fr-ca/online/fr-ca/Img/pulse_discover_correlation.png)

La fonctionnalité « Q et R enrichies » ne détecte les corrélations que parmi les définitions de métriques dont les candidats à la corrélation sont préalablement identifiés.La fonctionnalité « Q et R enrichies » ne peut expliquer une corrélation que si le coefficient de corrélation est d’au moins 0,7 et que si la corrélation survient pendant l’intervalle de temps spécifié dans votre requête.Pour plus d’informations sur la configuration des candidats à la corrélation, consultez [Configurer les aperçus](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#configure-insights).

### Ajouté le 8 janvier 2026

#### Surveiller si une métrique est en bonne voie d’atteindre son objectif (édition de licence Tableau+ requise)

Pour les métriques associées à un objectif défini, vous pouvez désormais voir si la métrique est susceptible d’atteindre son objectif d’ici la fin de la période en cours.L’état (En bonne voie ou En retard) d’une métrique s’affiche à côté de la progression de l’objectif, et la ligne de prévision sur le graphique devient verte ou rouge en fonction de cet état.Si vous ne souhaitez pas que cette information soit visible pour une métrique, désactivez le type de connaissance « Progression vers l’objectif » dans la définition de la métrique.Pour plus d’informations, consultez [Configurer les aperçus](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#configure-insights).

![Connaissance sur la progression vers l’objectif montrant que l’objectif est en voie d’être atteint pour le trimestre](/tableau/current/fr-ca/online/fr-ca/Img/pulse_pace_to_goal.png)

#### Suivre vos métriques préférées

Si vous souhaitez surveiller certaines métriques clés, cliquez sur l’icône en forme d’étoile pour les ajouter à vos favoris.Pour ajouter une métrique à vos favoris, vous devez d’abord la suivre.

![Icône Favoris en forme d’étoile sur une métrique](/tableau/current/fr-ca/online/fr-ca/Img/pulse_favorite_metric.png)

Vous pouvez filtrer les métriques qui apparaissent sur votre page d’accueil Tableau Pulse de manière à ne voir que celles que vous avez ajouté à vos favoris.Vous pouvez également ajuster les préférences des synthèses pour n’afficher que les métriques que vous avez ajouté à vos favoris dans les synthèses distribuées par courriel et par Slack.Notez que si vous configurez vos synthèses de manière à afficher uniquement les favoris, vous recevrez quand même des alertes pour toutes les métriques que vous suivez.Pour plus d’informations sur la configuration des préférences de synthèse, consultez [Gérer votre synthèse Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_explore_metrics.htm#manage-digest).

![Options de métriques Filtrer par toutes les métriques ou par favoris](/tableau/current/fr-ca/online/fr-ca/Img/pulse_favorite_filter.png)

### Ajouté le 18 décembre 2025

#### Validez votre calendrier personnalisé

Lorsque vous configurez un calendrier personnalisé dans le cadre de la définition d’une métrique, Tableau Pulse valide les données pour s’assurer de leur bon format.Si la validation échoue pour votre calendrier personnalisé, un message d’erreur s’affiche pour vous aider à résoudre les problèmes.L’erreur affichée est la première erreur que Tableau Pulse rencontre.Pour comprendre comment Tableau Pulse valide les champs de votre calendrier personnalisé, consultez [Exigences pour les calendriers personnalisés](https://help.tableau.com/current/online/fr-ca/pulse_data_source_requirements.htm#ds-requirement-calendar).

![Message d’erreur du calendrier personnalisé concernant un mois déjà utilisé](/tableau/current/fr-ca/online/fr-ca/Img/pulse_custom_calendar_validation.png)

### Ajouté le 20 novembre 2025

#### Recevoir des notifications mobiles pour les modifications importantes apportées à vos métriques

Tableau Mobile vous envoie désormais des alertes par notifications poussées lorsqu’il détecte des modifications défavorables des métriques que vous suivez.Ces alertes sont déclenchées lorsqu’une métrique franchit une plage de seuil défavorable et qu’une nouvelle tendance défavorable est détectée.Sélectionnez une alerte pour en savoir plus sur les modifications apportées à vos données.

![Notification mobile pour une tendance défavorable](/tableau/current/fr-ca/online/fr-ca/Img/pulse_mobile_push_notification.png)

Pour recevoir des notifications poussées, vous devez activer les notifications pour l’application Tableau sur votre appareil.Tant que les notifications sont activées, vous les recevrez même si l’application Tableau Mobile est fermée.Si vous avez un appareil Android, ces notifications sont désactivées par défaut lorsque vous installez l’application Tableau.

##### Activer les notifications sur Android

1. Sur votre appareil Android, accédez à Paramètres > Notifications > Notifications de l’application.
2. Dans le menu, sélectionnez Toutes les applications.
3. Sélectionnez Tableau.
4. Sous Catégories de notification, sélectionnez Afficher les catégories inutilisées.
5. Sélectionnez Autre.
6. Vérifiez que le bouton Tableau Pulse est activé.

##### Activer les notifications sur iOS

1. Sur votre appareil iOS, accédez à Paramètres > Notifications.
2. Sélectionnez Tableau.
3. Vérifiez que le bouton Autoriser les notifications est activé.

#### Obtenir des connaissances sur les objectifs et les seuils grâce à la fonctionnalité « Q et R enrichies » (édition sous licence Tableau+ requise)

Si une métrique contient un objectif ou un seuil, la fonctionnalité « Q et R enrichies » intègre désormais ce contexte et vous fournit des connaissances sur la performance des données par rapport à l’objectif ou au seuil.Pour accéder aux Q et R enrichies, sélectionnez le bouton « Demander » pour une métrique, puis sélectionnez une question de la fonctionnalité Q et R enrichies.Autrement, sur la page d’accueil de Tableau Pulse, sélectionnez l’une des questions de « Q et R enrichies » pour un groupe de métriques.

![Connaissance sur la probabilité d’atteindre l’objectif](/tableau/current/fr-ca/online/fr-ca/Img/pulse_discover_goal.png)

#### Vérifier les objectifs et les seuils sur votre page d’accueil Tableau Pulse

Les fiches de métriques dans l’onglet Suivant de la page d’accueil affichent désormais des informations sur les objectifs et les seuils.En bref, vous pouvez voir les performances de toutes vos métriques comparativement à la période précédente et par rapport aux objectifs ou aux seuils.

![Objectif du trimestre affiché sur la fiche Métrique](/tableau/current/fr-ca/online/fr-ca/Img/pulse_home_card_goal.png)

#### Accéder à la source de données connectée pour une métrique

Les métriques et les définitions de métriques sont désormais liées à la source de données à laquelle elles sont connectées, ce qui vous permet de l’ouvrir facilement dans Tableau Cloud.

- Dans une définition de métrique, passez à l’étape de définition principale, puis sélectionnez le nom de la source de données.
    
    ![Lien vers la source de données dans la définition de la métrique](/tableau/current/fr-ca/online/fr-ca/Img/pulse_definition_data_source_link.png)
- Sur une métrique, sélectionnez l’icône d’information pour voir les métadonnées de la métrique, puis sélectionnez le nom de la source de données.
    
    ![Lien vers la source de données sur la métrique](/tableau/current/fr-ca/online/fr-ca/Img/pulse_metric_data_source_link.png)

### Ajouté le 6 novembre 2025

#### Afficher une légende descriptive sur les graphiques

Le graphique de synthèse d’une métrique affiche désormais une légende qui étiquette chacun des éléments du graphique.La légende vous permet de comprendre quelles données du graphique sont complètes, quelles données sont encore en cours, lesquelles sont une prévision, et de comprendre les objectifs ou les seuils.

![Légende du graphique affichant les valeurs réalisées et en cours de réalisation, ainsi que les prévisions](/tableau/current/fr-ca/online/fr-ca/Img/pulse_legend.png)

#### Filtrer les données avec des fonctions utilisateur dans les définitions avancées

Lorsque vous créez une définition de métrique à l’aide de l’éditeur avancé, vous pouvez désormais ajouter des fonctions utilisateur qui filtrent les données pour des utilisateurs ou des groupes spécifiques.Ces fonctions constituent une alternative utile si vous ne disposez pas d’une sécurité au niveau des lignes sur la source de données à laquelle la définition de métrique est connectée.Pour plus d’informations sur la création de fonctions utilisateur, consultez : [Fonctions utilisateur](https://help.tableau.com/current/pro/desktop/fr-ca/functions_functions_user.htm).

### Ajouté le 23 octobre 2025

#### Contrôler les canaux par lesquels les utilisateurs peuvent recevoir des synthèses

En tant qu’administrateur de Tableau Cloud, vous pouvez désormais désactiver la possibilité pour les utilisateurs de recevoir des synthèses et des alertes Tableau Pulse par courriel et dans Slack.Lorsqu’un canal est désactivé, un message s’affiche pour en informer les utilisateurs dans leurs préférences Tableau Pulse.Pour plus d’informations, consultez [Configurer les synthèses](https://help.tableau.com/current/online/fr-ca/pulse_set_up.htm#digest-time).

![Paramètre de site pour les canaux de diffusion des synthèses](/tableau/current/fr-ca/online/fr-ca/Img/pulse_channel_setting.png)

#### Définir le jour où les synthèses sont générées

En tant qu’administrateur de Tableau Cloud, vous pouvez désormais définir le jour de la semaine et le jour du mois où les synthèses hebdomadaires et mensuelles sont générées.Tableau Pulse commence à générer des synthèses à l’heure de début indiquée pour ces jours-là.Pour plus d’informations, consultez [Configurer les synthèses](https://help.tableau.com/current/online/fr-ca/pulse_set_up.htm#digest-time).

![Paramètre de site pour la programmation des synthèses](/tableau/current/fr-ca/online/fr-ca/Img/pulse_schedule_setting.png)

### Ajouté le 3 octobre 2025

#### Vérifier la prévision d’une métrique

Le graphique de synthèse d’une métrique affiche désormais une prévision de la performance attendue de la métrique pour le reste de la période.Les prévisions sont disponibles pour les sites avec une édition sous licence Tableau+ et apparaissent uniquement sur les métriques comportant des plages de temps cumulées depuis le début de la période.Si Tableau Pulse n’est pas sûr d’une prévision, celle-ci n’apparaît pas sur le graphique de synthèse, mais vous pouvez quand même utiliser le bouton « Demander » pour afficher la prévision.Si vous ne souhaitez pas qu’une métrique affiche une prévision, désactivez le type d’aperçu « Prévision » dans la définition de la métrique.Pour plus d’informations au sujet du type de connaissances des prévisions, consultez [Types d’aperçus dans Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_insights_platform_insight_types.htm#InsightTypesList).

![Prévision d’une métrique pour la fin du mois](/tableau/current/fr-ca/online/fr-ca/Img/pulse_forecast.png)

#### Cloner une définition de métrique existante

Gagnez du temps lors de la création d’une définition de métrique en clonant une définition existante.Lorsque vous clonez une définition, toute la configuration de la définition d’origine est conservée, à l’exception de l’étape de gouvernance.Le clonage est particulièrement utile si vous devez configurer des définitions pour différentes mesures à partir de la même source de données.Pour enregistrer une définition clonée, vous devez modifier un ou plusieurs filtres de mesure, d’agrégation, de dimension temporelle ou de métrique ajustable afin que la définition clonée ne soit pas identique à la définition d’origine.Pour plus d’informations, consultez [Cloner une définition de métrique](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#clone).

![Bouton « Cloner la définition »](/tableau/current/fr-ca/online/fr-ca/Img/pulse_clone_definition.png)

#### Posez des questions sur les périodes continues avec la fonctionnalités de Q et R enrichies

Vous pouvez désormais poser des questions sur ce qu’il est advenu de vos données au cours des 7, 14, 30, 60 ou 90 derniers jours.Les Q et R enrichies fournissent une réponse suite à l’analyse de la période précisée, en utilisant le même filtre de fenêtre de dates continues que vous pouvez appliquer aux métriques.Pour accéder aux Q et R enrichies, sélectionnez le bouton « Demander » pour une métrique, puis sélectionnez une question de la fonctionnalité Q et R enrichies.Autrement, sur la page d’accueil de Pulse, sélectionnez l’une des questions de Q et R enrichies pour un groupe de métriques.L’utilisation des Q et R enrichies nécessite une édition sous licence Tableau+.

![Résultats des Q et R enrichies pour les 14 derniers jours](/tableau/current/fr-ca/online/fr-ca/Img/pulse_discover_last_14_days.png)

### Ajouté le 11 septembre 2025

#### Définissez un décalage de date qui s’adapte dynamiquement à vos données

Pour les métriques qui couvrent une période allant jusqu’à ce jour, la valeur affichée pour une métrique correspond à la date d’aujourd’hui.Si la source de données de la métrique ne contient pas de données pour aujourd’hui, la valeur de la métrique est nulle.Définissez un décalage de date dynamique sur la définition de la métrique afin que la métrique affiche la valeur d’une date dans le passé au lieu d’une valeur nulle.Avec un décalage dynamique, Tableau Pulse ajuste la série chronologique d’une métrique de manière à ce qu’elle se termine par la date la plus récente contenant des données.Pour plus d’informations, voir [Définir un décalage de date](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#date-offset).

![Réglage dynamique du temps de décalage](/tableau/current/fr-ca/online/fr-ca/Img/pulse_dynamic_offset.png)

#### Les résumés Découverte, plus facile à lire

La fonctionnalité Q et R enrichies (Découverte) utilise désormais une mise en forme intelligente pour générer des résumés de connaissances faciles à lire.Les résumés de connaissances générés par l’IA sont automatiquement structurés avec des titres, des puces et des sommaires, ce qui vous permet d’analyser et de comprendre rapidement vos informations.

**Remarque :** Les contrôles de mise en forme personnalisés ne sont actuellement pas pris en charge pour les résumés de connaissance dans Découverte.

![Résumé de connaissance Découverte](/tableau/current/fr-ca/online/fr-ca/Img/pulse_discover_formatted_briefs.png)

### Ajouté le 28 août 2025

#### Afficher plus de contributeurs sur le graphique de répartition

Vous souhaitez savoir comment les différents membres de dimension contribuent à une métrique?Sélectionnez Afficher plus pour afficher la liste d’autres contributeurs sur le graphique de répartition.Le graphique de répartition affiche initialement 7 contributeurs, puis 7 autres s’affichent chaque fois que vous sélectionnez Afficher plus, jusqu’à un total de 50 contributeurs.

![Bouton « Afficher plus de contributeurs »](/tableau/current/fr-ca/online/fr-ca/Img/pulse_show_more.png)

#### Définissez la plage de temps d’une métrique sur une période continue

Une fenêtre en continu affiche les données les plus récentes sur 7, 14, 30, 60 ou 90 jours.Vous pouvez également sélectionner une fenêtre qui affiche les données d’une année en mois, cette fenêtre se terminant par le mois complet le plus récent.La période de comparaison pour ces métriques correspond à la même fenêtre continue.

Pour ajuster la plage temporelle, sélectionnez l’option Filtre d’une métrique.Lorsque vous définissez ce filtre, vous créez une nouvelle métrique s’il n’en existe pas déjà une.Assurez-vous de suivre la métrique filtrée pour en garder une trace.Les abonnés ne sont pas reportés de la métrique précédente.

![Options de fenêtre temporelle continue](/tableau/current/fr-ca/online/fr-ca/Img/pulse_rolling_window.gif)

#### Utiliser l’IA générative pour poser des questions lors de l’exploration d’une métrique (Tableau+)

Pour n’importe quelle métrique, vous pouvez cliquer sur « Demander » pour poser des questions à l’aide de la recherche sémantique ou aller plus loin avec l’IA générative.Dans la même interface, utilisez la fonctionnalité Demander Q et R pour trouver rapidement des informations fiables, ou utilisez les Q et R enrichies (Découverte) pour une exploration plus conversationnelle guidée par le GML, dans le même contexte.

![Questions de l’IA générative sur une métrique](/tableau/current/fr-ca/online/fr-ca/Img/pulse_insight_ask_discover.png)

Dans Tableau Pulse, depuis la page de détails de n’importe quelle métrique, sous « Découvrir les principales connaissances », cliquez sur le bouton Demander.Entrez une question dans la première barre de recherche pour exécuter une recherche sémantique sur les connaissances détectées.À partir des résultats de la recherche, cliquez sur une question avec l’icône en forme d’étincelle pour utiliser les Q et R enrichies avec une exploration guidée par GML.Dans la page Découverte qui s’ouvre, posez des questions de suivi sur la même métrique ou au sujet de métriques connexes que vous suivez, le tout dans le même flux conversationnel.

Vous pouvez poser des questions sur les métriques qui partagent la même source de données.La réponse provenant des réponses du GML peut varier en fonction des données disponibles et de l’étendue des connaissances.Disponible uniquement dans Tableau+.

#### Le routage des requêtes du GML géolocalisées est désormais pris en charge dans les Q et R enrichies (Découverte) et les résumés de connaissances

Les Q et R enrichies (Découverte) de Tableau Pulse prennent désormais en charge le routage GML géolocalisé via la passerelle Einstein GPT à l’aide d’Azure Open AI.(Tableau+ ou Einstein 1 requis.)Les requêtes au GML sont acheminées vers la région prise en charge la plus proche en fonction de votre organisation Salesforce, ce qui améliore la latence et prend en charge les exigences de résidence des données.Les demandes Découverte sont effectuées à l’aide de votre ID d’organisation Salesforce, ce qui permet de contrôler le masquage et le routage lorsque le droit nécessaire est utilisé.Dans Tableau Pulse, les résumés de connaissances qui utilisent des ID d’organisation gérés par Tableau, prennent également en charge les requêtes GML géolocalisées.

Aucune configuration manuelle ni sélection de région n’est requise au-delà des droits nécessaires.Le masquage peut être contrôlé lorsqu’il est lié à un droit payant.

Si la région la plus proche est indisponible ou surchargée, le trafic revient automatiquement à l’emplacement Azure OpenAI aux États-Unis.La solution de repli de n’importe quelle région Azure OpenAI est toujours la région Azure OpenAI aux États-Unis, jamais OpenAI directement.Pour plus d’informations, consultez [Routage des requêtes GML géolocalisées sur la plateforme d’IA générative Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm).

Le paramètre de repli ne peut pas être désactivé.Seuls les clients Tableau+ ont accès au fichier du journal d’audit pour savoir quand une solution de repli est utilisée. Ils peuvent également obtenir les données des événements de repli à partir des fichiers de journaux d’audit.

### Ajouté le 14 août 2025

#### Découvrir comment les métriques connexes sont similaires ou différentes avec la connaissance Métriques corrélées

Métriques corrélées est un nouveau type de connaissance qui peut répondre à des questions telles que : « Quelle est la relation entre la satisfaction du clientèle et le temps d’attente? »Tableau Pulse peut désormais montrer comment une métrique est similaire ou différente d’une autre métrique qui a été identifiée comme candidate à l’analyse.

![Graphique de métrique affichant la corrélation](/tableau/current/fr-ca/online/fr-ca/Img/pulse_insight_correlated_metric.png)

Lorsque vous modifiez une définition de métrique, vous pouvez choisir jusqu’à cinq candidats pour que Tableau Pulse les prenne en compte pour une corrélation avec la métrique.Ces candidats sont des définitions de métriques que vous considérez comme étant liées à la métrique et dont on prévoit qu’elles évolueront de manière similaire ou fortement différente.

![Options pour sélectionner des candidats à la corrélation](/tableau/current/fr-ca/online/fr-ca/Img/pulse_insight_correlated_metric_candidates.png)

Pour plus d'informations sur la configuration des métriques corrélées, consultez [Configurer les aperçus](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#configure-insights).

#### Découvrir les connaissances et alertes Tableau Pulse dans l’application Tableau pour Microsoft Teams

D’autres fonctionnalités de Tableau Pulse sont désormais disponibles dans l’application Tableau.

- Résumé des connaissances : consultez le résumé des connaissances sur la page d’accueil de Tableau Pulse pour obtenir une vue d’ensemble des changements importants dans vos données.
- Alertes : consultez les alertes en cas de changements défavorables des métriques que vous suivez.
- Connaissances sur les métriques dans la langue de votre choix : les connaissances affichées pour les métriques individuelles reflètent automatiquement la langue définie pour Microsoft Teams.Notez que le résumé des connaissances utilise la langue définie pour l’application Tableau, qui est un paramètre distinct du paramètre de langue de Microsoft Teams.

![Tableau Pulse dans l’application Microsoft Teams](/tableau/current/fr-ca/online/fr-ca/Img/pulse_teams_app.png)

Pour plus d’informations sur l’application Tableau pour Microsoft Teams, consultez [Guide d’installation : Application Tableau pour Microsoft Teams](https://github.com/tableau/tableau-app-msft-teams).

### Ajouté le 7 août 2025

#### Afficher les objectifs ou les seuils sur le graphique de ventilation des métriques

Dans l’onglet Ventilation d’une métrique, vous pouvez modifier les détails du graphique pour afficher les données d’objectif ou de seuil.Cette option n’apparaît que si un objectif ou un seuil de la source de données est défini pour la définition d’une métrique.Vous pouvez désactiver cette option en ajustant la connaissance Ventilation de l’objectif et du seuil dans les paramètres de connaissance d’une définition de métrique.Pour plus d’informations sur l’ajustement des connaissances, consultez [Configurer les aperçus](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#configure-insights).Pour plus d’informations sur les détails des métriques, consultez [Explorer les métriques en détail, ajuster la plage temporelle ou appliquer des filtres](https://help.tableau.com/current/online/fr-ca/pulse_explore_metrics.htm#explore-detail).

![Options des détails du graphique](/tableau/current/fr-ca/online/fr-ca/Img/pulse_chart_detail.png)

#### Recevoir des alertes Slack hors cycle

Si vous n’êtes pas programmé pour recevoir une synthèse Slack un jour où Tableau Pulse identifie une alerte, vous recevez maintenant un message Slack contenant cette alerte.Tableau Pulse vérifie quotidiennement les métriques que vous suivez pour détecter si elles ont franchi une plage de seuil défavorable ou si une nouvelle tendance défavorable se dégage des données.Les jours où vous recevez une synthèse Slack, l’alerte apparaît en haut de la synthèse plutôt que sous forme de message distinct.Pour plus d’informations sur les alertes, consultez [Recevoir des alertes Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_alerts.htm).

![Alerte Tableau Pulse dans Slack](/tableau/current/fr-ca/online/fr-ca/Img/pulse_slack_alert.png)

### Ajouté le 24 juillet 2025

#### Recevoir des alertes de seuil

Lorsqu’une métrique que vous suivez franchit une plage de seuil défavorable, vous recevez une notification par courriel, sur Slack et sur Tableau Mobile, et une alerte s’affiche sur le site Tableau Pulse.Pour plus d’informations, consultez [Recevoir des alertes Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_alerts.htm).

![Alerte de franchissement de seuil](/tableau/current/fr-ca/online/fr-ca/Img/pulse_threshold_crossed_alert.png)

#### Définir une plage de seuil défavorable

Définissez si une métrique doit demeurer au-dessus ou en dessous d’un seuil.Vous pouvez définir une plage défavorable pour les seuils de source de données et les seuils manuels.Lorsque la valeur agrégée d’une métrique franchit la plage défavorable, Tableau Pulse génère une alerte de seuil.Pour plus d’informations, consultez [Configure les objectifs et les seuils de la source de données](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#ds-goal) et [Créer un objectif ou un seuil manuel](https://help.tableau.com/current/online/fr-ca/pulse_goals.htm#create-goal).

![Paramètre de plage de seuil défavorable](/tableau/current/fr-ca/online/fr-ca/Img/pulse_threshold_unfavorable_range.png)

#### Rechercher et trier des définitions de métriques

Dans l’onglet Parcourir les métriques, sélectionnez l’icône de recherche pour effectuer une recherche dans la liste des définitions de métriques.Sélectionnez les en-têtes de colonnes Certifié, Définition de la métrique ou Métriques pour trier selon ces colonnes.

![Rechercher des définitions de métriques](/tableau/current/fr-ca/online/fr-ca/Img/pulse_search_definitions.png)

### Ajouté le 10 juillet 2025

#### Découvrir des connaissances sur plusieurs métriques grâce à l’analyse croisée des métriques

La fonctionnalité Q et R enrichies (Découverte) prend désormais en charge l’analyse croisée des métriques, vous permettant de comparer côte à côte différentes métriques et de faire émerger des tendances significatives.Elle peut mettre en surbrillance les contributeurs partagés, détecter quand les tendances se déplacent ensemble ou dans des directions opposées, identifier les valeurs aberrantes sur plusieurs métriques, et repérer les métriques conjointement hors des plages attendues, le tout dans une réponse unique en langage naturel.Pour plus d’informations, consultez [Poser des questions et découvrir des connaissances dans Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_ask_discover_qa.htm).

### Ajouté le 5 juin 2025

#### Activer les courriels d’alerte hors cycle

Désormais, Tableau Pulse envoie un courriel s’il détecte des alertes en dehors des jours programmés de réception des synthèses.Auparavant, les alertes étaient envoyées uniquement dans les synthèses.Si vous recevez des synthèses toutes les semaines ou tous les mois, vous n’aurez aucune notification par courriel pour les alertes détectées en dehors des jours de synthèse.Pour plus d’informations sur les alertes, consultez [Recevoir des alertes Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_alerts.htm).

![Courriel d’alertes Tableau Pulse](/tableau/current/fr-ca/online/fr-ca/Img/pulse_alert_email.png)

### Ajouté le 22 mai 2025

#### Définir des seuils pour les métriques

Mesurez les performances d’une métrique par rapport à une valeur seuil en définissant une source de données ou un seuil manuel.Les seuils de la source de données sont des valeurs dynamiques configurées dans la définition d’une métrique.Les seuils manuels sont une valeur statique simple que vous configurez dans une métrique individuelle.La valeur seuil est visible par tous les utilisateurs de la métrique.Pour plus d’informations, consultez [Configure les objectifs et les seuils de la source de données](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#ds-goal) et [Définir des objectifs et des seuils manuels avec Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_goals.htm).

![Seuil défini pour une métrique](/tableau/current/fr-ca/online/fr-ca/Img/pulse_threshold.png)

### Ajouté le 7 mai 2025

#### Définir un calendrier personnalisé

Si le calendrier grégorien standard ne convient pas aux données de votre organisation, définissez un calendrier personnalisé.Vous avez maintenant la possibilité de configurer des calendriers comme un calendrier de vente au détail 4-5-4.Tableau Pulse agrège les données des métriques pour différentes plages de temps et périodes de comparaison en fonction du calendrier personnalisé.Pour plus d’informations, voir [Définir un calendrier personnalisé](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#custom-calendar).

![Paramètres du calendrier personnalisé](/tableau/current/fr-ca/online/fr-ca/Img/pulse_custom_calendar.png)

#### Poser des questions par membres de dimension dans la fonctionnalité Q et R enrichies (Découverte)

Libérez la curiosité de vos utilisateurs, en explorant plusieurs zones géographiques, segments ou périodes, grâce au langage naturel de la fonctionnalité Q et R enrichies (Découverte).« Découverte » permet désormais de poser des questions pour filtrer des métriques par valeurs de dimensions (zone géographique, produit, segment) ou pour comparer des membres de dimension (Ouest contre Est) pour identifier des tendances significatives.

Par exemple, vous pourriez demander « Afficher les ventes pour la Californie » ou « Comparer l’APAC et l’EMEA », et l’outil élargira automatiquement votre exploration à l’ensemble des métriques compatibles.Pour plus d’informations, consultez [Poser des questions et découvrir des connaissances dans Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_ask_discover_qa.htm#top).

![Page Découverte avec une question sur les membres de dimension pour délimiter le contexte](/tableau/current/fr-ca/online/fr-ca/Img/pulse_discover_dimension_question.png)

#### Poser des questions et obtenir des réponses dans la langue de votre choix grâce à la fonctionnalité Q et R enrichies (Découverte)

La fonctionnalité Q et R enrichies (Découverte) offre désormais un support multilingue pour les questions et réponses, compatible avec les langues disponibles dans Tableau Cloud.Les questions suggérées, les questions de suivi et les résumés des connaissances s’adaptent à la langue définie dans les paramètres du site.« Découverte » détecte la langue utilisée pour vos questions et renvoie des réponses générées par le GML dans cette même langue, indépendamment de la langue du site ou des données.Pour plus de clarté et de cohérence, les noms de métriques et les filtres s’affichent toujours dans la langue dans laquelle ils ont été créés.Pour plus d’informations, consultez [Support multilingue pour les questions et réponses dans Tableau Agent dans Pulse](https://help.tableau.com/current/online/fr-ca/pulse_ask_discover_qa.htm#Multilin).

![Page Q et R enrichies (Découverte) avec un résumé des connaissances et une question en espagnol](/tableau/current/fr-ca/online/fr-ca/Img/pulse_discover_multilingual.png)

### Ajouté le 24 avril 2025

#### Certifier les définitions de métriques

Certifiez des définitions de métrique pour indiquer aux autres utilisateurs qu’elles sont fiables et recommandées.Un badge certifié apparaît sur les métriques qui sont basées sur des définitions certifiées.Ce badge permet aux utilisateurs se fier à ces métriques pour prendre des décisions métier en toute confiance.

La certification d’une définition de métrique s’effectue à la nouvelle étape de gouvernance, lors de la modification ou de la création des définitions.Les paramètres d’autorisation existants pour les définitions de métriques ont également été déplacés à l’étape Gouvernance.Pour plus d’informations, consultez [Configurer la gouvernance](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#configure-governance).

![Commutateur pour les définitions certifiées](/tableau/current/fr-ca/online/fr-ca/Img/pulse_certified_definition.png)

### Ajouté le 10 avril 2025

#### Personnaliser les métriques dans votre résumé des connaissances

Lorsque vous suivez une métrique, les changements importants concernant cette métrique peuvent apparaître dans le résumé des connaissance dans le haut de votre page d’accueil Tableau Pulse et dans vos synthèses Slack et par courriel.Vous pouvez désormais personnaliser davantage ces résumés en désactivant les métriques.Lorsque vous désactivez une métrique, les connaissances concernant cette métrique sont retirées de votre résumé sans annuler le suivi de la métrique.Pour plus d’informations, consultez [Personnaliser votre page d’accueil et vos synthèses](https://help.tableau.com/current/online/fr-ca/pulse_explore_metrics.htm#Grouping).

### Ajouté le 27 mars 2025

#### Définir une date de comparaison personnalisée pour les métriques

Pour les métriques filtrées selon la date d’aujourd’hui ou d’hier, une comparaison personnalisée permet de remplacer la comparaison avec la date du jour précédent ou du même jour il y a un an.Cette option de comparaison vous permet de comparer les données des événements qui ne tombent pas à la même date chaque année.Pour plus d’informations, voir [Définir une comparaison quotidienne personnalisée](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#custom-daily).

![Paramètres personnalisés de comparaison quotidienne et de date de référence](/tableau/current/fr-ca/online/fr-ca/Img/pulse_custom_comparison.png)

#### Choisissez le nombre de décimales pour les valeurs des métriques

Si vos données doivent être mises en forme avec un nombre constant de décimales, vous pouvez en définir le nombre précis, de 0 à 5.Par défaut, Tableau Pulse détermine automatiquement le nombre de décimales à afficher, les valeurs plus grandes affichant un moins grand nombre de décimales.Pour plus d’informations, consultez [Définir les options des métriques](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#options).

![Choix du nombre de décimales, de 0 à 5](/tableau/current/fr-ca/online/fr-ca/Img/pulse_decimal_places.png)

Ajouté le 13 mars 2025

#### Découvrir davantage de connaissances grâce à la fonctionnalité Q et R enrichies (Tableau+)

La fonctionnalité Q et R enrichies (Découverte) facilite l’exploration des connaissances parmi des groupes de métriques clés pour l’entreprise, puis leur approfondissement sur la page Découverte.Lorsque les métriques de Tableau Pulse sont regroupées par source de données, définition ou plage de temps, Découverte utilise des algorithmes statistiques pour examiner les métriques regroupées et faire ressortir des connaissances pertinentes, intéressantes et dignes d’être investiguées.

![La page Découverte dans Tableau Pulse, avec un résumé des connaissances, les sources des métriques et une nouvelle question saisie par un utilisateur](/tableau/current/fr-ca/online/fr-ca/Img/pulse_discover_intro.png)

L’utilisation de la fonctionnalité Q et R enrichies fournit des connaissances clés intuitives, des visualisations pertinentes, des références sources et des questions de suivi suggérées pour vous aider à approfondir.La fonctionnalité étant alimentée par l’IA dans Tableau, vous pouvez poser les questions dans vos propres mots pour obtenir des réponses pertinentes et en langage naturel sur vos données.

La fonctionnalité Q et R enrichies (Découverte) est disponible en tant que fonctionnalité haut de gamme de Tableau+ dans Tableau Pulse sur le Web et sur mobile.La fonctionnalité Q et R enrichies (Découverte) doit être activée dans les paramètres du site Tableau Cloud et nécessite une connexion à une organisation Salesforce sur laquelle l’IA générative Einstein est configurée pour l’organisation Salesforce sélectionnée.Pour plus d’informations, consultez [Poser des questions et découvrir des connaissances dans Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_ask_discover_qa.htm) et [Activer Tableau Agent dans Pulse](https://help.tableau.com/current/online/fr-ca/pulse_set_up.htm#tableau-enhancedQA-discover).

#### Meilleures correspondances sémantiques dans n’importe quelle langue avec « Demander Q et R »

L’activation de ce paramètre améliore la correspondance sémantique pour n’importe quelle langue lorsque vous utilisez la fonctionnalité Demander Q et R.Lorsque ce paramètre est activé, les questions et le texte des connaissances sont envoyés à OpenAI dans le cadre de la correspondance sémantique.Tous les appels à OpenAI passent par la [Couche de confiance Einstein](https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_layer.htm&type=5).Pour plus d’informations, consultez [Activer de meilleures correspondances sémantiques pour Demander Q et R dans Tableau](https://help.tableau.com/current/online/fr-ca/pulse_set_up.htm#tableau-better-semantic-match-ask)

#### Recevoir des alertes pour les nouvelles tendances défavorables

Si Tableau Pulse détecte une nouvelle tendance défavorable dans les données d’une métrique que vous suivez, vous recevrez une alerte concernant cette tendance dans vos courriels et vos synthèses Slack.Si vous utilisez Tableau Mobile, vous recevrez également une notification sur votre appareil mobile.Pour plus d’informations, consultez [Recevoir des alertes Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_alerts.htm).

![Alerte Tableau Mobile Pulse de nouvelle tendance défavorable](/tableau/current/fr-ca/online/fr-ca/Img/pulse_mobile_alert.png)

#### Contrôler qui peut créer des définitions de métriques à partir d’une source de données

Les sources de données disposent d’une nouvelle capacité d’autorisation « Créer des définitions de métriques ».Grâce à cette fonctionnalité, vous pouvez désormais contrôler séparément qui peut créer des définitions de métriques à partir d’une source de données et qui peut afficher les métriques qui utilisent cette source de données.Pour plus d’informations, consultez [Autorisations pour créer des définitions de métriques](https://help.tableau.com/current/online/fr-ca/pulse_set_up.htm#permissions-create-definition).

![Autorisation de source de données pour créer des définitions de métriques](/tableau/current/fr-ca/online/fr-ca/Img/pulse_data_source_permission.png)

#### Ajuster le moment où Tableau Pulse commence à générer des synthèses

Les administrateurs de site Tableau peuvent définir l’heure à laquelle Tableau Pulse commence à générer des courriels et des synthèses Slack.De cette façon, si vos données sont actualisées à un moment précis, les synthèses reflèteront les valeurs les plus récentes des données.Pour plus d’informations, consultez [Configurer les synthèses](https://help.tableau.com/current/online/fr-ca/pulse_set_up.htm#digest-time).

![Paramètre du site pour l’heure de début de la synthèse](/tableau/current/fr-ca/online/fr-ca/Img/pulse_digest_site_setting.png)

#### Définir le type d’agrégation pour les objectifs de la source de données

Vous pouvez désormais choisir la manière dont Tableau Pulse agrège les données pour un objectif de source de données.Les mesures peuvent être agrégées sous forme de somme, de moyenne, de médiane, de maximum ou de minimum, et les dimensions peuvent être agrégées sous forme de nombre ou de nombre de valeurs distinctes, afin de produire une mesure.Auparavant, tous les objectifs des sources de données étaient agrégés sous forme de somme.De plus, vous pouvez désormais définir des objectifs de source de données pour les définitions de métriques utilisant n’importe quelle agrégation.Auparavant, vous pouviez créer des objectifs de source de données uniquement pour les définitions de métriques pour lesquelles la mesure était agrégée sous forme de somme ou de nombre.Pour plus d’informations, consultez [Configure les objectifs et les seuils de la source de données](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#ds-goal).

![Sélecteur d’agrégation pour les objectifs des sources de données](/tableau/current/fr-ca/online/fr-ca/Img/pulse_ds_goal_aggregation.png)

#### Créer un objectif de source de données avancé

L’éditeur avancé vous permet de créer des objectifs de source de données à l’aide de l’environnement familier de création de visualisations de Tableau.Vous pouvez utiliser l’éditeur avancé pour créer des objectifs basés sur des champs calculés.Pour plus d’informations, consultez [Configure les objectifs et les seuils de la source de données](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#ds-goal).

![Option d’objectif avancé de l’objectif de la source de données](/tableau/current/fr-ca/online/fr-ca/Img/pulse_ds_goal_advanced.png)

Ajouté en janvier 2025

#### Objectifs de la source de données Tableau Pulse

Lors de la création ou de la modification d’une définition de métrique, vous pouvez définir un objectif qui utilise un champ de votre source de données pour spécifier des valeurs d’objectif.Cet objectif apparaît sur les métriques en fonction de la définition et la somme est calculée en fonction de la plage de temps d’une métrique.Pour plus d’informations, consultez [Configure les objectifs et les seuils de la source de données](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#ds-goal) et [Source de données requises pour les définitions des métriques](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#ds-requirement-goals).

#### Tableau Pulse est disponible en 14 langues

Tableau Pulse reflète désormais la langue et les paramètres régionaux définis par l’utilisateur sur Tableau Cloud et la langue définie pour l’appareil sur Tableau Mobile.Tableau prend en charge les langues suivantes : anglais (États-Unis), anglais (Royaume-Uni), français (France), français (Canada), allemand, italien, espagnol, portugais brésilien, suédois, japonais, coréen, chinois traditionnel, chinois simplifié et thaï.Pour plus d’informations, consultez [Spécifications techniques pour Tableau Cloud](https://www.tableau.com/fr-ca/products/techspecs).

#### Tableau Pulse renvoie vers du contenu associé

Lors de la création ou de la modification d’une définition de métrique, vous pouvez ajouter des liens vers du contenu associé.Ces liens apparaissent sur la page Exploration des connaissances de chaque métrique.Envisagez d’inclure des liens vers des tableaux de bord, des canaux Slack ou des flux de travail associés pour aider les autres à suivre les données.Pour plus d’informations, consultez [Configurer la définition de base](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#create).

#### Nouveau style de bordure pour l’objet du tableau de bord Tableau Pulse

Lors de l’intégration d’une métrique dans un tableau de bord, vous pouvez sélectionner l’option de style Tableau Pulse afin que l’objet du tableau de bord ressemble aux fiches des métriques à coins arrondis de Tableau Pulse.Sans cette option de style, les métriques d’un tableau de bord ressemblent à d’autres objets de tableau de bord sans bordure.Pour plus d’informations, consultez [Ajouter des métriques aux tableaux de bord et créer des métriques à partir de tableaux de bord](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#dashboard-object).

Ajouté en décembre 2024

#### Désactiver la connaissance Valeurs inattendues dans Tableau Pulse

Dans les paramètres de définition des métriques (onglet Connaissances), vous pouvez désactiver la connaissance des Valeurs inattendues pour masquer la description textuelle et la plage attendue (bande ombrée bleue dans le graphique).Pour plus d’informations, consultez [Types d’aperçus dans Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_insights_platform_insight_types.htm#InsightTypesList).

Ajouté en novembre 2024

#### Paramètre de classement des connaissances personnalisées de Tableau Pulse

Les administrateurs peuvent activer ou désactiver le classement personnalisé des connaissances Tableau Pulse dans les paramètres du site, indépendamment du paramètre de déploiement de Tableau Pulse.Pour plus d’informations, consultez [Désactiver le classement personnalisé des aperçus](https://help.tableau.com/current/online/fr-ca/pulse_set_up.htm#PersonalizedInsightRankingSet).

Ajouté en septembre 2024

#### Paramètre de devise Tableau Pulse

Lorsque vous réglez votre définition pour qu’elle utilise le format numérique des devises, vous pouvez désormais choisir la devise à utiliser, et Tableau Pulse affichera le symbole et le format numérique de cette devise.

### Ajouté en août 2024

#### Objet de tableau de bord Tableau Pulse

Vous pouvez désormais ajouter un objet Métrique Pulse à vos tableaux de bord.Lorsque vous ajoutez cet objet, vous pouvez choisir parmi les métriques connectées aux mêmes sources de données publiées que celles utilisées par le classeur.Pour plus d’informations, consultez [Ajouter des métriques aux tableaux de bord et créer des métriques à partir de tableaux de bord](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#dashboard-object).

#### Regroupement et tri dans Tableau Pulse

Personnalisez votre page d’accueil et vos synthèses Tableau Pulse en regroupant et en triant les métriques.Vous pouvez désormais trier les métriques en fonction de la date à laquelle vous les avez suivies, ou regrouper les métriques qui partagent une même définition de métrique ou une même source de données.Pour plus d’informations, consultez [Personnaliser votre page d’accueil et vos synthèses](https://help.tableau.com/current/online/fr-ca/pulse_explore_metrics.htm#Grouping).

#### Objectifs de Tableau Pulse

Créez un objectif dans Tableau Pulse pour suivre la progression d’une métrique vers l’atteinte de cet objectif.Une fois un objectif créé, votre progression vers l’atteinte de cet objectif s’affiche dans vos synthèses Tableau Pulse et sur votre page d’accueil Tableau Pulse.Pour plus d’informations, consultez [Définir des objectifs et des seuils manuels avec Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_goals.htm).

#### Tableau Pulse a amélioré l’expérience Demander pour explorer les connaissances

Posez plus de questions au sujet d’une métrique pour obtenir des suggestions sur des connaissances basées sur la même définition de métrique.Vous pouvez désormais saisir des questions qui ajustent la granularité temporelle et appliquent des filtres dimensionnels à la vue métrique actuelle.Par exemple, « Ventes en Californie la semaine dernière », « Zoom sur la technologie » ou « Et hier? »Pour plus d’informations, consultez [Comment Tableau Pulse aborde la NLP avec Q et R pour outiller chacun](https://www.tableau.com/fr-ca/blog/how-tableau-pulse-approaches-nlp-with-qa).

#### Application Tableau Pulse pour Salesforce

L’application Pulse pour Salesforce connecte votre organisation Salesforce à Tableau, crée des métriques basées sur vos données Salesforce et affiche ces métriques dans Salesforce.Pour plus d’informations, consultez [Configurer l’application Pulse pour Salesforce](https://help.tableau.com/current/online/fr-ca/pulse_salesforce.htm).

Ajouté en juillet 2024

#### Granularité temporelle minimale dans Tableau Pulse

Vous pouvez désormais définir une granularité temporelle minimale pour une définition de métrique, ce qui limite les plages de temps que les utilisateurs peuvent sélectionner lors du filtrage pour créer des métriques.Cela empêche les utilisateurs de sélectionner des plages de temps qui entraîneraient un graphique vide car les données n’existent pas pour cette granularité.Pour plus d’informations, consultez [Définir la valeur de la métrique](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#Define).

#### Début de la semaine Tableau Pulse en fonction de la source de données

Si la source de données à laquelle une métrique se connecte a un début de semaine différent de celui qui est défini par défaut (dimanche), la métrique reflète ce jour de début.Ce jour apparaît comme le premier jour de la semaine dans les graphiques et les connaissances de la métrique lorsque des valeurs hebdomadaires sont concernées.

#### Restriction de modification de la définition des métriques de Tableau Pulse

Vous pouvez restreindre les personnes autorisées à modifier ou à supprimer une définition de métrique afin que seuls des utilisateurs et des groupes spécifiques y aient accès.Pour plus d’informations, consultez [Limiter la modification des définitions et des objectifs et seuils manuels](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#edit-permissions).

#### Type de connaissance des valeurs aberrantes au niveau des enregistrements Tableau Pulse

Un nouveau type de connaissance, les valeurs aberrantes au niveau des enregistrements, est désormais disponible pour vous aider à repérer facilement dans vos données les valeurs aberrantes qui ont un impact sur les valeurs des métriques.Ce type de connaissance présente les valeurs très élevées ou très faibles d’une métrique, dans le contexte des valeurs au niveau des lignes de la métrique au cours d’une période.Pour plus d’informations, consultez [Types d’aperçus dans Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_insights_platform_insight_types.htm#InsightTypesList).

#### Paramètre de connaissance des valeurs aberrantes de Tableau Pulse

Activez ou désactivez le type de connaissance des valeurs aberrantes au niveau de l’enregistrement pour contrôler si Tableau Pulse recherche des valeurs extrêmement élevées ou extrêmement faibles dans vos données.Pour plus d’informations, consultez [Configurer les aperçus](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#configure-insights).

Ajouté en juin 2024

#### Décalages de date dans Tableau Pulse

Vous pouvez désormais ajouter un décalage de date à votre définition de métrique afin de modifier le point final de la série temporelle de « Aujourd’hui » à un nombre de jours définis précédemment.Pour plus d’informations, consultez [Définir la valeur de la métrique](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#Define).

#### Améliorations apportées aux filtres de métriques ajustables Tableau Pulse

Les options de filtres de métriques que vous pouvez sélectionner affichent désormais uniquement les valeurs pertinentes lorsque des filtres de définition ont été appliqués à une définition de métrique.Par conséquent, si une définition de métrique comporte un filtre de définition configuré pour limiter les données à une certaine région, par exemple, seules les villes de cette région apparaîtront comme options pour les filtres de métriques ajustables.

#### Classement des aperçus personnalisés Tableau Pulse

Améliorez votre expérience des aperçus en indiquant à Tableau Pulse les aperçus qui vous intéressent le plus.Vos avis avec le pouce vers le haut et le pouce vers le bas sur les aperçus influencent les aperçus que vous verrez en premier.

#### Graphiques Tableau Pulse dans Slack

Lorsque vous consultez votre condensé Tableau Pulse dans Slack, vous verrez désormais un graphique sparkline qui présente les données de cette période.

Ajouté en mars 2024

#### Tableau Pulse a amélioré les recommandations de métriques pour les tableaux de bord

Lorsque vous explorez les métriques recommandées pour les tableaux de bord, Tableau affiche désormais des recommandations plus pertinentes et informatives.De plus, les champs calculés de la source de données apparaissent désormais dans les recommandations.

#### Champs pré-agrégés Tableau Pulse dans les définitions de métriques

Lors de la création d’une définition, vous pouvez désormais sélectionner un champ pré-agrégé dans la source de données et l’utiliser comme mesure.

#### Affichage des filtres Tableau Pulse appliqués pour les métriques

Lorsque vous consultez la page d’exploration des aperçus pour une métrique, les filtres spécifiques appliqués à cette métrique sont désormais répertoriés au-dessus du graphique.

#### Amélioration des options de navigation de Tableau Pulse

Le sparkle Tableau Pulse (coin supérieur gauche de la page d’exploration des aperçus) comprend désormais des options déroulantes pour accéder à la page d’accueil de Tableau Cloud et aux métriques suivies.

#### Questions ad hoc pour les aperçus dans Tableau Pulse

Dans l’expérience guidée des aperçus, cliquez sur le bouton Demander et entrez vos propres questions relatives aux aperçus identifiés pour une métrique.Recevez des suggestions sémantiquement adaptées pour en tirer plus d’aperçus.Pour plus d’informations, consultez [Comment Tableau Pulse aborde la NLP avec Q et R pour outiller chacun](https://www.tableau.com/fr-ca/blog/how-tableau-pulse-approaches-nlp-with-qa).

Ajouté en février 2024

#### Suivre des métriques Tableau Pulse

Ajustez les valeurs des filtres et suivez différentes métriques basées sur une seule et même définition.Lorsque vous suivez une métrique, la période temporelle et les filtres sélectionnés sont conservés sur votre page d’accueil Tableau Pulse et vos condensés.Pour plus d’informations, consultez [Suivre les métriques](https://help.tableau.com/current/online/fr-ca/pulse_explore_metrics.htm#follow).

#### Aperçus guidés Tableau Pulse

Tableau Pulse permet d’explorer vos données en générant des questions pour chaque découverte qu’il détecte pour une métrique.Lorsque vous cliquez sur les propositions de questions sur vos données, les réponses sont données dans des graphiques faciles à lire, avec des découvertes sur les données sous-jacentes.Pour plus d’informations, consultez [Explorer les métriques en détail, ajuster la plage temporelle ou appliquer des filtres](https://help.tableau.com/current/online/fr-ca/pulse_explore_metrics.htm#explore-detail).

#### Plateforme des aperçus Tableau Pulse

La plateforme des aperçus détecte automatiquement les facteurs, les tendances, les contributeurs et les valeurs aberrantes des métriques.Il signale et décrit de manière proactive les aperçus importants à l’aide d’un langage naturel et d’explications visuelles.Pour plus d’informations, consultez [La plateforme d’aperçus et les types d’aperçus dans Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_insights_platform_insight_types.htm).

#### Résumés des connaissances Tableau Pulse

Tableau Pulse examine les métriques que vous suivez et utilise l’IA dans Tableau pour résumer les connaissances les plus importantes.Les résumés des aperçus utilisent un grand modèle de langage (GML) pour fournir un aperçu personnalisé dans un langage simple.L’IA dans Tableau repose sur la Couche de confiance Einstein, ce qui signifie qu’il permet des expériences utilisant l’IA fiables, éthiques et ouvertes, sans compromettre la sécurité et la confidentialité des données.Pour plus d’informations, consultez [Les résumés des aperçus mettent en évidence les métriques d’intérêt](https://help.tableau.com/current/online/fr-ca/pulse_insights_platform_insight_types.htm#insight-summaries).

#### Couche de métriques Tableau Pulse

La couche de métriques fournit une seule et unique source fiable pour vos données.Créez des définitions de métriques pour spécifier les métadonnées principales auxquelles se rapportent les métriques, puis ajustez les filtres et les options temporelles pour créer des métriques pour différents groupes de suiveurs.Pour plus d’information, consultez [Créer des métriques avec Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm).

#### Métriques recommandées par Tableau Pulse pour les tableaux de bord

Prenez une longueur d’avance dans la création de métriques en sélectionnant les métriques recommandées affichées pour les tableaux de bord Tableau.Pour plus d’informations, consultez [Ajouter des métriques aux tableaux de bord et créer des métriques à partir de tableaux de bord](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#recommended-metrics).

#### Paramètre de déploiement Tableau Pulse

Choisissez de déployer Tableau Pulse pour un seul groupe d’utilisateurs ou pour tous les utilisateurs de votre site Tableau.Pour plus d’informations, consultez [Déployer Tableau Pulse pour votre site](https://help.tableau.com/current/online/fr-ca/pulse_set_up.htm#site-setting).

#### Paramètre des résumés de connaissances Tableau Pulse

Les résumés des aperçus peuvent être activés ou désactivés indépendamment du paramètre de site utilisé pour déployer Tableau Pulse.Pour plus d’informations, consultez [IA dans Tableau pour Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_set_up.htm#tableau-ai).

#### Prise en charge du calendrier fiscal Tableau Pulse

Tableau Pulse reflète désormais les calendriers fiscaux pour lesquels une source de données ou des champs spécifiques d’une source de données ont été définis.Pour plus d’informations, consultez [Comment les calendriers fiscaux fonctionnent avec les métriques](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#fiscal).

#### Tableau Pulse Admin Insights

Les métadonnées Tableau Pulse ont été ajoutées aux sources de données Contenu du site, Utilisateurs et Abonnements pour Admin Insights.Les administrateurs peuvent utiliser ces sources de données pour découvrir les définitions et les métriques d’un site.Pour plus d’informations, consultez [Utiliser Admin Insights pour créer des vues personnalisées](https://help.tableau.com/current/online/fr-ca/adminview_insights.htm).

#### Comparaison temporelle principale Tableau Pulse

Vous pouvez désormais définir une comparaison temporelle principale dans le cadre d’une définition de métrique. Toutes les métriques basées sur cette définition utiliseront cette comparaison dans les condensés et les aperçus.Pour plus d’informations, consultez [Définir la valeur de la métrique](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#Define).