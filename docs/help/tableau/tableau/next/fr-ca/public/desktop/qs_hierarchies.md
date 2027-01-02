---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b34b31653e49fd56e3678544906ad406d9b9a206928d85db4cfea811cc373cb4
title: Créer des hiérarchies
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/public/desktop/qs_hierarchies.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/fr-ca/qs_hierarchies.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 51017f091eb0801036113f327d58168dd91c1e8a37598235603a92adf9a0cdb3
description: Create hierarchies to quickly drill up and down between field levels in a viz.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Créer des hiérarchies

Lorsque vous vous connectez à une source de données, Tableau sépare automatiquement les champs de date dans des hiérarchies pour que vous puissiez aisément découper la vue. Vous pouvez également créer vos propres hiérarchies personnalisées. Par exemple, si vous avez un ensemble de champs nommés Région, État et Comté, vous pouvez créer une hiérarchie à partir de ces champs afin de traverser rapidement les niveaux de la visualisation.

## Créer une hiérarchie

Pour créer une hiérarchie :

1. Dans le volet **Données**, faites glisser un champ et déposez-le directement sur un autre champ.  
    
    **Remarque :** pour créer une hiérarchie à partir d’un champ présent dans un dossier, faites un clic droit (Contrôle+clic sur un Mac) sur le champ et sélectionnez **Créer une hiérarchie**.
2. Lorsque vous y êtes invité, saisissez un nom pour la hiérarchie et cliquez sur OK.
3. Faites glisser des champs supplémentaires dans la hiérarchie selon les besoins. Il est également possible de réorganiser des champs dans la hiérarchie en les faisant glisser vers un nouvel emplacement.
    
    ![Créez des hiérarchies dans le volet Données.](/tableau/next/fr-ca/public/desktop/fr-ca/Img/hierarchies1.gif)
    
    ## Descendre ou monter dans une hiérarchie
    
    Lorsque vous ajoutez un champ à partir d’une hiérarchie dans la visualisation, vous pouvez rapidement monter ou descendre dans la hiérarchie afin d’ajouter ou de soustraire d’autres niveaux de détail.
    
    Pour monter ou descendre dans une hiérarchie dans Tableau Desktop ou dans la création Web :
    
    - Dans la visualisation, cliquez sur l’icône **+** ou **\-** dans le champ de la hiérarchie.
        
        ![Créez une hiérarchie dans l’étagère Colonnes.](/tableau/next/fr-ca/public/desktop/fr-ca/Img/hierarchy1.gif)
        
        Lorsque vous modifiez ou affichez la visualisation sur le Web, vous avez la possibilité de cliquer sur l’icône **+** ou **\-** en regard d’une étiquette de champ.
        
        ![Créez une hiérarchie dans la visualisation.](/tableau/next/fr-ca/public/desktop/fr-ca/Img/hierarchy2.gif)
    
    ## Supprimer une hiérarchie
    
    Pour supprimer une hiérarchie :
    
    - Dans le volet **Données**, faites un clic droit (Contrôle+clic sur un Mac) dans la hiérarchie et sélectionnez Supprimer la hiérarchie.
        
        Les champs de la hiérarchie sont supprimés de la hiérarchie et cette dernière disparaît du volet Données.