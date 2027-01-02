---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 004f1d058c7aacdfe43eb4d6184d04ec789d737dba93b44d6c9520e8ff3f2ec3
title: Utiliser les extensions d’espace de travail
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/tableau-studio-workspace-extensions.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/tableau-studio-workspace-extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a6b37097492560a4d479dab60e34c987d0276ba756685ed94ce20efa9760ee75
description: "Les extensions d’espace de travail s’exécutent à l’échelle de l’espace de travail, et non dans chaque classeur : elles vous permettent de personnaliser Tableau Studio en y ajoutant des applications dans un volet latéral"
---
[Passer au contenu principal](#main-content)

# Utiliser les extensions d’espace de travail

Les extensions d’espace de travail s’exécutent à l’échelle de l’espace de travail, et non dans chaque classeur : elles vous permettent de personnaliser Tableau Studio en y ajoutant des applications dans un volet latéral.

Contrairement aux extensions de tableau de bord et de visualisation, qui s’appliquent à un seul tableau de bord ou à une seule feuille de calcul, les extensions d’espace de travail vous permettent de connecter des outils externes à votre flux de travail et d’ajouter des fonctionnalités de création personnalisées.

## Ajouter une extension d’espace de travail

Les extensions d’espace de travail peuvent être importées sous forme de collection d’extensions ou de ressources DataApp partagées par d’autres utilisateurs Tableau dans un fichier de package Tableau. Elles peuvent aussi être ajoutées individuellement à Mon référentiel Tableau, dans le dossier Extensions.

### Une extension d’espace de travail autonome

1. Téléchargez le fichier .trex de l’extension dans le dossier Extensions de Mon référentiel Tableau.
2. Dans Tableau Studio, sélectionnez Extensions, puis Ajouter une extension d’espace de travail.
3. Accédez au dossier de votre référentiel Tableau, sélectionnez l’extension, puis appuyez sur Ouvrir.

L’extension se charge dans votre espace de travail et une icône apparaît dans la barre d’outils.

### Une extension d’espace de travail intégrée à un package

Les packages vous permettent de regrouper du contenu Web ainsi que des DataApp et des extensions, comme les extensions d’espace de travail, de visualisation et de tableau de bord, directement dans un fichier .tpkg, ce qui simplifie le partage.

1. Téléchargez le fichier de package dans le dossier de votre référentiel Tableau.
2. Dans Tableau Studio, sélectionnez Fichier, puis Importer le package.
3. Accédez au dossier de votre référentiel Tableau, sélectionnez le package, puis appuyez sur Ouvrir.

Le package se charge dans votre espace de travail et une icône apparaît dans la barre d’outils.

## Gérer les extensions d’espace de travail

Vous pouvez supprimer ou désactiver les extensions de votre espace de travail à tout moment.

1. Dans Tableau Studio, sélectionnez Extensions, puis Gérer les extensions d’espace de travail.
2. Dans la boîte de dialogue qui s’ouvre, trouvez l’extension d’espace de travail.
3. Pour désactiver l’extension, réglez le bouton activé sur désactivé, puis cliquez sur OK.
4. Pour supprimer l’extension, sélectionnez l’icône de corbeille située à droite de l’extension.
5. Dans la fenêtre de confirmation de la boîte de dialogue qui s’affiche, appuyez sur Oui pour confirmer la suppression.

**Remarque** : La suppression d’une extension de votre espace de travail n’effacera pas les fichiers .trex ou .tpgk stockés dans votre référentiel Tableau.Pour maintenir un espace de travail organisé, nous recommandons de vérifier et de nettoyer périodiquement les fichiers de ce dossier.