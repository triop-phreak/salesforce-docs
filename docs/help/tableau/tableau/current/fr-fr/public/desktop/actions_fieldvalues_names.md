---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0fe6a603bc0ed5a276f4dd499b6803faee9c81f330605cb9f76cf55e9df03b37
title: Utilisation des valeurs de champ et de filtre dans les noms d’actions
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/actions_fieldvalues_names.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/actions_fieldvalues_names.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 96890b6afb1d33ea05d9522d0d09e80a562716c9b839c0125ba559626ad23399
description: Insert field, parameter, and filter values as variables in Tableau action names for context-aware menus.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Utilisation des valeurs de champ et de filtre dans les noms d’actions

En plus de pouvoir utiliser les valeurs de champ, de filtre et de paramètre dans les URL, vous pouvez également utiliser ces informations en tant que variables dans les noms d’actions. Le nom de l’action s’affiche dans le menu contextuel lorsqu’une action est ouverte à l’aide du menu. L’utilisation des variables de champ et de filtre dans le nom est utile pour rendre l’action spécifique au repère sélectionné. Dans une vue présentant des informations sur l’immobilier, vous pouvez nommer une action d’URL « Afficher l’image satellite de <adresse> ». Lorsque vous cliquez avec le bouton droit de la souris (Contrôle+clic sur Mac) sur un repère spécifique, la balise <Address> est remplacée par la valeur de l’emplacement associée au repère.

1. Dans la boîte de dialogue Ajouter une action, commencez à entrer le nom de l’action.
2. Placez le curseur à l’endroit où vous souhaitez insérer la valeur de champ ou de filtre.
3. Cliquez sur la flèche à droite de la zone de texte et sélectionnez le champ ou le filtre que vous voulez ajouter en tant que variable. Le nom du champ ou du filtre est ajouté entre chevrons.
    
    ![Un menu affiche différentes options pour une action d’URL, avec « Mode d’expédition » en surbrillance.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/parameter4.png)
    
    Voici un exemple terminé d’une action exécutée à partir d’un menu d’infobulle :
    
    ![Une infobulle avec un lien hypertexte mis en surbrillance](/tableau/current/fr-fr/public/desktop/fr-fr/Img/action_name.png)