---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9c52a1058d016fb97ca68be25232ee2f8cfebf35160a53b25a52de7d35fe6715
title: Modification d’alias principaux
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/multipleconnections_edit_primary_aliases.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/multipleconnections_edit_primary_aliases.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7acd2db0f96bdb88be2f125d0449de8ba09ccd959b949aa19adee8eeba2fd70d
description: Alias field values using data blending to rename dimension values.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer des alias de valeurs de champ à l’aide de la fusion des données

La fusion des données constitue une méthode de combinaison des données. La fusion des données consiste à compléter les données de la source de données principale par les données de la source de données secondaire.

L’aliasing est le nom alternatif que vous pouvez affecter à une valeur dans un champ de dimension. Vous pouvez utiliser des alias pour renommer des valeurs de champs spécifiques au sein d’une dimension. Cette fonction peut être utilisée lorsque vous souhaitez afficher des valeurs de dimension plus pertinentes ou descriptives dans votre vue par rapport à celles fournies par vos données d’origine.

Vous pouvez utiliser la fusion des données comme méthode de ré-aliasing des valeurs dans une source de données en utilisant les valeurs de champ d’une autre source de données. Pour cela, la source de données secondaire doit contenir un champ avec des alias pour un champ dans la source de données principale.

Par exemple, supposons que vous ayez une source de données principale contenant des informations sur des fruits, par exemple les noms des fruits et les valeurs de code auxquelles les fruits sont associés. Une source de données secondaire contient un champ avec des valeurs de code plus descriptives.

<table><colgroup></colgroup><tbody><tr><td><b>Source de données principale</b><table class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Fruit</b></td><td><b>ID de fruit</b></td></tr><tr><td>Pomme</td><td>A</td></tr><tr><td>Banane</td><td>B</td></tr></tbody></table></td><td><b>Source de données secondaire</b><table class="table--plain"><colgroup><col></colgroup><tbody><tr><td><b>ID alternative</b></td></tr><tr><td>APP</td></tr><tr><td>BAN</td></tr></tbody></table></td></tr></tbody></table>

Lorsque vous ré-aliasez un champ de votre source de données principale, vous pouvez créer une vue qui remplace les valeurs de code d’origine par des valeurs de code plus descriptives.

**Remarque :** Une fois que vous avez utilisé la source de données secondaire pour fournir des alias à la source de données principale, vous n’avez plus besoin de la source de données secondaire et vous pouvez la fermer.

### Pour créer des alias de valeurs de champ

1. Configurez les sources de données principale et secondaire et établissez une relation entre les sources de données. Pour plus d’informations, consultez [Combiner vos données](https://help.tableau.com/current/public/desktop/fr-ca/multiple_connections.htm#step4relationships). Les sources de données utilisées dans cet exemple sont Fruit Stand et Alternate ID.
    
    ![Un volet Données avec la valeur Étal de fruits sélectionnée.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/blending_editprimaryalias_ex_main.png)
2. Sélectionnez la source de données principale dans le volet Données, puis faites glisser le champ à aliaser dans la vue.
    
    Dans cet exemple, Fruit Stand est la source de données principale.
3. Sélectionnez la source de données secondaire dans le volet Données, puis faites glisser le champ contenant les informations d’alias dans la vue.
    
    Dans cet exemple, Alternate ID est la source de données secondaire. **Remarque :** le champ que vous utilisez pour créer des alias des valeurs de champ dans la source de données principale ne peut pas être le champ de liaison que vous utilisez pour lier les sources de données principale et secondaire.
    
    Dans cet exemple, le champ Alternate ID dans la source de données secondaire contient les informations d’aliasing dont le champ Fruit Stand a besoin dans la source de données principale.
    
    ![Une table affichant les identifiants des fruits et leurs identifiants alternatifs.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/blending_editprimaryalias_ex_primarysecondary.png)
4. Cliquez avec le bouton droit de la souris (contrôle+clic sur un Mac) sur le champ dans la source de données secondaire et choisissez Modifier les alias principaux.
    
    Les valeurs de la source de données principale doivent avoir des valeurs alias correspondantes dans la source de données secondaire. Un astérisque sous A un alias confirme que les sources de données ont des valeurs d’alias correspondantes.
    
    ![Une boîte de dialogue permettant de modifier les alias d’un identifiant de fruit.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/blending_editprimaryalias_ex_dialog.png)

**Remarque :** si les astériques ne s’affichent pas sous A un alias, la source de données secondaire n’a pas d’alias correspondants associés aux valeurs dans la source de données principale, ou il y a plus d’une valeur de champ dans la source de données principale qui a le même alias dans la source de données secondaire. Dans ce type de cas, il n’est pas possible de créer un alias de valeurs de champ dans la source de données principale à partir de la source de données secondaire.

6. Cliquez sur OK. Les valeurs d’alias dans la source de données secondaire remplacent les valeurs de champ dans la source de données principale. Dans cet exemple, les valeurs de code plus descriptives provenant des champs Alternate ID remplacent les valeurs du champ Fruit ID.
    
    ![Un tableau de bord avec les lignes Identifiant de fruit et Identifiant alternatif.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/blending_editprimaryalias_ex_aliased.png)
7. (Facultatif) Sélectionnez la source de données secondaire dans le menu Données, et sélectionnez Fermer.