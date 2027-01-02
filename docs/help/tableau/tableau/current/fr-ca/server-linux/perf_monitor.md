---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 19f807591045c3b91c1e868840d8eeec62a014eb2e0665d7a2d43c608f876fcf
title: Présentation de la surveillance des performances
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/perf_monitor.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/perf_monitor.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 319c4b8d6b7084baa661e55178603c6a5d26606a2ed98ba9c4e55b9d75ab5061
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

Pour plus d’informations sur les vues administratives intégrées, consultez [Vues administratives](https://help.tableau.com/current/server-linux/fr-ca/adminview.htm) .

**Remarque :** Pour utiliser le classeur d’exemple et publier des vues dans Tableau Server, vous devez avoir Tableau Desktop.

## Autres articles de cette section