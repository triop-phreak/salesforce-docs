---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 35bf3d60d0eaffca02d2b202e95a7c68a6d6842c10f4f3678c1562dbd0c141b6
title: Format Individual Parts of the View
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/formatting_specific_titlecaption.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/formatting_specific_titlecaption.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4f338998a065cb101d9a11f966109fae6a739d6862ca8e38c2b47b503483699f
description: Format individual view parts such as titles, captions, tooltips, and controls.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Format Individual Parts of the View

You can format individual parts of the view, including text elements such as titles, captions and tooltips. You can also format individual controls, including legends, filters, highlighters and parameter controls.

## Text elements

There are several ways that text elements, such as titles, captions and tooltips, can appear on your view. You can choose to hide or show titles and captions on your worksheet. You can also add tooltips to Marks.

### **Show titles and captions**

If a title or caption isn't showing, open the Worksheet menu and select Show Title or Show Caption.

For dashboards and stories, there are equivalent options in their respective menus (such as Dashboard> Show Title). There’s also a tick box to turn the dashboard or story title on or off, available in the left-hand pane.

![](/tableau/current/en-gb/public/desktop/en-gb/Img/dashboard_objects_left_pane.png)

### Edit titles and captions

1. On a worksheet, hover on the title to access the context menu, select the drop-down arrow on the right-hand side and select Edit Title or Edit Caption. Alternatively: 
    1. Right-click (control-click on Mac) on the item you want to change and select Edit.
    2. In Tableau Cloud, double-click the worksheet title.
2. In the Edit Title dialog box, modify the text and format the font, size, style, colour and alignment. If desired, use the Insert menu to add dynamic text such as sheet properties and field values. To reset a title or caption back to the default, click Reset.

![A dialog box labelled "Edit Title" with an editable text field for the sheet name.](/tableau/current/en-gb/public/desktop/en-gb/Img/title3.png)

### Format titles and captions

