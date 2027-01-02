---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 20fc4a1d966b2d85b1cf4450da3c636968beffa483983106f69790d67152174d
title: Example – Multiple Fields on Colour
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/viewparts_marks_markproperties_color_ex1.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/viewparts_marks_markproperties_color_ex1.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 250feef6735559a41deeb2fe24a8230ad16b406608684c123f6c547717143960
description: Example of using multiple fields on color to build a treemap.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Example – Multiple Fields on Colour

If you drop one field on Colour and then drop a different field on Colour, the second field replaces the first field. However, depending on the chart type, for example treemaps and bullet graphs, you can put multiple fields on colour. You can use one field to set the hue, and the other to show gradations within that hue.

Follow these steps, using the Sample - Superstore data source, to build a treemap with two fields on Colour.

1. Drag Category and Sub-Category to Columns.
2. Drag Sales to Size on the Marks card.
3. Click Show Me in the toolbar, then select the Treemap chart type.
    
    ![Show me preview with a treemap highlighted.](/tableau/current/en-gb/public/desktop/en-gb/Img/showme_treemap.png)
    
    Tableau moves all fields to the Marks card, putting SUM(Sales) on both Size and Colour, and Category and Sub-Category on Label:
    
    ![A treemap depicts the total sales across category and sub-category.](/tableau/current/en-gb/public/desktop/en-gb/Img/twocolor_treemap_10.0.png)
4. Click the label icon to the left of Category on the Marks card and select Colour:
    
    ![Marks card with the Category dropdown expanded and the colour option selected.](/tableau/current/en-gb/public/desktop/en-gb/Img/twocolor_treemap2_10.0.png)
    
    Category replaces SUM(Sales) on Colour. The marks are still sized by the sum of Sales, but now they are coloured by Category:
    
    ![A treemap with three colours depicting sales across three categories and their sub-categories.](/tableau/current/en-gb/public/desktop/en-gb/Img/twocolor_treemap3_10.0.png)
5. Click the label icon to the left of Sub-Category on the Marks card and select Colour.
    
    Tableau uses distinct, categorical colours for the first field, Category, and a range of sequential shades to distinguish values for the second field, Sub-Category:
    
    ![A treemap with different colours selected to depict sales across three categories and their sub-categories.](/tableau/current/en-gb/public/desktop/en-gb/Img/twocolor_treemap4_10.0.png)
    
    The size of the individual rectangles is still determined by Sales, per Category and Sub-Category.
    
    The two fields on Colour (Category and Sub-Category) are related within a hierarchy, so if you swap their positions on the Marks card, moving Sub-Category to be above Category, the effect is the same as if you had removed Category from the view altogether. The treemap changes to show a uniquely coloured rectangle for each Sub-Category:
    
    ![A treemap with uniquely coloured rectangles for each sub-category.](/tableau/current/en-gb/public/desktop/en-gb/Img/twocolor_treemap5_10.0.png)
    
    When the two fields on Colour are not related within a hierarchy, you can switch the order of the fields on the Marks card so that the field that was used for categorical colours was used for sequential shades, and vice versa.
    
    If you aren’t satisfied with the colours that Tableau used, you can change them. To open the Edit Colours dialog, do one of the following:
    
    - In Tableau Desktop, double-click the colour legend.
    - In Tableau Server or Tableau Cloud, click on the drop-down arrow in the top, right-hand corner of the legend.
6. Make the view more readable by adding Category, Sub-Category, and Sales to Label. Users can hover to see tooltips for any rectangle that is too small to show text by default.
    
    ![A treemap with uniquely coloured rectangles for each sub-category and tooltips for each rectangle.](/tableau/current/en-gb/public/desktop/en-gb/Img/twocolor_treemap6_10.0.png)