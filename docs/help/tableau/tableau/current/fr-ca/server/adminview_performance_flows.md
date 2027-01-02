---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c2eb64166e57024260c3fbe7e2e15530fd5b8db1d67e2d46259a89168ce668df
title: Performances d’exécution des flux
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/adminview_performance_flows.md
canonical_url: https://help.tableau.com/current/server/fr-ca/adminview_performance_flows.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cb3733ed57c0d8c686709ecd50901825c2a9e6503c460438dc2567bc3df08098
description: Use the Performance of Flow Runs view to see run history and scheduling for all flows on a site.
---
[Passer au contenu principal](#main-content)

# Performances d’exécution des flux

Utilisez cette vue pour afficher l’historique des performances de tous les flux d’un site. Vous pouvez filtrer par Nom du flux, Nom de l’étape de sortie, Propriétaire du flux, Type d’exécution (Programmé ou ad hoc) et Heure de début d’exécution du flux. Pour en savoir plus sur les autres vues administratives disponibles pour les flux, consultez [Surveiller l’état et les performances des flux](https://help.tableau.com/current/server/fr-ca/prep_conductor_monitor_flow.htm).

![Une vue administrative montrant les performances du flux au fil du temps. Chaque point du graphique correspond à une exécution de flux spécifique, affichant le nom du flux, l’étape de sortie, le propriétaire du flux, le type d’exécution et les heures de début et de fin.](/tableau/current/fr-ca/server/fr-ca/Img/prep_conductor_admin_views_flow_performance.png)

Voici quelques questions auxquelles cette vue vous permet de répondre :

- **Quelles tâches de flux sont actuellement programmées?** – Pour cela, utilisez le filtre Heure de début et sélectionnez la période que vous souhaitez consulter. Par exemple, pour afficher les tâches de flux programmées dans les 3 prochaines heures, sélectionnez **Heures** -> **Suivant** -> et entrez **3**.
- **Quelle est la durée des tâches de flux?** - Pour répondre à cette question, cliquez sur un repère dans la vue et vous verrez s’afficher des détails, y compris la durée de la tâche.

**Combien de flux ont été exécutés ad hoc et combien étaient des exécutions programmées?** - Pour y répondre, utilisez le filtre **Type d’exécution** et sélectionnez **Ad hoc** ou **Programmé**.

**Remarque :** ceci ne fonctionne pas dans cette version et ne filtrera pas les données.

En plus des questions décrites ci-dessus, voici quelques exemples d’information exploitable que vous pourrez éventuellement recueillir :

- Les flux qui s’exécutent le plus souvent auront le plus grand nombre de repères.
- Pour voir le nombre de flux en cours d’exécution en même temps, survolez un repère indiquant « **En cours** » ou « **En attente et sélectionnez** « **Conserver uniquement** » pour filtrer tous les flux actuellement en cours d’exécution.
- Pour voir le nombre de flux s’exécutant simultanément au cours d’une période spécifique, sélectionnez une plage pour le filtre **Heure de début**. Par exemple, vous pouvez choisir « **Trois heures suivantes** » pour voir quels flux seront exécutés dans les trois heures à venir.