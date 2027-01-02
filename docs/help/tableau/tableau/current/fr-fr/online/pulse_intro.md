---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 858452bc4759114ea83e6f1ed25fb9da777a24a3cbb31ff6a82bb1ad4ad3e7fd
title: Notes de version de Tableau Pulse
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/pulse_intro.md
canonical_url: https://help.tableau.com/current/online/fr-fr/pulse_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 77912b5140a18ff1d25ee10fec0d753863c0d507c372d56fb1d2c6db8f46f003
description: Release notes for Tableau Pulse.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Notes de version de Tableau Pulse

Découvrez les nouveautés des dernières versions de Tableau Pulse. Pour des informations générales sur Tableau Pulse, consultez [À propos de Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_about.htm). Les notes de version de cette page sont spécifiques à Tableau Pulse. Pour les autres fonctionnalités de Tableau Cloud, consultez [Notes de version de Tableau Cloud](https://help.tableau.com/current/online/fr-fr/whatsnew_online.htm).

## Notes de version

### Ajouté le 23 octobre 2026

#### Interroger Tableau Agent dans Pulse sur n’importe quelle date de vos données (Tableau+ ou Essayer l’IA requis)

Que vous posiez une question sur une période remontant à trois jours ou trois années, Tableau Agent dans Pulse filtre les données pour y répondre sans avoir besoin d’un calendrier personnalisé ou d’une comparaison. Vous pouvez explorer toute date qui se trouve dans votre source de données et toute date de comparaison. Auparavant, vos questions ne pouvaient porter que sur la période en cours, des périodes complètes et les fenêtres glissantes disponibles en tant que filtres de métriques.

Tableau Agent dans Pulse utilise des insights pré-calculés pour répondre à vos questions sur ces dates. Vous avez donc l’assurance que ces insights sont ancrés dans la même analyse statistique qui sous-tend les autres insights de Tableau Pulse. Cependant, Tableau Agent dans Pulse ne crée de lien vers une source de métrique pour une insight que si une métrique peut être générée pour cette période, ce qui est possible si la période correspond aux filtres de période en cours, de période complète ou de fenêtre glissante disponibles.

Pour savoir comment accéder à Tableau Agent dans Pulse, consultez [Poser des questions avec Tableau Agent dans Pulse](https://help.tableau.com/current/online/fr-fr/pulse_ask_discover_qa.htm#quick-query).

![Tableau Agent dans Pulse comparant la part de marché d’août et de septembre à celle de juin et juillet](/tableau/current/fr-fr/online/fr-fr/Img/pulse_agent_specific_time_period.png)

### Ajouté le 8 octobre 2026

#### Ajout de liens vers les membres de dimension pour une métrique

Aidez les observateurs de métriques à obtenir plus d’informations ou à passer à l’action en ajoutant des liens vers les graphiques à barres de répartition et d’insights pour les métriques. Vous ajoutez des liens vers les dimensions affichées sur ces graphiques dans le cadre de l’étape Insights lorsque vous créez ou modifiez une définition de métrique. Les liens que vous définissez peuvent inclure des dimensions en tant que variables pour créer des liens dynamiques spécifiques à chaque membre de dimension. Par exemple, si vous avez des workflows spécifiques pour différents territoires de produits, vous pouvez insérer une variable afin de rediriger les utilisateurs qui consultent les métriques vers le workflow approprié pour chaque territoire. Pour plus d’informations, consultez [Ajouter des liens de dimension](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#dimension-links).

Lorsque vous survolez une barre d’un graphique, vous pouvez voir si ce membre de dimension comporte des liens associés. Cliquez sur la barre pour accéder aux liens. Si un membre de dimension n’a aucun lien, cliquer sur la barre vous redirige vers une statistique filtrée sur ce membre de dimension. Si un membre de dimension possède des liens, une option apparaît au-dessus des liens pour accéder à la métrique filtrée.

![Un lien vers les commentaires CSAT sur le membre Burger pour la dimension Catégorie de menu](/tableau/current/fr-fr/online/fr-fr/Img/pulse_insight_link.png)

#### Obtenir une vue d’ensemble de vos métriques dans Slack

Vous n’avez pas besoin de quitter Slack pour examiner les métriques et collaborer autour de celles-ci. Désormais, lorsque vous partagez un lien vers une métrique dans Slack, ce lien se déploie pour afficher la métrique complète, y compris les principaux insights et les éventuelles alertes. Cliquez sur la métrique pour afficher plus de détails et l’historique des conversations. Dans l’onglet Conversations, vous voyez tous les fils de discussion publics où le lien vers la métrique a été partagé, ce qui vous permet de rester informé et rend les discussions sur les données transparentes pour tous les membres de votre organisation. Pour plus d’informations, voir [Partager des métriques dans Slack](https://help.tableau.com/current/online/fr-fr/pulse_explore_metrics.htm#slack-share).

![La métrique Part de marché déployée dans Slack avec le volet Détails ouvert pour afficher les filtres, la valeur, la comparaison, le statut, les alertes et les insights](/tableau/current/fr-fr/online/fr-fr/Img/pulse_slack_unfurling.png)

### Ajouté le 26 août 2026

#### Recevoir des synthèses et des alertes de métriques dans Microsoft Teams

Tableau Pulse vous aide à surveiller vos données dans votre flux de travail. Vous pouvez désormais recevoir des mises à jour importantes sur vos métriques dans Microsoft Teams. Les synthèses et alertes Tableau Pulse apparaissent dans vos messages. Vous n’avez donc pas besoin d’ouvrir l’application pour voir les performances de vos métriques. Pour en savoir plus sur l’application Tableau pour Microsoft Teams, consultez [Accéder au contenu Tableau dans Microsoft 365](https://help.tableau.com/current/online/fr-fr/teams_explore.htm).

![Synthèse Tableau Pulse envoyée sous forme de message Microsoft Teams avec 3 métriques de vente](/tableau/current/fr-fr/online/fr-fr/Img/pulse_teams_digest.png)

Pour recevoir des synthèses et des alertes dans Microsoft Teams, vous devez utiliser l’application Tableau au moins une fois et suivre au moins une métrique. Ces synthèses sont envoyées selon les préférences que vous avez définies sur le site Web Tableau Pulse. Si vous souhaitez recevoir des synthèses à une fréquence différente, recevoir uniquement vos métriques favorites dans les synthèses ou désactiver les alertes pour des métriques spécifiques, sélectionnez Gérer la synthèse pour accéder au site Web de Tableau Pulse et mettre à jour vos préférences. Pour plus d’informations, consultez [Gérer votre synthèse Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_explore_metrics.htm#manage-digest) et [Désactiver les alertes pour une métrique](https://help.tableau.com/current/online/fr-fr/pulse_alerts.htm#turn-off).

#### Organiser les métriques avec des balises

Vous pouvez désormais ajouter jusqu’à 10 balises à une définition de métrique lorsque vous configurez la définition principale. Pour savoir comment procéder, consultez [Configurer la définition principale](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#create). Les balises que vous ajoutez apparaissent sur la définition et sur les métriques basées sur cette définition. Avec ces balises, vous pouvez trier les métriques et filtrer les définitions de métrique.

Pour trier vos métriques, dans l’onglet Abonnements de la page d’accueil de Tableau Pulse, sélectionnez le menu Trier par, puis sélectionnez Balises.

![Métriques sur la page d’accueil Tableau Pulse triées par la balise Représentants commerciaux](/tableau/current/fr-fr/online/fr-fr/Img/pulse_sort_tags.png)

Les balises apparaissent également sous forme de filtres dans l’onglet Parcourir les métriques de la page d’accueil de Tableau Pulse. Pour filtrer les définitions de métriques par balise, sélectionnez l’une des balises au-dessus de la liste des définitions.

![Une liste de définitions de métriques filtrée par la balise Représentants commerciaux](/tableau/current/fr-fr/online/fr-fr/Img/pulse_browse_tags.png)

#### Interroger Tableau Agent dans Pulse sur les membres de dimension supérieurs ou inférieurs (Tableau+ ou Essayer l’IA requis)

Vous souhaitez savoir quels produits se vendent le mieux ou quels comptes sont en difficulté ? Interrogez Tableau Agent dans Pulse sur les contributeurs, détracteurs ou facteurs les plus importants ou les plus faibles pour une dimension. S’il existe des objectifs ou des seuils qui peuvent être décomposés pour cette dimension, vous pouvez demander quelles sont les performances des membres de la dimension par rapport à l’objectif ou au seuil.

Par défaut, Tableau Agent dans Pulse affiche les 7 premiers ou derniers membres de dimension si vous ne spécifiez pas le nombre. Vous pouvez en savoir plus sur jusqu’à 50 membres de dimension en spécifiant le nombre dans votre question. Pour savoir comment accéder à Tableau Agent dans Pulse, consultez [Poser des questions avec Tableau Agent dans Pulse](https://help.tableau.com/current/online/fr-fr/pulse_ask_discover_qa.htm#quick-query).

![Graphique à barres montrant les 20 principaux représentants commerciaux par part de marché](/tableau/current/fr-fr/online/fr-fr/Img/pulse_discover_top_n.png)

#### Démarrer une conversation avec Tableau Agent dans Pulse à partir d’une synthèse par e-mail (Tableau+ ou Essayer l’IA requis)

Examinez les métriques de votre synthèse par e-mail en sélectionnant les questions qui s’affichent à côté des noms des groupes de métriques. Ces questions ouvrent Tableau Agent dans Pulse, où vous pouvez poursuivre la conversation et découvrir des insights supplémentaires sur ce groupe de métriques. Pour que ces questions apparaissent dans votre synthèse par e-mail, vos métriques doivent être triées par source de données ou définition de métrique.

![Une synthèse par e-mail avec la question « Qu’est-ce qui est à l’origine de ces changements ? » Demandez à Tableau Agent dans Pulse.](/tableau/current/fr-fr/online/fr-fr/Img/tableau_email_digest_hook.png)

### Ajouté le 2 juillet 2026

#### Voir vos métriques en mode Foncé

Tableau Pulse utilise désormais le thème que vous avez défini pour Tableau Cloud. Vous pouvez définir votre thème sur la page des paramètres de votre compte Tableau Cloud.

1. Pour définir votre thème, accédez à la page d’accueil de Tableau Cloud. Si vous affichez Tableau Pulse, pour revenir à Tableau Cloud, sélectionnez l’icône de flèche à côté du titre de Tableau Pulse dans l’en-tête.
2. Sélectionnez votre icône de profil en haut à droite de la page.
3. Sélectionnez Paramètres de Mon compte.
4. Sous Accessibilité, pour le thème, sélectionnez Foncé.
5. Sélectionnez Enregistrer les modifications.

![Page d’accueil de Tableau Pulse affichant les métriques en mode Foncé](/tableau/current/fr-fr/online/fr-fr/Img/pulse_dark_mode.png)

#### Obtenir des réponses améliorées avec Tableau Agent dans Pulse mis à niveau (Q&R avancé)

Tableau Agent dans Pulse (anciennement Q&R avancé ou Découverte) est désormais optimisé par GPT-5.2. Ce modèle de langage de grande taille mis à niveau permet à Tableau Agent dans Pulse de gérer des données plus complexes avec une plus grande précision lorsqu’il répond à vos questions. Pour plus d’informations sur Tableau Agent dans Pulse, consultez [Poser des questions et découvrir des insights dans Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_ask_discover_qa.htm).

Le modèle GPT-5.2 a été sélectionné car il est le plus adapté pour fournir des réponses fiables et dignes de confiance pour Tableau Agent dans Pulse. Notez que ce modèle n’analyse pas vos données. Au lieu de cela, il s’appuie sur des insights précalculés ancrés dans l’analyse statistique effectuée par Tableau pour répondre à des questions sur vos métriques.

#### Trouver qui a modifié une définition de métrique

La nouvelle étiquette « Dernière modification par » indique l’utilisateur qui a modifié une définition de métrique en dernier. Cette étiquette apparaît dans l’onglet Parcourir les métriques de la page d’accueil, sur la page qui répertorie les métriques basées sur une définition et dans les informations de métadonnées d’une métrique.

![Dernière modification de la colonne dans la liste des définitions de métriques](/tableau/current/fr-fr/online/fr-fr/Img/pulse_last_modified_browse.png)

![Dernière modification des listes dans les métadonnées des détails de la métrique](/tableau/current/fr-fr/online/fr-fr/Img/pulse_last_modified_details.png)

### Ajouté le 18 juin 2026

#### Essayer gratuitement Tableau Agent dans Pulse (Q&R avancé) sur votre site Tableau existant

Si vous êtes un administrateur de site Tableau, vous pouvez désormais activer une version d’évaluation de Tableau Agent dans Pulse (Q&R avancé) avec le paramètre de site Essayer l’IA. Essayer l’IA est le seul moyen de tester les capacités de l’IA sur un site Tableau existant. Pour démarrer la version d’évaluation, il suffit d’activer le paramètre sur Tableau Cloud, sans besoin de configurer une organisation Salesforce. La version d’évaluation dure 60 jours et vous pouvez limiter l’accès à Tableau Agent dans Pulse (Q&R avancé) à des groupes d’utilisateurs spécifiques ou le rendre accessible à tous les utilisateurs d’un site. Pour en savoir plus, consultez [Évaluation de Tableau Agent dans Pulse](https://help.tableau.com/current/online/fr-fr/tableau_gai_trial.htm).

#### Limiter l’accès à Tableau Agent dans Pulse (Q&R avancé)

En tant qu’administrateur de site Tableau, lorsque vous activez l’option Tableau Agent dans Pulse (Q&R avancé), vous pouvez en limiter l’accès à des groupes d’utilisateurs spécifiques. Ce paramètre permet à un sous-ensemble d’utilisateurs d’explorer facilement Tableau Agent dans Pulse avant de le rendre accessible à tous les utilisateurs d’un site. Pour savoir comment ajuster les paramètres du site, consultez [Activer Tableau Agent dans Pulse](https://help.tableau.com/current/online/fr-fr/pulse_set_up.htm#tableau-enhancedQA-discover).

**Remarque :** Q&R avancé (Découverte) a été renommé Tableau Agent dans Pulse. Les fonctionnalités restent identiques. Seul le nom a changé. Vous verrez le changement de nom dans les prochaines versions.

### Ajouté le 4 juin 2026

#### Créer des métriques ponctuelles pour suivre les instantanés de vos données

Le nouveau paramètre de temporalité sur une définition de métrique offre deux options : Au fil du temps et Le point temporel le plus récent. Ce paramètre de temporalité contrôle si une valeur de métrique est cumulée sur l’ensemble de la période ou un instantané des données à la date la plus récente. Pour en savoir plus sur la configuration de la définition de la métrique de base, consultez [Définir la valeur de la métrique](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#Define).

![Paramètre de temporalité dans la définition de la métrique de base](/tableau/current/fr-fr/online/fr-fr/Img/pulse_point_in_time_setting.png)

Lorsque vous définissez la temporalité sur « Le point temporel le plus récent », la valeur de métrique est l’agrégation des données à la date la plus récente de la période. Dans le cas où les points du graphique de métriques représentent plus d’un jour, la valeur de chaque point du graphique correspond à la date la plus récente de la période représentée par le point. Ce paramètre est utile pour les données pour lesquelles une valeur de métrique cumulée pour l’ensemble de la période ne fait pas sens, par exemple les données d’inventaire. Un badge « Le point temporel le plus récent » apparaît sur les métriques de ce type.

![Badge de point temporel sur la page des détails de la métrique](/tableau/current/fr-fr/online/fr-fr/Img/pulse_point_in_time_badge.png)

Le paramètre « Au fil du temps » est la temporalité par défaut. La valeur des métriques avec une temporalité au fil du temps est cumulée pour toute la période, et chaque point d’un graphique à métriques non cumulées est la valeur agrégée pour la période couverte par ce point. Avant l’introduction du paramètre de temporalité, toutes les métriques relevaient de la temporalité au fil du temps, sauf si vous utilisiez l’éditeur avancé pour calculer une métrique à un moment donné.

### Ajouté le 14 avril 2026

#### Surveiller les métriques Pulse sur votre écran d’accueil

Pour surveiller de plus près vos métriques Pulse préférées, ajoutez le widget Tableau à votre écran d’accueil. Pour que le widget affiche les métriques Pulse, vous devrez ajouter des métriques en tant que favoris et ajuster les paramètres de l’application afin que le widget puisse accéder à vos données. Pour savoir comment configurer les paramètres et sélectionner les métriques pour le widget, consultez [Configurer le widget Tableau pour afficher les métriques sur votre écran d’accueil](https://help.tableau.com/current/mobile/mobile-user/fr-fr/tableau_mobile_interact.htm#widget).

![Widget affichant des mesures pour le temps de conversation et d’attente](/tableau/current/fr-fr/online/fr-fr/Img/pulse_mobile_widget.png)

### Ajouté le 26 mars 2026

#### Filtrer les métriques Pulse dans les tableaux de bord

L’objet Pulse vous permet d’ajouter des métriques aux tableaux de bord en plus des visualisations. Vous pouvez désormais configurer l’objet Pulse afin qu’il réponde lorsque vous sélectionnez un filtre d’entrée sur le tableau de bord. Pour que l’objet Pulse réponde à un filtre, le filtre doit être une dimension provenant de la même source de données que celle à laquelle la définition de métrique se connecte. Cette dimension doit être un filtre de métrique ajustable sur la définition de métrique. Pour plus d’informations sur la configuration de l’objet Pulse et sur le fonctionnement des filtres avec l’objet Pulse, consultez [Ajouter des métriques à un tableau de bord](https://help.tableau.com/current/online/fr-fr/pulse_dashboard.htm#dashboard-object).

![Option de filtre d’objet du tableau de bord Pulse](/tableau/current/fr-fr/online/fr-fr/Img/pulse_dashboard_object_filters.png)

#### Voir les métriques Pulse dans l’abonnement au tableau de bord et exporter des images

Si vous recevez un abonnement à un tableau de bord contenant une image ou si vous exportez une image d’un tableau de bord, les métriques Pulse sont désormais incluses dans l’image du tableau de bord. Notez que les exportations PDF et PowerPoint des tableaux de bord ne prennent pas encore en charge les métriques Pulse. Pour plus d’informations sur l’abonnement à un tableau de bord, consultez [Créer un abonnement à une vue ou à un classeur](https://help.tableau.com/current/online/fr-fr/subscribe_user.htm).

![Métriques de ventes Pulse dans une image d’abonnement par e-mail](/tableau/current/fr-fr/online/fr-fr/Img/pulse_dashboard_subscription.png)

### Ajouté le 12 mars 2026

#### Obtenir une vue d’ensemble de vos métriques grâce à des synthèses simplifiées envoyées par e-mail

Les synthèses Tableau Pulse envoyées par e-mail présentent une nouvelle mise en page qui vous aide à suivre rapidement l’évolution de vos métriques. La conception compacte affiche à l’écran les informations clés sur un plus grand nombre de vos métriques. Pour être sûr de recevoir les synthèses par e-mail, consultez [Gérer votre synthèse Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_explore_metrics.htm#manage-digest).

![Une liste compacte de métriques dans une synthèse envoyée par e-mail](/tableau/current/fr-fr/online/fr-fr/Img/pulse_digest_redesign.png)

#### Comprendre les insights de Q&R avancé avec des visualisations en ligne (édition de licence Tableau+ requise)

Q&R avancé répond à votre question en fournissant un résumé d’insights avec des citations pour chaque source d’insight. Ce résumé d’insight est désormais illustré par une visualisation en ligne de la source d’insight la plus essentielle. Auparavant, vous deviez cliquer sur chaque citation pour voir la source de l’insight. S’il existe plusieurs sources d’insight, vous pouvez toujours cliquer sur les numéros de citation pour voir les autres sources d’insights et leurs visualisations. Pour plus d’informations sur l’utilisation de Q&R avancé, consultez [Explorer des groupes de métriques avec Tableau Agent dans Pulse](https://help.tableau.com/current/online/fr-fr/pulse_ask_discover_qa.htm#Explore).

![Un graphique à barres en ligne présentant un insight sur le chiffre d’affaires total](/tableau/current/fr-fr/online/fr-fr/Img/pulse_inline_viz.png)

### Ajouté le 6 février 2026

#### Explorez facilement vos données depuis votre page d’accueil Tableau Pulse (édition de licence Tableau+ requise)

Le nouveau bouton Découvrir avec l’IA de la page d’accueil de Tableau Pulse vous permet d’accéder rapidement à une expérience Q&R avancé. La fonction Q&R avancé, également connue sous le nom de Découverte, est un manière conversationnelle, basée sur l’IA, d’examiner vos données. Posez une question dans un langage naturel et la fonction Q&R avancé examinera les métriques d’un groupe pour en tirer des insights. Pour que le bouton Analyser avec l’IA apparaisse sur votre page d’accueil, vos métriques doivent être triées par source de données ou définition. Pour plus d’informations sur Q&R avancé, consultez [Explorer des groupes de métriques avec Tableau Agent dans Pulse](https://help.tableau.com/current/online/fr-fr/pulse_ask_discover_qa.htm#Explore).

![Bouton Analyser avec l’IA au-dessus d’un groupe de métriques](/tableau/current/fr-fr/online/fr-fr/Img/pulse_discover_quick_query.png)

### Ajouté le 29 janvier 2026

#### Désactiver les alertes pour une métrique

Vous recevez une alerte lorsqu’une métrique que vous suivez franchit une plage de seuil défavorable ou présente une nouvelle tendance défavorable. Si vous ne souhaitez pas recevoir d’alertes pour une métrique spécifique, désactivez les alertes pour cette métrique. Pour désactiver les alertes, sélectionnez le menu Action (⋮ ou ⋯) pour cette métrique, puis sélectionnez Désactiver les alertes.

![Option de menu Désactiver les alertes pour une métrique](/tableau/current/fr-fr/online/fr-fr/Img/pulse_turn_off_alert.png)

Pour voir la liste des métriques pour lesquelles vous avez désactivé les alertes, sélectionnez votre icône d’utilisateur dans le coin supérieur droit d’une page Tableau Pulse. Sélectionnez Préférences, puis sélectionnez l’onglet Alertes. Si vous souhaitez à nouveau recevoir des alertes, cliquez sur une métrique dans cette liste pour l’ouvrir, sélectionnez le menu Actions, puis sélectionnez Activer les alertes.

![Liste des métriques avec des alertes désactivées](/tableau/current/fr-fr/online/fr-fr/Img/pulse_alert_preferences.png)

#### Donner un nom personnalisé à votre objectif ou à votre seuil

Si l’étiquette par défaut « objectif » ou « seuil » ne représente pas les données de votre organisation, vous pouvez saisir une étiquette personnalisée à afficher à l’intention des observateurs des métriques. Vous pouvez définir une étiquette personnalisée à la fois pour les objectifs et seuils de source de données et les objectifs et seuils manuels. Pour plus d’informations sur la définition des objectifs et des seuils, consultez [Configurer les objectifs et les seuils de source de données](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#ds-goal) et [Définir des objectifs et des seuils manuels avec Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_goals.htm).

![Option d’étiquette d’objectif personnalisée](/tableau/current/fr-fr/online/fr-fr/Img/pulse_custom_goal_label.png)

Cette étiquette personnalisée apparaît sur l’indicateur de progression de l’objectif ou du seuil, dans le graphique des métriques et dans les insights. Par exemple, un objectif avec l’étiquette personnalisée « objectif de vente » indique le montant de l'objectif atteint.

![Étiquette personnalisée montrant l’indicateur d’objectif « montant de l'objectif atteint »](/tableau/current/fr-fr/online/fr-fr/Img/pulse_custom_goal_progress.png)

#### En savoir plus sur les métriques corrélées grâce à Q&R avancé (édition de licence Tableau+ requise)

Vous pouvez désormais interroger la fonction Q&R avancé sur les similitudes entre des métriques. Q&R avancé fournit des indications sur la force et la direction de la corrélation, et indique si elle est positive ou négative. Pour accéder à Q&R avancé, sélectionnez le bouton Demander sur une métrique, puis sélectionnez une question Q&R avancé. Sinon, dans la page d’accueil de Pulse, sélectionnez l’une des questions Q&R avancé pour un groupe de métriques.

![Le résumé d’insights sur les métriques corrélées montre la relation entre le COGS et le prix unitaire des matières premières.](/tableau/current/fr-fr/online/fr-fr/Img/pulse_discover_correlation.png)

La fonction Q&R avancé recherche les corrélations uniquement sur les définitions de métriques pour lesquelles des candidats à la corrélation sont identifiés. Pour que Q&R avancé puisse expliquer une corrélation, le coefficient de corrélation doit être d’au moins 0,7 et la corrélation doit se produire au cours de la période spécifique sur laquelle vous posez la question. Pour plus d’informations sur la configuration des candidats à la corrélation, consultez [Configurer les insights](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#configure-insights).

### Ajouté le 8 janvier 2026

#### Surveiller si une métrique est en bonne voie pour atteindre son objectif (édition de licence Tableau+ requise)

Pour les métriques associées à un objectif défini, vous pouvez désormais voir si la métrique devrait atteindre son objectif d’ici la fin de la période en cours. Vous pouvez voir si une métrique est en bonne voie ou en retard en consultant son statut à côté de la progression de l’objectif. La ligne de prévision sur le graphique s’affiche en vert ou en rouge pour refléter ce statut. Si vous ne souhaitez pas que cette information s’affiche sur une métrique, désactivez le type d’insight Progression vers l’objectif dans la définition de la métrique. Pour plus d’informations, consultez [Configurer les insights](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#configure-insights).

![Insight de progression vers l’objectif montrant un objectif en bonne voie pour le trimestre](/tableau/current/fr-fr/online/fr-fr/Img/pulse_pace_to_goal.png)

#### Suivre vos métriques préférées

Si vous souhaitez surveiller certaines métriques clés, sélectionnez l’icône en forme d’étoile pour les ajouter à vos favoris. Pour ajouter une métrique à vos favoris, vous devez vous y abonner.

![Icône d’étoile préférée sur une métrique](/tableau/current/fr-fr/online/fr-fr/Img/pulse_favorite_metric.png)

Vous pouvez filtrer les métriques qui apparaissent dans votre page d’accueil Tableau Pulse de manière à ne voir que vos métriques favorites. Vous pouvez également ajuster vos préférences de synthèse afin de n’afficher que vos métriques préférées dans les synthèses envoyées par e-mail et via Slack. Notez que, même si vous configurez vos synthèses de manière à n’afficher que les favoris, vous continuez à recevoir des alertes pour toutes les métriques auxquelles vous êtes abonné. Pour plus d’informations sur la définition de vos préférences de synthèse, consultez [Gérer votre synthèse Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_explore_metrics.htm#manage-digest).

![Filtrer selon les options de métriques (toutes les métriques ou métriques favorites)](/tableau/current/fr-fr/online/fr-fr/Img/pulse_favorite_filter.png)

### Ajouté le 18 décembre 2025

#### Valider votre calendrier personnalisé

Lorsque vous configurez un calendrier personnalisé dans le cadre de la définition d’une métrique, Tableau Pulse vérifie les données pour s’assurer qu’elles sont au format correct. Si cette validation échoue pour votre calendrier personnalisé, un message d’erreur s’affiche pour vous aider à résoudre les problèmes liés au calendrier. L’erreur affichée est la première erreur que Tableau Pulse rencontre. Pour comprendre comment Tableau Pulse vérifie les champs de votre calendrier personnalisé, consultez [Exigences relatives aux calendriers personnalisés](https://help.tableau.com/current/online/fr-fr/pulse_data_source_requirements.htm#ds-requirement-calendar).

![Message d’erreur de calendrier personnalisé pour le mois déjà en cours](/tableau/current/fr-fr/online/fr-fr/Img/pulse_custom_calendar_validation.png)

### Ajouté le 20 novembre 2025

#### Recevoir des notifications mobiles pour les changements importants intervenus dans vos métriques

Tableau Mobile vous envoie désormais des alertes sous forme de notifications push lorsqu’il détecte des changements défavorables dans les métriques que vous suivez. Ces alertes se déclenchent lorsqu’une métrique franchit une plage de seuil défavorable et qu’une nouvelle tendance défavorable est détectée. Appuyez sur une alerte pour en savoir plus sur les changements intervenus dans vos données.

![Notification mobile en cas de tendance défavorable](/tableau/current/fr-fr/online/fr-fr/Img/pulse_mobile_push_notification.png)

Pour recevoir des notifications push, vous devez activer les notifications pour l’application Tableau sur votre appareil. Vous recevez ces notifications même si l’application Tableau Mobile est fermée, tant que les notifications sont activées. Si vous avez un appareil Android, lorsque vous installez l’application Tableau, ces notifications sont désactivées par défaut.

##### Activer les notifications sur Android

1. Sur votre appareil Android, accédez à Paramètres > Notifications > Notifications d’application.
2. Dans le menu, sélectionnez Toutes les applications.
3. Sélectionnez Tableau.
4. Sous Catégories de notification, sélectionnez Afficher les catégories inutilisées.
5. Sélectionnez Autre.
6. Assurez-vous que le bouton-bascule Tableau Pulse est activé.

##### Activer les notifications sur iOS

1. Sur votre appareil iOS, accédez à Réglages > Notifications.
2. Sélectionnez Tableau.
3. Assurez-vous que le bouton-bascule Autoriser les notifications est activé.

#### Obtenir des insights grâce à Q&R avancé sur les objectifs et les seuils (édition de licence Tableau+ requise)

Si une métrique est associée à un objectif ou à un seuil, Q&R avancé a désormais accès à ce contexte et vous fournit des insights sur les performances des données par rapport à l’objectif ou au seuil. Pour accéder à Q&R avancé, sélectionnez le bouton Demander sur une métrique, puis sélectionnez une question Q&R avancé. Sinon, dans la page d’accueil de Tableau, sélectionnez l’une des questions Q&R avancé pour un groupe de métriques.

![Insight sur la probabilité d’atteindre l’objectif](/tableau/current/fr-fr/online/fr-fr/Img/pulse_discover_goal.png)

#### Vérifier les objectifs et les seuils sur votre page d’accueil Tableau Pulse

Les fiches Métriques affichées dans l’onglet Abonnés de la page d’accueil affichent désormais des informations sur les objectifs et les seuils. En un coup d’œil, vous pouvez voir les performances de toutes vos métriques à la fois par rapport à la période précédente et par rapport aux objectifs ou aux seuils.

![Affichage de l’objectif du trimestre sur la fiche Métrique](/tableau/current/fr-fr/online/fr-fr/Img/pulse_home_card_goal.png)

#### Accéder à la source de données connectée pour une métrique

Les métriques et les définitions de métriques sont désormais liées à la source de données à laquelle elles sont connectées, ce qui vous permet d’ouvrir facilement cette source de données dans Tableau Cloud.

- Dans une définition de métrique, passez à l’étape de définition principale, puis sélectionnez le nom de la source de données.
    
    ![Lien vers une source de données sur une définition de métrique](/tableau/current/fr-fr/online/fr-fr/Img/pulse_definition_data_source_link.png)
- Sur une métrique, sélectionnez l’icône d’information pour voir les métadonnées de la métrique, puis sélectionnez le nom de la source de données.
    
    ![Lien vers une source de données sur une métrique.](/tableau/current/fr-fr/online/fr-fr/Img/pulse_metric_data_source_link.png)

### Ajouté le 6 novembre 2025

#### Voir une légende descriptive sur les graphiques

Le graphique de présentation d’une métrique affiche désormais une légende qui étiquette chacun des éléments du graphique. La légende vous permet de comprendre quelles données du graphique sont complètes, quelles données sont encore en cours et lesquelles sont une prévision, ainsi que les objectifs ou les seuils.

![Légende du graphique montrant les valeurs et les prévisions réalisées et en cours](/tableau/current/fr-fr/online/fr-fr/Img/pulse_legend.png)

#### Filtrer les données avec des fonctions utilisateur dans les définitions avancées

Lorsque vous créez une définition de métrique à l’aide de l’éditeur avancé, vous pouvez désormais ajouter des fonctions utilisateur qui filtrent les données pour des utilisateurs ou des groupes spécifiques. Ces fonctions constituent une alternative utile si vous ne disposez pas d’une sécurité au niveau des lignes sur la source de données à laquelle la définition de métrique est connectée. Pour plus d’informations sur la création de calculs logiques, consultez [Fonctions utilisateur](https://help.tableau.com/current/pro/desktop/fr-fr/functions_functions_user.htm).

### Ajouté le 23 octobre 2025

#### Contrôler les canaux sur lesquels les utilisateurs peuvent recevoir les synthèses

En tant qu’administrateur Tableau Cloud, vous pouvez désormais désactiver la possibilité pour les utilisateurs de recevoir des synthèses et des alertes Tableau Pulse par e-mail et dans Slack. Lorsqu’un canal est désactivé, un message s’affiche pour en informer les utilisateurs dans leurs préférences Tableau Pulse. Pour plus d’informations, consultez [Configurer les synthèses](https://help.tableau.com/current/online/fr-fr/pulse_set_up.htm#digest-time).

![Paramètre de site pour les canaux de réception des synthèses](/tableau/current/fr-fr/online/fr-fr/Img/pulse_channel_setting.png)

#### Définir le jour auquel les synthèses sont générées

En tant qu’administrateur Tableau Cloud, vous pouvez désormais définir le jour de la semaine et le jour du mois où les synthèses hebdomadaires et mensuelles sont générées. Tableau Pulse commence à générer des synthèses à l’heure de début indiquée pour ces jours-là. Pour plus d’informations, consultez [Configurer les synthèses](https://help.tableau.com/current/online/fr-fr/pulse_set_up.htm#digest-time).

![Paramètre de site pour la programmation des synthèses](/tableau/current/fr-fr/online/fr-fr/Img/pulse_schedule_setting.png)

### Ajouté le 3 octobre 2025

#### Vérifier la prévision pour une métrique

Le graphique de présentation d’une métrique affiche désormais une prévision des performances attendues de la métrique pour le reste de la période. Les prévisions sont disponibles pour les sites avec une édition sous licence Tableau+ et apparaissent uniquement sur les métriques avec des plages de temps allant jusqu’à ce jour. Si Tableau Pulse n’est pas sûr d’une prévision, celle-ci n’apparaît pas sur le graphique de présentation, mais vous pouvez toujours utiliser le bouton Demander pour afficher la prévision. Si vous ne souhaitez pas qu’une métrique affiche une prévision, désactivez le type d’aperçu de prévision dans la définition de la métrique. Pour en savoir plus sur le type d’insight de prévision, consultez la rubrique [Types d’insights dans Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_insights_platform_insight_types.htm#InsightTypesList).

![Prévision de métrique pour la fin du mois](/tableau/current/fr-fr/online/fr-fr/Img/pulse_forecast.png)

#### Cloner une définition de métrique existante

Prenez une longueur d’avance dans la création d’une définition de métrique en clonant une définition existante. Lorsque vous clonez une définition, toute la configuration de la définition d’origine est conservée, à l’exception de l’étape de gouvernance. Le clonage est particulièrement utile si vous devez configurer des définitions pour différentes mesures à partir de la même source de données. Pour enregistrer une définition clonée, vous devez modifier un ou plusieurs filtres ajustables de mesure, d’agrégation, de dimension temporelle ou de métrique afin que la définition clonée ne soit pas identique à la définition d’origine. Pour plus d’informations, consultez [Cloner une définition de métrique](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#clone).

![Bouton Cloner une définition](/tableau/current/fr-fr/online/fr-fr/Img/pulse_clone_definition.png)

#### Poser des questions sur des périodes glissantes avec la fonctionnalité Q&R avancé

Vous pouvez désormais poser des questions sur ce qui s’est passé dans vos données au cours des 7, 14, 30, 60 ou 90 derniers jours. La fonctionnalité Q&R avancé fournit une réponse qui analyse cette période précise, en utilisant le même filtre de fenêtre de dates glissantes que vous pouvez appliquer aux métriques. Pour accéder à Q&R avancé, sélectionnez le bouton Demander sur une métrique, puis sélectionnez une question Q&R avancé. Sinon, dans la page d’accueil de Pulse, sélectionnez l’une des questions Q&R avancé pour un groupe de métriques. La fonctionnalité Q&R avancé nécessite une édition sous licence de Tableau+.

![Résultats de Q&R avancé pour la période des 14 derniers jours](/tableau/current/fr-fr/online/fr-fr/Img/pulse_discover_last_14_days.png)

### Ajouté le 11 septembre 2025

#### Définir un décalage de date qui s’adapte dynamiquement à vos données

Pour les métriques qui couvrent une période allant jusqu’à ce jour, la valeur affichée pour une métrique correspond à la date d’aujourd’hui. Si la source de données de la métrique ne contient pas de données pour aujourd’hui, la métrique affiche une valeur null. Définissez un décalage de date dynamique sur la définition de la métrique afin que la métrique affiche une valeur de date dans le passé au lieu d’une valeur null. Avec un décalage dynamique, Tableau Pulse ajuste la série chronologique d’une métrique de manière à ce qu’elle se termine par la date la plus récente contenant des données. Pour plus d’informations, consultez [Définir un décalage de date](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#date-offset).

![Configuration de l’heure du décalage dynamique](/tableau/current/fr-fr/online/fr-fr/Img/pulse_dynamic_offset.png)

#### Résumés de découverte plus faciles à lire

La fonction Q&R avancé (Découverte) utilise désormais une mise en forme avec Markdown intelligent pour générer des résumés d’insights faciles à lire. Les résumés d’insights générés par l’IA sont automatiquement structurés avec des titres, des puces et des résumés, ce qui vous permet de parcourir et de comprendre rapidement vos informations.

**Remarque :** les commandes de mise en forme personnalisée ne sont actuellement pas pris en charge pour les résumés d’insights dans la Découverte.

![Découvrir le résumé d’insights](/tableau/current/fr-fr/online/fr-fr/Img/pulse_discover_formatted_briefs.png)

### Ajouté le 28 août 2025

#### Afficher plus de contributeurs sur le graphique de répartition

Vous souhaitez savoir dans quelle mesure les différents membres d’une dimension contribuent à une métrique? Sélectionnez Afficher plus pour afficher la liste des autres contributeurs sur le graphique de répartition. Le graphique de répartition affiche 7 contributeurs au départ. 7 contributeurs supplémentaires s’affichent chaque fois que vous sélectionnez Afficher plus, jusqu’à un total de 50 contributeurs.

![Bouton Afficher plus de contributeurs](/tableau/current/fr-fr/online/fr-fr/Img/pulse_show_more.png)

#### Définir la plage temporelle d’une métrique sur une fenêtre glissante

Une fenêtre glissante affiche les données les plus récentes sur 7, 14, 30, 60 ou 90 jours. Vous pouvez également sélectionner une fenêtre qui affiche les données d’une année par mois, et cette fenêtre se termine par le mois complet le plus récent. La période de comparaison pour ces métriques suit la même fenêtre glissante.

Pour ajuster la plage temporelle, sélectionnez l’option Filtre dans une métrique. Lorsque vous définissez ce filtre, vous créez une nouvelle métrique s’il n’en existe pas déjà une correspondant à ce filtre. Assurez-vous de suivre la métrique filtrée pour en garder une trace. Les abonnés ne sont pas reportés depuis la métrique précédente.

![Options de fenêtre temporelle glissante](/tableau/current/fr-fr/online/fr-fr/Img/pulse_rolling_window.gif)

#### Utiliser l’IA générative pour poser des questions lors de l’exploration d’une métrique (Tableau+)

Pour n’importe quelle métrique, vous pouvez cliquer sur Demander pour poser des questions à l’aide de la recherche sémantique ou aller plus loin avec l’IA générative. Dans la même interface, utilisez la fonctionnalité Demander Q&R pour trouver rapidement des informations fiables, ou utilisez Q&R avancé (Découverte) pour une exploration plus conversationnelle guidée par le LLM dans le même contexte.

![Questions de l’IA générative sur une métrique](/tableau/current/fr-fr/online/fr-fr/Img/pulse_insight_ask_discover.png)

Depuis une page de détails de métrique dans Tableau Pulse, sous Découvrir les principaux insights, cliquez sur le bouton Demander. Entrez une question dans la première barre de recherche pour exécuter une recherche sémantique sur les insights détectés. Dans les résultats de la recherche, cliquez sur une question avec l’icône en forme d’étincelle pour utiliser Q&R avancé avec une exploration guidée par LLM. Dans la page Découverte qui s’ouvre, posez des questions de suivi sur la même métrique ou des métriques connexes auxquelles vous êtes abonné, le tout dans le même flux conversationnel.

Vous pouvez poser des questions sur les métriques qui partagent la même source de données. Les résultats des réponses du LLM peuvent varier en fonction des données disponibles et de la couverture des insights. Disponible dans Tableau+ uniquement.

#### Le routage des requêtes LLM géolocalisées est désormais pris en charge dans l’expérience Q&R avancé (Découverte) et les résumés d’insights

La fonctionnalité Q&R avancé (Découverte) de Tableau Pulse prend désormais en charge l’acheminement LLM géosensible via la passerelle Einstein GPT à l’aide d’Azure Open AI. (Tableau+ ou Einstein 1 requis.) Les requêtes LLM sont acheminées vers la région prise en charge la plus proche selon votre organisation Salesforce, ce qui améliore la latence et satisfait aux exigences de résidence des données. Les demandes Découverte sont effectuées à l’aide de votre ID d’organisation Salesforce, ce qui permet de contrôler le masquage et le routage lorsque le droit nécessaire est utilisé. Les résumés d’insights dans Tableau Pulse, qui utilisent des ID d’organisation gérés par Tableau, prennent également en charge les requêtes LLM géosensibles.

Aucune configuration manuelle ou sélection de région n’est requise au-delà des droits nécessaires. Le masquage peut être contrôlé lorsqu’il est lié à un droit payant.

Si la région la plus proche est indisponible ou surchargée, le trafic revient automatiquement à l’emplacement Azure OpenAI aux États-Unis. Le paramètre de secours de n’importe quelle région Azure OpenAI consiste toujours à acheminer vers la région Azure OpenAI aux États-Unis, jamais vers OpenAI directement. Pour plus d’informations, consultez [Acheminement des requêtes LLM géosensibles sur la plate-forme IA générative Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm&type=5).

Le paramètre de secours ne peut pas être désactivé. Seuls les clients Tableau+ ont accès au fichier journal d’audit pour voir quand une solution de secours se produit et peuvent obtenir les données des événements de secours à partir des fichiers journaux d’audit.

### Ajouté le 14 août 2025

#### Découvrir dans quelle mesure les métriques liées sont similaires ou dissemblables grâce à l’aperçu Métrique corrélée

Les métriques corrélées sont un nouveau type d’insight qui peut répondre à des questions telles que « Quel est le lien entre la satisfaction client et le temps d’attente ? » Tableau Pulse peut désormais montrer en quoi une métrique est similaire ou différente d’une autre métrique signalée comme candidate intéressante pour l’analyse.

![Graphique de métrique montrant une corrélation](/tableau/current/fr-fr/online/fr-fr/Img/pulse_insight_correlated_metric.png)

Lorsque vous modifiez une définition de métrique, vous pouvez choisir jusqu’à cinq métriques candidates à envisager dans Tableau Pulse pour la corrélation avec la métrique. Ces candidates sont des définitions de métriques que vous considérez comme étant liées à la métrique et dont on s’attend à ce qu’elles évoluent de manière similaire ou très différente.

![Options pour sélectionner les candidates à la corrélation](/tableau/current/fr-fr/online/fr-fr/Img/pulse_insight_correlated_metric_candidates.png)

Pour plus d’informations sur la configuration des métriques corrélées, consultez [Configurer les insights](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#configure-insights).

#### Découvrir les insights et alertes Tableau Pulse dans l’application Tableau pour Microsoft Teams

D’autres fonctionnalités de Tableau Pulse sont désormais disponibles dans l’application Tableau.

- Résumé d’insights : consultez le résumé d’insights sur la page d’accueil de Tableau Pulse pour avoir une vue d’ensemble des changements importants intervenus dans vos données.
- Alertes : consultez les alertes pour prendre connaissance des changements défavorables dans les métriques que vous suivez.
- Insights des métriques dans la langue de votre choix : les insights affichés pour les métriques individuelles reflètent automatiquement la langue définie pour Microsoft Teams. Notez que le résumé d’insights utilise la langue définie pour l’application Tableau, qui est un paramètre distinct du paramètre de langue de Microsoft Teams.

![Tableau Pulse dans l’application Microsoft Teams](/tableau/current/fr-fr/online/fr-fr/Img/pulse_teams_app.png)

Pour plus d’informations sur l’application Tableau pour Microsoft Teams, consultez [Guide d’installation : Application Tableau pour Microsoft Teams](https://github.com/tableau/tableau-app-msft-teams).

### Ajouté le 7 août 2025

#### Afficher les objectifs ou les seuils sur le graphique de répartition des métriques

Dans l’onglet Répartition d’une métrique, vous pouvez modifier les détails du graphique de manière à afficher les données d’objectif ou de seuil. Cette option n’apparaît que si un objectif ou un seuil de la source de données a été défini pour la définition d’une métrique. Vous pouvez désactiver cette option en ajustant l’insight Répartition des objectifs et des seuils dans les paramètres d’insight d’une définition de métrique. Pour plus d’informations sur l’ajustement des insights, consultez [Configurer les insights](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#configure-insights). Pour plus d’informations sur les détails des métriques, consultez [Explorer les métriques en détail, ajuster la plage temporelle ou appliquer des filtres](https://help.tableau.com/current/online/fr-fr/pulse_explore_metrics.htm#explore-detail).

![Options des détails du graphique](/tableau/current/fr-fr/online/fr-fr/Img/pulse_chart_detail.png)

#### Recevoir des alertes Slack hors cycle

Si vous n’avez pas prévu de recevoir une synthèse Slack un jour où Tableau Pulse identifie une alerte, vous recevez désormais un message Slack vous informant de cette alerte. Tableau Pulse vérifie les métriques que vous suivez toutes les 24 heures pour voir si elles ont franchi une plage de seuil défavorable ou si une nouvelle tendance défavorable apparaît pour les données. Les jours où vous recevez une synthèse Slack, l’alerte apparaît en haut de la synthèse plutôt que sous la forme d’un message distinct. Pour en savoir plus sur les alertes, consultez [Recevoir des alertes Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_alerts.htm).

![Alerte Tableau Pulse dans Slack](/tableau/current/fr-fr/online/fr-fr/Img/pulse_slack_alert.png)

### Ajouté le 24 juillet 2025

#### Recevoir des alertes de seuil

Lorsqu’une métrique que vous suivez franchit une plage de seuil défavorable, vous recevez une notification par e-mail, via Slack et Tableau Mobile, et une alerte s’affiche sur le site Tableau Pulse. Pour en savoir plus, consultez la rubrique [Recevoir des alertes Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_alerts.htm).

![Alerte de franchissement de seuil](/tableau/current/fr-fr/online/fr-fr/Img/pulse_threshold_crossed_alert.png)

#### Définir une plage de seuil défavorable

Définissez si une métrique doit rester au-dessus ou en dessous d’un seuil. Vous pouvez définir une plage défavorable à la fois pour les seuils de source de données et les seuils manuels. Lorsque la valeur agrégée d’une métrique passe dans la plage défavorable, Tableau Pulse génère une alerte de seuil. Pour plus d’informations, consultez [Configurer les objectifs et les seuils de source de données](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#ds-goal) et [Créer un objectif ou un seuil manuel](https://help.tableau.com/current/online/fr-fr/pulse_goals.htm#create-goal).

![Paramètre de plage de seuil défavorable](/tableau/current/fr-fr/online/fr-fr/Img/pulse_threshold_unfavorable_range.png)

#### Rechercher et trier des définitions de métrique

Dans l’onglet Parcourir les métriques, sélectionnez l’icône de recherche pour effectuer une recherche dans la liste des définitions de métriques. Sélectionnez les en-têtes de colonnes Certifié, Définition de métrique ou Métriques pour trier selon ces colonnes.

![Rechercher des définitions de métriques](/tableau/current/fr-fr/online/fr-fr/Img/pulse_search_definitions.png)

### Ajouté le 10 juillet 2025

#### Découvrir des insights dans plusieurs métriques grâce à l’analyse inter-métriques

La fonction Q&R avancé (Découverte) prend désormais en charge l’analyse inter-métrique, ce qui vous permet de comparer des métriques côte à côte et de mettre au jour des modèles significatifs. Elle peut mettre en évidence les contributeurs partagés, détecte quand les tendances évoluent ensemble ou dans des directions opposées, signale les entités atypiques sur plusieurs métriques et identifie les métriques qui sont conjointement supérieures ou inférieures aux plages attendues, le tout dans une seule réponse en langage naturel. Pour plus d’informations, consultez [Poser des questions et découvrir des insights dans Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_ask_discover_qa.htm).

### Ajouté le 5 juin 2025

#### Soyez informé grâce à des e-mails d’alerte hors cycle

Tableau Pulse envoie désormais un e-mail s’il identifie des alertes un jour où il n’était pas prévu que vous receviez une synthèse. Auparavant, les alertes étaient envoyées uniquement dans le cadre des synthèses. Si votre fréquence de synthèse était définie sur hebdomadaire ou mensuelle, vous ne receviez pas de notifications par e-mail pour les alertes détectées les jours sans synthèse. Pour plus d’informations sur les alertes, consultez [Recevoir des alertes Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_alerts.htm).

![E-mail d’alerte Tableau Pulse](/tableau/current/fr-fr/online/fr-fr/Img/pulse_alert_email.png)

### Ajouté le 22 mai 2025

#### Définir des seuils pour les métriques

Vous pouvez mesurer les performances d’une métrique par rapport à une valeur seuil en définissant une source de données ou un seuil manuel. Les seuils de source de données sont des valeurs dynamiques que vous configurez sur une définition de métrique. Les seuils manuels sont une valeur statique unique que vous définissez sur une métrique individuelle. Les personnes qui consultent une métrique voient la valeur de seuil. Pour plus d’informations, consultez [Configurer les objectifs et les seuils de source de données](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#ds-goal) et [Définir des objectifs et des seuils manuels avec Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_goals.htm).

![Seuil défini sur une métrique](/tableau/current/fr-fr/online/fr-fr/Img/pulse_threshold.png)

### Ajouté le 7 mai 2025

#### Définir un calendrier personnalisé

Si le calendrier grégorien standard ne convient pas aux données de votre organisation, définissez un calendrier personnalisé. Vous avez maintenant la possibilité de configurer des calendriers tels qu’un calendrier de vente au détail 4-5-4. Tableau Pulse agrège les données des métriques pour différentes périodes et les périodes de comparaison en fonction du calendrier personnalisé. Pour plus d’informations, consultez [Définir un calendrier personnalisé](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#custom-calendar).

![Paramètres de calendrier personnalisé](/tableau/current/fr-fr/online/fr-fr/Img/pulse_custom_calendar.png)

#### Poser des questions en fonction des membres de dimension dans Q&R avancé (Découverte)

Avec Q&R avancé (Découverte), vos utilisateurs pourront donner libre cours à leur curiosité, en explorant différents segments, régions ou périodes, le tout en langage naturel. La fonction Découverte peut désormais gérer les questions qui filtrent les métriques en fonction des valeurs de dimension (région, produit, segment) ou comparent les membres de dimension (Ouest versus Est) pour mettre au jour des tendances significatives.

Par exemple, vous pouvez demander « Afficher les ventes pour la Californie » ou « Comparer l’Asie-Pacifique par rapport à la région EMEA » pour étendre automatiquement votre exploration à l’ensemble des métriques compatibles. Pour plus d’informations, consultez [Poser des questions et découvrir des insights dans Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_ask_discover_qa.htm#top).

![La page Découverte avec une question sur les membres de dimension pour définir la portée du contexte](/tableau/current/fr-fr/online/fr-fr/Img/pulse_discover_dimension_question.png)

#### Poser des questions et obtenir des réponses dans la langue de votre choix avec Q&R avancé (Découverte)

La fonctionnalité Q&R avancé (Découverte) prend désormais en charge les questions et réponses multilingues, selon les langues prises en charge par Tableau Cloud. Les questions suggérées, les questions de suivi et les résumés d’insights s’adaptent au contexte linguistique du site. La Découverte détecte la langue d’entrée lorsque vous posez des questions et renvoie des réponses LLM dans cette langue, même si elle diffère de la langue du site ou des données. Pour plus de clarté et de cohérence, les noms de métriques et les filtres restent toujours dans leur langue d’origine. Pour plus d’informations, consultez [Prise en charge multilingue des questions et réponses dans Tableau Agent dans Pulse](https://help.tableau.com/current/online/fr-fr/pulse_ask_discover_qa.htm#Multilin).

![Page Q&R avancé (Découverte) avec un résumé et une question en espagnol](/tableau/current/fr-fr/online/fr-fr/Img/pulse_discover_multilingual.png)

### Ajouté le 24 avril 2025

#### Certifier des définitions de métrique

Indiquez aux autres utilisateurs qu’une définition de métrique est fiable et recommandée en la certifiant. Un badge certifié apparaît sur les métriques qui sont basées sur des définitions certifiées. Ce badge permet aux utilisateurs de se sentir en confiance lorsqu’ils s’appuient sur ces métriques pour leurs décisions métier.

Vous certifiez une définition de métrique à la nouvelle étape Gouvernance qui fait partie de la modification ou de la création des définitions. Les paramètres d’autorisation existants pour les définitions de métriques ont également été déplacés à l’étape Gouvernance. Pour plus d’informations, consultez [Configurer la gouvernance](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#configure-governance).

![Bouton bascule Définition certifiée](/tableau/current/fr-fr/online/fr-fr/Img/pulse_certified_definition.png)

### Ajouté le 10 avril 2025

#### Personnaliser les métriques dans votre résumé d’insights

Lorsque vous suivez une métrique, les modifications importantes relatives à cette métrique peuvent apparaître dans le résumé d'insights en haut de votre page d’accueil Tableau Pulse et dans vos synthèses Slack et par e-mail. Vous pouvez désormais personnaliser davantage ces résumés en désactivant les métriques. Lorsque vous désactivez une métrique, les insights relatifs à cette métrique spécifique sont supprimés de votre résumé sans que vous puissiez annuler le suivi de la métrique. Pour plus d’informations, consultez [Personnaliser votre page d’accueil et vos synthèses](https://help.tableau.com/current/online/fr-fr/pulse_explore_metrics.htm#Grouping).

### Ajouté le 27 mars 2025

#### Définir une date de comparaison personnalisée pour les métriques

Pour les métriques filtrées sur Aujourd’hui ou Hier, une comparaison personnalisée remplace la comparaison par rapport au jour précédent ou au même jour un an auparavant. Cette option de comparaison vous permet de comparer les données des événements qui ne tombent pas à la même date chaque année. Pour plus d’informations, consultez [Définir une comparaison quotidienne personnalisée](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#custom-daily).

![Paramètres personnalisés de comparaison quotidienne et de date de référence](/tableau/current/fr-fr/online/fr-fr/Img/pulse_custom_comparison.png)

#### Choisir le nombre de décimales pour les valeurs de métriques

Si vous devez mettre en forme vos données avec un nombre constant de décimales, vous pouvez choisir le nombre précis, entre 0 et 5. Par défaut, Tableau Pulse détermine automatiquement le nombre de décimales à afficher, les valeurs plus grandes affichant moins de décimales. Pour plus d’informations, voir [Définir les options des métriques](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#options).

![Options de décimales entre 0 et 5](/tableau/current/fr-fr/online/fr-fr/Img/pulse_decimal_places.png)

Ajouté le 13 mars 2025

#### Découvrir des insights supplémentaires avec la fonctionnalité Q&R avancé (Tableau+)

La fonctionnalité Q&R avancé (Découverte) facilite l’exploration des insights dans des groupes de métriques critiques pour l’entreprise, puis permet de les approfondir dans la page Découverte. Lorsque les métriques de Tableau Pulse sont regroupées par source de données, définition ou plage de temps, la fonction Découverte utilise des algorithmes statistiques pour examiner les métriques regroupées et révéler des insights pertinents, intéressants et méritant d’être analysés.

![La page Découverte dans Tableau Pulse avec un résumé d’insights, des sources de métriques et une nouvelle question saisie par un utilisateur](/tableau/current/fr-fr/online/fr-fr/Img/pulse_discover_intro.png)

L’expérience Q&R avancé fournit des insights clés intuitifs, des visualisations pertinentes, des références de sources et des suggestions de questions de suivi pour vous aider à approfondir l’analyse. L’expérience étant optimisée par IA dans Tableau, vous pouvez poser des questions avec vos propres mots et obtenir des réponses pertinentes, en langage naturel, sur vos données.

La fonctionnalité Q&R avancé (Découverte) est disponible en tant que fonctionnalité premium de Tableau+ dans Tableau Pulse à la fois sur le Web et sur l’application mobile. La fonctionnalité Q&R avancé (Découverte) doit être activée dans les paramètres de site Tableau Cloud et nécessite une connexion à une organisation Salesforce sur laquelle l’IA générative Einstein est configurée pour l’organisation Salesforce sélectionnée. Pour plus d’informations, consultez [Poser des questions et découvrir des insights dans Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_ask_discover_qa.htm) et [Activer Tableau Agent dans Pulse](https://help.tableau.com/current/online/fr-fr/pulse_set_up.htm#tableau-enhancedQA-discover).

#### Correspondances sémantiques améliorées dans toutes les langues pour la fonctionnalité Demander Q&R

L’activation de ce paramètre améliore la correspondance sémantique pour toutes les langues lorsque vous utilisez la fonctionnalité Demander Q&R. Lorsqu’elle est activée, les questions et le texte des insights sont envoyés à OpenAI dans le cadre de la correspondance sémantique. Tous les appels à OpenAI passent par la [Couche de confiance Einstein](https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_layer.htm&type=5). Pour plus d’informations, voir [Activer les correspondances sémantiques améliorées pour la fonctionnalité Demander Q&R dans Tableau](https://help.tableau.com/current/online/fr-fr/pulse_set_up.htm#tableau-better-semantic-match-ask)

#### Recevoir des alertes pour les nouvelles tendances défavorables

Si Tableau Pulse détecte une nouvelle tendance défavorable dans les données d’une métrique que vous suivez, vous recevez une alerte concernant cette tendance dans vos e-mails et vos synthèses Slack. Si vous utilisez Tableau Mobile, vous recevez également une notification sur votre appareil mobile. Pour plus d’informations, consultez [Recevoir des alertes Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_alerts.htm).

![Alerte Tableau Mobile Pulse pour une nouvelle tendance défavorable](/tableau/current/fr-fr/online/fr-fr/Img/pulse_mobile_alert.png)

#### Contrôler qui peut créer des définitions de métrique à partir d’une source de données

Les sources de données disposent d’une nouvelle capacité d’autorisation : Créer des définitions de métrique. Grâce à cette fonctionnalité, vous pouvez désormais contrôler séparément qui peut créer des définitions de métrique à partir d’une source de données et qui peut afficher les métriques utilisant cette source de données. Pour plus d’informations, consultez [Autorisations de création de définitions de métrique](https://help.tableau.com/current/online/fr-fr/pulse_set_up.htm#permissions-create-definition).

![Autorisation de source de données pour l’option Créer des définitions de métrique](/tableau/current/fr-fr/online/fr-fr/Img/pulse_data_source_permission.png)

#### Définir à quel moment Tableau Pulse commence à générer des synthèses

Les administrateurs de site Tableau peuvent définir l’heure à laquelle Tableau Pulse commence à générer des e-mails et des synthèses Slack. De cette façon, si vos données sont actualisées à un moment précis, les synthèses reflètent les données les plus récentes. Pour plus d’informations, consultez [Configurer les synthèses](https://help.tableau.com/current/online/fr-fr/pulse_set_up.htm#digest-time).

![Paramétrage de l’heure de début de la synthèse sur le site](/tableau/current/fr-fr/online/fr-fr/Img/pulse_digest_site_setting.png)

#### Définir le type d’agrégation pour les objectifs de source de données

Vous pouvez désormais choisir la manière dont Tableau Pulse agrège les données pour un objectif de source de données. Les mesures peuvent être agrégées sous forme de somme, moyenne, médiane, maximum ou minimum, et les dimension peuvent être agrégées sous forme de total ou de total distinct pour produire une mesure. Auparavant, tous les objectifs des sources de données étaient agrégés sous forme de somme. De plus, vous pouvez désormais définir des objectifs de source de données pour les définitions de métrique qui utilisent une agrégation. Auparavant, vous pouviez créer des objectifs de source de données uniquement pour les définitions de métrique où la mesure était agrégée sous forme de somme ou de total. Pour plus d’informations, consultez [Configurer les objectifs et les seuils de source de données](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#ds-goal).

![Sélecteur d’agrégation des objectifs de source de données](/tableau/current/fr-fr/online/fr-fr/Img/pulse_ds_goal_aggregation.png)

#### Créer un objectif de source de données avancé

L’éditeur avancé vous permet de créer des objectifs de source de données à l’aide de l’environnement familier de création de visualisation Tableau. Vous pouvez utiliser l’éditeur avancé pour créer des objectifs basés sur des champs calculés. Pour plus d’informations, consultez [Configurer les objectifs et les seuils de source de données](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#ds-goal).

![Option d’objectif avancé pour l’objectif de source de données](/tableau/current/fr-fr/online/fr-fr/Img/pulse_ds_goal_advanced.png)

Ajouté en janvier 2025

#### Objectifs de source de données Pulse

Lors de la création ou de la modification d’une définition de métrique, vous pouvez définir un objectif qui utilise un champ de votre source de données pour spécifier des valeurs d’objectif. Cet objectif apparaît sur les métriques en fonction de la définition et en tant que somme calculée sur la plage de temps d’une métrique. Pour plus d’informations, consultez [Configurer les objectifs et les seuils de source de données](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#ds-goal) et [Exigences en matière de source de données pour les définitions de métriques](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#ds-requirement-goals).

#### Tableau Pulse disponible en 14 langues

Tableau Pulse reflète désormais la langue et les paramètres régionaux définis par l’utilisateur sur Tableau Cloud et la langue définie pour l’appareil sur Tableau Mobile. Tableau prend en charge les langues suivantes : allemand, anglais (États-Unis), anglais (Royaume-Uni), coréen, chinois traditionnel, chinois simplifié, espagnol, français (France), français (Canada), italien, japonais, portugais brésilien, suédois et thaï. Pour plus d’informations, consultez [Spécifications techniques pour Tableau Cloud](https://www.tableau.com/fr-fr/products/techspecs).

#### Tableau Pulse renvoie vers un contenu associé

Lors de la création ou de la modification d’une définition de métrique, vous pouvez ajouter des liens vers un contenu associé. Ces liens apparaissent dans la page d’exploration des insights de chaque métrique. Envisagez d’inclure des liens vers des tableaux de bord, des canaux Slack ou des workflows pour aider les autres utilisateurs à suivre les données. Pour plus d’informations, consultez [Configurer la définition principale](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#create).

#### Nouveau style de bordure pour l’objet de tableau de bord Tableau Pulse

Lorsque vous intégrez une métrique dans un tableau de bord, vous pouvez sélectionner l’option de style Tableau Pulse afin que l’objet de tableau de bord ressemble aux fiches Métriques à coins arrondis dans Tableau Pulse. Sans cette option de style, les métriques d’un tableau de bord ressemblent à d’autres objets de tableau de bord sans bordure. Pour plus d’informations, consultez [Ajouter des métriques aux tableaux de bord et créer des métriques à partir de tableaux de bord](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#dashboard-object).

Ajouté en décembre 2024

#### Désactiver l’insight Valeurs inattendues dans Tableau Pulse

Dans les paramètres de définition des métriques (onglet Insights), vous pouvez désactiver l’aperçu Valeurs inattendues de manière à masquer la description textuelle et la plage attendue (bande ombrée bleue dans le graphique). Pour en savoir plus, consultez la rubrique [Types d’insights dans Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_insights_platform_insight_types.htm#InsightTypesList).

Ajouté en novembre 2024

#### Classement des insights personnalisés Tableau Pulse

Les administrateurs peuvent activer ou désactiver le classement personnalisé des insights Tableau Pulse dans les paramètres du site, indépendamment du paramètre de déploiement de Tableau Pulse. Pour plus d’informations, voir [Désactiver le classement personnalisé des insights](https://help.tableau.com/current/online/fr-fr/pulse_set_up.htm#PersonalizedInsightRankingSet).

Ajouté en septembre 2024

#### Paramètre de devise dans Tableau Pulse

Lorsque vous configurez le format de nombre de devise dans votre définition, vous pouvez désormais définir la devise du pays à utiliser. Tableau Pulse affichera alors ce symbole de devise et ce format de nombre.

### Ajouté en août 2024

#### Objet de tableau de bord Tableau Pulse

Vous pouvez désormais ajouter un objet de métrique Pulse à vos tableaux de bord. Lors de l’ajout de cet objet, vous pouvez choisir parmi des métriques qui se connectent aux mêmes sources de données publiées que celles utilisées par le classeur. Pour plus d’informations, consultez [Ajouter des métriques aux tableaux de bord et créer des métriques à partir de tableaux de bord](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#dashboard-object).

#### Regroupement et tri dans Tableau Pulse

Vous pouvez personnaliser votre page d’accueil et vos synthèses Tableau Pulse en triant et en regroupant les métriques. Vous pouvez désormais trier les métriques en fonction de la date à laquelle vous vous êtes abonné à la métrique ou regrouper les métriques qui partagent une définition de métrique ou une source de données. Pour plus d’informations, consultez [Personnaliser votre page d’accueil et vos synthèses](https://help.tableau.com/current/online/fr-fr/pulse_explore_metrics.htm#Grouping).

#### Objectifs Tableau Pulse

Créez un objectif dans Tableau Pulse pour suivre la progression d’une métrique vers cet objectif. Une fois l’objectif créé, vous pouvez suivre votre progression vers cet objectif dans vos synthèses Tableau Pulse et sur votre page d’accueil Tableau Pulse. Pour plus d’informations, consultez [Définir des objectifs et des seuils manuels avec Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_goals.htm).

#### Amélioration de l’expérience Demander dans Tableau Pulse pour l’exploration des insights

Posez plus de questions sur une métrique pour obtenir des suggestions d’insights basées sur la même définition de métrique. Vous pouvez désormais saisir des questions qui ajustent la granularité temporelle et appliquent des filtres dimensionnels pour la vue de la métrique actuelle, par exemple « Ventes en Californie la semaine dernière », « Zoom sur la technologie » ou « Et hier ? ». Pour plus d’informations, consultez [Approche de Tableau Pulse en matière de traitement du langage naturel avec Q&R pour autonomiser les utilisateurs](https://www.tableau.com/fr-fr/blog/how-tableau-pulse-approaches-nlp-with-qa).

#### Application Tableau Pulse pour Salesforce

L’application Pulse pour Salesforce connecte votre organisation Salesforce à Tableau, crée des métriques basées sur vos données Salesforce et affiche ces métriques dans Salesforce. Pour plus d’informations, consultez [Configurer l’application Pulse pour Salesforce](https://help.tableau.com/current/online/fr-fr/pulse_salesforce.htm).

Ajouté en juillet 2024

#### Granularité temporelle minimum dans Tableau Pulse

Vous pouvez désormais définir une granularité temporelle minimum pour une définition de métrique, ce qui limite les plages de temps que les utilisateurs peuvent sélectionner lors du filtrage pour créer des métriques. De cette façon, les utilisateurs ne peuvent pas sélectionner des plages de temps qui généreraient un graphique vide, dans le cas où il n’existe aucune donnée pour cette granularité. Pour plus d’informations, consultez [Définir la valeur de la métrique](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#Define).

#### Début de la semaine Tableau Pulse basée sur la source de données

Si la source de données à laquelle une métrique se connecte a un début de semaine différent de celui par défaut (dimanche), la métrique reflète ce jour de début. Ce jour apparaît comme le premier jour de la semaine pour les graphiques et les insights de la métrique qui traitent des valeurs hebdomadaires.

#### Restriction pour la modification de définition des métriques dans Tableau Pulse

Vous pouvez restreindre les personnes autorisées à modifier ou à supprimer une définition de métrique afin que seuls des utilisateurs et des groupes spécifiques y aient accès. Pour plus d’informations, voir [Limiter la modification des définitions ainsi que des objectifs et seuils manuels](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#edit-permissions).

#### Type d’insight Valeurs atypiques au niveau des enregistrements Tableau Pulse

Un nouveau type d’insight, Valeurs atypiques au niveau des enregistrements, est désormais disponible pour vous aider à repérer facilement, dans vos données, les valeurs atypiques qui ont un impact sur les valeurs des métriques. Ce type d’insights affiche les valeurs extrêmement élevées ou faibles pour une métrique, dans le contexte des valeurs au niveau des lignes de la métrique sur une période donnée. Pour en savoir plus, consultez la rubrique [Types d’insights dans Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_insights_platform_insight_types.htm#InsightTypesList).

#### Paramètre d’insight Valeurs aytpiques dans Tableau Pulse

Activez ou désactivez le type d’insight Valeurs atypiques au niveau des enregistrements pour contrôler si Tableau Pulse doit rechercher des valeurs extrêmement élevées ou faibles dans vos données. Pour plus d’informations, consultez [Configurer les insights](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#configure-insights).

Ajouté en juin 2024

#### Décalages de date dans Tableau Pulse

Vous pouvez désormais ajouter un décalage de date à votre définition de métrique pour modifier le point final de la série chronologique de « Aujourd’hui » en un nombre défini de jours dans le passé. Pour plus d’informations, consultez [Définir la valeur de la métrique](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#Define).

#### Améliorations apportées aux filtres de métriques réglables Tableau Pulse

Les options de filtres de métriques que vous pouvez sélectionner affichent désormais uniquement les valeurs pertinentes lorsque des filtres de définition ont été appliqués à une définition de métrique. De cette manière, si une définition de métrique comporte un filtre de définition configuré pour limiter les données à une certaine région, par exemple, seules les villes de cette région apparaîtront comme options pour les filtres de métriques réglables.

#### Classement des insights personnalisés Tableau Pulse

Améliorez votre expérience des insights en indiquant à Tableau Pulse quels insights vous paraissent les plus utiles. Vos commentaires positifs et négatifs sur les insights influencent les insights que vous voyez en premier.

#### Graphiques Tableau Pulse dans Slack

Lorsque vous consultez votre synthèse Tableau Pulse dans Slack, vous voyez désormais un graphique sparkline qui montre les données de cette période.

Ajouté en mars 2024

#### Tableau Pulse a amélioré les recommandations de métriques pour les tableaux de bord

Lorsque vous explorez les métriques recommandées pour les tableaux de bord, Tableau affiche désormais des recommandations plus pertinentes et informatives. De plus, les champs calculés de la source de données apparaissent désormais dans les recommandations.

#### Champs pré-agrégés Tableau Pulse dans les définitions de métriques

Lors de la création d’une définition, vous pouvez désormais sélectionner un champ pré-agrégé dans la source de données et l’utiliser comme mesure.

#### Affichage des filtres appliqués par Tableau Pulse pour les métriques

Lorsque vous visitez la page Exploration des insights d’une métrique, les filtres spécifiques appliqués à cette métrique sont désormais indiqués au-dessus du graphique.

#### Options de navigation améliorées de Tableau Pulse

La fonction Sparkle de Tableau Pulse (coin supérieur gauche de la page Exploration des insights) comprend désormais des options déroulantes pour accéder à la page d’accueil de Tableau Cloud et aux métriques suivies.

#### Questions ad hoc de Tableau Pulse pour obtenir des insights

Dans l’expérience guidée des insights, cliquez sur le bouton Demander et saisissez vos propres questions liées aux insights qui sont apparus pour une métrique. Recevez des suggestions avec correspondance sémantique pour obtenir plus d’insights. Pour plus d’informations, consultez [Approche de Tableau Pulse en matière de traitement du langage naturel avec Q&R pour autonomiser les utilisateurs](https://www.tableau.com/fr-fr/blog/how-tableau-pulse-approaches-nlp-with-qa).

Ajouté en février 2024

#### Suivi des métriques Tableau Pulse

Ajustez les valeurs des filtres et suivez différentes métriques basées sur la même définition. Lorsque vous suivez une métrique, les sélections de période temporelle et de filtres sont conservées dans votre page d’accueil et vos synthèses Tableau Pulse. Pour plus d’informations, consultez [Suivre les métriques](https://help.tableau.com/current/online/fr-fr/pulse_explore_metrics.htm#follow).

#### Insights guidés Tableau Pulse

Tableau Pulse fournit un moyen d’explorer vos données en proposant des questions pour chaque insight qu’il détecte dans une métrique. Lorsque vous cliquez sur les questions suggérées concernant vos données, les réponses sont révélées dans des graphiques faciles à lire avec des insights sur les données sous-jacentes. Pour plus d’informations, consultez [Explorer les métriques en détail, ajuster la plage temporelle ou appliquer des filtres](https://help.tableau.com/current/online/fr-fr/pulse_explore_metrics.htm#explore-detail).

#### Plate-forme Insights de Tableau Pulse

La plate-forme Insights de Tableau Pulse détecte les facteurs déterminants, les tendances, les contributeurs et les valeurs atypiques pour les métriques. Elle signale et décrit de manière proactive les insights en utilisant le langage naturel et des explications visuelles. Pour en savoir plus, consultez la rubrique [Plate-forme Insights et types d’insights dans Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_insights_platform_insight_types.htm).

#### Résumés d’insights Tableau Pulse

Tableau Pulse examine les métriques que vous suivez et utilise IA dans Tableau pour résumer les insights les plus importants. Les résumés d’insights s’appuient sur un modèle de langage de grande taille (LLM) pour fournir un aperçu personnalisé en langage ordinaire. IA dans Tableau repose sur la Couche de confiance Einstein, ce qui signifie qu’il permet des expériences basées sur une IA fiable, éthique et ouverte, sans compromettre la sécurité et la confidentialité des données. Pour plus d’informations, voir [Les résumés d’insights mettent en évidence les métriques qui présentent un intérêt particulier](https://help.tableau.com/current/online/fr-fr/pulse_insights_platform_insight_types.htm#insight-summaries).

#### Couche de métriques Tableau Pulse

La couche de métriques fournit une source unique de vérité pour vos données. Créez des définitions de métrique pour spécifier les métadonnées principales sur lesquelles les métriques sont basées, puis ajustez les filtres et les options de temps pour créer des métriques destinées à différents groupes d’abonnés. Pour plus d’informations, consultez [Créer des métriques avec Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm).

#### Métriques recommandées par Tableau Pulse pour les tableaux de bord

Prenez une longueur d’avance dans la création de métriques en sélectionnant les métriques recommandées affichées pour les tableaux de bord Tableau. Pour plus d’informations, consultez [Ajouter des métriques aux tableaux de bord et créer des métriques à partir de tableaux de bord](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#recommended-metrics).

#### Paramètre de déploiement Tableau Pulse

Choisissez de déployer Tableau Pulse pour un seul groupe d’utilisateurs ou pour tous les utilisateurs de votre site Tableau. Pour plus d’informations, consultez [Déployer Tableau Pulse pour votre site](https://help.tableau.com/current/online/fr-fr/pulse_set_up.htm#site-setting).

#### Paramètre des résumés d’insights Tableau Pulse

Vous pouvez activer ou désactiver les résumés d’insights indépendamment du paramètre de site utilisé pour déployer Tableau Pulse. Pour plus d’informations, consultez [IA dans Tableau pour Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_set_up.htm#tableau-ai).

#### Prise en charge du calendrier fiscal Tableau Pulse

Tableau Pulse reflète désormais les calendriers fiscaux qui ont été définis sur une source de données ou sur des champs spécifiques d’une source de données. Pour plus d’informations, consultez [Comment les calendriers fiscaux fonctionnent avec les métriques](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#fiscal).

#### Console Administrateur de Tableau Pulse

Les métadonnées Tableau Pulse ont été ajoutées aux sources de données Contenu du site, Utilisateurs et Abonnements pour la Console Administrateur. Les administrateurs peuvent utiliser ces sources de données pour en savoir plus sur les définitions et les métriques d’un site. Pour plus d’informations, consultez [Utiliser la Console Administrateur pour créer des vues personnalisées](https://help.tableau.com/current/online/fr-fr/adminview_insights.htm).

#### Comparaison temporelle principale Tableau Pulse

Vous pouvez désormais définir une comparaison temporelle principale dans le cadre d’une définition de métrique, et toutes les métriques basées sur la définition utiliseront cette comparaison dans les synthèses et les insights. Pour plus d’informations, consultez [Définir la valeur de la métrique](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#Define).