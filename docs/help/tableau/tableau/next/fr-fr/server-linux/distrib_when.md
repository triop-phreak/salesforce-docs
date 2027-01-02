---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eb0a1e2826d0f886fb9ecdb8584a5bfceded78a4430fe5adea2f63f9afb91100
title: Quand ajouter des nœuds et reconfigurer
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server-linux/distrib_when.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-fr/distrib_when.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fd5bd3b4641ba81d3a4a5ddfb187881dba2d39d425a602cb0475c5f4afdb2b4e
description: Guidelines for when to add nodes or reconfigure Tableau Server as needs grow.
---
[Passer au contenu principal](#main-content)

# Quand ajouter des nœuds et reconfigurer

Vous pouvez augmenter la puissance et améliorer la capacité de Tableau Server en fonction de vos besoins et de vos exigences. Voici quelques directives qui vous permettront de déterminer si vous pouvez désormais ajouter des nœuds supplémentaires à votre système, reconfigurer le serveur, ou les deux :

- **Plus de 100 utilisateurs simultanés** : Si votre déploiement regroupe un grand nombre d’utilisateurs (> 100 observateurs simultanés), les processus VizQL doivent être suffisamment nombreux, mais ils ne doivent pas dépasser la capacité de votre matériel pour que ce dernier puisse les gérer. En outre, l’activation du [compte Utilisateur invité](https://help.tableau.com/v0.0/server-linux/fr-fr/maintenance_set.htm) Tableau Server peut augmenter le nombre d’observateurs simultanés potentiels qui se trouvent dans la liste des utilisateurs. La vue administrative peut vous aider à évaluer cela. Pour plus d’informations, consultez [Actions par un utilisateur spécifique](https://help.tableau.com/v0.0/server-linux/fr-fr/adminview_user.htm).
- **Usage intensif des extraits** et **Actualisations d’extraits fréquentes** : Les extraits peuvent consommer beaucoup de ressources mémoire et processeur. Aucune mesure ne permet de qualifier un site comme étant un utilisateur intensif d’extraits. Si vous avez simplement quelques extraits très volumineux ou de très nombreux petits extraits, votre site peut entrer dans cette catégorie. En général, le processus d’arrière-plan gère les tâches d’actualisation pour les sites dont les extraits sont fréquemment actualisés (par exemple plusieurs fois par jour). Utilisez la vue administrative [Tâches d’arrière-plan pour les extraits](https://help.tableau.com/v0.0/server-linux/fr-fr/adminview_backgrnd.htm) pour afficher votre taux d’actualisation actuel. Les sites qui utilisent les extraits de façon intensive ont tout intérêt à isoler le processus du backgrounder sur un ordinateur spécifique. Pour plus d’informations, consultez la configuration à deux nœuds dans la rubrique [Configurations de base recommandées](https://help.tableau.com/v0.0/server-linux/fr-fr/server_baseline_config.htm#two-node).
- **Environnements soumis à de nombreuses requêtes** : si vos performances de requêtes sont lentes pour les classeurs utilisant des extraits, isoler les nœuds qui gèrent les requêtes sur les extraits depuis les processus VizQL peut améliorer et stabiliser les performances. Pour plus d’informations, consultez [Optimisation pour les environnements soumis à une forte charge de requêtes d’extraits](https://help.tableau.com/v0.0/server-linux/fr-fr/perf_tuning_long_queries_for_extracts.htm).
- **Temps morts potentiels** : Si votre serveur est considéré comme stratégique et nécessite un niveau de disponibilité élevé, vous pouvez le configurer de sorte à obtenir la redondance pour les processus du serveur qui gèrent les extraits, le référentiel et la passerelle.