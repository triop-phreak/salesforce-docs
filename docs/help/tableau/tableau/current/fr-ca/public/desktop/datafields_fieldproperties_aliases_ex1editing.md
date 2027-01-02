---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fb2cffd7d187e460e4a18597ab4296b8d401788a4684464636324ac568b7d8cf
title: Créer des alias pour renommer des membres de la vue
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/datafields_fieldproperties_aliases_ex1editing.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/datafields_fieldproperties_aliases_ex1editing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c301bf92ee2a2c6e6095f62693815e97ffa8b7188cdaba904619a7153dfaa07e
description: Create aliases to rename dimension members so they display differently in the view.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Créer des alias pour renommer des membres de la vue

Vous pouvez créer des alias (noms alternatifs) pour les membres d’une dimension afin que les étiquettes apparaissent de façon différente dans la vue.

Vous pouvez créer des alias de membre uniquement pour les dimensions discrètes. Vous ne pouvez pas en créer pour les dimensions, les dates ou les mesures continues.

## Pour créer un alias

1. Dans le volet Données, cliquez avec le bouton droit sur une dimension et sélectionnez Alias.
    
    ![Un menu déroulant qui présente des options telles que Ajouter à la feuille, Dupliquer, Renommer, Masquer, Créer des alias, Convertir en mesure, Modifier le type de données et Attribuer un rôle géographique.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/datasource_edit_alias.png)
    
    **Conseil :** Si l’option **Alias** n’apparaît pas dans la boîte de dialogue, vérifiez que vous n’êtes pas connecté à une source de données publiée et que le champ que vous essayez d’aliaser est une dimension discrète.
2. Dans la boîte de dialogue Modifier les alias, sous **Valeur (Alias)**, sélectionnez un membre et entrez un nouveau nom.
    
    ![Volet Modifier les alias avec la colonne Valeur (Alias) en surbrillance et les alias saisis pour trois valeurs.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/datasaource_edit_alias3.png)
    
    **Conseil :** Pour rétablir le nom d’origine des membres, cliquez sur Supprimer les alias.
3. Pour enregistrer vos modifications :
    
    - Dans Tableau Desktop, cliquez sur **OK**.
    - Dans Tableau Server ou Tableau Cloud, cliquez sur l’icône **X** dans le coin supérieur droit de la boîte de dialogue.

Lorsque vous ajoutez le champ à la vue, les noms d’alias s’affichent sous forme d’étiquettes dans la vue. Par exemple,

![Graphique à barres des ventes par segment.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/datasource_edit_alias2.png)

## Lorsque l’option Alias n’est pas disponible

### Les mesures ne peuvent pas être ré-aliasées

Tableau n’autorise pas les mesures de ré-aliasing, car cela impliquerait de modifier les valeurs des données elles-mêmes. Si l’un de vos champs de données contient des valeurs telles que _0_ et _1_, mais encode en fait des informations telles que _non_ et _oui_, Tableau interprète cela comme une mesure continue. Vous pouvez le convertir en une dimension discrète, puis ré-aliaser les valeurs. Pour plus d’informations sur les concepts de discret/continu et dimensions/mesures, consultez :

- [Dimensions et mesures, Bleu et vert](https://help.tableau.com/current/public/desktop/fr-ca/datafields_typesandroles.htm)
- [Convertir une mesure en dimension](https://help.tableau.com/current/public/desktop/fr-ca/datafields_typesandroles_convertdimtomeas.htm)
- [Convertir des champs entre discret et continu](https://help.tableau.com/current/public/desktop/fr-ca/datafields_typesandroles_convertdisctocont.htm)

### Sources de données publiées

Il peut aussi arriver que l’option Alias soit absente d’une dimension discrète car vous êtes connecté à une source de données publiée. Lorsque vous utilisez une source de données publiée, vous ne pouvez pas créer ou modifier des alias. Vous ne pouvez changer d’alias que sur les champs que vous créez dans votre classeur. Vous pouvez modifier les alias du champ Noms des mesures dans la source de données publiée à moins qu’ils n’aient été définis avant la publication. Si vous n’avez pas publié la source de données, vous pouvez dupliquer le champ (clic droit > **Dupliquer**) et modifier les alias pour le champ en double sans restriction.