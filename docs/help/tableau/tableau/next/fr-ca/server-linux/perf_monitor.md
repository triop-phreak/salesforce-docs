---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7ea6bde60228ac4f0719715fc3e701802e74b2ca5fba52cf362fc24966237bc3
title: Présentation de la surveillance des performances
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/perf_monitor.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/perf_monitor.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aca89b55e980b8b5ae31350e8b9fa8b30d885ef24bdf563cf5ed6d2d7577d663
description: Overview of monitoring Tableau Server performance and resource usage.
---
[Passer au contenu principal](#main-content)

# Présentation de la surveillance des performances

Lorsque vous surveillez un serveur, vous collectez et analysez les données qui signalent une performance médiocre du serveur ou l’apparition de problèmes. Par exemple, si vous remarquez que votre serveur utilise 100 % de sa capacité de traitement pendant des périodes prolongées, vous savez qu’il y a un problème.

Les données que vous devez collecter et analyser peuvent être principalement réparties dans les catégories suivantes :

- Données sur l’utilisation des ressources : manière dont Tableau Server utilise les ressources matérielles comme l’espace disque, la mémoire et le processeurs.
- Données sur les sessions et les durées de chargement : manière dont les utilisateurs interagissent avec Tableau Server, notamment combien de temps il faut pour charger les vues et le nombre d’utilisateurs simultanés.
- Données sur les tâches d’arrière-plan : Manière dont Tableau Server exécute des tâches qui ne sont pas directement liées à une action utilisateur. Les tâches en arrière-plan incluent notamment les tâches d’actualisation d’extraits, les tâches d’abonnement, etc.

Certaines de ces données, y compris les données de durée de chargement et les données d’actualisation des extraits, sont déjà accessibles depuis les vues administratives intégrées à Tableau Server. Pour collecter des données sur l’utilisation des ressources, vous devez toutefois utiliser des outils de surveillance des performances externe. Pour collecter des données supplémentaires sur les durées de chargement et les tâches en arrière-plan, vous pouvez vous connecter au référentiel Tableau Server.

Pour plus d’informations sur les vues administratives intégrées, consultez [Vues administratives](https://help.tableau.com/v0.0/server-linux/fr-ca/adminview.htm) .

**Remarque :** Pour utiliser le classeur d’exemple et publier des vues dans Tableau Server, vous devez avoir Tableau Desktop.

## Autres articles de cette section