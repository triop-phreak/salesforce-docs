---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 90119c47f9fb590ddd9d1dc852f980d8f244e0b62726626da233e106216f05d2
title: Sources de données composables
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/datasource_extend_compose.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/datasource_extend_compose.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 91083d53d91d056a2d2df4c362d24934affde35e33ccbebd40bdd0249ef8e536
description: Compose and extend published data sources to combine and republish them without altering originals.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Sources de données composables

Depuis Tableau 2026.2, vous pouvez composer des sources de données publiées (PDS), et vous pouvez également étendre et publier une source de données publiée.

- **Composer des sources de données publiées**: associez plusieurs sources de données publiées dans votre modèle de données et utilisez le résultat combiné comme une nouvelle source de données à publier, en laissant intactes les sources de données d’origine.
- **Publier une source de données publiée étendue** : connectez-vous à une source de données publiée, remplacez les définitions sémantiques (par exemple en renommant des champs ou en créant de nouveaux calculs), puis publiez la version modifiée en tant que nouvelle source de données.

## Exemple d’une librairie

Considérons deux PDS existantes : (1) _Bookshop Sales_ (Ventes en librairie) et (2) _Book, Edition, and Publisher_ (Livre, édition et maison d’édition). Imaginons que chaque libraire possède sa propre source de données sur les ventes, _Bookshop Sales_, et que la source de données _Book, Edition, and Publisher_ est gérée de manière centralisée par l’entrepôt.

En tant que libraire local, vous pouvez vous connecter à la fois à la source de données _Bookshop Sales_ de votre magasin et à la source de données _Book, Edition, and Publisher_ de l’entrepôt. Dans l’onglet « Source de données », l’interface utilisateur utilise des conteneurs placés autour de chaque source de données individuelle pour une meilleure lisibilité. Vous pouvez établir une relation entre les sources de données pour créer la nouvelle source de données composée _Detailed Sales_ (Ventes détaillées).

![Un modèle de données nommé « Detailed Sales » (Ventes détaillées) avec deux PDS reliées par un fil illustrant la relation](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/pds_detailedsales.png)

Si vous ouvrez une feuille de calcul et que vous modifiez la sémantique dans le volet Données, vous **étendez** la source de données _Detailed Sales_. Par exemple, vous pouvez créer un champ calculé pour **Sale Price** (Prix de vente) en utilisant la formule `[Price]*(1-[Discount])`. **Price** (Prix) réside dans la table « Edition » (Édition) de la PDS _Book, Edition et Publisher_ et **Discount** (Remise) réside dans l’union « Ventes » de _Bookshop Sales_.

Pour partager votre nouvelle source de données avec d’autres utilisateurs de votre librairie, vous pouvez publier votre travail sous la forme d’une source de données indépendante étendue et composée.

## Publier une source de données publiée étendue

À partir de la version 2026.2 de Tableau, vous pouvez publier les modifications sémantiques effectuées dans une PDS plutôt que de les conserver dans un classeur en tant que source de données locale.

1. Connectez-vous à une source de données publiée.
2. Effectuez vos modifications. Par exemple, ajoutez des calculs, créez des ensembles ou modifiez les noms et propriétés des champs. Dans le contexte de l’extension de sources de données, ces modifications sont appelées des **remplacements**.
3. Publiez votre version de la source de données en utilisant un nom unique et descriptif.

## Composer des sources de données publiées

À partir de la version 2026.2 de Tableau, plusieurs sources de données publiées peuvent être reliées les unes aux autres dans un classeur ou dans le bloc-notes d’une nouvelle source de données publiée. Mieux encore, le modèle de données contenant plusieurs PDS peut être publié en tant que nouvelle source de données publiée.

1. Connectez-vous à une source de données publiée.
2. Dans l’espace de travail de l’onglet « Source de données », utilisez le bouton **Ajouter une source de données publiée** pour vous connecter à d’autres sources de données publiées.
    
    **Remarque** : la possibilité de composer des sources de données publiées n’est possible qu’à partir de sources de données publiées. Vous ne pouvez pas composer un fichier plat local directement dans une source de données publiée. Publiez d’abord le fichier plat, puis utilisez-le comme source de données publiée.
3. Établissez une relation entre des tables des sources de données.
4. (Facultatif) Étendez les sources de données à votre convenance, par exemple en modifiant les noms de champs ou en créant des calculs.
5. (Facultatif) Publiez avec un nom unique et descriptif.

## Héritage et actualisation des données

**Type de connexion**

