---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ffbe9c885f8daf86a7e0967300b32247430972b947a0387c8547089db7be5642
title: Prise en main de Resource Monitoring Tool
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/rmt-getting-started.md
canonical_url: https://help.tableau.com/current/server/fr-ca/rmt-getting-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 00af43fc54a441b972238a0c3068f4c7849ee06175a37f7b62e1730214bddc0d
description: Get started with the Tableau Resource Monitoring Tool, including prerequisites.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Prise en main de Tableau Resource Monitoring Tool

Cet article vous aidera à démarrer avec Tableau Resource Monitoring Tool. Il contient des liens vers d’autres articles sur les informations que vous devez préparer avant d’installer Resource Monitoring Tool, des liens vers les mises à niveau et d’autres ressources utiles.

Nous veillons à mettre en œuvre l’une des valeurs fondamentales de notre entreprise, à savoir l’égalité, et à cette fin, nous avons modifié la terminologie afin d’être le plus inclusifs possible. Étant donné que la modification des termes à certains endroits peut entraîner un changement radical, nous conservons la terminologie existante. Il se peut donc que vous continuiez à voir les termes dans les commandes et options de l’interface en ligne de commande, dans les dossiers d’installation, dans les fichiers de configuration et dans d’autres instances. Pour plus d’informations, consultez [À propos de l’Aide de Tableau](https://help.tableau.com/current/tableau/fr-ca/about-tableau-help.htm).

## Avant l’installation

### Compatibilité des produits avec Tableau Server

Le Resource Monitoring Tool peut être installé pour surveiller les versions de Tableau Server prises en charge.

Le tableau ci-dessous répertorie la compatibilité de la version entre Resource Monitoring Tool(RMT) et Tableau Server :

<table style="width: 90%; margin-left: 0; margin-right: auto;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Version RMT</th><th>Prise en charge de système d’exploitation</th><th><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> Version</th></tr></thead><tbody><tr><td>2026.2.x</td><td>Windows, Linux</td><td>2024.2.x, 2024.3.x, 2025.1.x, 2025.2.x, 2025.3.x, 2026.1.x, 2026.2.x</td></tr><tr><td>2026.1.x</td><td>Windows, Linux</td><td>2024.1.x, 2024.2.x, 2024.3.x, 2025.1.x, 2025.2.x, 2025.3.x, 2026.1.x</td></tr><tr><td>2025.3.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x, 2024.2.x, 2025.1.x, 2025.3.x</p></td></tr><tr><td>2025.1.x, 2025.2.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x, 2024.2.x, 2025.1.x</p></td></tr><tr><td>2024.2.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x, 2024.2.x</p></td></tr><tr><td>2023.3.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x</p></td></tr><tr><td>2023.1.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x</p></td></tr><tr><td>2022.3.x</td><td>Windows, Linux</td><td><p>2022.3.x</p></td></tr></tbody></table>

### Compatibilité du Serveur Resource Monitoring Tool (Serveur RMT) et de l’Agent

En règle générale, nous vous recommandons d’installer la même version du Serveur RMT et de l’Agent pour vous assurer qu’ils sont compatibles. Si certains de vos Agents utilisent des versions non compatibles avec la version du Serveur RMT, un incident critique est enregistré. Pour plus d’informations, consultez [Incidents d’agents](https://help.tableau.com/current/server/fr-ca/rmt-incidents-agents-unlicensed.htm).

### Concepts et terminologie

Familiarisez-vous avec les concepts et la terminologie utilisés dans les rubriques Resource Monitoring Tool. Pour plus d’informations, consultez [Concepts](https://help.tableau.com/current/server/fr-ca/rmt-concepts.htm).

### Configurer l’architecture

Resource Monitoring Tool contient deux composants principaux : Serveur Resource Monitoring Tool (Serveur RMT) et Agent. Le Serveur RMT doit être installé sur sa propre machine, et l’Agent est installé sur chaque nœud de votre groupement Tableau Server. Pour plus de détails sur l’architecture d’installation, consultez [Installer Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/fr-ca/rmt-admin-installation.htm).

Une vue de haut niveau de l’installation Resource Monitoring Tool. Ce diagramme montre un groupement Tableau Server à trois nœuds.

![Diagramme illustrant les relations entre un serveur principal et des grappes de serveurs Tableau pour la production et le développement ou les tests.](/tableau/current/fr-ca/server/fr-ca/Img/rmt-setup-architecture.png)

### Configuration matérielle minimale requise et recommandations pour Resource Monitoring Tool

Resource Monitoring Tool gère l’ensemble du traitement, de l’agrégation, du stockage et de l’interface Web des données de surveillance collectées à partir de votre installation Tableau Server. Pour des fins de production, l’ordinateur sur lequel vous installez ou mettez à jour Resource Monitoring Tool doit présenter au minimum la configuration minimale requise recommandée. Pour plus d’informations, consultez [Configuration matérielle minimale requise et recommandations pour Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/fr-ca/rmt-min-hardware-req.htm).

### Liste de contrôle avant l’installation pour Resource Monitoring Tool

Avant de procéder à l’installation Resource Monitoring Tool, passez en revue ces éléments d’action et effectuez toutes les étapes nécessaires : [Liste de contrôle pré-installation - Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/fr-ca/rmt-install-checklist.htm)

## Mise à niveau de Resource Monitoring Tool

Pour des instructions sur la mise à niveau de Resource Monitoring Tool, consultez [Mise à niveau de Resource Monitoring Tool](https://help.tableau.com/current/server/fr-ca/rmt-admin-upgrade.htm).

## Résolution des problèmes

Veillez à consulter notre rubrique [Résoudre les problèmes de Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/fr-ca/rmt-faq.htm) pour obtenir des réponses aux questions les plus fréquentes avant de contacter l’assistance technique.

## Autres articles de cette section