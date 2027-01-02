---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1cd5d02bcb18a7b52550f3b718db0d195351298c7b22a1d8af54b2628699bdf7
title: Create Aliases to Rename Members in the View
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/datafields_fieldproperties_aliases_ex1editing.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/datafields_fieldproperties_aliases_ex1editing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 065275cbbfcd5df9d1c404d3b0c2fc288bde7c56d7b207db9a8235cad66379e6
description: Create aliases to rename dimension members so they display differently in the view.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Create Aliases to Rename Members in the View

You can create aliases (alternate names) for members in a dimension so that their labels appear differently in the view.

Aliases can be created for the members of discrete dimensions only. They can’t be created for continuous dimensions, dates or measures.

## Create an alias

1. In the Data pane, right-click a dimension and select Aliases.
    
    ![A dropdown menu that provides options to add to sheet, duplicate, rename, hide, create aliases, convert to measure, change data type and assign a geographic role.](/tableau/current/en-gb/public/desktop/en-gb/Img/datasource_edit_alias.png)
    
    **Tip**: If the **Aliases** option doesn’t appear in the dialog, verify that you aren’t connected to a published data source and the field you’re trying to alias is a discrete dimension.
2. In the Edit Aliases dialog box, under **Value (Alias)**, select a member and enter a new name.
    
    ![Edit Aliases window with the Value (Alias) column highlighted and aliases entered for three values.](/tableau/current/en-gb/public/desktop/en-gb/Img/datasaource_edit_alias3.png)
    
    **Tip**: To reset the member names back to their original names, click Clear Aliases.
3. To save your changes:
    
    - In Tableau Desktop, click **OK**.
    - On Tableau Server or Tableau Cloud, click on the **X** icon in the top-right corner of the dialog box.

When you add the field to the view, the alias names appear as labels in the view. For example,

![Bar chart of sales by segment.](/tableau/current/en-gb/public/desktop/en-gb/Img/datasource_edit_alias2.png)

## When the Alias option isn’t available

### Measures can't be re-aliased

Tableau doesn’t permit re-aliasing measures because it involves modifying data values themselves. If you have a field in your data that contains values such as _0_ and _1_ but actually encodes information such as _no_ and _yes_, Tableau interprets this as a continuous measure. You can convert it to a discrete dimension and then re-alias the values. For more information about discrete vs continuous and dimensions vs measures, see:

- [Dimensions and Measures, Blue and Green](https://help.tableau.com/current/public/desktop/en-gb/datafields_typesandroles.htm)
- [Convert a Measure to a Dimension](https://help.tableau.com/current/public/desktop/en-gb/datafields_typesandroles_convertdimtomeas.htm)
- [Convert Fields between Discrete and Continuous](https://help.tableau.com/current/public/desktop/en-gb/datafields_typesandroles_convertdisctocont.htm)

### Published data sources

Alternatively, the Alias option can be missing for a discrete dimension because you’re connected to a published data source. When using a published data source, you can’t create or edit aliases. You can only change aliases on fields that you create in your workbook. You can edit aliases for the Measure Names field on the published datasource unless they have been set before publishing. If you didn’t publish the data source, you can duplicate the field (right click > **Duplicate**) and edit aliases for the duplicate field without restriction.