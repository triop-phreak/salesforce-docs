---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5eea175139124215554bd41381d9a4791f0d532e6e1aef25f902ddfde1eeec1a
title: Enregistrement automatique des classeurs
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/autosave.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/autosave.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a7c88b6dcd4087a642d2dbd050e9aefc1dabd0c3f132ece13041ab86d46dbb87
description: Understand how Autosave preserves edits to a private draft workbook as you work in Tableau Cloud.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Enregistrement automatique des classeurs

Dans Tableau Cloud, l’enregistrement automatique enregistre les modifications que vous apportez à un classeur nouveau ou existant pendant que vous travaillez.

## Fonctionnement de l’enregistrement automatique

Dès que vous commencez à apporter des modifications à un classeur nouveau ou existant, nous commencerons l’enregistrement automatique des modifications dans une version brouillon privée de votre classeur. Lorsque vous êtes prêt à partager vos modifications avec d’autres, utilisez Publier pour remplacer la dernière révision publiée par votre brouillon.

**Remarque :** l’enregistrement automatique n’enregistre pas automatiquement tous les types de modifications, tels que des types d’actifs spécifiques. Dans ces cas, vous verrez une notification indiquant que vous devez publier le classeur pour enregistrer vos modifications.

### Taille du fichier de classeur

L’enregistrement automatique est disponible pour les classeurs dont la taille est inférieure à 5 Mo. Vous devez publier pour enregistrer manuellement les modifications des fichiers de classeur plus volumineux.

### Que se passe-t-il si plusieurs utilisateurs modifient le même classeur?

Lorsque plusieurs utilisateurs travaillent sur le même classeur, les modifications de chaque utilisateur sont associées et enregistrées dans leur propre brouillon privé. Lorsque vous commencez à modifier un classeur, vous recevez une notification si la version à partir de laquelle vous travaillez possède une révision publiée par un autre utilisateur. Vous avez ensuite le choix de supprimer votre brouillon et de modifier la révision actuelle ou de reprendre la modification de votre brouillon privé.

> [!WARNING]
> 
> **Avertissement :** vous ne recevrez pas de notification si un autre utilisateur publie une révision après que vous avez commencé à modifier votre brouillon privé. Si un autre utilisateur publie son brouillon avant que vous ne publiiez votre version, vos modifications remplaceront les siennes.

Vous pouvez consulter l’historique des révisions du classeur pour savoir quand le classeur a été publié pour la dernière fois. Dans l’historique des révisions, vous pouvez choisir de prévisualiser une révision ou de restaurer une révision précédente. Pour plus d’informations, consultez [Utiliser des révisions de contenu](https://help.tableau.com/current/pro/desktop/fr-ca/qs_revision_history.htm).

Si vous choisissez de supprimer votre brouillon pour modifier la révision actuelle, le brouillon et les fichiers de ressources associés qui ont été téléversés sont supprimés. Pour conserver les actifs et les modifications que vous avez apportées à votre brouillon privé, vous pouvez incorporer manuellement les modifications d’autres utilisateurs dans votre brouillon privé. Ensuite, publiez le classeur avec les deux ensembles de modifications.

### Exigence d’autorisations

L’enregistrement automatique est disponible pour les créateurs et les explorateurs (peut publier) avec des fonctionnalités d’édition Web au niveau du classeur. Si un utilisateur dispose de fonctionnalités de modification Web au niveau de la vue uniquement, l’enregistrement automatique ne sera pas activé.