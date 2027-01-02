---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ad6d298fe06888eeca8834a6e92fc4d77fabe891c94264b0cba7c15ca5c82985
title: Présentation de la mise à niveau de Tableau Server
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/upgrade.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 68f14ee61fcb6a5a0ef11befc52cf4a0facadaccc999318908320eb4ba3be5f9
description: Overview of upgrading Tableau Server on Windows.
---
[Passer au contenu principal](#main-content)

# Présentation de la mise à niveau de Tableau Server

Les rubriques de cette section vous aident à mettre à niveau une installation existante de Tableau Server sur Linux. Ils décrivent la procédure recommandée de planification et de test _avant_ l’exécution effective de la mise à niveau. Vous trouverez des informations sur les meilleures pratiques, et une fois que vous serez prêt à lancer la mise à niveau, les étapes de mise à niveau d’un serveur à un seul nœud et d’une installation distribuée. Autant que possible, nous attirons votre attention sur les pièges à éviter.

**Remarque :** utilisez [Tableau Release Navigator](https://public.tableau.com/shared/CSBBGR8B7?:display_count=n&:origin=viz_share_link) pour rechercher des fonctionnalités dans Tableau Desktop, Server et Prep, ou pour afficher une liste complète des fonctionnalités lorsque vous comparez votre version actuelle de Tableau à une version ultérieure.

Vous recherchez Tableau Server sur Windows ? Consultez [Présentation de la mise à niveau de Tableau Server](https://help.tableau.com/current/server/fr-fr/upgrade.htm "Ouvre la rubrique dans un nouvel onglet de navigateur").

### Mise à niveau des systèmes d’exploitation informatiques

**Important :** les mises à jour majeures du système d’exploitation ou du kernel système Linux (par exemple : RHEL 7.x vers RHEL 8.x) doivent être effectuées en utilisant les lignes directrices Bleu/Vert. **N’effectuez pas de mise à niveau de version majeure directement sur un ordinateur exécutant déjà Tableau Server.** Même si vous suivez les étapes ci-dessous, Tableau Server sera dans un état instable s’il parvient à démarrer.  
  
**Si vous effectuez une mise à niveau majeure de la version du système d’exploitation directement sur une machine qui exécute Tableau Server, votre installation Tableau Server ne sera plus prise en charge.**  
  
Pour plus d’informations sur les mises à niveau Bleu/Vert, consultez [Utiliser une approche Bleu/Vert pour la mise à niveau de Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/server-upgrade-blue-green.htm).

Si vous mettez à niveau le système d’exploitation de l’ordinateur Tableau Server ou des nœuds d’un cluster, assurez-vous de consulter et de suivre les meilleures pratiques en matière de mises à niveau. **Les mises à niveau majeures (par exemple :** **RHEL 7.x vers RHEL 8.x****) doivent être effectuées en utilisant les lignes directrices bleues/vertes.** Pour plus de détails, consultez [Meilleures pratiques pour la mise à jour de votre ordinateur Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/upgrade_best_practices_server.htm) et [Utiliser une approche Bleu/Vert pour la mise à niveau de Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/server-upgrade-blue-green.htm).

**Important :** à partir de la version 2026.3, Tableau Server installe des services qui nécessitent l’extension pgvector dans la base de données PostgreSQL (référentiel). Elle est déjà installée à partir de Tableau Server version 2026.2, mais si vous utilisez un référentiel externe, vous devrez peut-être installer et configurer l’extension pgvector séparément. Pour plus de détails, consultez [À propos de Tableau Server et de l’extension pgvector dans PostgreSQL](https://help.tableau.com/current/server-linux/fr-fr/server_repository_pgvector.htm).

## Choisir votre chemin de mise à niveau

### Mises à niveau Bleu/Vert

Les mises à niveau Bleu/Vert sont un type spécial d’approche de mise à niveau qui offrent un temps d’arrêt minimal, mais nécessitent une équipe informatique et des ressources compétentes pour leur mise en œuvre. Elles ne conviennent pas à toutes les organisations, mais peuvent constituer la solution de mise à niveau adaptée pour celles qui disposent des connaissances techniques et du personnel appropriés. Pour plus d’informations, consultez [Utiliser une approche Bleu/Vert pour la mise à niveau de Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/server-upgrade-blue-green.htm).

### Mise à niveau sur place

Pour connaître les étapes de mise à niveau de Tableau Server sur Linux, consultez [Mise à niveau de Tableau Server (Linux)](https://help.tableau.com/current/server-linux/fr-fr/sug_plan.htm).

## Autres articles de cette section