---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d55d15ce28d4f06c6943e45cd5eb92742e76380e8386ff1353fc6084ee1ceb09
title: Optimisation des extraits
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/perf_optimize_extracts.md
canonical_url: https://help.tableau.com/current/server/fr-ca/perf_optimize_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bb1232d6dfa8dc47b5521c07c99370966c1599f3e152e109748bf919108195b7
description: Optimize Tableau Server for environments with heavy extract refresh workloads.
---
[Passer au contenu principal](#main-content)

# Optimisation des extraits

Essayez d’optimiser pour les extraits si les programmations d’extrait correspondent à une utilisation intensive des ressources ou si l’exécution des extraits demande beaucoup de temps.

**Remarque :** cette rubrique utilise l’exemple de classeur des performances provenant de la section sur la surveillance. Pour plus d’informations, consultez [Analyser des données avec l’exemple de classeur des performances](https://help.tableau.com/current/server/fr-ca/perf_analyze_sample_workbook.htm).

## Dans quels cas optimiser les extraits

### L’utilisation intensive de l’unité centrale de traitement correspond à des programmations d’extrait

Utilisez le tableau de bord Tâches d’arrière-plan de l’exemple de classeur des performances pour afficher le nombre de tâches d’arrière-plan exécutées par Tableau Server, y compris les tâches d’actualisation des extraits. Le tableau de bord affiche également le temps de retard des tâches d’arrière-plan, c’est-à-dire la durée entre l’heure de programmation d’une tâche d’arrière-plan et l’heure de son exécution effective. Si vous constatez des retards importants à certaines heures du jour ou si de nombreuses tâches s’exécutent en même temps, essayez de répartir les programmations de tâches sur différentes heures de la journée afin de réduire la charge qui pèse sur le serveur.

![Graphique du nombre de tâches en arrière-plan terminées chaque minute et du retard maximum des tâches en minutes pour chaque heure.](/tableau/current/fr-ca/server/fr-ca/Img/perf_workbook_background_jobs.png)

Comparez également les heures auxquelles de nombreuses tâches en arrière-plan s’exécutent ou d’importants retards se produisent avec l’utilisation de l’unité centrale de traitement du serveur. Utilisez le tableau de bord Utilisation de l’unité centrale de traitement pour afficher le pourcentage du total de l’unité centrale de traitement et le pourcentage d’utilisation de l’unité centrale de traitement pour chaque processus. Étant donné que le processus du gestionnaire de processus en arrière-plan exécute des tâches en arrière-plan, il s’agit du premier processus affecté en cas de nombre excessif ou de lenteur d’exécution des tâches d’actualisation d’extrait. Notez que l’utilisation de l’unité centrale de traitement par le processus du gestionnaire de processus en arrière-plan atteint régulièrement (mais brièvement) 100 %. Ce chiffre indique que des tâches d’actualisation intensives sont régulièrement programmées.

**Remarque :** Le pourcentage d’utilisation de l’unité centrale de traitement pour des processus individuels peut dépasser 100 % du fait que l’utilisation du processeur pour des processus individuels est mesurée pour un cœur de processeur donné. Par contraste, l’utilisation totale de l’unité centrale de traitement est mesurée pour tous les cœurs de processeur.

![Un graphique en courbes et cinq graphiques à barres qui affichent l’utilisation de l’unité centrale de traitement par processus au fil du temps.](/tableau/current/fr-ca/server/fr-ca/Img/perf_workbook_cpu_usage.png)

### Échec ou exécution lente des extraits

Utilisez la vue administrative [Tâches en arrière-plan pour les extraits](https://help.tableau.com/current/server/fr-ca/adminview_backgrnd.htm) pour déterminer le nombre d’échecs d’extraits et la durée nécessaire à l’exécution des extraits. Des échecs fréquents peuvent indiquer un problème avec une source de données particulière.

![Le graphique de série chronologique affiche le nombre d’extraits exécutés sur le serveur au cours des sept derniers jours, tandis que le graphique à barres illustre le nombre quotidien d’extraits réussis et échoués.](/tableau/current/fr-ca/server/fr-ca/Img/adminview_extract.png)

## Comment optimiser les extraits

Lorsqu’une utilisation intensive de l’unité centrale de traitement correspond à des programmations d’actualisation d’extrait comme dans l’exemple décrit précédemment, vous devriez optimiser les extraits.

### Ajuster la programmation d’actualisation de l’extrait

Utilisez le tableau de bord Tâches d’arrière-plan de l’exemple de classeur des performances pour déterminer les heures optimales d’exécution des extraits. Outre l’exécution d’extraits hors des heures de pointe, vous pouvez répartir les actualisations d’extraits de manière à minimiser la charge simultanée sur le serveur. Si les actualisations d’extraits continuent à poser problème, réduisez leur fréquence autant que possible comme suit :

- Programmez les extraits pour les heures où le serveur n’est pas occupé.
- Réduisez la fréquence des actualisations.

### Accélérer des extraits spécifiques

Utilisez la vue administrative [Tâches en arrière-plan pour les extraits](https://help.tableau.com/current/server/fr-ca/adminview_backgrnd.htm) pour identifier les échecs d’extraits et les extraits longs à exécuter.

- Réduisez la taille des extraits. Vous pouvez participer à l’amélioration des performances du serveur en réduisant l’ensemble des données de l’extrait, grâce au filtrage ou à l’agrégation, ou encore au masquage des champs inutilisés. Pour ce faire, utilisez les options de Tableau Desktop Masquer tous les champs inutilisés et Agréger les données pour les dimensions visibles. Pour plus d’informations, consultez [Création d’un extrait](https://help.tableau.com/current/pro/online/fr-ca/extracting_data.htm) dans l’aide de Tableau.
    
    Pour obtenir des conseils sur la création de classeur fonctionnant correctement, recherchez « performance » dans l’aide de Tableau. Pour savoir comment un classeur fonctionne après sa publication sur Tableau Server, vous pouvez créer un enregistrement des performances. Pour plus d’informations, consultez [Créer un enregistrement de performances](https://help.tableau.com/current/server/fr-ca/perf_record_create_server.htm).
- Utilisez les tâches d’actualisation incrémentielle. Les tâches d’actualisation incrémentielle ajoutent de nouvelles lignes à un extrait existant au lieu de créer l’extrait à partir de zéro. Ce type d’actualisation d’extrait s’exécute rapidement parce qu’il traite uniquement les données qui ont été ajoutées depuis la dernière exécution de la tâche d’actualisation d’extrait. Par compte, il ne prend pas en compte les données qui ont été mises à jour, mais seulement celles qui ont été ajoutées à une source de données. De ce fait, si vous exécutez des tâches d’actualisation incrémentielle, vous devrez néanmoins exécuter occasionnellement des tâches d’actualisation complète. Par exemple, vous pouvez exécuter une tâche d’actualisation complète une ou deux fois par semaine pour une source de données plutôt que chaque jour.

### Configurez le mode d’exécution pour les actualisations d’extrait

Lorsque vous créez des programmations d’actualisation d’extrait, assurez-vous qu’elles fonctionnent en mode d’exécution parallèle. Lorsque vous exécutez une programmation en parallèle, elle s’exécute sur tous les processus du gestionnaire de processus en arrière-plan disponibles, même si la programmation contient uniquement une tâche d’actualisation. Lorsque vous exécutez une programmation en série, elle s’exécute uniquement sur un processus du gestionnaire de processus en arrière-plan. Par défaut, le mode d’exécution est défini sur parallèle pour que les tâches d’actualisation se terminent aussi rapidement que possible.

Toutefois, dans certains cas, il peut être pertinent d’opter pour un mode d’exécution en série. Par exemple, vous pouvez choisir le mode d’exécution en série si vous avez une programmation très importante qui empêche l’exécution des autres programmations parce qu’elle utilise tous les processus du gestionnaire de processus en arrière-plan disponibles.

### Augmenter le nombre de processus du gestionnaire de processus en arrière-plan

Un seul processus en arrière-plan peut consommer jusqu’à 100 % d’un cœur de processeur pour certaines tâches. Par conséquent, le nombre total d’instances à exécuter dépend des cœurs disponibles de l’ordinateur. Si vous avez installé Tableau Server dans un groupement et que vous exécutez des processus du gestionnaire de processus en arrière-plan sur un nœud séparé, il est conseillé de définir le nombre de processus du gestionnaire de processus en arrière-plan sur un nombre compris entre la moitié du nombre de cœurs et le nombre de cœurs de l’ordinateur exécutant les processus du gestionnaire de processus en arrière-plan.

Pour plus d’informations sur la configuration des processus, consultez [Configurer les nœuds](https://help.tableau.com/current/server/fr-ca/config_nodes.htm).

### Isoler les processus

Si Tableau Server est installé sur un groupement, il sera très avantageux de déplacer les processus du gestionnaire de processus en arrière-plan vers un nœud séparé pour éviter la contention des ressources. En effet, le processus du gestionnaire de processus en arrière-plan sollicite énormément l’unité centrale de traitement et son exécution sur le même nœud que d’autres processus gourmands en ressources processeur peut ralentir le serveur. Par exemple, le processus VizQL Server et le processus du moteur de données peuvent solliciter énormément l’unité centrale de traitement. Lisez la configuration à deux nœuds dans la rubrique [Configurations de base recommandées](https://help.tableau.com/current/server/fr-ca/server_baseline_config.htm#two-node) pour plus de détails.