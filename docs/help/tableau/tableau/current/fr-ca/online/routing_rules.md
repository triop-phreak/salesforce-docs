---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f926338de04e5c4f03f246e414ef6447ccbf4eeeffeca3e0215890848e58096a
title: Gérer les règles de routage
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/routing_rules.md
canonical_url: https://help.tableau.com/current/online/fr-ca/routing_rules.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9e5811ca9ec0076db65e0490619d0bb8a668be953601baa4f7e34d93af7d4623
description: "Quick start: refresh extracts on a schedule on Tableau Server."
---
[Passer au contenu principal](#main-content)

# Gérer les règles de routage

Les règles de routage déterminent le pool Tableau Bridge qui gère le trafic pour des domaines spécifiques et, éventuellement, le projet Tableau auquel il appartient.

**Remarque :** Les règles de routage remplacent la liste d’autorisations du réseau privé et fournissent un routage basé sur les domaines et les projets. Les entrées existantes de la liste d’**autorisations** deviennent les règles de d'autorisation de routage affectées aux mêmes pools. Vous n’avez donc pas à les créer à nouveau.

## Conditions préalables

- Créez au moins un pool non défini par défaut avant de créer une règle d’autorisation.
- Identifiez les domaines cibles (par exemple, myco.com, \*.myco.com, 172.16.0.0).

**Remarque :** Les domaines appartenant à Tableau comme \*.tableau.com ne sont pas pris en charge.

## Conditions des règles

Chaque règle de routage comprend trois paramètres configurables :

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 197px;"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 238px;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Condition</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Description</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Obligatoire</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Type de règle</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Une règle d’<b>autorisation</b> permet d’acheminer le trafic correspondant vers un pool spécifique. Une règle de <b>blocage</b> permet d’acheminer le trafic correspondant vers un pool spécifique. Aucun pool n’est attribué aux règles de blocage. Les règles doivent être uniques.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Oui</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Domaine</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Le nom de domaine ou l’adresse IP auquel la règle s’applique.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Oui</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Projet</p></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Un ou plusieurs projets Tableau (y compris leurs sous-projets imbriqués) auxquels s'applique la règle. Si vous laissez ce champ vide, la règle s’applique au domaine dans tous les projets.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Facultatif</p></td></tr></tbody></table>

**Remarque** : Chaque combinaison de règle doit être unique. Les conditions au niveau du projet ne s’appliquent qu’aux ressources publiées depuis Tableau Desktop ou Tableau Prep. Le contenu créé sur le Web est évalué par domaine uniquement.

## Pools et règles de routage

Les pools Bridge répartissent les requêtes en direct et les actualisations d’extraits entre les clients Bridge qui leur sont attribués. Les règles de routage déterminent vers quel pool une requête donnée est dirigée : lorsqu’une requête correspond au domaine d’une règle (et au projet, s’il est précisé), Bridge l’achemine vers le pool de cette règle, et non vers le pool par défaut.

**Remarque** : Créez vos pools cibles avant de configurer les règles de routage. Une règle d’**autorisation** nécessite qu’au moins un pool non défini par défaut reçoive le trafic.

## Créer une règle de routage

1. Sur la page **Paramètres** de votre site, accédez à la section **Règles de routage**.
2. Cliquez sur **\+ Ajouter une règle de routage**.
3. Pour **Type de règle**, sélectionnez **Autoriser** ou **Bloquer**.
4. Dans **Détails de la règle**, entrez le domaine auquel la règle correspond dans le champ Domaine.
5. (Facultatif) Sous **Projet**, sélectionnez un ou plusieurs projets pour limiter la portée de la règle. Utilisez la zone de recherche ou développez un projet et sélectionnez des sous-projets ou dossiers spécifiques.
    
    Pour appliquer la règle au domaine quel que soit le projet, laissez le champ **Projet** vide.
6. Si vous avez sélectionné **Autoriser**, sélectionnez le **Pool** qui gère le trafic correspondant.
7. Cliquez sur **Enregistrer**.

Si une nouvelle règle reproduit une règle existante, elle ne sera pas enregistrée. Une icône d’avertissement apparaît sur la règle tant qu’elle n’est pas unique.

![](/tableau/current/fr-ca/online/fr-ca/Img/routing_rule_441x449.png)

**Remarque :** Les conditions basées sur les projets ne s’appliquent actuellement qu’aux ressources connectées à Bridge et publiées depuis Tableau Desktop ou Tableau Prep. Le contenu publié via la création Web ne peut être filtré que par domaine, puisque les informations sur le projet ne sont pas accessibles pour les ressources créées sur le Web au moment de l’application d’une règle.

## Modifier une règle de routage

1\. Dans la table **Règles de routage**, trouvez la règle que vous souhaitez modifier.

2\. Dans la colonne **Actions**, cliquez sur l’icône de modification.

3\. Mettez à jour le type de règle, le domaine, la sélection de projet ou le pool, puis cliquez sur **Enregistrer**.

Si la règle modifiée reproduit une règle existante, vous ne pouvez pas l’enregistrer. L’icône d’avertissement reste affichée tant que la règle n’est pas unique.

## Supprimer une règle de routage

Dans la colonne **Actions**, cliquez sur l’icône de suppression à côté de la règle. Vous ne pouvez pas restaurer des règles supprimées. Le trafic suit automatiquement la règle correspondante suivante ou est acheminé vers le pool par défaut.

**Remarque :** Les règles de blocage s’appliquent à tout le site. Il est impossible de bloquer un domaine pour un sous-ensemble de projets uniquement.

## Afficher et organiser vos règles de routage

Utilisez la liste déroulante « **Afficher par** », située au-dessus de la table des règles de routage, pour regrouper les règles autrement. Regroupez les règles par :

- **Règles de routage :** Affiche une ligne par règle et correspond à la vue par défaut.
- **Domaines :** Regroupe les règles par domaine et affiche le nombre de règles pour chaque domaine, ainsi qu’un raccourci permettant d’ajouter une autre règle à ce domaine.
- **Pools :** Regroupe les règles selon le pool vers lequel elles acheminent le trafic.
- **Type de règle :** Regroupe les règles par type **Autoriser** ou **Bloquer**.

Si une règle comprend plus d’un projet, cliquez sur l’icône ⓘ située à côté de la règle pour afficher la liste complète des projets (et sous-projets) auxquels elle s’applique. Une icône d’avertissement dans la colonne **État** indique que la règle nécessite votre attention. Par exemple, une icône d’avertissement apparaît si un projet référencé par la règle a été supprimé de votre site. Modifiez la règle, puis mettez à jour ou supprimez le projet concerné.

## Migration depuis la liste d’autorisations de réseau privé

Les règles de routage remplacent la liste d’autorisations du domaine de réseau privé. Si vous avez utilisé la liste d’autorisations pour associer des domaines à des pools, vos entrées existantes deviennent automatiquement des règles de routage **Autoriser** qui pointent vers les mêmes pools. Vous n’avez pas besoin de recréer les entrées.

Le **pool par défaut** reste disponible après la migration pour des raisons de rétrocompatibilité, mais il n’est plus recommandé pour gérer le routage. Pour plus de contrôle, créez des pools dédiés et utilisez des règles de routage pour les mapper à des domaines et, éventuellement, à des projets.

## Détermination du routage basé sur les projets

Lorsqu’une règle de routage inclut une condition de projet, Bridge évalue le projet qui contient la source de données interrogée ou la connexion virtuelle. Bridge n’évalue pas le projet qui contient le classeur ou le flux utilisant la connexion. Le plus souvent, il s’agit des mêmes projets. Ils diffèrent lorsque, par exemple, une source de données appartient à un projet, mais que des classeurs d’autres projets l’utilisent.

<table style="border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" class="simple-table"><colgroup><col style="width: 498px;"><col></colgroup><tbody><tr><td style="font-weight: bold;">Type de contenu</td><td style="font-weight: bold;">Projet utilisé pour le routage</td></tr><tr><td>Actualisation d’extraits des sources de données publiées (SDP) ou des connexions virtuelles (ConnV)</td><td>Projet de SDP ou ConnV</td></tr><tr><td>Classeur avec une connexion en direct à une SDP</td><td>Projet de SDP</td></tr><tr><td>Classeur sur ConnV (en direct)</td><td>Projet de ConnV</td></tr><tr><td>Classeur → BD directe / Fichier (EDS)</td><td>Projet de classeur</td></tr><tr><td>Flux sur SDP (en direct)</td><td>Projet de SDP</td></tr><tr><td>Flux sur ConnV (en direct)</td><td>Projet de ConnV</td></tr><tr><td>Flux → BD directe / Fichier</td><td>Projet de flux</td></tr><tr><td>SDP avec une connexion en direct à une ConnV</td><td>Projet de ConnV</td></tr><tr><td>Source de données composable (non incluse dans MVP) - SDP2 sur SDP1(en direct)</td><td>Projet de SDP1</td></tr><tr><td>Classeur sur source de données composable (SDP2 sur SDP1 en direct)</td><td>Projet de SDP1</td></tr><tr><td>Flux sur source de données composable</td><td>Non pris en charge</td></tr></tbody></table>

## Impact sur les sources de données partagées

Si une source de données d’un projet partagé ou central (par exemple, « BITeam ») est utilisée par des classeurs du projet d’un autre service (par exemple, « Finances »), les requêtes visant cette source de données sont acheminées en fonction du projet de la source de données partagée. Pour acheminer les requêtes de différents services vers des pools distincts, publiez une copie de la source de données dans le projet de chaque service au lieu de partager une source de données entre les projets.

## Limitations

- Les règles de routage ne prennent pas en charge les sources de données composables. Le comportement de routage d’un classeur créé sur une source de données composable n’est pas défini.
- Pour le contenu créé sur le Web, les règles de routage correspondent uniquement au domaine. Les conditions basées sur les projets ne sont pas disponibles. (consultez la [remarque](#Note:)).
- La modification en bloc simultanée de plusieurs règles de routage n’est pas prise en charge actuellement. Par exemple, la modification simultanée du domaine ou du pool de plusieurs règles.