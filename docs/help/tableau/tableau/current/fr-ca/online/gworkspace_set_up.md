---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 745da579b7f56f325d618255271ff098a75c3368ac71ad0c40752016f69a59fb
title: Configurer le module complémentaire Tableau pour Google Workspace
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/gworkspace_set_up.md
canonical_url: https://help.tableau.com/current/online/fr-ca/gworkspace_set_up.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fe140d2662a6fd0d615474cb1d0ddead56ecf27258f836e8503cc574e0cb4e4b
description: Set up and configure the Tableau add-on for Google Workspace.
products:
  - Tableau Server
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Configurer le module complémentaire Tableau pour Google Workspace

Le module complémentaire Tableau pour Google Workspace vous permet d’afficher et d’interagir en toute sécurité avec le contenu Tableau directement dans votre flux de travail. Vous pouvez intégrer des instantanés d’images de visualisations Tableau et de métriques Pulse dans Google Documents et Google Présentations. Vous pouvez également connecter vos sources de données Tableau Cloud directement à Google Feuilles de calcul et exporter les données de vos feuilles de calcul Google vers Tableau Cloud.

Le module complémentaire est disponible pour Tableau Cloud et Tableau Server, et est disponible sur Google Workspace Marketplace. Les administrateurs Tableau sont responsables de l’installation et de la configuration de l’application pour connecter un site Tableau à un environnement Google Workspace.

