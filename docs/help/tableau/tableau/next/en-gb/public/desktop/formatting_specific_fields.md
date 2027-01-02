---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ce0fc2ae017f89dea63bddc588f543e4e2c98817a87c19efe2b7aa8f81e864b2
title: Format Fields and Field Labels
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/public/desktop/formatting_specific_fields.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/en-gb/formatting_specific_fields.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9214db52a08aa7762cfe48f4e772b663c69af0b4ef4a2656328b9dc0b6897e3a
description: Format a specific field or field label scoped to where it appears in a view.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Format Fields and Field Labels

You can format a specific field in a view, as well as individual field labels. When formatting is done this way, your formatting changes are scoped to only where the field appears in the view, or only an individual label.

## Format a field

In the view below, the Month(Order Date) field has been formatted so that the headers use the Tableau Semibold font, in blue. Notice that the header values along the Profit axis are not affected.

![Colour picker menu with a blue colour option selected for a field.](/tableau/next/en-gb/public/desktop/en-gb/Img/field1.png)

**To format a specific field:**

1. Right-click (control-click on Mac) the field and select Format.
    
    ![A dropdown menu with options to format a field on the Rows shelf.](/tableau/next/en-gb/public/desktop/en-gb/Img/field2.png)
    
    The Format pane opens to settings for the selected field.
2. Make your changes in the Format pane.
    
    For discrete fields, such as Region or Customer Name, you can specify font and alignment properties for both header and pane areas. For continuous fields, such as Profit or Sales, you can format font properties for the pane and axis as well as number and tick mark colours. For more information about other axis options, see [Edit Axes](https://help.tableau.com/v0.0/public/desktop/en-gb/formatting_editaxes.htm). The view is updated as you make changes so you can quickly see the colours and formats that work with your view.

## Format a field label

Field labels are row and column headings that indicate the data fields used to create a view. By default, Tableau shows field labels, but you can choose to hide them. When field labels are showing they appear in three different parts of the view: rows, columns and the corner. The view below shows an example of each of these types of field labels.

![Category and Region/Order Date field labels highlighted in a viz.](/tableau/next/en-gb/public/desktop/en-gb/Img/field_label1.png)

You can format the font, shading, alignment, and separators for each of these types of field labels.

**To format a specific field label:**

1. Right-click (control-click on Mac) the field label in the view and select Format.
2. In the Format pane, specify the settings of the font, shading, and alignment field labels.

**Note:** When you have multiple dimensions on the rows or columns shelves, the field labels appear adjacent to each other in the table. Each field label is separated from the others with a forward slash symbol. Specify a different separator in the Format pane.