For information on showing or hiding a title, see [Titles](https://help.tableau.com/current/public/desktop/en-gb/view_parts.htm#Titles).

1. On a worksheet, right-click (control-click on Mac) the title, caption or legend and select Format <item> – for example, Format Title.
2. In the **Format** pane, use the drop-down lists to change the default shading or border.

![A map chart with pie charts plotted on countries across a world map.](/tableau/current/en-gb/public/desktop/en-gb/Img/title4.png)

### Edit dashboard titles

For information on showing or hiding a title, see [Titles](https://help.tableau.com/current/public/desktop/en-gb/view_parts.htm#Titles).

1. On a dashboard, double-click on the title.
2. In the Edit Title dialog box that appears, format the title as you like. You can enter a new title for the dashboard or a description, and change the font type, size, emphasis, colour and alignment. You can also type in a website URL and Tableau will automatically create a hyperlink.
    
    **Note**: If you edit the hyperlink, make sure to delete the entire hyperlink and then reenter the new one. If you don’t do this, the text of the hyperlink is updated, but the URL path won’t be.
3. When finished, click OK. The dashboard title updates with the changes.

### Format tooltips

Tooltips are details that appear when you rest the pointer over one or more marks in the view. Tooltips also offer convenient tools to quickly filter or remove a selection, select marks that have the same value or view underlying data.

- For more information on tooltips, see [Tooltips](https://help.tableau.com/current/public/desktop/en-gb/view_parts.htm#Tooltips).
- To show a visualisation in a tooltip, see [Create Views in Tooltips (Viz in Tooltip)](https://help.tableau.com/current/public/desktop/en-gb/viz_in_tooltip.htm).

You can edit the tooltip to include both static and dynamic text. You can also modify which fields are included in the automatic tooltip.

1. On the Marks card select Tooltip. Tooltips are specified for each sheet and can be formatted using the formatting tools along the top of the Edit Tooltip dialog box.
2. Use the Insert menu at the top of the dialog box to add dynamic text such as field values, sheet properties and more.
3. Use the formatting tools along the top of the Edit Tooltip dialog box.

There are several optional customisations as well.

#### Change tooltip background colour and opacity

You can customise the background shading and transparency of tooltips on your worksheet to fit your design or make text easier to read. To adjust background opacity and colour settings, use either the Edit Tooltip dialog or the formatting pane.

##### Tableau Desktop version 26.3 and later:

1. Select Format > Shading.
2. In the Format Shading pane, locate Tooltip.
3. Select the Tooltip drop-down menu to open the colour palette.
4. Select a colour from the palette, or select More colours… for more choices.
5. Drag the Opacity slider or enter a percentage to adjust transparency.  
      
    ![Tooltip formatting dialog box.](/tableau/current/en-gb/public/desktop/en-gb/Img/tooltips.png)

##### Tableau Cloud and Server:

1. Select Format \> Worksheet.
2. Expand the Shading pane and locate Tooltip.
3. Select the Tooltip (or Fill) drop-down menu to open the colour palette.
4. Select a colour from the palette, or enter a custom hex code.
5. Drag the Opacity slider or enter a percentage to adjust transparency.

##### Edit Tooltip dialog:

1. On the Marks card, select Tooltip, or select Worksheet \> Tooltip.
2. In the Edit Tooltip dialog box, select the background shading drop-down menu (paint bucket icon) on the formatting toolbar.
3. Select a colour swatch from the palette, or select More colours... for more choices.
4. Drag the Opacity slider or enter a percentage to adjust transparency.  
      
    ![Tooltip formatting options found in the edit tooltip dialog.](/tableau/current/en-gb/public/desktop/en-gb/Img/tooltipformat.png)

#### Dynamic text values

Use the Insert drop-down list at the top of the dialog box to add dynamic text such as field values, sheet properties and more.

The All Fields option on the Insert menu adds all field names and values that are used in the view. Inserting the All Fields parameter updates the tooltip as you change the view. You can also use the All Fields option to exclude fields.

#### Command buttons

Select the Include command buttons option to show filtering and view data options in the tooltip.

For example, including command buttons adds Keep Only, Exclude and View Data buttons to the tooltip. These command buttons are available both in Tableau Desktop and when the view is published to the web or viewed on a mobile device. Unticking Include command buttons will also hide the aggregation summary if multiple marks are selected.

#### Selection by category

Select the Allow selection by category tick box to select marks in a view that have the same value by selecting a discrete field in a tooltip. For more information see [Tooltips](https://help.tableau.com/current/public/desktop/en-gb/view_parts.htm#Tooltips).

## Controls

As of Tableau version 2024.2, you can format controls, including legends, quick filters, highlighters and parameter controls individually or all together. In Tableau versions 2024.1. and earlier, these controls take on whatever formatting is applied at the worksheet level.

### Show Controls

#### Legends

A legend automatically appears on the worksheet when you encode marks by dropping them on the Colour, Shape or Size cards.

#### Filters

If you aren't seeing a filter control, hover over the field in the filters box, expand the context menu and select Show Filter.

#### Highlighters

A highlighter automatically appears on the worksheet when it has been turned on.

To learn more about highlighters, see [Highlight Data Points in Context.](https://help.tableau.com/current/pro/desktop/en-gb/actions_highlight_highlighter.htm)

#### Parameters

If you aren't seeing a parameter control, hover over the parameter in the data pane, expand the context menu and select Show Parameter.

To learn more about parameters, see [Create Parameters](https://help.tableau.com/current/pro/desktop/en-gb/parameters_create.htm).

### Format Controls on Tableau Desktop

1. From the control, expand the context menu by clicking the drop-down arrow on the top right of the box.  
      
    ![Highlighted control context menu path.](/tableau/current/en-gb/public/desktop/en-gb/Img/format_individualcontrol_context.png)
2. Select Format…
3. Select This \[Control\]... or All \[Controls\]...
    
      
    ![Parameter control context menu](/tableau/current/en-gb/public/desktop/en-gb/Img/format_individualcontrol_desktop.png)  
    
    If you select This \[Control\]..., any formatting updates you make will apply to the selected control only. If you select All \[Controls\]..., any formatting you update will apply to all of that type of control, such as all parameters.
4. Make your formatting changes in the formatting pane on the left side of the viz. You can format the Title and Body text, including font, font style, text and colour. You can also format the background shading and border.

Note: On Tableau Desktop, formatting an individual control overrides formatting applied at the worksheet level. If you'd like to make subsequent formatting changes apply to all elements, you must first clear the formatting applied at the individual control level. Some formatting elements, such as borders, may not render on a worksheet but will appear on the viz when added to a dashboard.

### Format Controls on Tableau Cloud and Tableau Server

1. From the control, expand the context menu by clicking the down arrow on the top right of the box.
2. Select Format.
    
    A formatting pane appears to the right of the viz.  
      
    ![Format individual control pane in Tableau Cloud. Selected control is highlighted.](/tableau/current/en-gb/public/desktop/en-gb/Img/format_individualcontrol_cloud.png)
3. By default, changes are set to apply to the Selected control only. If you'd like to format all of the types of control for this view, such as all filters, select All.
4. Make your formatting changes. You can format the text, including font, font style, text and colour, and you can format the background shading and border. You can also choose to show or hide the title of the control from this pane.

Note: On Tableau Cloud, you can access individual formatting controls on the worksheet; formatting individual controls isn’t accessible on a dashboard.

For more information about adding controls, including legends, filters and parameter controls to a worksheet, see [Additional Shelves, Legends, Cards and Controls](https://help.tableau.com/current/pro/desktop/en-gb/buildmanual_shelves.htm#additional-shelves-legends-cards-and-controls).