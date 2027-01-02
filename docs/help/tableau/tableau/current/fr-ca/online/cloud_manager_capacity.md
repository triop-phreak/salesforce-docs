---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 698be629787ed7e887fb8c94c9f50da666a82384b504ea2442c8aaed96d8322f
title: Capacité gérée dans Tableau Cloud Manager
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/cloud_manager_capacity.md
canonical_url: https://help.tableau.com/current/online/fr-ca/cloud_manager_capacity.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5d92d5c264b79a18dd3e97f9a5a29236035bebb1fadd1bcfc5a9023b5ef51038
description: Manage site capacity on the tenant, like extract and flow concurrency, in Tableau Cloud Manager.
---
[Passer au contenu principal](#main-content)

# Capacité gérée dans Tableau Cloud Manager

La gestion de la capacité utilise un ensemble de fonctionnalités figurant sur la page Capacités de Tableau Cloud Manager (TCM). La gestion de la capacité dans TCM offre une meilleure visibilité aux administrateurs de nuage et un meilleur contrôle sur la façon dont les ressources sont distribuées entre les sites d’un locataire.

![Image de la page Capacités de TCM.](/tableau/current/fr-ca/online/fr-ca/Img/tcm_ccm_homepage.png)

Depuis mai 2026 (Tableau 2026.1), la capacité est une combinaison de limites de site fixes et de limites de site configurables au niveau du locataire. Certaines fonctionnalités sont regroupées dans des limites au niveau du locataire, appelées limites nuagiques, qui forment un pool partagé de capacité. En tant qu’administrateur de nuage, vous pouvez puiser dans ce pool pour allouer de la capacité aux sites qui en ont le plus besoin.

Les types de capacité suivants peuvent être gérés par le biais de TCM :

- [Simultanéité des extraits](#extracts)
- [API d’extrait](#extract_apis)
- [Simultanéité des abonnements](#subscriptions)
- [API de publication](#publish_apis)
- [Simultanéité des flux](#flows)
- [API du service de données VizQL](#vds_apis)
- [Visualisations](#visualizations) (si le modèle de licence est basé sur la capacité)
- [Synthèses Pulse](#pulse_digests) (si le modèle de licence est basé sur la capacité)

**Remarques :**

- Le type de capacité que vous pouvez gérer dans TCM est susceptible de changer à mesure que nous faisons évoluer notre infrastructure.
- La capacité peut être augmentée en fonction de l’édition de Tableau Cloud, du nombre de licences Creator, ou en activant le modèle de licence basé sur la capacité pour les utilisateurs Viewer.

Cette rubrique couvre les capacités configurables au niveau du locataire et peuvent être allouées entre les sites du locataire à l’aide de TCM. Pour des informations sur les capacités avec des limites fixes, l’optimisation de ces limites et des suggestions de résolution de problèmes, consultez [Capacité définie sur le site](https://help.tableau.com/current/online/fr-ca/cloud_manager_capacity_site.htm).

### Avantages de la gestion de la capacité dans TCM

La gestion de la capacité dans TCM offre les avantages suivants :

- **Visibilité proactive.** Consultez les limites de capacité au niveau du locataire et du site. Utilisez les données de consommation et les informations en surbrillance pour prendre les mesures nécessaires lorsque les sites approchent ou atteignent les limites, afin de réduire l’impact sur vos utilisateurs.
- **Flexibilité pour redistribuer les ressources.** Répartissez la capacité au niveau des locataires entre les sites en fonction de l’utilisation et des besoins de l’entreprise.
- **Administration centralisée.** Gérez l’allocation au niveau du locataire dans TCM. Vous n’avez pas besoin d’être administrateur de site sur un site spécifique pour afficher ou ajuster la capacité.
- **Soutenir la croissance.** Réservez de la capacité pour les nouveaux sites, les pics saisonniers ou d’autres périodes de forte demande.

## Capacité dans TCM

La page Capacités affiche trois catégories d’informations :

- **Limites nuagiques :** les limites nuagiques correspondent au pool de capacités pour les sites d’un locataire. Les valeurs de capacité représentent la capacité maximale disponible.
- **Limites de site par défaut :** les limites de site par défaut correspondent à la capacité allouée à tous les nouveaux sites et aux sites dont les limites n’ont pas été personnalisées.
- **Affectation et utilisation des ressources :** un tableau de bord permettant de surveiller l’allocation et la consommation des ressources sur les sites du locataire. La consommation est représentée par l’utilisation de la simultanéité ou l’utilisation de la limite de débit, selon le type de capacité et la mise en évidence à l’aide d’indicateurs visuels lorsque les limites atteignent certains seuils. Pour plus d’informations, consultez [Métriques de capacité dans Tableau Cloud Manager](https://help.tableau.com/current/online/fr-ca/cloud_manager_capacity_metrics.htm).

**Remarque :** Dans TCM, la capacité d’utilisation à débit limité est mesurée toutes les heures, à l’exception des synthèses Pulse (s’ils sont disponibles), qui sont mesurés quotidiennement.

### Simultanéité des extraits

Un locataire est livré avec une capacité désignée pour les tâches d’actualisation d’extraits. La capacité d’extraits correspond au nombre de tâches d’actualisation d’extraits simultanées qu’un site du locataire peut exécuter en même temps.

En fonction des ressources système disponibles, le temps d’attente (c’est-à-dire le temps avant le début d’une tâche) est ajusté pour qu’une tâche débute dans les 15 minutes suivant l’heure de début programmée.

Les tâches qui sont comptabilisées dans la capacité d’extraits sont les suivantes :

- Les actualisations programmées
- Les actualisations manuelles
- La création d’extrait
- Certains appels de ligne de commande ou d’API qui déclenchent des actualisations, notamment l’ajout incrémentiel de données

Pour connaître les limites d’exécution des tâches d’actualisation d’extrait et de taille de la mémoire, consultez [Extraits : capacité quotidienne, durée d’exécution et utilisation de la mémoire](https://help.tableau.com/current/online/fr-ca/cloud_manager_capacity_site.htm#extracts).

**Remarque :** Les actualisations d’extraits et de connexions virtuelles intégrés dans Tableau Bridge ont un impact sur la capacité d’extraits simultanés d’un site. Pour plus d’informations sur les types de capacité affectés par Tableau Bridge, consultez [Capacité du site Bridge](https://help.tableau.com/current/online/fr-ca/to_bridge_site_capacity.htm)

### API d’extrait

Un locataire est livré avec une capacité désignée pour les appels d’API d’actualisation d’extraits. La capacité de l’API d’extrait correspond au nombre d’appels qui peuvent être effectués sur un site au cours d’une période d’une heure.

Les appels qui sont comptabilisés dans la capacité de l’API d’extrait incluent :

- **API REST de Tableau :** [Exécuter la tâche d’actualisation d’extrait](https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_ref.htm#run_extract_refresh_task), [Mettre à jour la source de données maintenant](https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_ref.htm#update_data_source_now) et [Mettre à jour le classeur maintenant](https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_ref.htm#update_workbook_now)
- **tabcmd :** [refreshextracts](https://help.tableau.com/current/online/fr-ca/tabcmd_cmd.htm#refreshextracts-workbookname-or-datasourcename)
- [Bibliothèque client Tableau (Python)](https://tableau.github.io/server-client-python/docs/) **:** appels pour lancer des tâches d’actualisation d’extrait

**Remarque :** Si le nombre d’appels dépasse la capacité d’appels d’API ou de ligne de commande décrite ci-dessus, l’une des erreurs suivantes s’affiche : _Erreur inconnue 429_ ou _ApiCallError : 429000 : trop de demandes – Trop de demandes pour <type de tâche> ‘api.rest.refresh\_extracts’_. _Veuillez réessayer après 146 seconde(s)_.

### Simultanéité des abonnements

Un locataire est livré avec une capacité désignée pour les tâches d’abonnement. La capacité d’abonnement est le nombre de tâches d’abonnement simultanées qu’un site peut exécuter en même temps.

En fonction des ressources système disponibles, le temps d’attente (c’est-à-dire le temps avant le début d’une tâche) est ajusté pour qu’une tâche débute dans les 15 minutes suivant l’heure de début programmée.

Les tâches qui sont comptabilisées dans la capacité d’abonnements simultanés comprennent la génération de courriels à partir des abonnements créés directement sur Tableau Cloud ou les appels d’API qui génèrent les abonnements par courriel.

Pour connaître les limites d’exécution des tâches d’abonnement et de taille des courriels, consultez [Abonnements : durée d’exécution et taille des courriels](https://help.tableau.com/current/online/fr-ca/cloud_manager_capacity_site.htm#subscriptions).

### API de publication

Un locataire est livré avec une capacité désignée pour les appels d’API de publication afin de lancer des tâches de publication et de mise à jour.

Les appels qui sont comptabilisés dans la capacité de l’API de publication incluent :

- **API REST Tableau :** [Publier le classeur](https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_ref.htm#publish_workbook), [Publier la source de données](https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_ref.htm#publish_data_source), [Mettre à jour le classeur](https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_ref.htm#update_workbook), [Mettre à jour la source de données](https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_ref.htm#update_data_source), [Exécutions de flux Tableau Prep](https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_ref_flow.htm)
- **tabcmd :** [publish](https://help.tableau.com/current/online/fr-ca/tabcmd_cmd.htm#publish-filenametwbx-filenametdsx-or-filenamehyper)
- [Bibliothèque du client Tableau (Python)](https://tableau.github.io/server-client-python/docs/) : appels qui lancent des tâches de publication ou de mise à jour pour les classeurs et les sources de données

### Simultanéité des flux

La capacité de débit est mesurée en blocs de ressources. Chaque bloc de ressources représente le nombre de tâches de flux simultanées pouvant s’exécuter en même temps.

Chaque site a une capacité par défaut d’une seule tâche de flux simultanée, c’est-à-dire l’équivalent d’un bloc de ressources.

En fonction des ressources système disponibles, le temps d’attente (c’est-à-dire le temps avant le début d’une tâche) est ajusté pour qu’une tâche débute dans les 15 minutes suivant l’heure de début programmée.

**Remarques :**

- La gestion de la capacité dans TCM affiche à la fois l’utilisation de la simultanéité et les limites configurables. La capacitéd’utilisation de la simultanéité des flux comprend _toutes les_ tâches de flux d’un site (tant les blocs de ressources par défaut des sites que les blocs de ressources achetés pour le locataire). Toutefois, la limite de simultanéité supplémentaire des flux comprend uniquement les blocs de ressources achetés et la capacité pouvant être transférée entre les sites.
- Le bloc de ressources par défaut d’un site ne peut pas être affiché ni transféré entre les sites dans TCM.

Pour connaître les taux de demande des utilisateurs, l’exécution des tâches de flux et les limites d’utilisation de la mémoire, consultez [Flux : demandes des utilisateurs, quotidienne, durée d’exécution et utilisation de la mémoire](https://help.tableau.com/current/online/fr-ca/cloud_manager_capacity_site.htm#flows).

### API du service de données VizQL

Un locataire est livré avec une capacité désignée pour les appels à l’[API service de données VizQL (VDS)](https://help.tableau.com/current/api/vizql-data-service/fr-ca/index.html). La capacité de l’API VDS est le nombre d’appels d’API VDS qui peuvent être effectués sur site au cours d’une période d’une heure.

**Remarques :**

- Si votre organisation utilise des licences basées sur l’utilisation (UBL), cette capacité n’apparaîtra pas dans TCM. En effet, votre compte est géré en fonction de l’utilisation, et non selon une limite de capacité configurable.
- Si votre organisation utilise des licences basées sur la capacité, la capacité des API VDS est déterminée par la capacité des visualisations.

### Visualisations

La capacité de visualisation dans TCM, offerte avec le modèle de licence basé sur la capacité, correspond au nombre de requêtes à l’échelle du locataire pouvant être exécutées sur un site au cours d’une période horaire pour charger les tableaux de bord et les vues, actualiser les données des vues, effectuer des appels aux [API service de données VizQL (VDS)](https://help.tableau.com/current/api/vizql-data-service/fr-ca/index.html), explorer les métriques Pulse et effectuer des appels aux [API Pulse](https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_ref_pulse.htm).

**Remarques :**

- Même si un modèle de licences basé sur la capacité offre un pool flexible de requêtes à l’échelle du locataire pour l’ensemble de vos sites, chaque utilisateur reste soumis à 600 requêtes par heure. Le taux de requêtes par utilisateur est déterminé au niveau du site et ne peut pas être configuré dans TCM.
- Si aucun modèle de licence basé sur la capacité n’est activé, la capacité de visualisation est déterminée au niveau du site et ne peut pas être configurée dans TCM. Pour plus d’informations, consultez [Visualisations - expiration du délai, taux de demandes, utilisation de la mémoire](https://help.tableau.com/current/online/fr-ca/cloud_manager_capacity_site.htm#visualizations).
- Si aucun modèle de licence basé sur la capacité n’est activé, la capacité de l’API VDS sera suivie comme un type de capacité distinct. Pour plus d’informations, consultez [API du service de données VizQL](#vds_apis).

### Synthèses Pulse

La capacité des synthèses Pulse dans TCM, offerte avec le modèle de licence basé sur la capacité, correspond au nombre de synthèses programmées pouvant être générées et envoyées sur un site au cours d’une période de 24 heures.

**Remarque :** Les synthèses Pulse ne sont soumis à aucune limite de capacité dans les modèles d’utilisation basés sur les rôles.

## Gérer la capacité

Cliquez sur le bouton fléché ci-dessous pour développer chaque section.

### Changements introduits par la gestion de la capacité

Cliquez sur le bouton fléché pour développer la section et voir les modifications introduites par la gestion de la capacité dans TCM.

#### Modifications de l’allocation du site

Avant la mise en place de la gestion de la capacité, les sites avaient un ensemble fixe de limites de capacité.

Depuis mai 2026 (Tableau 2026.1), certaines limites de capacité sont regroupées dans des limites au niveau du locataire (aussi appelées limites nuagiques), ce qui offre aux administrateurs de nuage la possibilité de répartir aisément la capacité entre les sites du locataire ou de conserver la capacité jusqu’à ce qu’elle soit nécessaire pour les sites existants ou nouveaux.

#### Modifications de la simultanéité d’extrait

Avant la mise en place de la gestion de la capacité, les sites disposant du module complémentaire Advanced Management ou sous licence de Tableau+ ou de la version Enterprise étaient créés avec une capacité de 25 actualisations d’extraits simultanées.

Depuis mai 2026 (Tableau 2026.1), tous les nouveaux sites sont mis en service avec une limite par défaut de 10 actualisations d’extraits simultanées. Les administrateurs de nuage peuvent modifier cette valeur par défaut.

#### Modifications de la simultanéité des flux

Avant la mise en place de la gestion de la capacité, les blocs de ressources de flux étaient automatiquement mise en service sur les sites.

Depuis mai 2026 (Tableau 2026.1), les blocs de ressources de flux sont alloués au niveau du locataire. Les administrateurs de nuage peuvent allouer les blocs de ressources achetés au site sur lequel ils sont nécessaires.

**Remarques :**

- La page Capacités permet uniquement de configurer les limites de blocs de ressources achetées.
- Chaque site reçoit un bloc de ressources qui ne peut pas être déplacé vers d’autres sites du locataire.

#### Ajout d’un modèle de licences

Pour augmenter la capacité de Tableau Cloud, vous pouvez activer le modèle de licence basé sur la capacité, lancé en juillet 2026 (Tableau 2026.2). Le modèle de licence basé sur la capacité, encore appelé blocs Viewer basés sur la capacité, remplace la capacité par défaut de l’édition pour les types de capacité suivants : extraits, API d’extraits, API de publication et abonnements. Dans le cadre du nouveau modèle, vous bénéficiez également d’une capacité pour les synthèses Pulse programmées ainsi que d’une capacité supplémentaire pour les visualisations.

<table style="width: 100%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Type de capacité</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Basé sur l’utilisation</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Basé sur la capacité</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Extraits</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard&nbsp;:</b> Jusqu’à 15&nbsp;tâches simultanées par locataire</p><p><b>Enterprise&nbsp;:</b> Jusqu’à 25&nbsp;tâches simultanées avec une tâche supplémentaire par groupe de 10&nbsp;licences Creator et par locataire</p><p><b>Cloud+, Tableau+&nbsp;:</b> Jusqu’à 50&nbsp;tâches avec une tâche supplémentaire par groupe de 5&nbsp;licences Creator et par locataire</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">15&nbsp;tâches simultanées par locataire</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">API d’extrait</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard&nbsp;:</b>&nbsp;120&nbsp;appels par heure</p><p><b>Enterprise&nbsp;:</b> 240&nbsp;appels plus un appel supplémentaire par licence Creator, par heure et par locataire</p><p><b>Cloud+, Tableau+</b>&nbsp;: 480&nbsp;appels plus 2&nbsp;appels supplémentaires par groupe de 1&nbsp;licence Creator, par heure et par locataire</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1&nbsp;000&nbsp;appels par heure et par locataire</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Flux</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard&nbsp;:</b> 1&nbsp;bloc de ressources par site</p><p><b>Enterprise, Cloud+, Tableau+&nbsp;:</b> dépend des blocs de ressources achetés par locataire</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">S.O.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">API de publication</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard&nbsp;:</b>&nbsp;800&nbsp;appels par heure et par locataire</p><p><b>Enterprise&nbsp;:</b> 1&nbsp;200&nbsp;appels plus 1&nbsp;appel supplémentaire par groupe de 2&nbsp;licences Creator, par heure et par locataire</p><p><b>Cloud+, Tableau+</b>&nbsp;: 2&nbsp;400&nbsp;appels plus 1&nbsp;appel supplémentaire par groupe de 1&nbsp;licence Creator, par heure et par locataire</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1&nbsp;000&nbsp;appels par heure et par locataire</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Synthèses Pulse</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">S.O.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1&nbsp;000&nbsp;appels par jour et par locataire</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Abonnements</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard&nbsp;:</b> Jusqu’à 20&nbsp;tâches simultanées par locataire</p><p><b>Enterprise&nbsp;:</b> Jusqu’à 25&nbsp;tâches simultanées avec une tâche supplémentaire par groupe de 10&nbsp;licences Creator et par locataire</p><p><b>Cloud+, Tableau+&nbsp;:</b> Jusqu’à 50&nbsp;tâches simultanées avec une tâche supplémentaire par groupe de 5&nbsp;licences Creator et par locataire</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">25&nbsp;tâches simultanées par locataire</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visualisations</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Jusqu’à 600&nbsp;appels par heure, par utilisateur et par site</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Jusqu’à 600&nbsp;appels par utilisateur et par site</p><p>300&nbsp;appels par heure et par locataire</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">API du service de données&nbsp;VizQL</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">100&nbsp;appels pour chaque licence Creator, par heure et par locataire</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">S.O.</td></tr></tbody></table>

### Foire aux questions (FAQ)

Cliquez sur la flèche déroulante pour agrandir la section et afficher les questions fréquemment posées concernant la gestion de la capacité.

#### Les limites de site existent-elles toujours?

Oui, les capacités affichées sur la page Capacités sont gérées au niveau du locataire. Cela signifie que les limites de site ne pourront jamais dépasser la capacité disponible du locataire. Les capacités qui n’apparaissent pas sur la page Capacités continuent d’être des capacités spécifiques au site et ne peuvent pas être réallouées à d’autres sites du locataire.

#### Quelles capacités puis-je gérer?

Vous pouvez gérer les capacités suivantes dans TCM :

- Simultanéité des extraits
- Simultanéité des abonnements
- Appels de l’API d’extrait
- Simultanéité des flux
- Appels de l’API de publication
- Appels du service de données VizQL
- Visualisations (si le modèle de licence est basé sur la capacité)
- Synthèses Pulse (si le modèle de licence est basé sur la capacité)

#### Que puis-je faire sur la page « Capacités »?

- Voir les allocations de capacité du locataire
- Voir la capacité allouée aux sites du locataire
- Gérer et réallouer les limites entre les sites du locataire
- Accédez à des informations et à des recommandations sur l’utilisation de la capacité sur tous vos sites du locataire

#### Puis-je allouer de la capacité à des sites pour lesquels je ne suis pas administrateur de site?

Oui, l’allocation de capacité est gérée au niveau du locataire dans Tableau Cloud Manager (TCM). Vous devez être un administrateur de nuage pour afficher et allouer la capacité sur n’importe quel site du locataire, que vous soyez ou non administrateur de site sur le site spécifique.

#### Comment les limites sont-elles déterminées?

Les allocations de capacité sont calculées en fonction de la version de Tableau que vous utilisez et du nombre de licences Creator. Depuis juillet 2026, les allocations de capacité peuvent également être calculées selon le modèle de licence basé sur la capacité.

#### Que se passe-t-il si je n’ai suffisament de capacités pour créer un nouveau site?

S’il n’y a pas assez de capacités pour créer un nouveau site à partir de vos limites de site définies par défaut, le site sera créé avec des limites de capacité minimales définies par Tableau.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Type de capacité</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Limite de capacité minimale</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Simultanéité des extraits</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API d’extrait</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Simultanéité des abonnements</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API de publication&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Simultanéité des flux</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API de services de données&nbsp;VizQL</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visualisations (si le modèle de licence est basé sur la capacité)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Synthèses Pulse (si le modèle de licence est basé sur la capacité)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">0</td></tr></tbody></table>

Si un locataire n’a pas une capacité minimale suffisante, une erreur de création de site s’affiche. Pour plus d’informations, consultez la section [Résoudre les problèmes de gestion de la capacité](#troubleshoot) ci-dessous.

#### Que se passe-t-il lorsque la capacité de visualisation est dépassée?

Lorsqu’un site dépasse sa capacité de visualisation, des indicateurs s’affichent dans TCM pour vous avertir lorsque l’utilisation franchit les seuils d’avertissement et critique.

De plus, tous les administrateurs de nuage recevront des notifications par courriel lorsque certains seuils précis sont atteints pour les informer de leurs limites de capacité. Vous pouvez vous attendre à recevoir au maximum un courriel par heure, pour chaque seuil atteint et pour chaque site.

Les indicateurs et les notifications par courriel sont conçus pour vous donner une visibilité proactive sur l’ampleur du dépassement de la capacité. Ces notifications sont conçues pour aider les administrateurs de nuage à surveiller les tendances d’utilisation élevée, en permettant aux sites d’assurer la continuité du service et de maintenir l’accès des utilisateurs.

### Personnaliser les limites de site

Des limites de capacité sont allouées à chaque site du locataire. Vous pouvez réallouer ou modifier les limites de capacité en fonction des besoins de chaque site.

1. Connectez-vous à [Tableau Cloud Manager](https://cloudmanager.tableau.com/fr/ca) en tant qu’administrateur de nuage.
2. Dans le volet de navigation de gauche, accédez à la page Capacités.
3. Dansla page Capacités, cliquez sur le bouton Personnaliser les limites de site.
4. Sous le type de capacité d’un site spécifique, saisissez une nouvelle limite de capacité ou cliquez sur la flèche vers le haut ou vers le bas pour ajuster la limite de capacité.
    
    **Remarque :** La valeur que vous entrez ne doit pas dépasser les limites disponibles pour ce type de capacité en particulier.

![Image de la page de configuration « Personnaliser les limites de site » de la page « Capacités de TCM ».](/tableau/current/fr-ca/online/fr-ca/Img/tcm_ccm_customize_limits.png)

### Modifier les limites de capacité par défaut

Des limites de capacité par défaut sont allouées à chaque nouveau site créé sur le locataire. Vous pouvez modifier ces limites.

**Remarque :** Les nouveaux sites sont créés avec une capacité minimale s’il n’y a pas suffisamment de capacité par défaut disponible pour le site. Sans capacité minimale, la création de site échouera avec une erreur jusqu’à ce que l’administrateur de nuage rende la capacité disponible en la déplaçant depuis des sites existants. Pour plus d’informations, consultez [Ajouter, renommer, supprimer ou activer des sites](https://help.tableau.com/current/online/fr-ca/cloud_manager_sites.htm).

1. Connectez-vous à [Tableau Cloud Manager](https://cloudmanager.tableau.com/fr/ca) en tant qu’administrateur de nuage.
2. Dans le volet de navigation de gauche, accédez à la page Capacités.
3. Sur la page Capacités, cliquez sur le bouton Modifier les limites de site par défaut.
4. Sous le type de capacité, entrez une nouvelle limite de capacité.

![Image de la page de configuration « Modifier les limites de site par défaut » dans la page Capacités de TCM.](/tableau/current/fr-ca/online/fr-ca/Img/tcm_ccm_default_limits.png)

## Surveiller la gestion des capacités

Vous pouvez utiliser les journaux d’événements [Journal d’activité](https://help.tableau.com/current/online/fr-ca/activity_log_overview.htm) pour surveiller les modifications d’allocation de capacité. Par exemple, vous pouvez interroger les types d’événement suivants :

- `[site_capacity_change](https://help.tableau.com/current/online/fr-ca/activity_log_tenant_schema.htm#site-capacity-change)`
- `[site_capacity_default_change](https://help.tableau.com/current/online/fr-ca/activity_log_tenant_schema.htm#site-capacity-default-change)`

## Résoudre les problèmes de gestion de la capacité

Utilisez cette section pour vous aider à résoudre les problèmes que vous pourriez rencontrer avec la gestion de la capacité dans TCM.

### Impossible d’ajouter un nouveau site

Lorsque vous ajoutez un site à votre locataire, l’erreur suivante s’affiche :

_« Le site n’a pas pu être créé faute de capacité disponible. Modifiez les limites de site par défaut ou personnalisez les limites du nuage, puis réessayez. »_

Ce problème peut se produire lorsque la capacité minimale disponible n’est pas suffisante pour créer le nouveau site. Chaque site sur le locataire nécessite une allocation minimale de capacité pour fonctionner. Pour résoudre ce problème, consultez le tableau des limites minimales de capacité (définies par Tableau) et libérez davantage de capacité pour le nouveau site.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Type de capacité</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Limite de capacité minimale</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Simultanéité des extraits</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API d’extrait</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Simultanéité des abonnements</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API de publication&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Simultanéité des flux</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API de services de données&nbsp;VizQL</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visualisations (si le modèle de licence est basé sur la capacité)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Synthèses Pulse (si le modèle de licence est basé sur la capacité)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">0</td></tr></tbody></table>

Pour augmenter la capacité disponible, envisagez de déplacer la capacité d’autres sites pour accroître davantage la capacité non allouée.

1. Connectez-vous à [Tableau Cloud Manager](https://cloudmanager.tableau.com/fr/ca) en tant qu’administrateur nuagique.
2. Dans le volet de navigation de gauche, accédez à la page Capacités.
3. Dans la page Capacités, cliquez sur le bouton Personnaliser les limites de site.
4. Identifiez quels sites et quels types de capacité ont de la capacité que vous pouvez libérer.
5. Entrez une valeur ou sélectionnez le bouton fléché vers le bas à côté du type de capacité pour réduire la limite de capacité.
6. Lorsque vous avez terminé, cliquez sur Enregistrer.

Une fois que vous avez libéré de la capacité en personnalisant ses limites, procédez à nouveau à l’ajout du nouveau site. Pour plus d’informations sur l’ajout des sites, consultez [Ajouter, renommer, supprimer ou activer des sites](https://help.tableau.com/current/online/fr-ca/cloud_manager_sites.htm).

### Message « Réduire les limites de site »

Lorsque le tableau de bord de gestion de la capacité de la page Capacités affiche un indicateur rouge (erreur) et que la colonne Recommandation affiche le message « Réduire les limites du site », les limites du site dans l’ensemble dépassent les limites du locataire, que l’on appelle également « limites nuagiques ».

![](/tableau/current/fr-ca/online/fr-ca/Img/tcm_ccm_troubleshoot_reduce_site_limits_message.png)

Le plus souvent, lorsque ce problème se présente, il est dû au changement du nombre de licences Creator. Le problème doit être résolu immédiatement pour éviter les problèmes de conformité. Pour résoudre ce problème, vous pouvez déplacer la capacité des sites qui dépassent la limite. Pour ce faire, réaffectez la capacité en suivant les étapes décrites dans [Capacité gérée dans Tableau Cloud Manager](#customize).

![Image de la page Personnaliser les limites du site, affichant plusieurs sites dont la capacité dépasse les limites autorisées.](/tableau/current/fr-ca/online/fr-ca/Img/tcm_ccm_troubleshoot_reduce_limits.png)

**Remarque :** Si, après avoir personnalisé les limites, le nombre total d’allocations de site continue de dépasser les limites de votre locataire, vous serez invité à réduire les capacités à leurs limites minimales. Une fois les limites minimales acceptées, vous pouvez ajuster la capacité de vos sites en fonction des limites disponibles au niveau du locataire en retournant à la page Personnaliser les limites du site.

![Image de la boîte de dialogue Réinitialiser aux limites de site minimales.](/tableau/current/fr-ca/online/fr-ca/Img/tcm_ccm_troubleshoot_reset_limits.png)

### Erreurs de l’API de mise à jour de capacité

Lorsque vous utilisez l’API REST [Mettre à jour les capacités](https://help.tableau.com/current/api/cloud-manager/fr-ca/reference/index.html#tag/Capacity-Methods/operation/updateCapacities) pour réallouer les limites par programmation, la mise à jour peut échouer si la requête tente d’allouer une capacité supérieure à la capacité disponible ou inférieure à la limite minimale définie par Tableau.

L’API peut retourner les codes et messages d’erreur suivants :

- **207**
    - `errorCode: "POLICY_STORE_INVALID_SITE_LIMIT"`, `message: "Site limit for <siteId> <x> is below minimum <y>"`
    - `errorCode: "POLICY_STORE_SITES_LIMIT_OVERFLOW"`, `message: "Total site limits (<x>) exceeds cloud limit (<y>) for capacity: <capacity_name>"`
- **400**
    - `errorCode: "VALIDATION_ERROR"`, `message: "The following site IDs are suspended and cannot be updated: <siteId1>, <siteId2>, ...`

**Pour résoudre les erreurs de mise à jour 207 :**

1. Examinez la réponse d’erreur pour identifier les types de capacité qui ont dépassé les limites.
2. Vérifiez les limites disponibles au niveau du locataire dans la page Capacités de TCM avant d’effectuer des appels d’API.
3. Vérifiez que les allocations de site ne dépassent pas les limites du locataire.

**Pour résoudre les erreurs de mise à jour 400 :**

- Assurez-vous de mettre à jour les capacités d’un site actif. Vous ne pouvez pas mettre à jour les capacités d’un site suspendu.

### Trop de notifications par courriel

Vous recevez plusieurs notifications par courriel nommées « Action requise : la capacité de visualisation à 150 % dépasse la limite pour « <site\_name> ».

Si un site dépasse sa capacité de visualisation, des notifications par courriel sont envoyées lorsque l’utilisation franchit certains seuils précis. Ces notifications sont limitées à un courriel par heure, pour chaque seuil atteint et pour chaque site. Si vous recevez ces notifications trop souvent, envisagez de réallouer la capacité entre les sites, ou d’acheter d’autres blocs Viewer basés sur la capacité, pour mieux répondre à vos besoins d’utilisation des visualisations.

Pour réallouer la capacité, consultez [Personnaliser les limites de site](#custom). Pour acheter des blocs Viewer basés sur la capacité, contactez votre gestionnaire de compte Tableau (le cas échéant).