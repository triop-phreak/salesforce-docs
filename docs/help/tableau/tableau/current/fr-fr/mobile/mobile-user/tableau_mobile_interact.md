---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 37354f900d06b3fdcadfff05bbd4a15f5c01c659f7c113ce48f22495510e04e4
title: Interagir avec les données sur Tableau Mobile
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/mobile/mobile-user/tableau_mobile_interact.md
canonical_url: https://help.tableau.com/current/mobile/mobile-user/fr-fr/tableau_mobile_interact.htm
source_site: help.tableau.com
content_type: documentation
content_hash: da83ba6fef0b74362dbcbed753f60e7c8ee9c6e857a2644ab969cebbecaff87c
description: Tableau Mobile vous permet d’interagir avec des vues et des métriques qui sont publiées sur Tableau Server et Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Interagir avec les données sur Tableau Mobile

Tableau Mobile vous permet d’interagir avec des vues et des métriques qui sont publiées sur Tableau Server et Tableau Cloud.

## Rester à jour avec vos métriques Tableau Pulse

**Remarque :** Tableau Pulse est disponible pour Tableau Cloud exclusivement. Si vous ne voyez pas Tableau Pulse, demandez à votre administrateur de l’activer pour votre site. Pour plus d’informations sur Tableau Pulse, consultez [À propos de Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_intro.htm).

Accédez aux métriques Tableau Pulse que vous suivez sur Tableau Mobile et consultez des insights sur vos données chaque fois que vous en avez besoin. Tableau Pulse est disponible pour Tableau Cloud et combine une couche de métriques, dans laquelle les membres de votre organisation définissent les chiffres clés à suivre, avec une plate-forme d’insights qui vous informe sur les tendances, les valeurs atypiques et d’autres modifications apportées à ces métriques. Pour plus d’informations sur l’utilisation de Tableau Pulse sur Tableau Cloud, consultez [Explorer les métriques avec Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_explore_metrics.htm) et [Créer des métriques avec Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm).

Pour ouvrir Tableau Pulse, depuis la barre de navigation, sélectionnez Pulse. Lorsque vous ouvrez Tableau Pulse, vous voyez un résumé des principales insights sur vos métriques, ainsi que le feed de toutes les métriques que vous suivez. Les insights et les métriques présentées sur cet écran sont stockées hors ligne, afin que vous puissiez voir les valeurs les plus récentes de vos métriques, même hors connexion. Si vous ne voyez pas d’aperçu hors ligne, il se peut que votre administrateur ait désactivé cette fonction.

![Écran d’accueil de Tableau Pulse](/tableau/current/fr-fr/mobile/mobile-user/fr-fr/Img/pulse_mobile_home_revamp_insight_summary.png)

