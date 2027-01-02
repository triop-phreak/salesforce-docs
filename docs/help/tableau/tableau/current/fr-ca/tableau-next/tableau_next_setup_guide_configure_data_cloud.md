---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cce1f3707b4fc81ed72308b5883b1bf3f24a1b5b7bea3548b509478a42603e3f
title: "Étape 2 : Configurer Data Cloud et activer Tableau Next"
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/tableau-next/tableau_next_setup_guide_configure_data_cloud.md
canonical_url: https://help.tableau.com/current/tableau-next/fr-ca/tableau_next_setup_guide_configure_data_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4d92c9cd7b3065a1ad8c52e20902ae847affd90293b301934d1b859849f927dc
description: "Step 2 of Tableau Next setup: configure Data 360 and enable Tableau Next."
products:
  - Tableau Next
---
[Passer au contenu principal](#main-content)

# Étape 2 : Configurer Data Cloud et activer Tableau Next

> [!WARNING]
> 
> Le 14 octobre 2025, Data Cloud a été rebaptisé Data 360. Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

**Qui effectue cette étape?** Administrateur Salesforce ou utilisateurs disposant des ensembles d’autorisations Administrateur Tableau Next.

**À propos de cette étape :** Tableau Next utilise Data 360 pour héberger et gérer toutes ses données. Lorsque Data 360 et Tableau Next sont activés et configurés, il convient d’octroyer leurs ensembles d’autorisations aux utilisateurs.

**Remarque :** Cette étape permet de configurer uniquement Data 360, elle n’ajoute aucune donnée. Les données sont nécessaires pour utiliser Tableau Next et seront ajoutées ultérieurement dans ce guide.

## Activer Tableau Next dans la configuration de Salesforce

**Pourquoi?** Cette étape permet d’activer Tableau Next, qui est nécessaire pour pouvoir ajouter des autorisations, des fonctionnalités et des données de Tableau Next.

Comment s’y prendre

1. Dans la zone Recherche rapide de la page Configuration, entrez `Tableau Next`, puis sélectionnez Tableau Next Configuration.
2. Activez Tableau Next.
3. Dans Tableau Next, sélectionnez Administration dans le coin inférieur gauche.
4. Cliquez sur Paramètres.
5. Activez le bouton bascule pour les Connecteurs bêta.

Si Tableau Next est déjà activé, une personne de votre organisation a peut-être déjà configuré Marketing Performance pour Marketing Cloud.

## Attribuer des ensembles d’autorisations Data 360 et Tableau Next aux utilisateurs

**Pourquoi?** Les utilisateurs nécessitent des autorisations Data 360 et Tableau Next pour accéder aux données dans Tableau Next. Les différents ensembles d’autorisations Tableau Next correspondent à un ensemble d’autorisations Data 360 requis et déterminent les actions des utilisateurs dans Tableau Next et Data 360. Au cours de cette étape, vous allez attribuer aux utilisateurs des ensembles d’autorisations Tableau Next et Data 360.

Pour plus d’informations sur les licences requises pour ces ensembles d’autorisations, consultez [Tableau NextEnsembles d’autorisations et licences](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&type=5).

<table style="width: 100%;border-top-left-radius: ;border-top-right-radius: ;border-bottom-right-radius: ;border-bottom-left-radius: ;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Ensemble d’autorisations <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td style="font-weight: bold;">Description de l’ensemble d’autorisations <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td style="font-weight: bold;">Exigences relatives aux ensembles d’autorisations Data 360</td></tr><tr><td>Tableau Unmetered Admin (Administrateur à usage illimité Tableau)</td><td>Octroie un accès à la configuration de <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> et un accès en édition aux fonctionnalités <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> dans l’environnement de production. Cet accès inclut des charges de travail illimitées pour les connaissances analytiques et les analyses agentiques.</td><td>Architecte Data Cloud</td></tr><tr><td>Tableau Unmetered Platform Analyst (Analyste de plateforme à usage illimité Tableau Next)</td><td>Octroie un accès en édition aux fonctionnalités <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> dans les organisations de production. Cet accès inclut des charges de travail illimitées pour les connaissances analytiques et les analyses agentiques.</td><td>Architecte Data Cloud</td></tr><tr><td>Tableau Unmetered Self-Service Analyst (Analyste en libre-service à usage illimité Tableau)</td><td>Octroie un accès en édition aux fonctionnalités <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> dans les organisations personnelles et un accès en lecture seule dans l’organisation de production. Cet accès inclut des charges de travail illimitées pour les connaissances analytiques et les analyses agentiques.</td><td>Utilisateur Data Cloud</td></tr><tr><td>Tableau Unmetered Self-Service Consumer (Consommateur en libre-service à usage illimité Tableau)</td><td>Octroie un accès en lecture seule aux fonctionnalités <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>. Cet accès inclut des charges de travail illimitées pour les connaissances analytiques et les analyses agentiques.</td><td>Utilisateur Data Cloud</td></tr><tr><td>Consommateur <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> (illimité)</td><td>L’utilisateur peut visualiser les tableaux de bord, les espaces de travail et les métriques de <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>. Cet accès inclut des charges de travail illimitées pour les connaissances analytiques et les analyses agentiques.</td><td>Utilisateur Data Cloud</td></tr><tr><td>Admin <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td>L’utilisateur peut configurer <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> et attribuer des autorisations aux utilisateurs. Il dispose aussi d’un accès en édition aux fonctionnalités <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> de l’environnement de production.</td><td>Architecte Data Cloud</td></tr><tr><td>Analyste de plateforme <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td>L’utilisateur dispose d’un accès en édition aux fonctionnalités de <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> dans l’environnement de production.</td><td>Architecte Data Cloud</td></tr><tr><td>Analyste en libre-service <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td>L’utilisateur peut visualiser les tableaux de bord, les espaces de travail et les métriques de <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>.</td><td>Utilisateur Data Cloud</td></tr><tr><td>Consommateur <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td>L’utilisateur peut visualiser les tableaux de bord, les espaces de travail et les métriques de <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>.</td><td>Utilisateur Data Cloud</td></tr><tr><td>Consommateur limité <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td>L’utilisateur a un accès en lecture seule aux applications intelligentes <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>.</td><td>Utilisateur Data Cloud</td></tr><tr><td>Application <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> incluse</td><td>. L’utilisateur peut consulter des analyses <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> pré-intégrées.</td><td>Utilisateur Data Cloud</td></tr></tbody></table>

Comment faire

Avant d’attribuer des autorisations, dressez une liste des utilisateurs et utilisez le tableau ci-dessus pour déterminer l’ensemble d’autorisations Tableau Next et l’ensemble d’autorisations Data Cloud correspondant dont chaque utilisateur a besoin.

1. Dans « Configuration », dans la zone Recherche rapide, entrez `Users` et sélectionnez Utilisateurs.
2. Sélectionnez un utilisateur et cliquez sur Attributions d’ensembles d’autorisations.
3. Cliquez sur Modifier des attributions.
4. Sélectionnez un ensemble d’autorisations Tableau Next pour cet utilisateur dans la table ci-dessus.
5. Sélectionnez l’ensemble d’autorisations Architecte Data Cloud et cliquez sur Ajouter.
6. Sélectionnez l’ensemble d’autorisations Tableau Next Administrateur ou Tableau NextAdministrateur illimité et cliquez sur Ajouter.
7. Enregistrez votre travail.

Répétez cette étape pour chaque utilisateur de votre liste.

### Ajouter des utilisateurs selon l’ensemble d’autorisations

Si vous devez attribuer des autorisations à un grand nombre d’utilisateurs, vous pouvez ajouter plusieurs utilisateurs à un ensemble d’autorisations en même temps. Pour ce faire, vous devez regrouper les utilisateurs selon les ensembles d’autorisations dont ils ont besoin dans Tableau Next et Data 360, puis les ajouter aux ensembles d’autorisations Analyste de plateforme Tableau Next et Architecte Data Cloud.

1. Dans « Configuration », dans la zone Recherche rapide, entrez `Permission` et sélectionnez Ensembles d’autorisation.
2. Sélectionnez l’ensemble d’autorisations Tableau Next concerné.
3. Cliquez sur Gérer les attributions.
4. Cliquez sur Ajouter des attributions.
5. Sélectionnez un ou plusieurs utilisateurs en cochant la case à côté de leur nom.
6. Cliquez sur Attribuer.
7. Répétez ces étapes pour les mêmes utilisateurs, en sélectionnant l’ensemble d’autorisations Data Cloud concerné.

## Vous avez terminé!

Félicitations! Vous avez désormais Data Cloud et Tableau Next dans votre organisation Salesforce et des utilisateurs dotés des autorisations Data Cloud et Tableau Next. Vous ajouterez des données à Data Cloud dans une étape ultérieure. Passez à l’étape suivante pour configurer les fonctionnalités qui optimisent Tableau Next.

_Passez à_ [Étape 3 : Activer l’IA générative](https://help.tableau.com/current/tableau-next/fr-ca/tableau_next_setup_guide_enable_gen_ai.htm)

## Ressources

- [Ensembles d’autorisations Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5)
- [Configuration de sources de données dans Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_connection_tasks.htm&type=5)
- Ensembles d’autorisations et licencesTableau Next[](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm) et [Attribuer à un utilisateur un ensemble d’autorisationsTableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_assign_tableau_permset_to_users.htm&type=5)
- Vidéo : [Tableau Next Configuration de l’administrateur](https://salesforce.vidyard.com/watch/2uKhbtkYpmmxQ67zkZhGjV)