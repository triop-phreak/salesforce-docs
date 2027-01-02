---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b9ba9bffc6cd1c3759c4fee4cc2ae1312bc2e97bba14a0ecda19808c72d2feb7
title: Créer des hiérarchies
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/qs_hierarchies.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/qs_hierarchies.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 003de94e79302f22a6d0e806b02c0d11a84143e014c04f442add36c138d538a0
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
    
    ![Créez des hiérarchies dans le volet Données.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/hierarchies1.gif)
    
    ## Descendre ou monter dans une hiérarchie
    
    Lorsque vous ajoutez un champ à partir d’une hiérarchie dans la visualisation, vous pouvez rapidement monter ou descendre dans la hiérarchie afin d’ajouter ou de soustraire d’autres niveaux de détail.
    
    Pour monter ou descendre dans une hiérarchie dans Tableau Desktop ou dans la création Web :
    
    - Dans la visualisation, cliquez sur l’icône **+** ou **\-** dans le champ de la hiérarchie.
        
        ![Créez une hiérarchie dans l’étagère Colonnes.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/hierarchy1.gif)
        
        Lorsque vous modifiez ou affichez la visualisation sur le Web, vous avez la possibilité de cliquer sur l’icône **+** ou **\-** en regard d’une étiquette de champ.
        
        ![Créez une hiérarchie dans la visualisation.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/hierarchy2.gif)
    
    ## Supprimer une hiérarchie
    
    Pour supprimer une hiérarchie :
    
    - Dans le volet **Données**, faites un clic droit (Contrôle+clic sur un Mac) dans la hiérarchie et sélectionnez Supprimer la hiérarchie.
        
        Les champs de la hiérarchie sont supprimés de la hiérarchie et cette dernière disparaît du volet Données.