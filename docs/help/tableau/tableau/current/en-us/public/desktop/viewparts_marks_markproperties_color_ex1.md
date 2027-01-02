---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 888725e36d4e6e4a99ec13ee8d10ede36e3ecc174458095b9d313c52b5481289
title: Example – Multiple Fields on Color
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/viewparts_marks_markproperties_color_ex1.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/viewparts_marks_markproperties_color_ex1.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b3830d0f191345f794341d6dcbd516aef8b27eb62c975816ceacbbc3bda225e0
description: Example of using multiple fields on color to build a treemap.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Example – Multiple Fields on Color

If you drop one field on Color and then drop a different field on Color, the second field replaces the first field. However, depending on the chart type, for example treemaps and bullet graphs, you can put multiple fields on color. You can use one field to set the hue, and the other to show gradations within that hue.

Follow these steps, using the Sample - Superstore data source, to build a treemap with two fields on Color.

1. Drag Category and Sub-Category to Columns.
2. Drag Sales to Size on the Marks card.
3. Click Show Me in the toolbar, then select the Treemap chart type.
    
    ![Show me preview with a treemap highlighted.](/tableau/current/en-us/public/desktop/en-us/Img/showme_treemap.png)
    
    Tableau moves all fields to the Marks card, putting SUM(Sales) on both Size and Color, and Category and Sub-Category on Label:
    
    ![A treemap depicts the total sales across category and sub-category.](/tableau/current/en-us/public/desktop/en-us/Img/twocolor_treemap_10.0.png)
4. Click the label icon to the left of Category on the Marks card and select Color:
    
    ![Marks card with the Category dropdown expanded and the color option selected.](/tableau/current/en-us/public/desktop/en-us/Img/twocolor_treemap2_10.0.png)
    
    Category replaces SUM(Sales) on Color. The marks are still sized by the sum of Sales, but now they are colored by Category:
    
    ![A treemap with three colors depicting sales across three categories and their sub-categories.](/tableau/current/en-us/public/desktop/en-us/Img/twocolor_treemap3_10.0.png)
5. Click the label icon to the left of Sub-Category on the Marks card and select Color.
    
    Tableau uses distinct, categorical colors for the first field, Category, and a range of sequential shades to distinguish values for the second field, Sub-Category:
    
    ![A treemap with different colors selected to depict sales across three categories and their sub-categories.](/tableau/current/en-us/public/desktop/en-us/Img/twocolor_treemap4_10.0.png)
    
    The size of the individual rectangles is still determined by Sales, per Category and Sub-Category.
    
    The two fields on Color (Category and Sub-Category) are related within a hierarchy, so if you swap their positions on the Marks card, moving Sub-Category to be above Category, the effect is the same as if you had removed Category from the view altogether. The treemap changes to show a uniquely colored rectangle for each Sub-Category:
    
    ![A treemap with uniquely colored rectangles for each sub-category.](/tableau/current/en-us/public/desktop/en-us/Img/twocolor_treemap5_10.0.png)
    
    When the two fields on Color are not related within a hierarchy, you can switch the order of the fields on the Marks card so that the field that was used for categorical colors was used for sequential shades, and vice versa.
    
    If you aren’t satisfied with the colors that Tableau used, you can change them. To open the Edit Colors dialog, do one of the following:
    
    - In Tableau Desktop, double-click the color legend.
    - In Tableau Server or Tableau Cloud, click the drop-down arrow in the top right-hand corner of the legend.
6. Make the view more readable by adding Category, Sub-Category, and Sales to Label. Users can hover to see tooltips for any rectangle that is too small to show text by default.
    
    ![A treemap with uniquely colored rectangles for each sub-category and tooltips for each rectangle.](/tableau/current/en-us/public/desktop/en-us/Img/twocolor_treemap6_10.0.png)