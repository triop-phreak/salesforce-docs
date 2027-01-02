---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 07b01b91c4da38fd177edc10d45279a5db0933bf09c37b8a8e104485811d756f
title: Métriques de capacité dans Tableau Cloud Manager
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/cloud_manager_capacity_metrics.md
canonical_url: https://help.tableau.com/current/online/fr-fr/cloud_manager_capacity_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 98f5ff1f2f1a2696f14e57d753292143d4280224c24da2deb14d0b9697d71820
description: Monitor capacity metrics in Tableau Cloud Manager to see how site capacity resources are consumed over time.
---
[Passer au contenu principal](#main-content)

# Métriques de capacité dans Tableau Cloud Manager

Les métriques de capacité dans Tableau Cloud Manager (TCM) fournissent aux administrateurs cloud une visibilité sur la façon dont les ressources de capacité du site sont consommées au fil du temps. Elles vous aident à identifier à quel moment un site approche de ses limites, à déterminer si une utilisation intensive est une tendance régulière ou un événement isolé, et à décider s’il faut procéder à une réallocation de capacité.

Vous pouvez consulter et surveiller les métriques de capacité à deux endroits dans TCM :

- **Page Capacités :** affiche les données de consommation des dernières 24 heures pour tous les sites du locataire.
- **Page Métriques de capacité :** affiche des données de tendance plus détaillées sur les dernières 24 et 48 heures pour un site spécifique, y compris des métriques de simultanéité supplémentaires.

## Métriques de capacité dans la page Capacités

La page Capacités affiche une vue d’ensemble de l’allocation et de la consommation des ressources sur tous les sites du locataire. Les données affichées reflètent les dernières 24 heures.

Le tableau de bord de gestion de la capacité sur la page Capacités indique quelle quantité de la capacité disponible est allouée à chaque site et quelle quantité est actuellement consommée. Chaque ligne de site affiche les valeurs d’utilisation ainsi que la limite configurée par type de capacité. La consommation est mise en surbrillance avec des indicateurs jaunes ou orange lorsque la consommation atteint les seuils définis par Tableau.

Pour plus d’informations sur ces indicateurs, consultez la section [Indicateurs d’avertissement, critiques et d’erreur](#indicators) ci-dessous.

## Métriques de capacité dans la page Métriques de capacité

La page Métriques de capacité affiche des données de consommation plus détaillées pour un site spécifique, couvrant les dernières 24 et 48 heures. Cette période supplémentaire vous aide à faire la distinction entre des pics isolés et une tendance potentielle.

Accédez à la page Métriques de capacité :

1. Connectez-vous à [Tableau Cloud Manager](https://cloudmanager.tableau.com/) en tant qu’administrateur cloud.
2. Dans le volet de navigation gauche, accédez à la page Capacités.
3. Dans le tableau de bord Gestion de la capacité, cliquez sur le site pour lequel vous souhaitez examiner les métriques.
    
    ![Image de la page Métriques de capacité dans TCM.](/tableau/current/fr-fr/online/fr-fr/Img/tcm_ccm_homepage_metrics.png)

**Remarque :** vous pouvez utiliser divers outils d’administration et journaux d’activité, ainsi que des données de métriques de capacité, pour corréler des activités spécifiques sur votre site avec la consommation globale de la capacité de votre site. Ce type d’information est disponible pour les extraits simultanés, les abonnements simultanés et les flux simultanés.

Les métriques suivantes sont disponibles en fonction du type de capacité.

### Métriques de capacité de simultanéité

Les métriques de capacité de simultanéité s’appliquent aux tâches en arrière-plan : actualisations d’extrait simultanées, abonnements simultanés et flux simultanés. Elles mesurent la durée de la capacité de travaux simultanés d’un site qui a été pleinement utilisée.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Métrique de capacité</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Description</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Ce qu’elle indique</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Simultanéité maximale soutenue</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Le pourcentage de temps le plus élevé au cours d’une période d’une heure où la capacité de simultanéité a été entièrement utilisée.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Met en évidence la consommation de pointe ou une capacité insuffisante.<p><b>Important&nbsp;:</b> une valeur de simultanéité maximale soutenue supérieure à 0&nbsp;% indique que la capacité de simultanéité maximale a été atteinte à un moment donné. Des pourcentages plus élevés signifient que la consommation maximale s’est produite de manière soutenue, ce qui peut avoir un impact sur le temps d’exécution des tâches et la fourniture de données à jour aux utilisateurs.</p><p><b>Exemple</b><br>Supposons que votre site comporte 500&nbsp;travaux d’abonnement qui doivent s’exécuter le lundi à 9&nbsp;heures. Étant donné que les 500&nbsp;abonnements sont envoyés pour s’exécuter en même temps, la simultanéité maximale est atteinte. Au fur et à mesure que chaque abonnement est envoyé, un nouveau le remplace, en conservant la limite de simultanéité entièrement utilisée pendant 30&nbsp;minutes consécutives. Au bout de 30&nbsp;minutes, la simultanéité maximale n’est plus utilisée et le reste de l’abonnement est exécuté. Lorsque vous vérifiez les métriques de capacité pour les abonnements, vous voyez 50 % pour la métrique de capacité parce que pendant 30 des 60&nbsp;minutes d’une fenêtre horaire donnée, la capacité de simultanéité pour les abonnements a été entièrement utilisée.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Simultanéité médiane soutenue</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Valeur médiane du pourcentage de temps au cours d’une période d’une heure pendant laquelle la capacité de simultanéité a été pleinement utilisée.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ignore les valeurs atypiques et reflète la charge typique sur le système. Utilisez cette métrique pour comprendre si une simultanéité élevée est normale ou une exception.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="font-weight: bold;">Simultanéité moyenne soutenue</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Valeur moyenne du pourcentage de temps au cours d’une période d’une heure pendant laquelle la capacité de simultanéité a été entièrement utilisée.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Sensible aux valeurs atypiques&nbsp;; reflète la tendance générale de la charge sur le système. Comparez avec la médiane pour déterminer si les pics faussent la moyenne.</td></tr></tbody></table>

### Métriques d’utilisation

Les métriques de capacité d’utilisation s’appliquent aux types de capacité à débit limité : API Extrait, API Publication et API VizQL Data Service. Elles mesurent la part de votre allocation horaire d’appels API qui a été utilisée.

Dans le modèle de licences basé sur la capacité, les métriques de capacité d’utilisation incluent les visualisations (y compris les appels d’API VDS) et les synthèses Pulse. Les métriques de capacité des visualisations mesurent la part de votre allocation horaire d’appels qui a été utilisée. Les métriques de capacité des synthèses Pulse mesurent la part de votre allocation quotidienne d’appels qui a été utilisée.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Métrique de capacité</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Description</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Ce qu’elle indique</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><b>Utilisation de la capacité maximale</b></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Le pourcentage le plus élevé de capacité utilisée sur une période d’une heure.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Met en évidence des taux d’appels élevés ou une capacité insuffisante. Des valeurs élevées peuvent indiquer que les appels risquent d’échouer.</td></tr></tbody></table>

## Indicateurs d’avertissement, critiques et d’erreur

Les pages Capacités et Métriques de capacité utilisent des mises en surbrillance pour vous aider à identifier rapidement les sites et les capacités qui nécessitent votre attention. Les plages de seuils qui déclenchent un indicateur diffèrent selon les types de capacité de simultanéité et d’utilisation.

**Remarque :** les indicateurs d’avertissement, critiques et d’erreur de la page Capacités couvrent les dernières 24 heures. Les indicateurs de la page Métriques de capacité s’affichent uniquement sur la fiche Métriques de capacité des 24 dernières heures, et non sur la fiche Métriques de capacité des 48 dernières heures.

### Indicateur jaune - Avertissement

![Image de l’indicateur jaune (avertissement).](/tableau/current/fr-fr/online/fr-fr/Img/tcm_ccm_indicator_yellow.png)

- **Type de capacité de simultanéité :** un indicateur jaune (avertissement) s’affiche lorsque l’utilisation d’un site pour un type de capacité atteint 50 %-75 % de la saturation soutenue. Il s’agit d’un signe précoce que le site est soumis à une charge importante.
- **Type de capacité d’utilisation :** un indicateur jaune (avertissement) s’affiche lorsque la consommation d’un site pour un type de capacité atteint 85 %-99 % de sa limite allouée. Il s’agit d’un signe précoce que le site effectue un volume élevé d’appels et s’approche de la limite de charge.

Lorsque vous voyez ces indicateurs, pensez à consulter la section [Quand vous voyez des indicateurs d’avertissement, critiques ou d’erreur](#indicators_next_steps) ci-dessous.

### Indicateur orange - Critique

![Image de l’indicateur orange (critique).](/tableau/current/fr-fr/online/fr-fr/Img/tcm_ccm_indicator_orange.png)

- **Type de capacité de simultanéité :** un indicateur orange (critique) s’affiche lorsque l’utilisation d’un site pour un type de capacité atteint 76 %-100 % de la saturation soutenue. À ce niveau, des retards consécutifs dans les tâches en arrière-plan sont susceptibles de se produire et les utilisateurs courent un risque élevé de recevoir des données obsolètes.
- **Type de capacité d’utilisation :** un indicateur orange (critique) s’affiche lorsque la consommation d’un site atteint 100 % de la limite qui lui est allouée. Cela signifie que le site a entièrement épuisé sa capacité disponible pour ce type. Dans ce cas, les appels peuvent être retardés ou échouer, ce qui peut générer des perturbations pour vos utilisateurs.

Lorsque vous voyez ces indicateurs, nous vous recommandons vivement de consulter la section [Quand vous voyez des indicateurs d’avertissement, critiques ou d’erreur](#indicators_next_steps) ci-dessous.

### Indicateur rouge - Erreur

![Image d’indicateur rouge (erreur).](/tableau/current/fr-fr/online/fr-fr/Img/tcm_ccm_indicator_red.png)

- **Tous les types de capacité :** un indicateur rouge (erreur) s’affiche lorsque les limites du site dans l’ensemble dépassent les limites du locataire. Cela peut se produire en cas de modification de la quantité de licences Creator, ce qui entraîne des problèmes de conformité. Ce problème devrait être résolu immédiatement en réaffectant la capacité. Pour plus d’informations, voir [Message « Réduire les limites du site »](https://help.tableau.com/current/online/fr-fr/cloud_manager_capacity.htm#troubleshoot_reduce_limits).

### Quand vous voyez des indicateurs d’avertissement, critiques ou d’erreur

Lorsque vous voyez des surbrillances jaunes, oranges ou rouges dans le tableau de bord de gestion de la capacité, vérifiez la colonne Recommandations .

Les sites affichant Vérifier les limites du site sont candidats à la réallocation de capacité. Lors de la réallocation de capacité, tenez compte des points suivants :

- Cliquez sur le nom du site pour ouvrir la page Métriques de capacité et afficher une vue plus détaillée.
- Pour le site spécifique, cliquez sur le menu Actions et sélectionnez Personnaliser les limites du site. Pour plus d’informations, voir [Capacité gérée dans Tableau Cloud Manager](https://help.tableau.com/current/online/fr-fr/cloud_manager_capacity.htm#allocate).

Les limites de capacité mises en évidence doivent être réduites pour les sites affichant Réduire les limites du site . Pour plus d’informations, voir [Capacité gérée dans Tableau Cloud Manager](https://help.tableau.com/current/online/fr-fr/cloud_manager_capacity.htm#reduce_limits). Pour réduire les limites de capacité, consultez [Capacité gérée dans Tableau Cloud Manager](https://help.tableau.com/current/online/fr-fr/cloud_manager_capacity.htm#allocate).