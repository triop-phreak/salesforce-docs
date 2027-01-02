---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a2d25b17326da89c9d5bb59907edc471c039195714365bc8545fa92502bf7db
title: Options de déploiement de Tableau Server sur Microsoft Azure
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/ts_azure_deployment_options.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/ts_azure_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5b119653d607a40630296291376df109b5fb275b2d553073e8012c411f379761
description: Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Options de déploiement de Tableau Server sur Microsoft Azure

## Ceci est un contenu archivé

Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour.

Pour consulter le dernier contenu de déploiement de Tableau Server, consultez le [déploiement](https://help.tableau.com/current/server-linux/fr-ca/install.htm) et la section de l’aide de Tableau Server.

Pour les clients qui ont accès, nous recommandons Tableau Cloud. Pour en savoir plus, consultez :

- [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/emg_intro.htm)
- [Version d’évaluation de Tableau Cloud pour administrateur](https://help.tableau.com/current/server-linux/fr-ca/install.htm)
- [Tableau Cloud : Premiers pas pour l’administrateur](https://www.tableau.com/fr-ca/learn/get-started/online-admin)

## Introduction

Vous pouvez déployer Tableau Server sur Microsoft Azure - par auto-déploiement, en utilisant Azure Quick Start pour déployer sur une seule VM sous Linux, ou par un déploiement préconfiguré sur une VM Azure Marketplace. Le tableau suivant montre les différences entre chaque option.

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">Auto-déploiement de VM Azure</th><th style="text-align: center;">Azure Quick Start</th><th style="text-align: center;">VM Azure Marketplace</th></tr><tr><td>Prêt pour la production</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/redx.png" alt="Icône&nbsp;X rouge."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/redx.png" alt="Icône&nbsp;X rouge."></td></tr><tr><td>Mise à niveau du Tableau sans remplacer la VM</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/redx.png" alt="Icône&nbsp;X rouge."></td></tr><tr><td>Installer sur Linux</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/redx.png" alt="Icône&nbsp;X rouge."></td></tr><tr><td>Installer sur Windows</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/redx.png" alt="Icône&nbsp;X rouge."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td></tr><tr><td>Augmenter la puissance</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td></tr><tr><td>Montée en charge parallèle (ajouter des nœuds)</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/redx.png" alt="Icône&nbsp;X rouge."></td></tr><tr><td>Prise en charge d’Active Directory</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/redx.png" alt="Icône&nbsp;X rouge."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td></tr><tr><td>Licence BYOL</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td></tr></tbody></table>

Chacune des options de déploiement sont décrites plus en détail ci-après :

- **Auto-déploiement sur une VM Azure** – Offre la plus grande flexibilité et le plus grand nombre d’options pour personnaliser Tableau Server en fonction de votre environnement. Si vous lancez un système qui ne s’exécutera que brièvement (par exemple à des fins de test ou d’évaluation), utilisez plutôt Tableau Server sur une VM Azure Marketplace.
    
    L’auto-déploiement de Tableau Server sur une VM Azure est recommandé pour les environnements de développement, de test et de production dont les débuts sont simples, mais qui peuvent avoir besoin d’évoluer ultérieurement.
    
    Pour plus d’informations sur l’auto-déploiement, consultez [Auto-déploiement d’une seule instance de Tableau Server sur Microsoft Azure](https://help.tableau.com/current/server-linux/fr-ca/ts_azure_single_server.htm). Pour plus d’informations sur le déploiement dans un environnement distribué, consultez [Auto-déploiement de Tableau Server sur Microsoft Azure dans un environnement distribué](https://help.tableau.com/current/server-linux/fr-ca/ts_azure_multiple_server.htm).
- **Tableau Server sur Azure Quick Start** - Installe Tableau Server en utilisant un modèle Azure Resource Manager sur une VM Azure autonome s’exécutant sous CentOS, Redhat Enterprise Linux (RHEL), ou Ubuntu Server, avec tous les éléments d’infrastructure requis. Cette stratégie de déploiement vous permet d’être rapidement productif et de limiter vos coûts totaux.
    
    Le déploiement de Tableau Server sur Azure Quick Start est recommandé pour les environnements de développement, de test et de production dont les débuts sont simples, mais qui peuvent avoir besoin d’augmenter en puissance ou en capacité ultérieurement. Vous pouvez utiliser votre propre licence (BYOL) ou [contacter le service commercial](https://www.tableau.com/fr-ca/about/contact#contact_sales) pour obtenir une clé de produit. Vous pouvez mettre à niveau Tableau Server sans avoir à remplacer votre VM. Pour plus d’informations sur l’installation de Tableau Server sur Linux à l’aide de Quick Start, consultez [Nœud unique Tableau Server sur Linux](https://azure.microsoft.com/fr-ca/resources/templates/tableau-server-single-node/) sur le site Web de Microsoft.
- **Azure Marketplace VM** – L’une des manières les rapides de déployer Tableau Server sur Microsoft Azure, en s’appuyant sur une image Server préconfigurée, consiste à utiliser Azure Marketplace. Cette option installe Tableau Server sur une VM Azure exécutant Windows. Tableau Server sur Azure Marketplace est uniquement disponible à travers un modèle de licence BYOL (Bring Your Own Licence, ou Apportez votre propre licence). Une fois que Tableau Server est opérationnel sur la VM Azure, vous pouvez acheter une licence Tableau Server et activer la clé produit associée. Les VM Tableau Server Azure Marketplace sont recommandées pour les environnements de test rapide et de faisabilité uniquement.
    
    Pour installer une VM Azure Marketplace
    
    1. Accédez à Azure Portal Marketplace et recherchez « Tableau Server ».
    2. Sélectionnez Tableau Server et « créez » l’image.
    3. Entrez vos données d’abonnement par courriel et choisissez un groupe de ressources et un emplacement de déploiement.
    4. Sélectionnez la taille de votre machine virtuelle.
    5. Configurez des fonctionnalités supplémentaires telles que votre type de disque, le compte de stockage, le sous-réseau, etc.
    6. Validez la configuration de votre serveur.
    7. Déployez votre Tableau Server.

Pour plus d’informations sur les options de licence pour Tableau Server, consultez [Présentation des licences](https://help.tableau.com/current/server-linux/fr-ca/license_server_overview.htm).