Lorsque vous utilisez une source de données publiée dans une source de données étendue ou composée, réfléchissez bien pour savoir si vous souhaitez vous connecter en direct ou utiliser un extrait.

Dans l’exemple précédent, si l’entrepôt ajoute de nouveaux titres à la source de données _Book, Edition and Publisher_ (Livre, édition et maison d’édition), ces titres apparaîtront dans votre source de données _Detailed Sales_ (Ventes détaillées) en fonction du type de connexion.

- Si vous vous connectez en direct et que l’entrepôt met à jour sa source de données, la PDS _Detailed Sales_ reflètera les nouvelles données chaque fois qu’elles seront rechargées ou actualisées.
- Si vous utilisez un extrait, _Detailed Sales_ contient plutôt un extrait de la PDS _Book, Edition and Publisher_ et non un nouvel extrait de sa source de données sous-jacente. Lorsque vous recherchez les nouveaux titres dans les _Detailed Sales_, vous devez tenir compte du moment où la PDS _Book, Edition and Publisher_ est actualisée.

**Remplacements**

Lorsque vous étendez une source de données, vous superposez les modifications sur la PDS sous-jacente, vous ne modifiez pas la source directement. Si vous remplacez les attributs de la source de données sous-jacente, par exemple en renommant un champ, une mise à jour de la source de données sous-jacente n’annulera pas vos modifications.

À tout moment, vous pouvez ouvrir le menu de votre source de données locale et revoir les remplacements effectués.

![Le menu de la source de données affichant l’option « Revoir les remplacements »](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/pds_reviewoverridesmenu.png)

La boîte de dialogue **Revoir les remplacements** présente un résumé de ce qui a été ajouté ou modifié. Vous pouvez sélectionner plusieurs remplacements à réinitialiser en un seul clic.

![Un exemple de la boîte de dialogue « Revoir les remplacements » affichant les remplacements ajoutés, modifiés et masqués](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/pds_reviewoverridesdialog.png)

Dans Tableau 2026.2, la boîte de dialogue « Revoir les remplacements » suit les types de remplacements suivants :

- Renommage des champs
- Création de calculs
- Création de groupes
- Création de classes
- Champs combinés
- Masquage des champs

**Remarque** : La feuille de route prévoit des possibilités de remplacement supplémentaires, comme la modification des descriptions de champs, des types de données, du début de l’exercice financier, et des valeurs par défaut pour le tri, la couleur et la forme, et les changements de discret en continu et de mesure en dimension. Ceux-ci ne font toutefois pas partie des remplacements suivis dans la version 2026.2 de Tableau.

## Détails terminologiques

Une **source de données publiée (PDS)** est une source de données publiée dans Tableau Cloud ou Tableau Server en tant que ressource autonome. Les PDS peuvent être créées sur le Web ou publiées depuis Tableau Desktop. Les sources de données publiées peuvent être à la fois étendues et composées. L’extension fait référence au remplacement (c’est-à-dire à l’ajout ou à la modification) des définitions sémantiques. La composition implique la combinaison de plusieurs sources de données publiées.

Une source de données locale est la source de données telle qu’elle existe dans un classeur. Une source de données locale peut être un fichier plat, une connexion directe ou virtuelle à une base de données ou une connexion à une source de données publiée. L’**extension** s’effectue à l’intérieur de la source de données locale. Dans Tableau 2026.2, il est maintenant possible de publier la source de données étendue plutôt que de conserver les extensions localement dans le classeur en tant que source de données locale.

Une **source de données composée** est une source de données dont le modèle de données contient au moins deux sources de données publiées. Avant la version Tableau 2026.2, la combinaison de sources de données publiées n’était possible que feuille par feuille grâce à la fusion des données, et le résultat ne pouvait être publié que sous forme de classeur et non de PDS. Dans Tableau 2026.2 et les versions ultérieures, vous pouvez relier les sources de données publiées les unes aux autres et publier le résultat en tant que nouvelle source de données.

## Accès aux sources de données

Lorsque vous travaillez avec des sources de données étendues ou composées, vous devez avoir accès à toutes les sources de données concernées. Il n’existe pas d’accès partiel à une source de données composée. Autrement dit, si un utilisateur n’est pas autorisé à se connecter à la source de données _Bookshop Sales_ (Ventes en librairie) dans l’exemple précédent, il ne pourra pas du tout accéder à la source de données composée _Detailed Sales_ (Ventes détaillées).

## Limites relatives aux dépendances

