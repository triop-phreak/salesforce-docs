---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 24d451bbdabf27e7ca024a0fe70c71889a1d6ebefa1f5baaf88294cdfc44e529
title: Utilisation des extensions d’espace de travail
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/tableau-studio-workspace-extensions.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/tableau-studio-workspace-extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9c237552c353bda85eb6feaa5aeafca83f8569a836241af4163926dbd4caefe0
description: Fonctionnant au niveau de l’espace de travail plutôt que dans des classeurs individuels, les extensions d’espace de travail vous permettent de personnaliser Tableau Studio en ajoutant des applications de volet latéral
---
[Passer au contenu principal](#main-content)

# Utilisation des extensions d’espace de travail

Fonctionnant au niveau de l’espace de travail plutôt que dans des classeurs individuels, les extensions d’espace de travail vous permettent de personnaliser Tableau Studio en ajoutant des applications de volet latéral.

Contrairement aux extensions de tableau de bord et de visualisation qui s’appliquent à un tableau de bord ou une feuille de calcul unique, les extensions d’espace de travail vous permettent de connecter des outils externes à votre workflow et d’ajouter des fonctionnalités de création personnalisées.

## Ajout d’une extension d’espace de travail

Les extensions d’espace de travail peuvent être importées sous forme de collection d’extensions ou de ressources DataApp partagées par d’autres utilisateurs Tableau sous forme de fichier de package Tableau. Elles peuvent sinon être ajoutées individuellement à votre dossier « My Tableau Repository » dans le dossier Extensions.

### Extension d’espace de travail autonome

1. Téléchargez le fichier .trex de l’extension dans le dossier Extensions de My Tableau Repository.
2. Dans Tableau Studio, sélectionnez Extensions, puis Ajouter une extension d’espace de travail.
3. Accédez au dossier de votre référentiel Tableau, sélectionnez l’extension, puis cliquez sur Ouvrir.

L’extension se charge dans votre espace de travail et une icône apparaît dans la barre d’outils.

### Extension d’espace de travail faisant partie d’un package

Les packages vous permettent de regrouper du contenu Web avec des applications de données et des extensions (telles que des extensions d’espace de travail, de visualisation et de tableau de bord) directement dans un fichier .tpkg afin de simplifier le partage.

1. Téléchargez le fichier de package dans votre dossier de référentiel Tableau.
2. Dans Tableau Studio, sélectionnez Fichier, puis Importer le package.
3. Accédez à votre dossier de référentiel Tableau, sélectionnez le package, puis cliquez sur Ouvrir.

Le package se charge dans votre espace de travail et une icône apparaît dans la barre d’outils.

## Gestion des extensions d’espace de travail

Vous pouvez supprimer ou désactiver les extensions de votre espace de travail à tout moment.

1. Dans Tableau Studio, sélectionnez Extensions, puis Gérer les extensions d’espace de travail.
2. Dans la boîte de dialogue qui s’ouvre, recherchez l’extension d’espace de travail.
3. Pour désactiver l’extension, basculez le bouton Activé sur Désactivé, puis cliquez sur OK.
4. Pour supprimer l’extension, sélectionnez l’icône de corbeille à droite de l’extension.
5. Dans la boîte de dialogue de confirmation qui s’affiche, appuyez sur Oui pour confirmer la suppression.

**Remarque** : la suppression d’une extension de votre espace de travail ne supprime pas les fichiers .trex ou .tpgk stockés dans votre référentiel Tableau. Pour que votre espace de travail reste bien organisé, nous vous recommandons d’examiner et de nettoyer régulièrement les fichiers de ce dossier.