---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 89b2fcc97b2dc42e3545ddadebec0955eaa25aec645c619cc6e8ae580f814167
title: Options de déploiement de Tableau Server sur AWS
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/ts_aws_deployment_options.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/ts_aws_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 46430b0c92b3f009444152a44a6594115872f1b1f3521bdaa349156864c122b8
description: Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Options de déploiement de Tableau Server sur AWS

## Ceci est un contenu archivé

Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour.

Pour consulter le dernier contenu de déploiement de Tableau Server, consultez le [déploiement](https://help.tableau.com/current/server-linux/fr-ca/install.htm) et la section de l’aide de Tableau Server.

Pour les clients qui ont accès, nous recommandons Tableau Cloud. Pour en savoir plus, consultez :

- [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/emg_intro.htm)
- [Version d’évaluation de Tableau Cloud pour administrateur](https://help.tableau.com/current/server-linux/fr-ca/install.htm)
- [Tableau Cloud : Premiers pas pour l’administrateur](https://www.tableau.com/fr-ca/learn/get-started/online-admin)

## Introduction

Vous pouvez déployer automatiquement Tableau Server sur une instance Amazon EC2 que vous mettez en service, déployer Tableau Server à l’aide de modèles AWS CloudFormation dans Tableau Server sur AWS Quick Start, ou déployer Tableau Server sur AWS en utilisant un modèle AWS CloudFormation sur AWS Marketplace. Le tableau suivant montre les différences entre chaque option.

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">Auto-déploiement d’AWS</th><th style="text-align: center;">AWS Quick Start</th><th style="text-align: center;">AWS Marketplace</th></tr><tr><td>Prêt pour la production</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/redx.png" alt="Icône&nbsp;X rouge."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/redx.png" alt="Icône&nbsp;X rouge."></td></tr><tr><td>Peut être mis à niveau</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td></tr><tr><td>Installer sur Linux</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td></tr><tr><td>Installer sur Windows</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td></tr><tr><td>Augmenter la puissance</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td></tr><tr><td>Montée en charge parallèle (ajouter des nœuds)</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/redx.png" alt="Icône&nbsp;X rouge."></td></tr><tr><td>Prise en charge d’Active Directory</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/redx.png" alt="Icône&nbsp;X rouge."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/redx.png" alt="Icône&nbsp;X rouge."></td></tr><tr><td>Licence BYOL</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td></tr><tr><td>Prend en charge la dernière version de Tableau</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/fr-ca/Img/greencheckmark.png" alt="Icône de coche indiquant que l’opération a été exécutée avec succès."></td></tr></tbody></table>

Chacune des options de déploiement sont décrites plus en détail ci-après :

- **Auto-déploiement sur une instance Amazon EC2** – Offre la plus grande flexibilité et le plus grand nombre d’options pour personnaliser Tableau Server en fonction de votre environnement. Si vous souhaitez lancer rapidement un système, utilisez plutôt Tableau Server sur AWS Quick Start ou l’offre Tableau Server (BYOL) sur AWS Marketplace.
    
    L’auto-déploiement de Tableau Server sur une instance Amazon EC2 est recommandé pour les environnements de développement, de test et de production dont les débuts sont simples, mais qui peuvent avoir besoin d’augmenter en puissance ou en capacité ultérieurement. Vous pouvez mettre à niveau Tableau Server sans avoir à remplacer votre VM.
    
    Pour plus d’informations sur l’auto-déploiement, consultez [Auto-déploiement d’une seule instance de Tableau Server sur AWS](https://help.tableau.com/current/server-linux/fr-ca/ts_aws_single_server.htm). Pour plus d’informations sur le déploiement dans un environnement distribué, consultez [Auto-déploiement de Tableau Server sur AWS dans un environnement distribué](https://help.tableau.com/current/server-linux/fr-ca/ts_aws_multiple_server.htm).
- **Quick Start de Tableau Server sur AWS** – Installe Tableau Server sur une instance Amazon EC2 autonome ou dans un groupement d’instances Amazon EC2 autonomes exécutant Microsoft Windows Server, CentOS ou Ubuntu Server avec un modèle AWS CloudFormation. Cette stratégie de déploiement vous permet d’être rapidement productif et de limiter vos coûts totaux.
    
    Le déploiement Quick Start de Tableau Server sur une instance AWS est recommandé pour les environnements de développement, de test et de production dont les débuts sont simples, mais qui peuvent avoir besoin d’augmenter en puissance ou en capacité ultérieurement. Vous pouvez utiliser votre propre licence (BYOL) ou [contacter le service commercial](https://www.tableau.com/fr-ca/about/contact#contact_sales) pour obtenir une clé de produit. Vous pouvez mettre à niveau Tableau Server sans avoir à remplacer votre VM. Pour plus d’informations sur l’installation de Tableau Server à l’aide de Quick Start, consultez le [Quick Start de Tableau Server sur AWS](https://aws.amazon.com/quickstart/architecture/tableau-server/).
    
    Pour d’autres Quick Starts spécialisés de Tableau Server sur AWS, consultez :
    
    - [Quick Start Modernisation de l’analyse dans le nuage sur AWS : Analyse dans le nuage de bout en bout avec Tableau Server](https://aws.amazon.com/quickstart/architecture/informatica-tableau-analytics/)
    - [Quick Start Tableau Server sur AWS pour la santé : Tableau Server sur AWS pour les charges de travail relevant du champ de compétences de l’HIPAA](https://aws.amazon.com/quickstart/architecture/tableau-server-healthcare/)
- **Tableau Server (BYOL) sur AWS Marketplace :** installe une instance de Tableau Server (BYOL) à nœud unique sur AWS en quelques clics. Cette solution utilise des scripts AWS CloudFormation qui déploient Tableau Server au lancement, afin de mieux s’aligner sur le fonctionnement actuel des Quick Starts AWS et d’assurer une expérience client uniforme.
    
    Vous pouvez [contacter le service commercial](https://www.tableau.com/fr-ca/about/contact#contact_sales) pour obtenir une clé de produit ou, une fois que Tableau Server est opérationnel sur l’instance Amazon EC2, vous pouvez acheter une licence Tableau Server et activer la clé de produit associée. Pour plus d’informations sur AWS Marketplace, consultez [AWS Marketplace](https://aws.amazon.com/marketplace/seller-profile?id=0ef849c5-c2fa-4699-9f67-c47555e148a5). Les offres Tableau Server AWS Marketplace présentent les limitations suivantes :
    
    - Sur une seule machine, augmentation en puissance (évolutivité verticale) uniquement.
    - Sans Active Directory. Authentification locale uniquement. Si vous avez besoin d’authentification Active Directory, consultez [Déploiement automatique d’un seul Tableau Server sur AWS](https://help.tableau.com/current/server-linux/fr-ca/ts_aws_single_server.htm).
    - Peut être déployée sur un ensemble spécifique de types et de tailles optimaux d’instances Amazon EC2.
    - Prend en charge Windows et Linux.
    - Prend en charge les dernières versions de Tableau.
    - Mettez à niveau Tableau Server sans avoir à remplacer votre VM.

Pour plus d’informations sur les options de licence pour Tableau Server, consultez [Présentation des licences](https://help.tableau.com/current/server-linux/fr-ca/license_server_overview.htm).