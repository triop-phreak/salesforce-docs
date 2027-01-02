---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 16778e1a8287cfce1553ad7081e5ba977ae39bd8cb43841ac3ba389018e576b8
title: Suivre les métriques et gérer les abonnés dans Tableau Pulse
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/pulse_manage_followers.md
canonical_url: https://help.tableau.com/current/online/fr-fr/pulse_manage_followers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d6b2f32244c8ed7b6dc66ce5d606389f1d6ba6208937fd57931d1d025123b403
description: How to add and remove followers for metrics in Tableau Pulse.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Suivre les métriques et gérer les abonnés dans Tableau Pulse

Vous suivez les métriques Tableau Pulse en vous y abonnant. Les abonnés sont spécifiques à chaque métrique, et non à une définition de métrique. De cette façon, vous pouvez suivre les métriques adaptées à votre rôle et recevoir uniquement des insights pertinents. Chaque fois que vous filtrez une métrique, vous créez une nouvelle métrique s’il n’existe pas déjà une métrique avec cette combinaison de filtres. Les abonnés ne sont pas reportés depuis la métrique précédente que vous consultiez. Vous n’avez donc pas besoin de vous abonner à la nouvelle métrique. Pour plus d’informations sur la création de métriques, consultez [Créer des métriques](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#create-metrics).

## Suivre les métriques

1. Ouvrez la métrique que vous souhaitez suivre.
2. Sélectionnez S’abonner. Vous pouvez également sélectionner le menu Plus d’actions (...) dans une fiche de métrique, puis choisir S’abonner.

Vous verrez cette métrique sur votre page d’accueil Tableau Pulse et dans les synthèses. Pour plus d’informations sur la configuration de vos synthèses, consultez [Gérer votre synthèse Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_explore_metrics.htm#manage-digest).

Lorsque vous suivez deux métriques ou plus, Tableau Pulse fournit un résumé d’insights dans des synthèses et sur la page d’accueil de Tableau Pulse pour vous aider à obtenir rapidement les dernières mises à jour pour vos métriques. Pour que ces résumés s’affichent, votre administrateur Tableau doit activer le paramètre de site pour les résumés d’insights. Pour plus d’informations, consultez [Activer les résumés d’insights des métriques](https://help.tableau.com/current/online/fr-fr/pulse_set_up.htm#pulse-insight-summaries).

## Se désabonner de métriques

1. Ouvrez la métrique que vous ne souhaitez plus suivre.
2. Sélectionnez Abonné. Vous pouvez également sélectionner le menu Plus d’actions (...) dans une fiche de métrique, puis choisir Se désabonner.

Lorsque vous vous désabonnez d’une métrique, cette dernière n’apparaît plus sur votre page d’accueil Tableau Pulse ni dans vos synthèses. Si vous suivez une métrique en tant que membre d’un groupe d’utilisateurs, vous ne pouvez pas vous désabonner de la métrique individuellement. Le groupe doit être supprimé de la liste des abonnés. Pour plus d’informations, consultez [Supprimer des abonnés](#remove).

## Ajouter des abonnés

Vous pouvez ajouter d’autres utilisateurs ou groupes en tant qu’abonnés à une métrique.

1. Ouvrez la métrique à laquelle vous souhaitez ajouter des abonnés.
2. Sélectionnez le bouton Abonnés.
3. Dans la zone de recherche, saisissez le nom de l’utilisateur ou du groupe que vous souhaitez ajouter.
4. Sélectionnez Ajouter.

Si vous ajoutez des utilisateurs à une métrique en tant que membres d’un groupe, ils ne pourront pas se supprimer individuellement. Si vous souhaitez que les utilisateurs aient le contrôle des métriques qu’ils suivent, ajoutez-les en tant qu’individus.

## Supprimer des abonnés

1. Ouvrez la métrique dont vous souhaitez supprimer des abonnés.
2. Sélectionnez le bouton Abonnés.
3. À côté du nom de l’abonné, sélectionnez Supprimer.

Les abonnés ne sont pas notifiés s’ils sont supprimés d’une métrique. Soyez donc prudent lorsque vous supprimez des groupes d’abonnés. Les utilisateurs d’un groupe qui reçoivent plus de synthèses qu’ils ne le souhaitent de Tableau Pulse peuvent désactiver les synthèses pour un canal ou réduire la fréquence des synthèses en ajustant leurs préférences. Les utilisateurs peuvent également désactiver les alertes pour des métriques individuelles. Pour plus d’informations, consultez [Gérer votre synthèse Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_explore_metrics.htm#manage-digest) et [Désactiver les alertes pour une métrique](https://help.tableau.com/current/online/fr-fr/pulse_alerts.htm#turn-off).