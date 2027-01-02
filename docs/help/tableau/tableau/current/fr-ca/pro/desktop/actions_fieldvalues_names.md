---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a3f4e3496dd7213a6740d6ccfc0d5ca761296b84be933e6278cc2b13c9062da0
title: Utilisation des valeurs de champ et de filtre dans les noms d’actions
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/actions_fieldvalues_names.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/actions_fieldvalues_names.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4eb68fc466f90b0ce638c2070e9e2872f6973454fc899c7adab0b7a1b6e50eae
description: Insert field, parameter, and filter values as variables in Tableau action names for context-aware menus.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Utilisation des valeurs de champ et de filtre dans les noms d’actions

En plus de pouvoir utiliser les valeurs de champ, de filtre et de paramètre dans les URL, vous pouvez également utiliser ces informations en tant que variables dans les noms d’actions. Le nom de l’action apparaît dans le menu contextuel lorsqu’une action est ouverte depuis le menu. L’utilisation des variables de champ et de filtre dans le nom est utile pour rendre l’action spécifique au repère sélectionné. Dans une vue présentant des informations immobilières, vous pouvez nommer une action URL « Afficher l’image satellite du <Address> ». Lorsque vous cliquez avec le bouton droit de la souris (Contrôle+clic sur Mac) sur un repère spécifique, la balise <Address> est remplacée par la valeur de l’emplacement associée au repère.

1. Dans la boîte de dialogue Ajouter une action, commencez à entrer le nom de l’action.
2. Placez le curseur à l’endroit où vous souhaitez insérer la valeur de champ ou de filtre.
3. Cliquez sur la flèche à droite de la zone de texte et sélectionnez le champ ou le filtre que vous voulez ajouter en tant que variable. Le nom du champ ou du filtre est ajouté entre chevrons.
    
    ![Un menu affiche les différentes options pour une action d’URL, où « Mode d’expédition » est en surbrillance.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/parameter4.png)
    
    Voici un exemple terminé d’une action exécutée à partir d’un menu d’infobulle :
    
    ![Une infobulle avec un lien hypertexte mis en surbrillance](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/action_name.png)