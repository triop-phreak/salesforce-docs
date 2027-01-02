---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c62321acf0deb3cd8f5b753f3c579c38c5e4db65336ca6ec412a2eac40b7f0c7
title: Métriques de capacité dans Tableau Cloud Manager
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/cloud_manager_capacity_metrics.md
canonical_url: https://help.tableau.com/current/online/fr-ca/cloud_manager_capacity_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8cc160a315b91dbda88b632b5944bad13b0527c15ef8f767702fa79e97ee0fc5
description: Monitor capacity metrics in Tableau Cloud Manager to see how site capacity resources are consumed over time.
---
[Passer au contenu principal](#main-content)

# Métriques de capacité dans Tableau Cloud Manager

Les métriques de capacité de Tableau Cloud Manager (TCM) fournissent aux administrateurs nuagiques une visibilité sur la façon dont les ressources de capacité du site sont consommées au fil du temps. Elles vous aident à identifier à quel moment un site approche de ses limites, à déterminer si son utilisation intensive est une tendance régulière ou un événement isolé, et à décider si les capacités doivent être réaffectées.

Vous pouvez consulter et surveiller les métriques de capacité à deux endroits dans TCM :

- **Page « Capacités » :** Affiche les données de consommation des 24 dernières heures pour tous les sites du locataire.
- **Page « Métriques de capacité » :** Affiche des données plus détaillées sur les tendances des 24 et 48 dernières heures pour un site spécifique, y compris des métriques de simultanéité supplémentaires.

## Métriques de capacité de la page « Capacités »

La page Capacités affiche une vue d’ensemble de l’allocation et de la consommation des ressources sur tous les sites du locataire. Les données affichées reflètent les 24 dernières heures.

Le tableau de bord de gestion des capacités de la page Capacités indique quelle part de la capacité disponible est allouée à chaque site et quelle quantité est actuellement consommée. La ligne de chaque site affiche ses valeurs d’utilisation ainsi que les limites configurées par type de capacité. La valeur de consommation est mise en surbrillance en jaune ou en orange lorsque la consommation atteint des seuils définis par Tableau.

Pour plus d’informations sur ces indicateurs, consultez la section [Indicateurs d’avertissement, critiques et d’erreur](#indicators) ci-dessous.

## Métriques de capacité de la page « Métriques de capacité »

La page Métriques de capacité affiche des données de consommation plus détaillées pour un site spécifique, couvrant les 24 et 48 dernières heures. Cette période supplémentaire vous aide à faire la distinction entre des pics isolés et une tendance potentielle.

Pour accéder à la page Métriques de capacité :

1. Connectez-vous à [Tableau Cloud Manager](https://cloudmanager.tableau.com) en tant qu’administrateur nuagique.
2. Dans le volet de navigation de gauche, accédez à la page Capacités.
3. Dans le tableau de bord de gestion des capacités, cliquez sur le site pour lequel vous souhaitez examiner les métriques.
    
    ![Image de la page « Métriques de capacité » dans TCM.](/tableau/current/fr-ca/online/fr-ca/Img/tcm_ccm_homepage_metrics.png)

**Remarque :** Vous pouvez utiliser divers outils d’administration et journaux d’activité, ainsi que des données de métriques de capacité, pour corréler des activités spécifiques sur votre site avec la consommation globale de la capacité de votre site. Ce type d’information est disponible pour la simultanéité d’extrait, la simultanéité d’abonnement et la simultanéité de flux.

Les métriques suivantes sont disponibles en fonction du type de capacité.

### Métriques de capacité de simultanéité

Les métriques de capacité de simultanéité s’appliquent aux tâches en arrière-plan : simultanéité d’actualisation d’extrait, simultanéité d’abonnement et simultanéité de flux. Elles mesurent la durée de la capacité d’effectuer des tâches simultanées d’un site ayant été pleinement utilisé.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Métriques de capacité</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Descriptions</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Ce qu’elles indiquent</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Simultanéité maximale soutenue</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Le pourcentage de temps le plus élevé au cours d’une période d’une heure où la capacité de simultanéité a été entièrement utilisée.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Met en évidence la consommation maximale ou une capacité insuffisante.<p><b>Important&nbsp;:</b> Une valeur de simultanéité maximale soutenue supérieure à 0&nbsp;% indique que la capacité de simultanéité maximale a été atteinte à un moment donné. Des pourcentages plus élevés signifient que la consommation maximale a été atteinte sur une base soutenue, ce qui peut avoir un impact sur le temps d’exécution des tâches et la fourniture de données à jour aux utilisateurs.</p><p><b>Exemple</b><br>Supposons que votre site comporte 500&nbsp;tâches d’abonnement qui s’exécuteront le lundi à 9&nbsp;heures. Étant donné que les 500&nbsp;abonnements sont envoyés pour s’exécuter en même temps, la simultanéité maximale est atteinte. Au fur et mesure que chaque abonnement est envoyé, un nouveau le remplace, maintenant une utilisation maximale de la limite de simultanéité pendant 30&nbsp;minutes consécutives. Au bout de 30&nbsp;minutes, la simultanéité maximale n’est plus atteinte et les abonnements restants sont traités. Lorsque vous vérifiez les métriques de capacité des abonnements, vous voyez que la métrique de capacité indique 50&nbsp;% parce que pendant&nbsp;30 des 60&nbsp;minutes d’une plage horaire donnée, la simultanéité des abonnements a été entièrement utilisée.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Simultanéité médiane soutenue</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Valeur médiane du pourcentage de temps pendant lequel la capacité de simultanéité a été pleinement utilisée pendant une période d’une heure.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ne tient pas compte des valeurs atypiques et reflète la charge typique sur le système. Utilisez cette métrique pour comprendre si une simultanéité élevée est normale ou si elle constitue une exception.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="font-weight: bold;">Simultanéité moyenne soutenue</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Valeur moyenne du pourcentage de temps pendant lequel la capacité de simultanéité a été pleinement utilisée pendant une période d’une heure.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Tient compte des valeurs atypiques; reflète la tendance générale de la charge sur le système. Comparez-la avec la médiane pour déterminer si les pointes faussent la moyenne.</td></tr></tbody></table>

### Métriques d’utilisation

Les métriques de capacité d’utilisation s’appliquent aux types de capacité à débit limité : les API d’extrait, les API de publication et les API de service de données VizQL (VDS). Elles mesurent la part de votre allocation horaire d’appels d’API qui a été utilisée.

Dans le cadre du modèle de licence basé sur la capacité, les métriques de capacité d’utilisation comprennent les visualisations (notamment les appels aux API VDS) et les synthèses Pulse. Les métriques de capacité d’utilisation mesurent la part de votre allocation horaire d’appels qui a été utilisée. Les métriques de capacité des synthèses Pulse mesurent la part de votre allocation quotidienne d’appels qui a été utilisée.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Métriques de capacité</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Descriptions</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Ce qu’elles indiquent</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><b>Utilisation maximale de la capacité</b></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Le pourcentage de capacité utilisée le plus élevé sur une période d’une heure.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Met en évidence des taux d’appels élevés ou une capacité insuffisante. Des valeurs élevées peuvent indiquer que les appels risquent d’échouer.</td></tr></tbody></table>

## Indicateurs d’avertissement, critiques et d’erreur

Les pages Capacités et Métriques de capacité utilisent la surbrillance pour vous aider à identifier rapidement les sites et les capacités qui nécessitent votre attention. Les plages de seuils qui déclenchent un indicateur diffèrent selon qu’il s’agit de la capacité de simultanéité ou de la capacité d’utilisation.

**Remarque :** Les indicateurs d’avertissement, critiques et d’erreur de la page Capacités couvrent les 24 dernières heures. Les indicateurs de la page Métriques de capacité apparaissent uniquement sur la fiche des métriques de capacité des 24 dernières heures, et non sur la fiche des métriques de capacité des 48 dernières heures.

### Indicateur jaune : avertissement

![Image d’un indicateur jaune (avertissement).](/tableau/current/fr-ca/online/fr-ca/Img/tcm_ccm_indicator_yellow.png)

- **Type de capacité de simultanéité :** Un indicateur jaune (avertissement) s’affiche lorsque l’utilisation d’un site atteint une saturation soutenue de 50 à 75 % pour un type de capacité. Il s’agit d’un signe précoce que le site est soumis à une charge importante.
- **Type de capacité d’utilisation :** Un indicateur jaune (avertissement) s’affiche lorsque la consommation d’un site atteint 85 à 99 % de sa limite allouée pour un type de capacité. Il s’agit d’un signe précoce que le site effectue un volume élevé d’appels et s’approche de sa limite.

Lorsque vous voyez ces indicateurs, pensez à consulter la section [Lorsque des indicateurs d’avertissement, critiques ou d’erreur s’affichent](#indicators_next_steps) ci-dessous.

### Indicateur orange : critique

![Image d’un indicateur orange (critique).](/tableau/current/fr-ca/online/fr-ca/Img/tcm_ccm_indicator_orange.png)

- **Type de capacité de simultanéité :** Un indicateur orange (critique) s’affiche lorsque l’utilisation d’un site atteint une saturation soutenue de 76 à 100 % pour un type de capacité. À ce niveau, des retards importants dans les tâches en arrière-plan sont susceptibles de se produire et les utilisateurs courent un risque élevé de recevoir des données obsolètes.
- **Type de capacité d’utilisation :** Un indicateur orange (critique) s’affiche lorsque la consommation d’un site atteint 100 % de la limite qui lui est attribuée. Cela signifie que le site a entièrement épuisé sa capacité disponible pour ce type. Dans ce cas, les appels peuvent être retardés ou échouer, ce qui peut perturber vos utilisateurs.

Lorsque vous voyez ces indicateurs, nous vous recommandons vivement de consulter la section [Lorsque des indicateurs d’avertissement, critiques ou d’erreur s’affichent](#indicators_next_steps) ci-dessous.

### Indicateur rouge : erreur

![Image d’un indicateur (erreur) rouge.](/tableau/current/fr-ca/online/fr-ca/Img/tcm_ccm_indicator_red.png)

- **Tous les types de capacité :** Un indicateur rouge (erreur) s’affiche lorsque les limites du site dépassent globalement les limites du locataire. Cette situation peut se produire lorsque la quantité de licences Creator change, entraînant des problèmes de conformité. Ce problème devrait être résolu immédiatement par la réallocation de capacité. Pour plus d’informations, consultez [Message « Réduire les limites de site »](https://help.tableau.com/current/online/fr-ca/cloud_manager_capacity.htm#troubleshoot_reduce_limits).

### Lorsque des indicateurs d’avertissement, critiques ou d’erreur s’affichent

Lorsque vous voyez des valeurs en surbrillance jaune, orange ou rouge dans le tableau de bord de gestion des capacités, consultez la colonne Recommandations.

Les sites pour lesquels la recommandation indique Revoir les limites de site sont candidats à une réallocation de capacité. Lors d’une réallocation de capacité, tenez compte des points suivants :

- Cliquez sur le nom du site pour ouvrir la page Métriques de capacité et afficher une vue plus détaillée.
- Pour le site spécifique, cliquez sur le menu Actions et sélectionnez Personnaliser les limites du site. Pour plus d’informations, consultez [Capacité gérée dans Tableau Cloud Manager](https://help.tableau.com/current/online/fr-ca/cloud_manager_capacity.htm#allocate).

Les limites de capacité des sites affichant la recommandation Réduire les limites de site devraient être réduites. Pour plus d’informations, consultez [Capacité gérée dans Tableau Cloud Manager](https://help.tableau.com/current/online/fr-ca/cloud_manager_capacity.htm#reduce_limits). Pour réduire les limites de capacité, consultez [Capacité gérée dans Tableau Cloud Manager](https://help.tableau.com/current/online/fr-ca/cloud_manager_capacity.htm#allocate).