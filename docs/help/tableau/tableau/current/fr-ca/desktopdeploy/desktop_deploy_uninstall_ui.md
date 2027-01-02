---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6ce436da526cd29b469cceca684df12c448cee4ff4035c733db50cf9e5695995
title: Utilisation du programme de désinstallation de l’interface utilisateur
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/desktopdeploy/desktop_deploy_uninstall_ui.md
canonical_url: https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_uninstall_ui.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2138f73a1356321e551d12b518b856115a3620c8a7ea59405391a8be06e63d5f
description: Uninstall Tableau Desktop or Prep Builder using the user interface uninstaller.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Public
---
[Passer au contenu principal](#main-content)

# Utilisation du programme de désinstallation de l’interface utilisateur

Vous pouvez avoir plusieurs installations Tableau Desktop et Tableau Prep Builder sur votre ordinateur. Si vous souhaitez supprimer des versions plus anciennes ou effectuer une nouvelle installation avec les paramètres par défaut, vous pouvez supprimer complètement les produits, y compris les préférences, l’état de l’application enregistrée et les exemples de fichiers.

**Windows**

1. Accédez à Panneau de configuration > Programmes > Programmes et fonctionnalités.
2. Dans la liste des programmes, cliquez avec le bouton droit sur le produit Tableau et sélectionnez Désinstaller/Modifier.
3. Dans le menu Modifier la configuration, sélectionnez Désinstaller.
4. Accédez à C :/Program Files/Tableau.
5. Supprimez le dossier Tableau <version\> pour la version du produit Tableau que vous avez désinstallée.

**Mac**

1. Dans le dossier Applications, supprimez l’application Tableau.
2. Dans votre dossier Documents, supprimez Mon référentiel Tableau. Veillez à conserver tous les fichiers créés par l’utilisateur. Au lieu de supprimer Mon référentiel Tableau, vous pouvez renommer le dossier. Par exemple : _Sauvegarde de Mon référentiel Tableau_ .
3. Dans Préférences du dossier Bibliothèque, supprimez tous les fichiers dont le nom commence par com.tableau.
4. Dans État de l’application enregistrée dans le dossier Bibliothèque, supprimez tous les dossiers dont les noms commencent par com.tableau.

Certains dossiers sont masqués sur le Mac.

- Pour afficher les dossiers masqués, appuyez sur Commande+Maj+Point.
- Pour accéder aux dossiers masqués :
    1. ​​Dans Finder, sélectionnez Aller > Aller au dossier... (Commande+Maj+G).
    2. Dans la boîte de dialogue, tapez le nom du dossier tel que ~/Library/Preferences.

> Le ~ est un raccourci vers le répertoire personnel de l’utilisateur actuel, situé dans /Users/ <_nom d’utilisateur_\>. Si Tableau Desktop ou Tableau Prep est utilisé par plusieurs utilisateurs sur l’ordinateur concerné, répétez les étapes 2 à 4 pour chaque utilisateur.