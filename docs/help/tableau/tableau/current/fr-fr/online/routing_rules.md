---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ca412c725da2c9cdf3ad22f2b4779dd93b1f973d8beb9de9ece4287809c6be3c
title: Gérer les règles de routage
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/routing_rules.md
canonical_url: https://help.tableau.com/current/online/fr-fr/routing_rules.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0c533f472d2e4033e023d40457d3b3dcbf02441bfc74718f47a747bc47009485
description: "Quick start: refresh extracts on a schedule on Tableau Server."
---
[Passer au contenu principal](#main-content)

# Gérer les règles de routage

Les règles de routage déterminent le pool Tableau Bridge qui gérera le trafic pour des domaines spécifiques et, le cas échéant, le projet Tableau auquel il appartient.

**Remarque :** les règles de routage remplacent la liste d’autorisations du réseau privé et permettent un routage basé sur les domaines et les projets.Les entrées existantes de la liste d’autorisations deviennent des règles de routage **Autoriser** attribuées aux mêmes pools. Vous n’avez donc pas besoin de les recréer.

## Conditions préalables

- Créez au moins un pool autre que celui par défaut avant de créer une règle d’autorisation.
- Identifiez les domaines cibles (par exemple, myco.com, \*.myco.com, 172.16.0.0).

**Remarque :** les domaines appartenant à Tableau, tels que \*.tableau.com, ne sont pas pris en charge.

## Conditions de la règle

Chaque règle de routage se compose de trois paramètres configurables :

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 197px;"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 238px;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Condition</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Description</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Obligatoire</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Type de règle</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Autoriser</b> achemine le trafic correspondant vers un pool spécifique.<b>Bloquer</b> empêche Bridge d’acheminer le trafic correspondant à la règle.Aucun pool n’est attribué aux règles de blocage.Les règles doivent être uniques.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Oui</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Domaine</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Le nom de domaine/l’adresse IP auxquels la règle s’applique.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Oui</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Projet</p></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Un ou plusieurs projets Tableau (y compris les sous-projets imbriqués) auxquels appliquer la règle.Si vous laissez ce champ vide, la règle s’applique au domaine dans tous les projets.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Facultatif</p></td></tr></tbody></table>

**Remarque** : chaque combinaison de règles doit être unique.Les conditions au niveau du projet ne s’appliquent qu’aux ressources publiées depuis Tableau Desktop ou Tableau Prep.Le contenu créé sur le Web est évalué uniquement par domaine.

## Pools et règles de routage

Les pools Bridge répartissent les requêtes en direct et les actualisations d’extraits sur les clients Bridge qui leur sont affectés.Les règles de routage déterminent vers quel pool une requête donnée est dirigée : lorsqu’une requête correspond au domaine d’une règle (et au projet, si spécifié), Bridge l’achemine vers le pool de cette règle au lieu de basculer vers le pool par défaut.

**Remarque** : créez vos pools cibles avant de configurer les règles de routage.Une règle **Autoriser** nécessite qu’au moins un pool autre que celui par défaut reçoive du trafic.

## Créer une règle de routage

1. Depuis la page **Paramètres** de votre site, accédez à la section **Règles de routage**.
2. Cliquez sur **\+ Ajouter une règle de routage**.
3. Pour **Type de règle**, sélectionnez **Autoriser** ou **Bloquer**.
4. Dans **Détails de la règle**, saisissez le domaine auquel correspond la règle dans Domaine.
5. (Facultatif) Sous **Projet**, sélectionnez un ou plusieurs projets à cibler pour la règle.Utilisez la zone de recherche, ou développez un projet et sélectionnez des sous-projets ou des dossiers spécifiques.
    
    Pour appliquer la règle au domaine quel que soit le projet, laissez **Projet** vide.
6. Si vous avez sélectionné **Autoriser**, sélectionnez le **Pool** qui gère le trafic correspondant.
7. Cliquez sur **Enregistrer**.

Si une nouvelle règle fait doublon avec une règle existante, elle ne sera pas enregistrée.Une icône d’avertissement apparaît sur la règle jusqu’à ce qu’elle soit unique.

![](/tableau/current/fr-fr/online/fr-fr/Img/routing_rule_441x449.png)

**Remarque :** les conditions basées sur les projets ne s’appliquent actuellement qu’aux ressources connectées à Bridge publiées depuis Tableau Desktop ou Prep.Le contenu publié via la création Web ne peut être filtré que par domaine, car les informations relatives au projet ne sont pas disponibles pour les ressources créées sur le Web au moment de l’évaluation d’une règle.

## Modification d’une règle de routage

1.Dans le tableau **Règles de routage**, recherchez la règle que vous souhaitez modifier.

2.Dans la colonne **Actions**, cliquez sur l’icône de modification.

3.Mettez à jour le type de règle, le domaine, la sélection de projet ou le pool, puis cliquez sur **Enregistrer**.

Si la règle modifiée duplique une règle existante, vous ne pouvez pas l’enregistrer.L’icône d’avertissement reste affichée jusqu’à ce que vous rendiez la règle unique.

## Supprimer une règle de routage

Dans la colonne **Actions**, cliquez sur l’icône de suppression en regard de la règle.Vous ne pouvez pas restaurer les règles supprimées.Le trafic suit automatiquement la règle correspondante suivante ou est acheminé vers le pool par défaut.

**Remarque :** les règles de blocage s’appliquent à l’ensemble du site.Il est impossible de bloquer un domaine uniquement pour un sous-ensemble de projets.

## Affichage et organisation de vos règles de routage

Utilisez la liste déroulante **Afficher par** au-dessus de la table des règles de routage pour regrouper les règles différemment.Regrouper les règles par :

- **Règles de routage :** affiche une ligne par règle et constitue la vue par défaut.
- **Domaines :** regroupe les règles par domaine et affiche le nombre de règles pour chaque domaine ainsi qu’un raccourci pour ajouter une autre règle à ce domaine.
- **Pools :** regroupe les règles selon le pool vers lequel elles acheminent le trafic.
- **Type de règle :** regroupe les règles par **Autoriser** ou **Bloquer**.

Si une règle inclut plus d’un projet, cliquez sur l’icône ⓘ en regard de la règle pour voir la liste complète des projets (et sous-projets) auxquels elle s’applique.Une icône d’avertissement dans la colonne **État** indique que la règle requiert votre attention.Par exemple, une icône d’avertissement s’affiche si un projet référencé par la règle a été supprimé de votre site.Modifiez la règle, puis mettez à jour ou supprimez le projet concerné.

## Migration depuis la liste d’autorisations de réseau privé

Les règles de routage remplacent la liste d’autorisations de domaines de réseau privé. Si vous avez utilisé la liste d’autorisations pour mapper des domaines vers des pools, vos entrées existantes deviennent automatiquement des règles de routage **Autoriser** qui pointent vers les mêmes pools.Vous n’avez pas besoin de recréer les entrées.

Le **Pool par défaut** reste disponible après la migration à des fins de rétrocompatibilité, mais ce n’est plus la méthode recommandée pour gérer le routage.Pour plus de contrôle, créez des pools dédiés et utilisez des règles de routage pour les mapper à des domaines et, éventuellement, à des projets.

## Détermination de l’acheminement basé sur les projets

Lorsqu’une règle de routage inclut une condition de projet, Bridge évalue le projet contenant la source de données ou la connexion virtuelle interrogée.Bridge n’évalue pas le projet qui contient le classeur ou le flux utilisant la connexion.Dans la plupart des cas, les projets sont les mêmes.Ils diffèrent lorsque, par exemple, une source de données appartient à un projet mais que des classeurs d’autres projets l’utilisent.

<table style="border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" class="simple-table"><colgroup><col style="width: 498px;"><col></colgroup><tbody><tr><td style="font-weight: bold;">Type de contenu</td><td style="font-weight: bold;">Projet utilisé pour le routage</td></tr><tr><td>Actualisation d’extrait de sources de données publiées (PDS) ou de connexions virtuelles (VConns)</td><td>Projet PDS ou VConn</td></tr><tr><td>Classeur avec une connexion en direct à une PDS</td><td>Projet PDS</td></tr><tr><td>Classeur sur VConn (en direct)</td><td>Projet VConn</td></tr><tr><td>Classeur → BD directe / fichier (EDS)</td><td>Projet de classeur</td></tr><tr><td>Flux sur PDS (en direct)</td><td>Projet PDS</td></tr><tr><td>Flux sur VConn (en direct)</td><td>Projet VConn</td></tr><tr><td>Flux → BD directe / fichier</td><td>Projet de flux</td></tr><tr><td>PDS avec une connexion en direct à une VConn</td><td>Projet VConn</td></tr><tr><td>Source de données composable (hors MVP) - PDS2 sur PDS1 (en direct)</td><td>Projet PDS1</td></tr><tr><td>Classeur sur Source de données composable (PDS2 sur PDS1 en direct)</td><td>Projet PDS1</td></tr><tr><td>Flux sur Source de données composable</td><td>Non pris en charge</td></tr></tbody></table>

## Impact sur les sources de données partagées

Si une source de données d’un projet partagé ou central (par exemple « BITeam ») est utilisée par les classeurs du projet d’un autre département (par exemple « Finance »), les requêtes adressées à cette source de données sont acheminées en fonction du projet du classeur partagé.Pour acheminer les requêtes de différents départements vers différents pools, publiez une copie de la source de données dans le projet de chaque département au lieu de partager une seule source de données entre plusieurs projets.

## Limites

- Les règles de routage ne prennent pas en charge les sources de données composables.Le comportement de routage d’un classeur basé sur une source de données composable n’est pas défini.
- Pour le contenu créé sur le Web, les règles de routage établissent une correspondance uniquement par domaine.Les conditions basées sur les projets ne sont pas disponibles.(voir la [remarque](#Note:)).
- La modification en bloc de plusieurs règles de routage à la fois n’est actuellement pas prise en charge.Par exemple, modifier simultanément le domaine ou le pool de plusieurs règles.