Les sources de données composées ou étendues reposent sur d’autres sources de données publiées, ce qui crée une chaîne de dépendances. Pour protéger les performances et la fiabilité, Tableau limite le nombre de sources de données publiées dont une source de données composée ou étendue peut dépendre, ainsi que le niveau d’imbrication de ces dépendances.

- **Dépendances totales** : Nombre de sources de données publiées dans la lignée en amont d’une source de données (la source elle-même ainsi que toutes les PDS sur lesquelles elle repose).
    
    - Si une même source de données publiée apparaît plusieurs fois dans la chaîne de dépendances des PDS, Tableau la compte une fois pour chaque utilisation. Une source de données qui réutilise la même PDS à plusieurs endroits en amont peut atteindre la limite du nombre total de dépendances, même si le nombre de PDS distinctes est inférieur.
- **Profondeur d’imbrication** : Longueur de la plus longue chaîne de sources imbriquées. Une source de données qui repose directement sur une seule source de données publiée a une profondeur de 1.

<table style="width: 100%;"><colgroup><col><col><col><col></colgroup><tbody><tr><td>Limite</td><td>Par défaut</td><td>Message d’erreur</td><td>Moment de la vérification</td></tr><tr><td>Sources de données par source de données composée</td><td>500</td><td>Trop de sources de données dans cette source de données composée.</td><td>Vous ouvrez ou utilisez une source de données composée, notamment en chargeant un classeur qui utilise cette source de données.</td></tr><tr><td>Nombre total de dépendances</td><td>100</td><td>La publication d’une source de données comportant plus de 100&nbsp;dépendances de PDS n’est pas prise en charge.</td><td>Vous publiez une source de données composée.</td></tr><tr><td>Profondeur d’imbrication</td><td>20</td><td>La publication d’une source de données comportant plus de 20&nbsp;couches imbriquées n’est pas prise en charge.</td><td>Vous publiez une source de données composée.</td></tr></tbody></table>

Il est important de noter que ces limites de dépendances sont des mesures de protection techniques et que la plupart des sources de données ne les atteindront jamais.

### Pourquoi les limites de publication sont-elles inférieures aux limites globales?

En conservant les limites de publication (100 / 20) en dessous de la limite globale (500), des erreurs seront évitées si une source en amont ajoute ultérieurement ses propres dépendances. Ce tampon permet à vos sources en aval de continuer à fonctionner, même lorsque des complexités surviennent en amont.

### Limitations des sources de données publiées composées

**Extraits**

Dans Tableau 2026.2, seules les sources de données composées en direct peuvent être publiées en tant que ressource de source de données autonome. Toutefois, vous pouvez publier un classeur contenant un extrait de source de données composée. L’extrait doit être déplacé vers Tableau Desktop, car l’extraction de sources de données composées sur le Web n’est pas disponible dans cette version. La résolution de ces limitations concernant les extraits font partie de la feuille de route des versions à venir.

**Connexions de données**

Tous les connecteurs de données ne prennent pas en charge les sources de données composées. Les sources de données composées ne sont pas disponibles sous forme de cubes ou de connexions qui utilisent des procédures stockées. De plus, pour qu’un connecteur prenne en charge les sources de données composables, il doit prendre en charge les jointures entre bases de données, les jointures gauches et les expressions de niveau de détail (LOD).

Voici certains connecteurs de données qui ne sont pas compatibles :

- Firebird 3
- Google Analytics
- JSON (car JSON est uniquement pris en charge en tant que table unique)
- Microsoft SQL Server Analysis Services
- Odata
- Oracle Essbase
- Salesforce
- SAP NetWeaver Business Warehouse (BW)
- Splunk
- Teradata OLAP Connector

**Jointures entre bases de données dans des sources de données composées**

Dans Tableau 2026.2, les jointures entre bases de données sont utilisées dans les sources de données composées dans toutes les situations, même lorsque les PDS utilisent les mêmes connexions et informations d’identification de base de données. Des optimisations des performances permettant d’éviter ce comportement avec les connexions identiques sont prévues dans les prochaines versions.

**Informations d’identification intégrées**

Dans la première version des sources de données composables (juin et juillet 2026), les identifiants intégrés ne sont pas conservés pour les sources de données publiées dans les sources de données composées. Du coup, les utilisateurs sont invités à saisir le nom d’utilisateur et le mot de passe de la base de données, même si la source de données sous-jacente dispose déjà d’identifiants intégrés. Ce problème est résolu dans Tableau Cloud 2026.2.5 et dans la version de maintenance 2026.2.1 de Tableau Server et de Tableau Desktop, ainsi que dans les versions ultérieures.