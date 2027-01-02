---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d95505bde5c96890763faf1990bd1f5fe0005cd396f6fd9de1cde752bea4f567
title: Types de fichiers et dossiers Tableau
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/environ_filesandfolders.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/environ_filesandfolders.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ca4013d3e467b700b9104ae25543a64a3f6d8946cacba2e48e1adf5b138d4781
description: Understand Tableau file types-workbooks, extracts, and bookmarks-and change the repository location.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Types de fichiers et dossiers Tableau

Vous pouvez enregistrer votre travail à l’aide de plusieurs types de fichiers spécifiques à Tableau : classeurs, signets, fichiers de données complets, extraits de données et fichiers de connexion de données. Tous ces types de fichiers sont décrits ci-dessous. Pour plus d’informations, consultez [Enregistrer votre travail](https://help.tableau.com/current/pro/desktop/fr-ca/save_savework.htm).

- Classeurs (.twb) – Les fichiers des classeurs Tableau présentent l’extension de fichier .twb. Les classeurs contiennent une ou plusieurs feuilles de calcul, ainsi que des tableaux de bord et des histoires.
- Signets (.tbm) – Les fichiers des signets Tableau présentent l’extension de fichier .tbm. Les signets contiennent une seule feuille de calcul et permettent de partager facilement et rapidement votre travail. Pour plus d’informations, consultez [Enregistrer un favori](https://help.tableau.com/current/pro/desktop/fr-ca/save_savework.htm#Bookmark).
- Classeurs complets (.twbx) – Les classeurs complets Tableau présentent l’extension de fichier .twbx. Un classeur complet correspond à un seul fichier zip contenant un classeur, ainsi que toutes les données et toutes les images d’arrière-plan du fichier local associé. Ce format est le meilleur moyen de compresser votre travail pour le partager avec d’autres personnes n’ayant pas accès aux données d’origine. Pour plus d’informations, consultez [Classeurs complets](https://help.tableau.com/current/pro/desktop/fr-ca/save_savework_packagedworkbooks.htm).
- Extrait (.hyper) : les fichiers d’extrait Tableau portent l’extension .hyper. Les fichiers d’extraits sont une copie locale de données dans leur intégralité ou d’un sous-ensemble de données que vous pouvez utiliser pour partager des données avec d’autres utilisateurs, travailler hors ligne et améliorer les performances. Pour plus d’informations, consultez [Extraire vos données](https://help.tableau.com/current/pro/desktop/fr-ca/extracting_data.htm).
- Source de données (.tds) – Les fichiers de sources de données Tableau présentent l’extension de fichier .tds. Les fichiers de sources de données sont des raccourcis permettant de se connecter rapidement aux données d’origine utilisées régulièrement. Les fichiers de sources de données ne contiennent pas les vraies données, mais les informations nécessaires à la connexion aux données ainsi que les modifications réalisées sur les données réelles, par exemple la modification des propriétés par défaut, la création de champs calculés, l’ajout de groupes, etc. Pour plus d’informations, consultez [Enregistrer les sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/export_connection.htm)
- Source de données complète (.tdsx) – Les fichiers Tabelau de sources de données complètes présentent l’extension de fichier .tdsx. Une source de données complète est un fichier auto-décompressable contenant le fichier de source de données (.tds) décrit ci-dessus, ainsi que toutes les données des fichiers locaux, telles que les fichiers d’extraits (.hyper), les fichiers texte, les fichiers Excel et Access, ainsi que des fichiers de cube locaux. Utilisez ce format pour créer un seul fichier à partager avec ceux qui n’aurait pas accès aux données de base stockées localement sur votre ordinateur. Pour plus d’informations, consultez [Enregistrer les sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/export_connection.htm).

Ces fichiers peuvent être enregistrés dans les dossiers associés du répertoire Mon référentiel Tableau, qui est automatiquement créé dans votre dossier Mes documents lors de l’installation de Tableau. Vous pouvez également enregistrer vos fichiers de travail à d’autres emplacements, par exemple sur le Bureau ou dans un répertoire réseau.

## Modification de l’emplacement du référentiel

Si vous n’utilisez pas l’emplacement par défaut, dans votre dossier Mes documents, vous pouvez spécifier un nouvel emplacement pour le référentiel Tableau. Par exemple, si vos données doivent être enregistrées sur un serveur réseau plutôt que sur votre ordinateur local, vous pouvez placer Tableau dans le référentiel distant.

1. Sélectionnez Fichier > Emplacement du référentiel.
2. Dans la boîte de dialogue Sélectionner un référentiel, sélectionnez un nouveau dossier, qui sera le nouvel emplacement du référentiel.
3. Redémarrez Tableau afin que le nouveau référentiel soit pris en compte.

Quand vous modifiez l’emplacement du référentiel, vous ne déplacez pas les fichiers contenus dans le référentiel d’origine. Tableau crée un nouveau référentiel, dans lequel vous pouvez stocker vos fichiers.