---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 88aa6812f8a05becf10c74ab40a425c6646e38f594e472e3b3a9f0946c1ff1e2
title: Capacité gérée dans Tableau Cloud Manager
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/cloud_manager_capacity.md
canonical_url: https://help.tableau.com/current/online/fr-fr/cloud_manager_capacity.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 076c4c09b87e0b50b782aab9305ae202269f1f9848cc1b46abf97d1a4b0562ed
description: Manage site capacity on the tenant, like extract and flow concurrency, in Tableau Cloud Manager.
---
[Passer au contenu principal](#main-content)

# Capacité gérée dans Tableau Cloud Manager

La gestion de la capacité est un ensemble de fonctionnalités figurant dans la page Capacités de Tableau Cloud Manager (TCM).La gestion de la capacité dans TCM offre aux administrateurs cloud une meilleure visibilité et un contrôle renforcé sur la façon dont les ressources sont distribuées entre les sites d’un locataire.

![Image de la page Capacités de TCM.](/tableau/current/fr-fr/online/fr-fr/Img/tcm_ccm_homepage.png)

Depuis mai 2026 (Tableau 2026.1), la capacité est une combinaison de limites de site fixes et de limites de site configurables au niveau du locataire.Certaines fonctionnalités sont regroupées dans des limites au niveau du locataire, appelées limites cloud, qui constituent un pool partagé de capacité.En tant qu’administrateur cloud, vous pouvez puiser dans ce pool pour allouer de la capacité aux sites qui en ont le plus besoin.

Les types de capacité suivants peuvent être gérés dans TCM :

- [Extraits simultanés](#extracts)
- [API Extrait](#extract_apis)
- [Abonnements simultanés](#subscriptions)
- [API Publication](#publish_apis)
- [Flux simultanés](#flows)
- [API VizQL Data Service](#vds_apis)
- [Visualisations](#visualizations) (licence avec modèle basé sur la capacité)
- [Synthèses Pulse](#pulse_digests) (licence avec modèle basé sur la capacité)

**Remarques :**

- Le type de capacité que vous pouvez gérer dans TCM est susceptible de changer à mesure que nous faisons évoluer notre infrastructure.
- La capacité peut être augmentée par l’édition Tableau Cloud, le nombre de licences Creator ou en activant le modèle de licence basé sur la capacité pour les Viewers.

Cette rubrique couvre les capacités au niveau du locataire qui sont configurables et qui peuvent être allouées entre les sites du locataire à l’aide de TCM.Pour des informations sur les capacités avec des limites fixes, l’optimisation de ces limites et les suggestions de résolution des problèmes, consultez [Capacité définie sur le site](https://help.tableau.com/current/online/fr-fr/cloud_manager_capacity_site.htm).

### Avantages de la gestion de la capacité dans TCM

La gestion de la capacité dans TCM offre les avantages suivants :

- **Visibilité proactive.**Consultez les limites de capacité au niveau du locataire et du site.Utilisez les données de consommation et les points essentiels pour prendre des mesures opportunes lorsque les sites approchent ou atteignent des limites afin de réduire l’impact sur vos utilisateurs.
- **Flexibilité pour redistribuer les ressources.**Déplacez la capacité au niveau des locataires entre les sites en fonction de l’utilisation et des besoins de l’entreprise.
- **Administration centralisée.**Gérez l’allocation au niveau du locataire dans TCM.Vous n’avez pas besoin d’être administrateur de site sur un site spécifique pour afficher ou ajuster la capacité.
- **Soutenir la croissance.**Réservez de la capacité pour les nouveaux sites, les pics saisonniers ou d’autres périodes de forte demande.

## Capacité dans TCM

La page Capacités affiche trois catégories d’informations :

- **Limites cloud :** les limites cloud correspondent au pool de capacité pour les sites d’un locataire.Les valeurs de capacité représentent la capacité maximale disponible.
- **Limites de site par défaut :** les limites de site par défaut correspondent à la capacité allouée à tous les nouveaux sites et aux sites dont les limites n’ont pas été personnalisées.
- **Affectation et utilisation des ressources :** tableau de bord pour surveiller l’allocation et la consommation des ressources sur les sites du locataire.La consommation est représentée par l’utilisation simultanée ou l’utilisation avec limite de débit, selon le type de capacité, et mise en évidence par des indicateurs visuels lorsque les limites atteignent certains seuils.Pour plus d’informations, voir [Métriques de capacité dans Tableau Cloud Manager](https://help.tableau.com/current/online/fr-fr/cloud_manager_capacity_metrics.htm).

**Remarque :** la capacité d’utilisation limitée dans TCM est mesurée sur une base horaire à l’exception des synthèses Pulse (si disponibles), qui sont mesurées sur une base quotidienne.

### Extraits simultanés

Un locataire est livré avec une capacité désignée pour les travaux d’actualisation d’extraits.La capacité d’extraits correspond au nombre de tâches d’actualisation d’extrait simultanées qu’un site du locataire peut exécuter simultanément.

En fonction des ressources système disponibles, le temps d’attente (c’est-à-dire le temps avant le début d’un travail) est ajusté de manière à démarrer une tâche dans les 15 minutes maximum à partir de l’heure de début planifiée.

Les travaux qui sont comptabilisés dans la capacité d’extraits incluent :

- Actualisations programmées
- Actualisations manuelles
- Création d’extraits
- Certains appels de ligne de commande ou d’API qui déclenchent des actualisations, notamment l’ajout incrémentiel de données

Pour connaître les limites d’exécution des tâches d’actualisation d’extrait et de taille de la mémoire, consultez [Extraits : travaux quotidiens, durée d’exécution et utilisation de la mémoire](https://help.tableau.com/current/online/fr-fr/cloud_manager_capacity_site.htm#extracts).

**Remarque :** les actualisations d’extraits intégrés et de connexions virtuelles dans Tableau Bridge ont un impact sur la capacité d’extrait simultané d’un site.Pour plus d’informations sur les types de capacité impactés par Tableau Bridge, consultez [Capacité du site Bridge](https://help.tableau.com/current/online/fr-fr/to_bridge_site_capacity.htm)

### API Extrait

Un locataire dispose d’une capacité désignée pour les appels d’API d’actualisation d’extraits.La capacité de l’API Extrait correspond au nombre d’appels qui peuvent être effectués sur un site au cours d’une période d’une heure.

Les appels qui sont comptabilisés dans la capacité de l’API Extrait incluent :

- **API REST de Tableau :**[Exécuter une tâche d’actualisation d’extrait](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#run_extract_refresh_task), [Mettre à jour la source de données maintenant](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#update_data_source_now) et [Mettre à jour le classeur maintenant](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#update_workbook_now)
- **tabcmd :**[refreshextracts](https://help.tableau.com/current/online/fr-fr/tabcmd_cmd.htm#refreshextracts-workbookname-or-datasourcename)
- [Bibliothèque du client Tableau (Python)](https://tableau.github.io/server-client-python/docs/) **:** appels pour lancer des tâches d’actualisation d’extrait

**Remarque :** si le nombre d’appels dépasse la capacité d’appels de d’API ou de ligne de commande décrite ci-dessus, l’une des erreurs suivantes s’affiche : _Erreur inconnue 429_ ou _ApiCallError : 429000 : Trop de demandes – Trop de demandes pour <job type> ‘api.rest.refresh\_extracts’_._Veuillez réessayer après 146 seconde(s)_.

### Abonnements simultanés

Un locataire est livré avec une capacité désignée pour les travaux d’abonnement.La capacité pour les abonnements correspond au nombre de travaux d’abonnement simultanés qu’un site peut exécuter en même temps.

En fonction des ressources système disponibles, le temps d’attente (c’est-à-dire le temps avant le début d’un travail) est ajusté de manière à démarrer une tâche dans les 15 minutes maximum à partir de l’heure de début planifiée.

Les travaux qui sont comptabilisés dans la capacité pour les abonnements comprennent la génération d’e-mails à partir des abonnements créés directement via Tableau Cloud ou des appels d’API qui génèrent les abonnements par e-mail.

Pour connaître les limites d’exécution des travaux d’abonnement et de taille des e-mails, consultez [Abonnements : durée d’exécution et taille des e-mails](https://help.tableau.com/current/online/fr-fr/cloud_manager_capacity_site.htm#subscriptions).

### API Publication

Un locataire est livré avec une capacité désignée pour les appels d’API Publication servant à lancer des travaux de publication et de mise à jour.

Les appels qui sont comptabilisés dans la capacité de l’API Publication incluent :

- **API REST de Tableau :**[Publier le classeur](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#publish_workbook), [Publier la source de données](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#publish_data_source), [Mettre à jour le classeur](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#update_workbook), [Mettre à jour la source de données](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#update_data_source), [Exécutions de flux Tableau Prep](https://help.tableau.com/current/api/rest_api/fr-fr/REST/rest_api_ref_flow.htm)
- **tabcmd :**[publish](https://help.tableau.com/current/online/fr-fr/tabcmd_cmd.htm#publish-filenametwbx-filenametdsx-or-filenamehyper)
- [Bibliothèque du client Tableau (Python)](https://tableau.github.io/server-client-python/docs/) : appels qui lancent des travaux de publication ou de mise à jour pour les classeurs et les sources de données

### Flux simultanés

La capacité pour les flux est mesurée en blocs de ressources.Chaque bloc de ressources représente le nombre de travaux de flux simultanés pouvant s’exécuter en même temps.

Chaque site a une capacité par défaut de 1 travail de flux simultané, ce qui est l’équivalent d’un bloc de ressources.

En fonction des ressources système disponibles, le temps d’attente (c’est-à-dire le temps avant le début d’un travail) est ajusté de manière à démarrer une tâche dans les 15 minutes maximum à partir de l’heure de début planifiée.

**Remarques :**

- La gestion de la capacité dans TCM affiche à la fois l’utilisation simultanée et les limites configurables.La capacité d’utilisation simultanée des flux comprend _tous_ les travaux de flux sur un site (à la fois les blocs de ressources par défaut pour les sites et les blocs de ressources achetés pour le locataire).Cependant, la limite d’utilisation simultanée de flux supplémentaires inclut uniquement les blocs de ressources achetés et la capacité pouvant être déplacée entre les sites.
- Le bloc de ressources par défaut d’un site n’est pas visible ni déplaçable entre les sites dans TCM.

Pour connaître les taux de demande des utilisateurs, la durée d’exécution des travaux de flux et les limites d’utilisation de la mémoire, consultez [Flux : demandes des utilisateurs, travaux quotidiens, durée d’exécution et utilisation de la mémoire](https://help.tableau.com/current/online/fr-fr/cloud_manager_capacity_site.htm#flows).

### API VizQL Data Service

Un locataire est livré avec une capacité désignée pour les appels d’API à l’aide de [VizQL Data Service (VDS)](https://help.tableau.com/current/api/vizql-data-service/fr-fr/index.html).La capacité de l’API VDS est le nombre d’appels d’API VDS qui peuvent être effectués sur site au cours d’une période horaire.

**Remarques :**

- Si votre organisation utilise des licences basées sur l’utilisation (UBL), cette capacité n’apparaîtra pas dans TCM.En effet, votre compte est géré en fonction de l’utilisation, et non selon une limite de capacité configurable.
- Si votre entreprise utilise des licences basées sur la capacité, la capacité de l’API VDS est déterminée par la capacité des visualisations.

### Visualisations

La capacité des visualisations dans TCM, disponible via le modèle de licence basé sur la capacité, correspond au nombre de requêtes à l’échelle du locataire pouvant s’exécuter sur un site pendant une période horaire pour charger des tableaux de bord et des vues, actualiser les données des vues, envoyer des appels à l’[API VizQL Data Service (VDS)](https://help.tableau.com/current/api/vizql-data-service/fr-fr/index.html), explorer les métriques Pulse et envoyer des appels vers l’[API Pulse](https://help.tableau.com/current/api/rest_api/fr-fr/REST/rest_api_ref_pulse.htm).

**Remarques :**

- Si un modèle de licence basé sur la capacité fournit un pool de demandes flexible à l’échelle du locataire sur vos sites, chaque utilisateur reste soumis à une limite de 600 demandes par heure.Le taux de demande utilisateur est fixé au niveau du site et non configurable dans TCM.
- Si un modèle de licence basé sur la capacité n’a pas été activé, la capacité des visualisations est fixée au niveau du site et non configurable dans TCM.Pour plus d'informations, consultez [Visualisations : délai d’expiration, taux de demande, utilisation de la mémoire](https://help.tableau.com/current/online/fr-fr/cloud_manager_capacity_site.htm#visualizations).
- Si un modèle de licence basé sur la capacité n’a pas été activé, la capacité de l’API VDS est suivie en tant que type de capacité autonome.Pour plus d’informations, consultez [API VizQL Data Service](#vds_apis).

### Synthèses Pulse

La capacité de synthèses Pulse dans TCM, disponible via le modèle de licence basé sur la capacité, correspond au nombre de synthèses programmées pouvant être générées et envoyées sur un site pendant une période de 24 heures.

**Remarque :** les synthèses Pulse n’ont pas de limites de capacité dans les modèles d’utilisation basés sur les rôles.

## Gérer la capacité

Cliquez sur le bouton fléché déroulant ci-dessous pour développer chaque section.

### Changements introduits par la gestion de la capacité

Cliquez sur le bouton fléché déroulant pour développer la section et voir les changements introduits par la gestion de la capacité dans TCM.

#### Modifications relatives à l’affectation des sites

Avant la gestion de la capacité, les sites avaient un ensemble fixe de limites de capacité.

Depuis mai 2026 (Tableau 2026.1), certaines limites de capacité sont regroupées dans des limites au niveau du locataire (également appelées « limites cloud »), ce qui offre aux administrateurs cloud la possibilité de répartir la capacité entre les sites du locataire ou de conserver la capacité jusqu’à ce qu’elle soit nécessaire pour les sites existants ou nouveaux.

#### Modifications relatives aux extraits simultanés

Avant la gestion de la capacité, les sites disposant du module complémentaire Advanced Management ou sous licence de l’édition Tableau+ ou Enterprise étaient créés avec 25 actualisations d’extraits simultanées.

Depuis mai 2026 (Tableau 2026.1), tous les nouveaux sites sont mis en service avec une limite par défaut de 10 actualisations d’extraits simultanées.Les administrateurs cloud peuvent modifier cette valeur par défaut.

#### Modifications relatives aux flux simultanés

Avant la gestion de la capacité, les blocs de ressources de flux étaient automatiquement mis en service sur les sites.

Depuis mai 2026 (Tableau 2026.1), les blocs de ressources de flux sont alloués au niveau du locataire.Les administrateurs cloud peuvent allouer les blocs de ressources achetés au site où ils sont nécessaires.

**Remarques :**

- La page Capacités permet uniquement de configurer les limites pour les blocs de ressources achetés.
- Chaque site reçoit un bloc de ressources qui ne peut pas être déplacé vers d’autres sites sur le locataire.

#### Ajout d'un modèle de licence

Pour augmenter la capacité de Tableau Cloud, vous pouvez activer le modèle de licences basé sur la capacité qui a été introduit en juillet 2026 (Tableau 2026.2).Le modèle de licence basée sur la capacité (Blocs Viewer basés sur la capacité) remplace la capacité par défaut de l’édition pour les types de capacité suivants : extraits, API d’extrait, API publiées et abonnements.Dans le cadre du nouveau modèle, vous bénéficiez également d’une capacité de synthèse Pulse planifiée et d’une capacité de supplémentaire pour les visualisations.

<table style="width: 100%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Type de capacité</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Basé sur l’utilisation</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Basé sur la capacité</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Extraits</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard&nbsp;:</b>&nbsp;jusqu’à 15&nbsp;travaux simultanés par locataire</p><p><b>Enterprise&nbsp;:</b> jusqu’à 25&nbsp;travaux simultanés avec 1&nbsp;travail supplémentaire toutes les 10&nbsp;licences Creator par locataire</p><p><b>Cloud+, Tableau+&nbsp;:</b> jusqu’à 50&nbsp;travaux avec 1&nbsp;travail supplémentaire toutes les 5&nbsp;licences Creator par locataire</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">15&nbsp;travaux simultanés par locataire</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">API Extrait</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard&nbsp;:</b>&nbsp;120&nbsp;appels par heure</p><p><b>Enterprise&nbsp;:</b> 240&nbsp;appels avec 1&nbsp;appel supplémentaire pour chaque licence Creator par heure et par locataire</p><p><b>Cloud+, Tableau+&nbsp;:</b> 480&nbsp;appels avec 2&nbsp;appels supplémentaires pour chaque licence Creator par heure et par locataire</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1&nbsp;000&nbsp;appels par heure et par locataire</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Flux</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard&nbsp;:</b>&nbsp;1&nbsp;bloc de ressources par site</p><p><b>Enterprise, Cloud+, Tableau+&nbsp;:</b>&nbsp;dépend des blocs de ressources achetés par locataire</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">N/A</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">API Publication</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard&nbsp;:</b>&nbsp;800&nbsp;appels par heure et par locataire</p><p><b>Enterprise&nbsp;:</b> 1&nbsp;200&nbsp;appels avec 1&nbsp;appel supplémentaire pour 2&nbsp;licences Creator par heure et par locataire</p><p><b>Cloud+, Tableau+&nbsp;:</b> 2&nbsp;400&nbsp;appels avec 1&nbsp;appel supplémentaire pour chaque licence Creator par heure et par locataire</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1&nbsp;000&nbsp;appels par heure et par locataire</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Synthèses Pulse</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">N/A</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1&nbsp;000&nbsp;appels par jour et par locataire</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Abonnements</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard&nbsp;:</b>&nbsp;jusqu’à 20&nbsp;travaux simultanés par locataire</p><p><b>Enterprise&nbsp;:</b> jusqu’à 25 travaux simultanés avec 1&nbsp;travail supplémentaire toutes les 10&nbsp;licences Creator par locataire</p><p><b>Cloud+, Tableau+&nbsp;:</b> jusqu’à 50&nbsp;travaux simultanés avec 1&nbsp;travail supplémentaire toutes les 5&nbsp;licences Creator par locataire</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">25&nbsp;travaux simultanés par locataire</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visualisations</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Jusqu’à 600 appels par heure, par utilisateur et par site</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Jusqu’à 600&nbsp;appels par utilisateur et par site</p><p>300&nbsp;appels par heure et par locataire</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">API VizQL Data Service</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">100&nbsp;appels pour chaque licence Creator par heure et par locataire</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">N/A</td></tr></tbody></table>

### Questions fréquemment posées (FAQ)

Cliquez sur la flèche déroulante pour agrandir la section et consulter les questions fréquemment posées sur la gestion de la capacité.

#### Les limites de site existent-elles toujours ?

Oui, les capacités affichées sur la page Capacités sont gérées au niveau du locataire.Cela signifie que les limites du site ne pourront jamais dépasser la capacité disponible pour le locataire.Les capacités qui ne sont pas affichées sur la page Capacités continuent d’être des capacités spécifiques au site et ne peuvent pas être réallouées à d’autres sites sur le locataire.

#### Quelles capacités puis-je gérer ?

Vous pouvez gérer les capacités suivantes dans TCM :

- Extraits simultanés
- Abonnements simultanés
- Appels d’API Extrait
- Flux simultanés
- Appels d’API Publication
- Appels de VizQL Data Service
- Visualisations (licence avec modèle basé sur la capacité)
- Synthèses Pulse (licence avec modèle basé sur la capacité)

#### Que puis-je faire sur la page Capacités ?

- Voir les allocations de capacité sur le locataire
- Voir la capacité allouée aux sites sur le locataire
- Gérer et réallouer les limites entre les sites sur le locataire
- Accéder à des insights et à des recommandations sur l’utilisation de la capacité à l’échelle de vos sites sur le locataire

#### Puis-je allouer de la capacité à des sites dont je ne suis pas l’administrateur ?

Oui, l’allocation de capacité est gérée au niveau du locataire dans Tableau Cloud Manager (TCM).Vous devez être un administrateur cloud pour afficher et allouer la capacité sur n’importe quel site du locataire, que vous soyez ou non administrateur de site sur le site spécifique.

#### Comment les limites sont-elles déterminées ?

Les allocations de capacité sont calculées en fonction de votre édition de Tableau et du nombre de licences Creator.Depuis juillet 2026, les allocations de capacité peuvent également être calculées sur la base du modèle de licence basé sur la capacité.

#### Que se passe-t-il si je ne dispose pas de la capacité suffisante pour créer un nouveau site ?

S’il n’y a pas assez de capacité pour créer un nouveau site avec vos limites de site définies par défaut, le site sera créé avec des limites de capacité minimales, qui sont définies par Tableau.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Type de capacité</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Limite de capacité minimale</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Extraits simultanés</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API Extrait</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Abonnements simultanés</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API Publication&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Flux simultanés</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API VizQL&nbsp;Data Service</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visualisations (si la licence utilise un modèle basé sur la capacité)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Synthèses Pulse (si la licence utilise un modèle basé sur la capacité)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">0</td></tr></tbody></table>

Si un locataire n’a pas une capacité minimale suffisante, une erreur de création de site s’affiche.Pour plus d’informations, consultez la section [Résoudre les problèmes de gestion de la capacité](#troubleshoot) ci-dessous.

#### Que se passe-t-il lorsque la capacité de visualisations est dépassée ?

Lorsqu’un site dépasse sa capacité de visualisations, des indicateurs s’affichent dans TCM pour vous avertir dès que l’utilisation dépasse les seuils d’avertissement et critiques.

De plus, tous les administrateurs cloud recevront des notifications par e-mail les informant de leurs limites en cas de franchissement de seuils spécifiques.Vous pouvez vous attendre à un maximum d’un e-mail par heure par limite de seuil atteinte pour chaque site.

Les indicateurs et les notifications par e-mail sont conçus pour fournir une visibilité proactive sur le dépassement de capacité.Ces notifications ont été conçues pour aider les administrateurs cloud à surveiller les tendances d’utilisation intensive tout en permettant aux sites d’assurer la continuité et l’accès des utilisateurs.

### Personnaliser les limites de site

Des limites de capacité sont allouées à chaque site du locataire.Vous pouvez réaffecter ou modifier les limites de capacité en fonction des besoins de capacité de chaque site.

1. Connectez-vous à [Tableau Cloud Manager](https://cloudmanager.tableau.com/) en tant qu’administrateur cloud.
2. Dans le volet de navigation gauche, accédez à la page Capacités.
3. Dans la page Capacités, cliquez sur Personnaliser les limites du site.
4. Sous le type de capacité pour un site spécifique, saisissez une nouvelle limite de capacité ou cliquez sur la flèche haut ou bas pour ajuster la limite de capacité.
    
    **Remarque :** la valeur que vous entrez ne peut pas dépasser les limites disponibles pour ce type de capacité spécifique.

![Image de la page de configuration « Personnaliser les limites du site » dans la page Capacités de TCM.](/tableau/current/fr-fr/online/fr-fr/Img/tcm_ccm_customize_limits.png)

### Modifier les limites de capacité par défaut

Chaque nouveau site créé sur le locataire se voit attribuer des limites de capacité par défaut.Vous pouvez modifier ces limites.

**Remarque :** les nouveaux sites sont créés avec une capacité minimale s’il n’y a pas suffisamment de capacité par défaut disponible pour le site.Sans capacité minimale, la création de site échouera avec une erreur jusqu’à ce que l’administrateur cloud mette de la capacité à disposition en la déplaçant depuis les sites existants.Pour plus d’informations, consultez [Ajouter, renommer, supprimer ou activer des sites](https://help.tableau.com/current/online/fr-fr/cloud_manager_sites.htm).

1. Connectez-vous à [Tableau Cloud Manager](https://cloudmanager.tableau.com/) en tant qu’administrateur cloud.
2. Dans le volet de navigation gauche, accédez à la page Capacités.
3. Dans la page Capacités, cliquez sur le bouton Modifier les limites de site par défaut.
4. Sous le type de capacité, entrez une nouvelle limite de capacité.

![Image de la page de configuration « Modifier les limites de site par défaut » dans la page Capacités de TCM.](/tableau/current/fr-fr/online/fr-fr/Img/tcm_ccm_default_limits.png)

## Surveiller la gestion de la capacité

Vous pouvez utiliser les journaux d’événement [Journal d’activité](https://help.tableau.com/current/online/fr-fr/activity_log_overview.htm) pour surveiller les modifications d’allocation de la capacité.Par exemple, vous pouvez interroger les types d’événements suivants :

- `[site_capacity_change](https://help.tableau.com/current/online/fr-fr/activity_log_tenant_schema.htm#site-capacity-change)`
- `[site_capacity_default_change](https://help.tableau.com/current/online/fr-fr/activity_log_tenant_schema.htm#site-capacity-default-change)`

## Résoudre les problèmes de gestion de la capacité

Utilisez cette section pour vous aider à résoudre les problèmes que vous pourriez rencontrer avec la gestion de la capacité dans TCM.

### Impossible d’ajouter un nouveau site

Lorsque vous ajoutez un site à votre locataire, l’erreur suivante s’affiche :

_« Impossible de créer le site en raison de l’absence de capacité disponible. Modifiez les limites de site par défaut ou personnalisez les limites cloud, puis réessayez. »_

Ce problème peut se produire lorsque la capacité minimale disponible n’est pas suffisante pour créer le nouveau site. Chaque site sur le locataire nécessite une allocation minimale de capacité pour fonctionner. Pour résoudre ce problème, consultez le tableau pour connaître les limites de capacité minimum (qui sont définies par Tableau) et mettre davantage de capacité à disposition du nouveau site.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Type de capacité</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Limite de capacité minimale</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Extraits simultanés</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API Extrait</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Abonnements simultanés</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API Publication&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Flux simultanés</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API VizQL&nbsp;Data Service</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visualisations (si la licence utilise un modèle basé sur la capacité)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Synthèses Pulse (si la licence utilise un modèle basé sur la capacité)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">0</td></tr></tbody></table>

Pour augmenter la capacité disponible, envisagez de déplacer la capacité depuis d’autres sites pour libérer davantage de capacité non allouée.

1. Connectez-vous à [Tableau Cloud Manager](https://cloudmanager.tableau.com/) en tant qu’administrateur cloud.
2. Dans le volet de navigation gauche, accédez à la page Capacités.
3. Dans la page Capacités, cliquez sur Personnaliser les limites du site.
4. Identifiez le site et le type de capacité qui ont une capacité que vous pouvez mettre à disposition.
5. Entrez une valeur ou sélectionnez le bouton fléché vers le bas à côté du type de capacité pour réduire la limite de capacité.
6. Une fois que vous avez terminé, cliquez sur Enregistrer.

Après avoir rendu une certaine capacité disponible en personnalisant les limites de capacité, ajoutez à nouveau le nouveau site. Pour plus d’informations sur l’ajout de sites dans TCM, consultez [Ajouter, renommer, supprimer ou activer des sites](https://help.tableau.com/current/online/fr-fr/cloud_manager_sites.htm).

### Message « Réduire les limites du site »

Lorsque le tableau de bord de gestion de la capacité dans la page Capacités affiche un indicateur rouge (erreur) et que la colonne Recommandation affiche un message « Réduire les limites du site », les limites du site dans l’ensemble dépassent les limites du locataire, également appelées limites cloud.

![](/tableau/current/fr-fr/online/fr-fr/Img/tcm_ccm_troubleshoot_reduce_site_limits_message.png)

La raison la plus fréquente de ce problème provient d’un changement de la quantité de licences Creator. Il doit être résolu immédiatement pour éviter les problèmes de conformité.Pour résoudre ce problème, vous pouvez déplacer la capacité des sites qui sont au-dessus de la limite et réaffecter la capacité en suivant les étapes décrites dans [Capacité gérée dans Tableau Cloud Manager](#customize).

![Image de la page Personnaliser les limites du site montrant plusieurs sites dont la capacité n’est pas conforme.](/tableau/current/fr-fr/online/fr-fr/Img/tcm_ccm_troubleshoot_reduce_limits.png)

**Remarque :** si, après avoir personnalisé les limites, le nombre total d’allocations de site continue de dépasser les limites de votre locataire, vous êtes invité à réduire les capacités à leurs limites minimales.Après avoir accepté les limites minimales, vous pouvez ajuster la capacité de vos sites dans les limites disponibles au niveau du locataire en revenant à la page Personnaliser les limites de site.

![Image de la boîte de dialogue Réinitialiser aux limites de site minimales.](/tableau/current/fr-fr/online/fr-fr/Img/tcm_ccm_troubleshoot_reset_limits.png)

### Erreurs de l’API de mise à jour de la capacité

Lorsque vous utilisez la méthode de l’API REST [Mise à jour des capacités](https://help.tableau.com/current/api/cloud-manager/fr-fr/reference/index.html#tag/Capacity-Methods/operation/updateCapacities) pour réattribuer les limites de manière programmative, vous pouvez rencontrer des échecs de mise à jour si la demande tente d’allouer plus que la capacité disponible ou moins que la limite minimum définie par Tableau.

L’API peut renvoyer les codes et messages d’erreur suivants :

- **207**
    - `errorCode: "POLICY_STORE_INVALID_SITE_LIMIT"`, `message: "Site limit for <siteId> <x> is below minimum <y>"`
    - `errorCode: "POLICY_STORE_SITES_LIMIT_OVERFLOW"`, `message: "Total site limits (<x>) exceeds cloud limit (<y>) for capacity: <capacity_name>"`
- **400**
    - `errorCode: "VALIDATION_ERROR"`, `message: "The following site IDs are suspended and cannot be updated: <siteId1>, <siteId2>, ...`

**Pour résoudre les erreurs de mise à jour 207 :**

1. Consultez la réponse d’erreur pour identifier les types de capacité qui ont dépassé les limites.
2. Vérifiez les limites disponibles au niveau du locataire dans la page Capacités de TCM avant d’effectuer des appels d’API.
3. Assurez-vous que les allocations de site ne dépassent pas les limites du locataire.

**Pour résoudre les erreurs de mise à jour 400 :**

- Assurez-vous de mettre à jour les capacités d’un site actif.Les mises à jour de capacité d’un site dont l’état est suspendu ne sont pas prises en charge.

### Nombre excessif de notifications par e-mail

Vous recevez de nombreuses notifications par e-mail du type « Action requise : la capacité de visualisation est à 150 % et dépasse la limite pour '<nom\_site>' ».

Si un site dépasse sa capacité de visualisation, des notifications par e-mail sont envoyées dès que l’utilisation dépasse des limites de seuil spécifiques.Ces notifications sont limitées à un e-mail par heure, par seuil atteint et par site.Si vous recevez ces notifications trop souvent, envisagez de réallouer la capacité entre les sites ou d’acheter des blocs Viewer supplémentaires basés sur la capacité afin de mieux prendre en charge votre utilisation des visualisations.

Pour réallouer la capacité, consultez [Personnaliser les limites de site](#custom).Pour acheter des blocs Viewer basés sur la capacité, contactez votre responsable de compte Tableau (si disponible).