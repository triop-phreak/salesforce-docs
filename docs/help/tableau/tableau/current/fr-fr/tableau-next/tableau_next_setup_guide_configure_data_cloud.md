---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3f03a859f10feaead878eb8f513e6c68592976a5e02992daa670bfffe0f7df7
title: "Étape 2 : Configurer Data Cloud et activer Tableau Next"
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/tableau-next/tableau_next_setup_guide_configure_data_cloud.md
canonical_url: https://help.tableau.com/current/tableau-next/fr-fr/tableau_next_setup_guide_configure_data_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3e49f6912183c45bac955775bf28f45dc6423648e354e37cc5ae1a5be88777ec
description: "Step 2 of Tableau Next setup: configure Data 360 and enable Tableau Next."
products:
  - Tableau Next
---
[Passer au contenu principal](#main-content)

# Étape 2 : Configurer Data Cloud et activer Tableau Next

> [!WARNING]
> 
> Depuis le 14 octobre 2025, Data Cloud a été rebaptisé « Data 360 ». Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

**Qui effectue cette étape ?** Utilisateurs ou administrateur Salesforce avec des ensembles d’autorisations Administrateur Tableau Next.

**À propos de cette étape :** Tableau Next utilise Data 360 pour héberger et gérer toutes ses données. Une fois activés et configurés, Data 360 et Tableau Next ont besoin que leurs ensembles d’autorisations soient attribués aux utilisateurs.

**Remarque :** cette étape ne fait que configurer Data 360, elle n’ajoute aucune donnée. Les données sont nécessaires à l’utilisation de Tableau Next et sont ajoutées à une étape ultérieure décrite dans ce guide.

## Activer Tableau Next dans la configuration de Salesforce

**Pourquoi :** cette étape active Tableau Next, dont vous avez besoin pour ajouter des autorisations, des fonctionnalités et des données à Tableau Next.

Comment procéder

1. Dans la zone Recherche rapide de la configuration, saisissez `Tableau Next` et sélectionnez Configuration de Tableau Next.
2. Activez Tableau Next.
3. Dans Tableau Next, choisissez Administration dans le coin inférieur gauche.
4. Cliquez sur Paramètres.
5. Activez le bouton bascule Connecteurs bêta.

Si Tableau Next est déjà activé, il est possible qu’une personne dans votre entreprise ait déjà configuré les performances marketing pour Marketing Cloud.

## Attribuer des ensembles d’autorisations Data 360 et Tableau Next aux utilisateurs

**Pourquoi :** les utilisateurs ont besoin des autorisations Data 360 et Tableau Next pour accéder aux données dans Tableau Next. Les différents ensembles d’autorisations Tableau Next sont mappés à un ensemble d’autorisations Data 360 requis et contrôlent ce que les utilisateurs peuvent faire dans Tableau Next et Data 360. Au cours de cette étape, vous allez attribuer aux utilisateurs des ensembles d’autorisations à la fois pour Tableau Next et Data 360.

Pour plus d’informations sur les licences requises pour ces ensembles d’autorisations, consultez [Ensembles d’autorisations et licences Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&type=5).

<table style="width: 100%;border-top-left-radius: ;border-top-right-radius: ;border-bottom-right-radius: ;border-bottom-left-radius: ;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Ensemble d’autorisations <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td style="font-weight: bold;">Description de l’ensemble d’autorisations <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td style="font-weight: bold;">Exigences relatives à l’ensemble d’autorisations Data&nbsp;360</td></tr><tr><td>Tableau Unmetered Admin</td><td>Permet l’accès à la configuration de <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> et l’accès en modification aux fonctionnalités <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> dans l’environnement de production. L’accès inclut des charges de travail non mesurées d’insights analytiques et d’analyse agentique.</td><td>Architecte Data Cloud</td></tr><tr><td>Tableau Unmetered Platform Analyst</td><td>Autorise l’accès en modification aux fonctionnalités <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> dans les organisations de production. L’accès inclut des charges de travail non mesurées d’insights analytiques et d’analyse agentique.</td><td>Architecte Data Cloud</td></tr><tr><td>Tableau Unmetered Self-Service Analyst</td><td>Autorise l’accès en modification aux fonctionnalités <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> dans les organisations personnelles et l’accès en lecture seule dans l’organisation de production. L’accès inclut des charges de travail non mesurées d’insights analytiques et d’analyse agentique.</td><td>Utilisateur Data Cloud</td></tr><tr><td>Tableau Unmetered Self-Service Consumer</td><td>Permet un accès en lecture seule aux fonctionnalités <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>. L’accès inclut des charges de travail non mesurées d’insights analytiques et d’analyse agentique.</td><td>Utilisateur Data Cloud</td></tr><tr><td>Consommateur <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> (Unmetered)</td><td>L’utilisateur peut afficher les tableaux de bord, les espaces de travail et les métriques <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>. L’accès inclut des charges de travail non mesurées d’insights analytiques et d’analyse agentique.</td><td>Utilisateur Data Cloud</td></tr><tr><td>Administrateur <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td>L’utilisateur peut configurer <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> et attribuer des autorisations aux utilisateurs, et dispose d’un accès en édition aux fonctionnalités <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> dans l’environnement de production.</td><td>Architecte Data Cloud</td></tr><tr><td>Analyste de plate-forme <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td>L’utilisateur dispose d’un accès en modification aux fonctionnalités <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> dans l’environnement de production.</td><td>Architecte Data Cloud</td></tr><tr><td>Analyste en libre-service <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td>L’utilisateur peut afficher les tableaux de bord, les espaces de travail et les métriques <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>.</td><td>Utilisateur Data Cloud</td></tr><tr><td>Consommateur <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td>L’utilisateur peut afficher les tableaux de bord, les espaces de travail et les métriques <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>.</td><td>Utilisateur Data Cloud</td></tr><tr><td>Consommateur limité <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td>L’utilisateur dispose d’un accès en lecture seule aux applications intelligentes <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>.</td><td>Utilisateur Data Cloud</td></tr><tr><td>Application incluse <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td>. L’utilisateur peut voir des analyses <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> prédéfinies.</td><td>Utilisateur Data Cloud</td></tr></tbody></table>

Comment procéder

Avant d’attribuer des autorisations, dressez une liste des utilisateurs et utilisez le tableau ci-dessus pour cartographier l’ensemble d’autorisations Tableau Next et l’ensemble d’autorisations Data Cloud correspondant dont chaque utilisateur a besoin.

1. Depuis Configuration, dans la zone Recherche rapide, saisissez `Users` et sélectionnez Utilisateurs.
2. Sélectionnez un utilisateur et cliquez sur Attributions d’ensembles d’autorisations.
3. Cliquez sur Modifier les attributions.
4. Sélectionnez un ensemble d’autorisations Tableau Next pour cet utilisateur dans le tableau ci-dessus.
5. Sélectionnez l’ensemble d’autorisations Architecte Data Cloud et cliquez sur Ajouter.
6. Sélectionnez l’ensemble d’autorisations Administrateur Tableau Next ou Unmetered Admin Tableau Next et cliquez sur Ajouter.
7. Enregistrez votre travail.

Répétez cette étape pour chaque utilisateur de votre liste.

### Ajouter des utilisateurs par ensemble d’autorisations

Si vous devez attribuer des autorisations à un grand nombre d’utilisateurs, vous pouvez ajouter plusieurs utilisateurs à la fois à un ensemble d’autorisations. Pour ce faire, vous devez regrouper les utilisateurs en fonction des ensembles d’autorisations dont ils ont besoin dans Tableau Next et Data 360, puis ajouter ces utilisateurs aux ensembles d’autorisations Analyste de la plate-forme Tableau Next et Architecte Data Cloud.

1. Dans Configuration, dans la zone Recherche rapide, saisissez `Permission`, puis sélectionnez Ensembles d'autorisations.
2. Sélectionnez l’ensemble d’autorisations Tableau Next approprié.
3. Cliquez sur Gérer les attributions.
4. Cliquez sur Ajouter des attributions.
5. Sélectionnez un ou plusieurs utilisateurs en cochant la case à côté de leur nom.
6. Cliquez sur Attribuer.
7. Effectuez à nouveau ces étapes pour les mêmes utilisateurs, en sélectionnant l’ensemble d’autorisations Data Cloud approprié.

## Mission accomplie !

Félicitations ! Data Cloud et Tableau Next sont désormais configurés dans votre organisation Salesforce et les utilisateurs sont dotés des autorisations Data Cloud et Tableau Next. Vous ajouterez des données à Data Cloud à une étape ultérieure. Passez à l’étape suivante pour configurer les fonctionnalités qui donneront tout son éclat à Tableau Next.

_Passez à l’_[Étape 3 : Activer l’IA générative](https://help.tableau.com/current/tableau-next/fr-fr/tableau_next_setup_guide_enable_gen_ai.htm)

## Ressources

- [Ensembles d’autorisations Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5)
- [Configuration de sources de données dans Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_connection_tasks.htm&type=5)
- [Ensembles d’autorisations et licences Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&type=5) et [Attribution d’un ensemble d’autorisations Tableau Next à un utilisateur](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_assign_tableau_permset_to_users.htm&type=5)
- Vidéo : [Installation de l’administrateur Tableau Next](https://salesforce.vidyard.com/watch/2uKhbtkYpmmxQ67zkZhGjV)