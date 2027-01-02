---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cb8b79ab174befb94540478c712f9418510a4aa26876f785125983872d1f8c68
title: Options de déploiement de Tableau Server sur Google Cloud Platform
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/ts_gcp_deployment_options.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/ts_gcp_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e785b8b2e535b67e0b0fb4d0c0f2d75286c9626f217b4fe9461a7492df16d967
description: Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Options de déploiement de Tableau Server sur Google Cloud Platform

## Ceci est un contenu archivé

Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour.

Pour consulter le dernier contenu de déploiement de Tableau Server, consultez le [déploiement](https://help.tableau.com/current/server-linux/fr-ca/install.htm) et la section de l’aide de Tableau Server.

Pour les clients qui ont accès, nous recommandons Tableau Cloud. Pour en savoir plus, consultez :

- [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/emg_intro.htm)
- [Version d’évaluation de Tableau Cloud pour administrateur](https://help.tableau.com/current/server-linux/fr-ca/install.htm)
- [Tableau Cloud : Premiers pas pour l’administrateur](https://www.tableau.com/fr-ca/learn/get-started/online-admin)

## Introduction

Vous pouvez déployer Tableau Server sur une machine virtuelle (VM) Google Compute Engine (GCE). Un déploiement de Tableau Server sur GCE prend en charge les éléments suivants :

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">Auto-déploiement de VM Google Compute Engine</th></tr><tr><td>Prêt pour la production</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td></tr><tr><td>Mise à niveau du Tableau sans remplacer la VM</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td></tr><tr><td>Installer sur Linux</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td></tr><tr><td>Installer sur Windows</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td></tr><tr><td>Augmenter la puissance</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td></tr><tr><td>Montée en charge parallèle (ajouter des nœuds)</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td></tr><tr><td>Prise en charge d’Active Directory</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td></tr><tr><td>Licence BYOL</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td></tr></tbody></table>

L’option d’auto-déploiement est décrite plus en détail ci-dessous :

- **Auto-déploiement sur une VM Google Compute Engine** – Offre la plus grande flexibilité et le plus grand nombre d’options pour personnaliser Tableau Server en fonction de votre environnement.
    
    L’auto-déploiement de Tableau Server sur une VM Google Compute Engine est recommandé pour les environnements de développement, de test et de production dont les débuts sont simples, mais qui peuvent avoir besoin d’évoluer ultérieurement.
    
    Pour plus d’informations sur le déploiement automatique, consultez [Déploiement automatique d’un seul Tableau Server sur Google Cloud Platform](https://help.tableau.com/current/server-linux/fr-ca/ts_gcp_single_server.htm). Pour plus d’informations sur le déploiement dans un environnement distribué, consultez [Déploiement automatique de Tableau Server sur Google Cloud Platform dans un environnement distribué](https://help.tableau.com/current/server-linux/fr-ca/ts_gcp_multiple_server.htm).

Pour plus d’informations sur les options de licence pour Tableau Server, consultez [Présentation des licences](https://help.tableau.com/current/server-linux/fr-ca/license_server_overview.htm).