Vous ne verrez pas de métriques si vous n’en suivez aucune. Pour trouver les métriques à suivre, connectez-vous à Tableau Cloud avec un navigateur Web et visitez Tableau Pulse pour parcourir toutes les métriques de votre site. Pour plus d’informations,consultez [Prise en main de Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_explore_metrics.htm#get-started-with-tableau-pulse). Si vous possédez un rôle sur le site Creator, Administrateur de site - Explorer ou Explorer (peut publier), vous pouvez également créer des définitions de métriques dans Tableau Cloud. Pour plus d’informations, consultez [Créer une définition de métrique](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#create-a-metric-definition).

### Explorer les insights

Appuyez sur une métrique pour ouvrir son écran d’exploration des insights. Toutes les métriques que vous sélectionnez dans une synthèse Slack ou par e-mail s’ouvrent également automatiquement dans l’écran d’exploration des informations dans Tableau Mobile. Sur l’écran d’exploration des insights, vous pouvez basculer entre l’onglet de présentation, qui affiche la valeur de la métrique au cours de la période en cours, et l’onglet de répartition, qui montre comment les différentes dimensions contribuent à la valeur.

![Écran d’exploration des insights de métriques](/tableau/current/fr-fr/mobile/mobile-user/fr-fr/Img/pulse_mobile_metric.png)

Sous la section de présentation et de répartition, sélectionnez parmi les questions suggérées pour en savoir plus sur les facteurs à l’origine des modifications de vos données. Si des modifications inhabituelles sont apportées à vos données, Tableau Pulse les présente également ici.

![Questions et réponses sur les insights](/tableau/current/fr-fr/mobile/mobile-user/fr-fr/Img/pulse_mobile_qa.png)

### Ajuster les filtres de métriques

1. Ouvrez la métrique que vous souhaitez filtrer.
2. Sélectionnez l’icône de modification à côté des filtres actuels.
3. Ajustez la période et sélectionnez les champs pour filtrer les dimensions répertoriées.  
    ![Options de filtre de métriques](/tableau/current/fr-fr/mobile/mobile-user/fr-fr/Img/pulse_mobile_filters.png)
4. Sélectionnez Appliquer les filtres.

Chaque métrique dans Tableau Pulse représente une combinaison unique de période et de filtres. Lorsque vous filtrez une métrique, Tableau Pulse crée une nouvelle métrique avec ces filtres appliqués s’il n’en existe pas déjà une. Les abonnés de la métrique précédente ne sont pas reportés sur la nouvelle métrique. Pour suivre la nouvelle métrique dans vos synthèses par e-mail et Slack et sur votre onglet Tableau Pulse, abonnez-vous.

### Gérer les abonnés

Les abonnés à une métrique voient cette métrique sur leur page d’accueil Tableau Pulse et dans les synthèses par Slack et par e-mail.

#### Ajouter des abonnés

1. Dans la métrique que vous souhaitez gérer, sélectionnez le menu Actions (...).
2. Sélectionnez Gérer les abonnés.
3. Saisissez les noms des utilisateurs ou des groupes que vous souhaitez ajouter, puis sélectionnez Ajouter.

Si vous ajoutez des utilisateurs à une métrique en tant que membres d’un groupe, ils ne pourront pas se supprimer individuellement. Pour donner aux utilisateurs le contrôle des métriques qu’ils suivent, ajoutez-les en tant qu’individus.

#### Supprimer des abonnés

1. Dans la métrique que vous souhaitez gérer, sélectionnez le menu Actions (...).
2. Sélectionnez Gérer les abonnés.
3. Faites un balayage vers la gauche sur le nom que vous souhaitez supprimer, puis sélectionnez Supprimer.

### Partager des métriques

Pour partager un lien vers une métrique, appuyez sur l’icône de partage en haut de l’écran. Ce bouton ouvre les options de partage pour votre appareil mobile. Tableau Pulse ne prend actuellement pas en charge le partage avec d’autres utilisateurs via l’option Tableau décrite sous [Partager un contenu](#share).

![Option Partager la métrique](/tableau/current/fr-fr/mobile/mobile-user/fr-fr/Img/pulse_mobile_share.png)

### Personnaliser l’onglet Pulse

Vous pouvez personnaliser l’onglet Tableau Mobile Pulse en triant et en regroupant les métriques. Triez les métriques en fonction de la date à laquelle vous vous êtes abonné à la métrique ou regroupez les métriques qui partagent une définition de métrique ou une source de données.

1. Dans l’onglet Pulse, sélectionnez l’icône de tri.  
    ![Icône de flèche de tri](/tableau/current/fr-fr/mobile/mobile-user/fr-fr/Img/pulse_mobile_sort.png)
2. Sélectionnez la manière dont vous souhaitez que vos métriques soient triées, par exemple, regroupées par définition de métrique et ordre croissant.
3. Sélectionnez Appliquer pour utiliser cet ordre de tri uniquement sur Tableau Mobile, ou sélectionnez Définir l’ordre par défaut pour appliquer également cet ordre de tri à votre page d’accueil Web Tableau Pulse, à votre synthèse Slack et à votre synthèse par e-mail.

### Vérifier vos alertes

Vous recevez une alerte lorsqu’une métrique que vous suivez franchit une plage de seuil défavorable ou présente une nouvelle tendance défavorable. Pour en savoir plus sur les alertes, consultez [Recevoir des alertes Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_alerts.htm).

1. Dans l’onglet Pulse, sélectionnez l’icône d’alertes en haut à droite.
    
    ![Icône d’alertes Pulse](/tableau/current/fr-fr/mobile/mobile-user/fr-fr/Img/pulse_mobile_alert_icon.png)
2. L’onglet Toutes les alertes affiche les alertes des dernières 24 heures. Pour voir les métriques pour lesquelles vous avez désactivé les alertes, sélectionnez l’onglet Alertes désactivées.

### Gérer les alertes pour une métrique

Vous pouvez contrôler si vous recevez des alertes pour des métriques individuelles.

#### Désactiver les alertes

1. Dans l’onglet Toutes les alertes, balayez l’écran vers la gauche sur une métrique.
2. Sélectionnez Désactiver. Cette option désactive toutes les alertes pour cette métrique.

#### Activer les alertes

1. Dans l’onglet Alertes désactivées, balayez vers la gauche sur une métrique.
2. Sélectionnez Activer.

### Configurer le widget Tableau pour afficher les métriques sur votre écran d’accueil

Le widget Tableau affiche jusqu’à deux de vos métriques Pulse préférées. Pour en savoir plus sur l’ajout de widgets sur votre appareil, consultez [Ajouter, modifier et supprimer des widgets sur l’iPhone](https://support.apple.com/fr-fr/guide/iphone/iphb8f1bf206/26/ios/26) dans le guide de l’utilisateur de l’iPhone et [Ajouter des applications, des raccourcis et des widgets aux écrans d'accueil](https://support.google.com/android/answer/9450271) dans l’aide d’Android.

1. Dans le panneau de navigation de Tableau Mobile, sélectionnez Options de widget.
    
    ![Panneau de navigation mobile avec les options de widget en surbrillance](/tableau/current/fr-fr/mobile/mobile-user/fr-fr/Img/pulse_mobile_options1.png)
2. Les métriques sous Ordre d’affichage apparaissent sur le widget. Les métriques sous la liste du widget correspondent à vos autres métriques préférées. Sélectionnez l’icône ≡ pour déplacer une métrique vers le haut ou vers le bas. Si vous ne voyez aucune métrique sur cet écran, ajoutez les métriques que vous suivez à vos favoris en sélectionnant l’icône en forme d’étoile sur une métrique.
    
    ![Options de widget affichant les métriques de temps de conversation et d’attente dans la section d’affichage](/tableau/current/fr-fr/mobile/mobile-user/fr-fr/Img/pulse_mobile_options2.png)
3. Dans le coin supérieur droit des options de widget, cliquez sur l’icône Paramètres.
4. Désactivez le verrouillage de l’application et activez l’option Activer les aperçus hors ligne. Ces paramètres doivent être configurés de cette manière pour que le widget Tableau se synchronise avec vos données. Si ces paramètres sont activés ou désactivés par l’administrateur, adressez-vous à votre administrateur Tableau pour obtenir de l’aide.
    
    ![Écran de paramètres spécifiques aux widgets pour le verrouillage de l’application et l’activation des aperçus hors ligne](/tableau/current/fr-fr/mobile/mobile-user/fr-fr/Img/pulse_mobile_options3.png)
5. Si vous avez un appareil iOS, vous verrez s’afficher un paramètre supplémentaire **Accès au système**. Activez ce paramètre pour permettre au widget Pulse de se synchroniser avec vos données lorsque votre appareil est verrouillé.

### Masquer et afficher les recommandations Tableau Pulse

La section Recommandations de l’onglet Pulse affiche les métriques de tendance. Vous pouvez choisir de masquer ou d’afficher cette section.

1. Pour masquer la section Recommandations, dans l’onglet Pulse, sélectionnez le signe X sur la fiche Recommandations pour vous.
2. Pour rétablir la section Recommandations, ouvrez les paramètres de Tableau Mobile, puis sélectionnez Afficher les recommandations Pulse.

## Interagir avec des classeurs et des vues hors ligne

Tableau Mobile stocke les aperçus interactifs des classeurs et des vues auxquels vous pouvez accéder hors connexion. De cette façon, si vous voyagez et n’avez pas de connexion, vous êtes toujours en mesure de voir vos données. Ces aperçus affichent la dernière date de synchronisation. Vous pouvez donc savoir s’ils sont à jour.

Des aperçus sont générés pour les classeurs et les vues que vous avez définis comme page de démarrage, ceux qui sont répertoriés dans vos favoris, et ceux qui se trouvent dans des collections ajoutées à vos favoris.

Les aperçus vous permettent de faire défiler, d’effectuer un panoramique et un zoom sur une visualisation, de voir les infobulles de données et de surligner des repères. Les fonctionnalités suivantes ne sont toutefois pas disponibles : filtrage, infobulles combinées pour plusieurs repères sélectionnés, infobulle dans une visualisation et analyses avancées telles que les courbes de tendance et des lignes de référence.

Lorsque vous êtes en ligne, ces aperçus s’affichent alors que la dernière vue se charge. Une fois le chargement terminé, vous passez automatiquement de l’aperçu à la vue la plus récente. Si vous interagissez avec l’aperçu, cette transition n’a pas lieu. Vous ne perdez donc pas l’analyse que vous avez réalisée. Lorsque vous êtes prêt à voir la vue la plus récente, sélectionnez la flèche en bas de page pour passer à la vue.

![Une visualisation avec un message en bas indiquant que la dernière vue est disponible et quand elle a été synchronisée pour la dernière fois.](/tableau/current/fr-fr/mobile/mobile-user/fr-fr/Img/mobile_latest_view.png)

Si le chargement échoue, un message d’erreur s’affiche en proposant d’accéder aux détails de l’erreur. Assurez-vous d’avoir une connexion Internet et d’être sur votre VPN d’entreprise, si nécessaire, pour charger la vue la plus récente.

Vous pouvez activer ou désactiver les aperçus interactifs dans les paramètres de l’[application](https://help.tableau.com/current/mobile/mobile-user/fr-fr/tableau_mobile_get_started.htm#Change). Gardez à l’esprit que les administrateurs Tableau Server désactivent parfois les aperçus interactifs à l’échelle de l’entreprise. Des vues particulièrement complexes peuvent être rendues sous forme d’images même si les aperçus interactifs sont pris en charge. Votre administrateur peut modifier le seuil de complexité. Si vous voyez fréquemment des images statiques, demandez à votre administrateur Tableau d’[ajuster les paramètres de rendu côté client](https://help.tableau.com/current/mobile/mobile-admin/fr-fr/admin_mobile_snapshots.htm#optimize-clientside-rendering-with-tableau-server).

## Ajuster et comparer des métriques (supprimé)

**Suppression de l’ancienne fonctionnalité Métriques**

L’ancienne fonctionnalité Métriques de Tableau sera supprimée de Tableau Cloud en février 2024 et de Tableau Server version 2024.2. En octobre 2023, Tableau a supprimé la possibilité d’intégrer d’anciennes métriques dans Tableau Cloud et Tableau Server version 2023.3. Avec Tableau Pulse, nous avons développé une expérience améliorée pour suivre les métriques et poser des questions sur vos données. Pour plus d’informations, consultez [Créer des métriques avec Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm) pour en savoir plus sur la nouvelle expérience et [Créer et dépanner des métriques (supprimé)](https://help.tableau.com/current/online/fr-fr/metrics_create.htm) au sujet de la fonctionnalité supprimée.

Cette section fait référence à la fonctionnalité de métriques héritées. Pour plus d’informations sur les métriques Tableau Pulse sur Tableau Mobile, consultez [Rester à jour avec vos métriques Tableau Pulse](#pulse).

Les métriques vous aident à suivre les données des chiffres clés, par exemple les ventes hebdomadaires. Optimisées pour les appareils mobiles, les métriques sont faciles à comprendre en un coup d’œil. Pour plus d’informations sur les métriques, consultez [Créer et dépanner des métriques](https://help.tableau.com/current/pro/desktop/fr-fr/metrics_create.htm).

Les métriques offrent une fonctionnalité, disponible uniquement sur Tableau Mobile, qui vous permet d’ajuster la plage de dates affichée sur la chronologie de la métrique et de modifier la comparaison. Ces ajustements vous aident à vous concentrer sur les données les plus importantes.

1. Ouvrez une métrique et sélectionnez le bouton Ajuster et comparer. Ce bouton n’apparaît que pour les métriques associées à une chronologie.
2. Sous Plage de dates, sélectionnez la plage à afficher dans la chronologie.
3. Sous Comparer par rapport à, sélectionnez la date à laquelle vous souhaitez comparer la valeur actuelle ou sélectionnez Aucune comparaison. Ce choix affecte la valeur de modification indiquée sous la valeur de la métrique.
4. Pour afficher une ligne de comparaison sur la chronologie de la métrique, activez Afficher la ligne de comparaison.
5. Sélectionnez le bouton Précédent pour afficher vos modifications appliquées à la métrique.

![Tableau de comparaison entre deux années de données métriques](/tableau/current/fr-fr/mobile/mobile-user/fr-fr/Img/mobile_metrics_comparison.png)

### Les métriques affichent les données du point de vue de leur propriétaire

Lorsque vous examinez une métrique, les nombres affichés pour une mesure peuvent être différents des nombres que vous voyez sur la vue connectée. En effet, certaines vues filtrent les données en fonction des informations d’identification de l’observateur. Les informations d’identification du propriétaire sont utilisées lors de l’obtention des données pour une métrique, de sorte que vous voyez les données du point de vue du propriétaire.

## Partager un contenu

Lorsque vous partagez un contenu directement avec d’autres utilisateurs via Tableau, ces derniers reçoivent une notification avec un lien vers ce contenu, et le contenu est également ajouté à Partagé avec moi, afin qu’ils puissent le retrouver facilement plus tard. Les notifications peuvent être envoyées par e-mail, dans le centre de notifications intégré à l’application ou dans l’application Tableau pour Slack si le site est connecté à un espace de travail Slack.

Pour partager directement via Tableau :

1. Sur le contenu à partager, sélectionnez l’icône de partage.
2. Sélectionnez Avec des personnes via Tableau. Les métriques Tableau Pulse ne prennent pas en charge le partage avec d’autres utilisateurs via l’option Tableau.  
    ![Menu des options de partage](/tableau/current/fr-fr/mobile/mobile-user/fr-fr/Img/mobile_share_options.png)
3. Entrez le nom ou le nom d’utilisateur de la personne avec laquelle vous souhaitez partager, puis sélectionnez l’utilisateur dans la liste. Cette personne doit avoir un compte sur votre site Tableau.
4. Sélectionnez la flèche d’envoi.

Les options de partage répertoriées sous Autres options vous permettent de copier le lien vers le contenu ou d’envoyer le lien via d’autres applications tierces que vous avez installées. Par contre, elles n’envoient pas de notification dans l’application Tableau ou Slack et le contenu n’apparaîtra pas dans le dossier Partagé avec moi du destinataire.

Le partage dans Tableau n’accorde pas au destinataire l’autorisation d’afficher le contenu partagé. Les utilisateurs peuvent demander l’accès au contenu qu’ils ne sont pas autorisés à afficher, si la demande d’accès est activée pour votre site. Les autorisations ne peuvent pas être configurées dans Tableau Mobile. Utilisez Tableau Cloud ou Tableau Server dans un navigateur Web. Pour plus d’informations, consultez [Autorisations](https://help.tableau.com/current/server/fr-fr/permissions.htm).

## Lien d’une vue à une autre

Les liens d’une vue Tableau vers une autre vue s’ouvrent directement dans Tableau Mobile plutôt que dans un navigateur. Vous n’avez donc pas besoin de revenir à l’application. Vous apprécierez tout particulièrement cette fonction si votre entreprise utilise des groupes de liens de tableau de bord pour accéder à d’autres contenus Tableau.

## Ouvrir des liens externes vers des vues et des métriques

Si une personne vous envoie un lien vers une vue ou une métrique, ou si vous recevez un e-mail de notification contenant un lien, vous pouvez ouvrir le lien directement dans Tableau Mobile. Il suffit de sélectionner le lien, et il sera ouvert soit dans l’application, soit dans un navigateur Web avec redirection automatique vers l’application. Si une invite vous demande l’autorisation d’ouvrir le lien dans Tableau Mobile, acceptez l’invite.

Si vous ouvrez un lien pour une version de Tableau Server antérieure à la version 2020.2 ou si votre administrateur Tableau a désactivé cette fonctionnalité, le lien ne s’ouvrira pas automatiquement dans l’application. Au lieu de cela, le lien s’ouvrira dans un navigateur Web, et vous pourrez sélectionner la bannière Ouvrir dans Tableau Mobile pour l’ouvrir dans l’application.

![Open in Tableau Mobile banner](/tableau/current/fr-fr/mobile/mobile-user/fr-fr/Img/mobile_open_banner.png)

Pour plus d’informations, consultez [Contrôler les liens ciblés pour Tableau Mobile](https://help.tableau.com/current/mobile/mobile-admin/fr-fr/admin_mobile_links.htm).