Pour plus d’informations sur l’utilisation du module complémentaire Tableau pour Microsoft Workspace, consultez l’article [Accéder au contenu Tableau dans Google Workspace](https://help.tableau.com/current/online/fr-ca/gworkspace_explore.htm).

## Conditions préalables

Pour configurer l’application Tableau pour Google Workspace, vous aurez besoin des applications et des comptes suivants :

- Tableau Cloud ou Tableau Server
- Un compte d’administrateur de site pour Tableau Cloud ou un compte d’administrateur de serveur pour Tableau Server
- Un abonnement Google Workspace
- Un compte administrateur Google Workspace
- Des licences utilisateur pour Tableau et pour Google Workspace, pour lesquelles l’adresse de courriel Google Workspace de chaque utilisateur correspond à son nom d’utilisateur Tableau

## Installer le module complémentaire Tableau

Ouvrez Google Workspace Marketplace et recherchez la [liste des modules complémentaires Tableau](https://workspace.google.com/marketplace/app/tableau_cloud/1044537977580?flow_type=2).  
  
![](/tableau/current/fr-ca/online/fr-ca/Img/gworkspace_install.png)  

Si le bouton d’installation n’est pas disponible, il est possible que votre administrateur Google Workspace dispose d’une liste d’autorisations définie des modules complémentaires disponibles. Assurez-vous que votre administrateur Google Workspace ait ajouté le module complémentaire Tableau à la liste d’autorisations. L’administrateur Google Workspace peut également [installer automatiquement le module complémentaire](https://support.google.com/a/answer/172482?hl=fr\&ref_topic=27380\&sjid=17199801914992583928-NA) pour les utilisateurs en fonction de groupes d’utilisateurs Google.

Si le bouton d’installation est actif, cliquez dessus, puis ouvrez Google Documents ou Google Présentations dans un nouvel onglet du navigateur. Une fois le module complémentaire installé, vous verrez une icône Tableau apparaître dans le panneau latéral droit.

## Configurer le module complémentaire Tableau

La première fois que vous ouvrirez le module complémentaire Tableau, vous serez invité à autoriser son accès. Le module complémentaire Tableau a besoin d’accéder à vos fichiers Google Disque (les documents et présentations Google, par exemple) pour importer et exporter du contenu depuis Tableau.

Cliquez sur le bouton Autoriser l’accès pour déclencher une notification Oauth décrivant les autorisations spécifiques requises.

Après avoir accordé l’accès au module complémentaire Tableau, vous recevrez peut-être une autre invite vous demandant si le module complémentaire peut accéder tel ou tel document ou présentation. Au lieu de demander l’accès à tous les fichiers du Disque Google de l’utilisateur, nous ne demandons que les autorisations sur les fichiers avec lesquels vous souhaitez utiliser le module complémentaire. Sélectionnez Autoriser.  
  
![](/tableau/current/fr-ca/online/fr-ca/Img/gworkspace_access.png)

## Configurer votre site Tableau

La première fois que vous ouvrez le module complémentaire Tableau, vous êtes invité à ajouter une configuration de site. Utilisez ce paramètre pour spécifier le site Tableau Cloud que vous souhaitez intégrer à Google Workspace.

Seuls les utilisateurs disposant de droits d’administration sur le site Tableau Cloud peuvent gérer les configurations de site.

### Étape 1 : Obtenir les informations sur votre site Tableau

1. Pour communiquer avec votre site Tableau, assurez-vous de disposer d’une application connectée à la confiance directe.
2. Si ce n’est pas le cas, votre administrateur Tableau doit suivre les instructions permettant de [configurer les applications connectées avec la confiance directe](https://help.tableau.com/current/online/fr-ca/connected_apps_direct.htm#create-a-connected-app).
3. Définissez le statut sur « Activée ». Vous pouvez ignorer les paramètres de niveau d’accès et de liste d’autorisations de domaines, car le module complémentaire utilise l’API REST de Tableau.
4. Récupérez l’ID client, l’ID du secret et la valeur du secret de l’application Tableau connectée. Vous devrez fournir ces informations lors de la configuration du module complémentaire Tableau.

### Étape 2 : Configurer le module complémentaire Tableau

1. Ouvrez le module complémentaire Tableau dans Google Documents ou Google Présentations.
2. Sélectionnez Ajouter une nouvelle configuration de site et entrez les renseignements sur votre site Tableau et l’application connectée.
3. Remplissez les champs de configuration comme décrit dans le tableau suivant.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Propriété</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">Description</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Label</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">(Facultatif)&nbsp;: utilisez ce champ pour créer une étiquette conviviale pour le site. Si vous laissez cette propriété vide, le module complémentaire utilisera par défaut le nom du site.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Base URL</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Il s’agit du nom d’hôte de votre site Tableau. Par exemple, si votre site Tableau est accessible à l’adresse <span class="example">https://us-east-1.online.tableau.com/#/site/devplatembed/home</span>, l’URL de base est <span class="example">https://us-east-1.online.tableau.com</span>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Site</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Le nom de votre site Tableau est exactement tel qu’il apparaît dans l’URL, sans oublier que ce champ est sensible à la casse. Par exemple, dans l’URL fournie à titre d’exemple ci-dessus, le nom du site est <span class="example">devplatembed</span>. Notez que la restriction des caractères dans les URL peuvent faire en sorte que le nom du site diffère légèrement de son étiquette d’affichage dans Tableau Cloud. Si vous configurez le site par défaut d’une instance de Tableau Server, ce champ doit rester vide.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">User Mapping</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ce paramètre détermine la méthode utilisée par le module complémentaire pour authentifier les utilisateurs de Google Workspace dans Tableau.<br><strong>Courriel&nbsp;:</strong> lorsque cette option est sélectionnée, le module complémentaire utilise l’adresse de courriel Google Workspace de l’utilisateur comme nom d’utilisateur Tableau Cloud.<br><strong>Autres attributs</strong>&nbsp;: tous les attributs personnalisés que vous avez établis pour vos utilisateurs seront répertoriés ici. Les attributs personnalisés doivent être configurés pour chaque utilisateur Google qui souhaite s’authentifier auprès de Tableau. Consultez la rubrique <a href="#User" class="xref">Mappage des utilisateurs</a> pour en savoir plus.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Domains checkbox</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Chaque domaine enregistré dans Google Workspace a une case à cocher correspondante. Pour plus d’informations, reportez-vous à la section <a href="#Domains" class="xref">Domaines</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Connected App Credentials</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les détails du site Tableau que vous avez récupérés à l’étape&nbsp;1. Entrez l’ID client, l’ID du secret et la valeur du secret de l’application Tableau connectée.</td></tr></tbody></table>

1. Sélectionnez Enregistrer et actualisez la page du Web.

La prochaine fois que vous ouvrirez le module complémentaire Tableau, un menu déroulant affichera la liste des sites configurés.

Pour commencer à utiliser le module complémentaire Tableau, sélectionnez le bouton Accueil situé en haut à droite.

Pour gérer les configurations de votre site, sélectionnez Paramètres dans l’écran d’accueil.

#### Mappage des utilisateurs

Pour authentifier le module complémentaire Tableau auprès de Tableau Cloud ou de Tableau Server, l’utilisateur Google doit être associé à son nom d’utilisateur Tableau correspondant. Pour Tableau Cloud, les noms d’utilisateur correspondent souvent à des adresses de courriel. Si vous sélectionnez Courriel dans la liste déroulante, le module complémentaire utilisera l’adresse de courriel Google Workspace principale de l’utilisateur pour sa connection.

Toutefois, si les noms de vos utilisateurs Tableau ne correspondent pas aux adresses de courriel principales de Google Workspace, vous pouvez utiliser des attributs personnalisés ou des ID externes. Le module complémentaire prend en charge ces méthodes d’authentification alternatives en incluant automatiquement les attributs personnalisés détectés ou les ID externes en tant qu’options dans le menu déroulant de sélection, aux côtés du choix standard d’un courriel.

#### Attributs personnalisés

Vous pouvez définir des attributs personnalisés dans la console d’administration Google. Accédez à la section Directory (Répertoire) > Users (Utilisateurs), puis au menu More options (Options supplémentaires) et sélectionnez Manage custom attributes (Gérer les attributs personnalisés).  
  
![Console d’administration Google Workspace avec les options « More options » et « Manage custom attributes » sélectionnées.](/tableau/current/fr-ca/online/fr-ca/Img/gworkspace1.png)

Définissez le nom de la catégorie (schéma) et de l’attribut en sélectionnant le bouton Add Custom Attribute (Ajouter un attribut personnalisé).

Assurez-vous que les paramètres suivants sont sélectionnés dans les menus déroulants :

Type : Text (Texte)

Value (Valeur) : Single Value (Valeur unique)

Les administrateurs ont la possibilité de limiter la visibilité de cet attribut personnalisé afin qu’il ne soit accessible qu’à eux-mêmes et aux utilisateurs individuels.

  
![Console d’administration Google Workspace avec une boîte de dialogue permettant d’ajouter des champs personnalisés.](/tableau/current/fr-ca/online/fr-ca/Img/gworkspacecustomfield.png)

Une fois que vous avez créé un attribut personnalisé, vous devez définir sa valeur pour chaque utilisateur du module complémentaire Tableau pour Google Workspace.

Pour des mises à jour individuelles, accédez à la page des utilisateurs de la console d’administration Google, sélectionnez un utilisateur et entrez la valeur dans la section User Information (Informations sur l’utilisateur) où apparaît le nouveau champ.

Pour gérer ces valeurs à grande échelle ou les synchroniser avec Active Directory, nous vous recommandons d’utiliser l’outil [Directory Sync](https://knowledge.workspace.google.com/admin/users/get-started-with-directory-sync). Vous pouvez également automatiser ces mises à jour via [l’API Directory de Google](https://developers.google.com/workspace/admin/directory/v1/guides/manage-users#update_user).

#### ID externes

Si vous avez configuré des synchronisations d’annuaires qui renseignent [les ID externes](https://help.tableau.com/current/online/fr-ca/%3Chttps://developers.google.com/workspace/admin/directory/reference/rest/v1/users#:~:text=%2C work.-,externalIds,-value \(Valeur>), vous pouvez les utiliser dans le module complémentaire. Cependant, étant donné que Google définit les types d’ID externes intégrés comme des tableaux, ils ne sont pas visibles dans le module complémentaire. Étant donné que ces tableaux peuvent contenir plusieurs valeurs pour différents utilisateurs dans des ordres variables, le module complémentaire ne peut pas déterminer la valeur à sélectionner. Par conséquent, le module complémentaire est limité à la prise en charge des ID externes uniquement lorsqu’ils sont catégorisés comme un type personnalisé.

#### Domaines

Le module complémentaire s’authentifie auprès de Tableau par le biais du point de terminaison [/auth/signin](https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_ref_authentication.htm#sign_in) en transmettant un JWT. Ce jeton inclut les détails de l’application connectée et le nom d’utilisateur Tableau de l’utilisateur Google. Pour connaître la configuration appropriée du site pour un utilisateur spécifique, le module complémentaire utilise l’attribut hostedDomain fourni par l’API de Google.

Lorsque les configurations de site sont enregistrées, elles sont associées à des domaines spécifiques. Par exemple, si un utilisateur se connecte en tant que telutilisateur@salesforce.com, les API de Google indiquent au module complémentaire que le domaine de l’utilisateur est salesforce.com. Le module complémentaire recherche ensuite les configurations de site associées à ce domaine pour remplir la liste déroulante du sélecteur de site, un processus efficace pour environ 95 % des clients.

Dans certains cas, les utilisateurs finaux d’une même organisation peuvent être répartis sur plusieurs domaines, tels que utilisateur1@salesforce.com et utilisateur2@tableau.com. Les API Google standards ne fournissent pas de mécanisme permettant d’identifier ces utilisateurs comme faisant partie de la même entreprise, sauf si des autorisations administratives leur sont accordées.

Pour rationaliser ce processus, le module complémentaire récupère tous les domaines liés à un client lors de la configuration ou de la mise à jour du site. Vous pouvez ainsi fournir une seule fois les détails d’un site Tableau et les appliquer à plusieurs domaines simultanément. La liste de contrôle des domaines n’affiche des domaines supplémentaires que si l’utilisateur dispose des autorisations nécessaires pour exécuter cet appel d’API spécifique et que ces domaines sont définis dans Google Workspace.

**Remarque :** Seuls les super-administrateurs ou les utilisateurs disposant d’autorisations de gestion de domaine et de lecture des utilisateurs peuvent configurer le module complémentaire dans Google Documents, Google Présentations ou Google Feuilles de calcul pour plusieurs domaines, car l’outil nécessite des étendues de répertoire administratif.

## Voir également

[FAQ sur le module complémentaire Tableau sur Github](https://tableau.github.io/tableau-google-workspace-integration/#faq)

[Module complémentaire Tableau sur Google Marketplace](https://workspace.google.com/marketplace/app/tableau/1044537977580)

[Ajouter une application à la liste d’autorisations ou à la liste d’exclusions](https://knowledge.workspace.google.com/admin/apps/manage-the-marketplace-app-allowlist-for-your-organization?hl=en&visit_id=639099932994860105-1044754439&rd=1#add)