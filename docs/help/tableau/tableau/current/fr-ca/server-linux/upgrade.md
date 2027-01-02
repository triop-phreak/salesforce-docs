---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 91d2215bacd244fdd379a3e7eb75ba2b604354c8463a07c579433e6f8ce9e28f
title: Présentation de la mise à niveau de Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/upgrade.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fa8f2b041b4a99eebd7f862bccbf204a6014d9d41358a714a9995253e045ada1
description: Overview of upgrading Tableau Server on Windows.
---
[Passer au contenu principal](#main-content)

# Présentation de la mise à niveau de Tableau Server

Les rubriques de cette section vous aident à mettre à niveau une installation existante de Tableau Server sur Linux. Ils décrivent la procédure recommandée de planification et de test avant l’exécution effective de la mise à niveau. Vous trouverez des détails sur les meilleures pratiques, et une fois que vous serez prêt à lancer la mise à niveau, les étapes de mise à niveau d’un serveur à un seul nœud et d’une installation distribuée. Autant que possible, nous attirons votre attention sur les pièges à éviter.

**Remarque :** Utilisez [Explorateur de versions Tableau](https://public.tableau.com/shared/TBKC48JR7?:display_count=n&:origin=viz_share_link) pour rechercher des fonctionnalités dans Tableau Desktop, Server et Prep, ou pour afficher une liste complète des fonctionnalités lorsque vous comparez votre version actuelle de Tableau à une version ultérieure.

Vous recherchez Tableau Server sur Windows? Consultez [Présentation de la mise à niveau de Tableau Server](https://help.tableau.com/current/server/fr-ca/upgrade.htm "Ouvre la rubrique dans un nouvel onglet de navigateur").

### Mise à niveau des systèmes d’exploitation d’ordinateur

**Important :** Toute mise à niveau vers une version majeure du système d’exploitation ou ldu noyau du système Linux (par exemple, RHEL 7.x à RHEL 8.x) doit être effectuée en utilisant les directives bleues/vertes. **N’effectuez pas de mise à niveau vers une version majeure directement sur une machine sur laquelle Tableau Server s’exécute déjà.** Même si vous procédez comme suit, Tableau Server se trouvera dans un état instable s’il démarre.  
  
**Une mise à niveau majeure de la version du système d’exploitation directement sur une machine hébergeant Tableau Server annule la prise en charge de votre installation Tableau Server.**  
  
Pour plus de détails sur ces mises à niveau bleues/vertes, consultez [Utiliser une approche Bleu/Vert pour la mise à niveau de Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/server-upgrade-blue-green.htm).

Si vous mettez à niveau le système d’exploitation de l’ordinateur Tableau Server ou des nœuds d’un groupement, assurez-vous de consulter et de suivre les meilleures pratiques en matière de mises à niveau. **Les mises à niveau importantes (par exemple,** **RHEL 7.x à RHEL 8.x****) doivent être effectuées en utilisant les directives bleues/vertes.** Pour plus de détails, consultez [Meilleures pratiques concernant la mise à jour de votre ordinateur Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/upgrade_best_practices_server.htm) et [Utiliser une approche Bleu/Vert pour la mise à niveau de Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/server-upgrade-blue-green.htm).

**Important :** Depuis la version 2026.3, Tableau Server installe des services requérant l’extension pgvector dans la base de données PostgreSQL (référentiel). Cette extension est déjà installée depuis Tableau Server version 2026.2. Toutefois, avec un référentiel externe, il faudra peut-être installer et configurer vous-même l’extension pgvector. Pour plus d’informations, consultez [À propos de Tableau Server et de l’extension pgvector dans PostgreSQL](https://help.tableau.com/current/server-linux/fr-ca/server_repository_pgvector.htm).

## Choisir votre chemin de mise à niveau

### Mises à niveau bleues/vertes

Les mises à niveau bleues/vertes sont un type spécial d’approche de mise à niveau qui offre un temps d’arrêt minimal, mais nécessite une équipe informatique compétente et des ressources pour la mise en œuvre. Elles ne conviennent pas à toutes les organisations, mais elles peuvent constituer la bonne solution de mise à niveau pour celles qui disposent des connaissances techniques et du personnel appropriés. Pour plus d’informations, consultez [Utiliser une approche Bleu/Vert pour la mise à niveau de Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/server-upgrade-blue-green.htm).

### Mise à niveau en place

Pour connaître la procédure de mise à niveau de Tableau Server sous Linux, consultez [Mise à niveau de Tableau Server (Linux)](https://help.tableau.com/current/server-linux/fr-ca/sug_plan.htm).

## Autres articles de cette section