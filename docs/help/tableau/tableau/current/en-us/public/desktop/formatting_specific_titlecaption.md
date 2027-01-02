---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3b72a9b139d40f238ed4442d364efd5c5d34d763228c114a6ebef4c307961471
title: Format Individual Parts of the View
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/formatting_specific_titlecaption.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/formatting_specific_titlecaption.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c025a3aa77322b41077c4221cb664db981bdee18ddd5a44ad3f6dc7b257e2e37
description: Format individual view parts such as titles, captions, tooltips, and controls.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Format Individual Parts of the View

You can format individual parts of the view, including text elements such as titles, captions, and tooltips. You can also format individual controls, including legends, filters, highlighters, and parameter controls.

## Text elements

There are several ways that text elements, such as titles, captions, and tooltips, can appear on your view. You can choose to hide or show titles and captions on your worksheet. You can also add tooltips to Marks.

### **Show titles and captions**

If a title or caption isn't showing, open the Worksheet menu and select Show Title or Show Caption.

For dashboards and stories, there are equivalent options in their respective menus (such as Dashboard> Show Title). There’s also a check box to turn the dashboard or story title on or off, available in the left-hand pane.

![](/tableau/current/en-us/public/desktop/en-us/Img/dashboard_objects_left_pane.png)

### Edit titles and captions

1. On a worksheet, hover on the title to access the context menu, select the dropdown arrow on the right-hand side, and select Edit Title or Edit Caption. Alternatively: 
    1. Right-click (control-click on Mac) the item you want to change and select Edit.
    2. In Tableau Cloud, double-click the worksheet title.
2. In the Edit Title dialog box, modify the text and format the font, size, style, color, and alignment. If desired, use the Insert menu to add dynamic text such as sheet properties and field values. To reset a title or caption back to the default, click Reset.

![A dialog box labeled "Edit Title" with an editable text field for the sheet name.](/tableau/current/en-us/public/desktop/en-us/Img/title3.png)

### Format titles and captions

For information on showing or hiding a title, see [Titles](https://help.tableau.com/current/public/desktop/en-us/view_parts.htm#Titles).

1. On a worksheet, right-click (control-click on Mac) the title, caption, or legend and select Format <item>—for example, Format Title.
2. In the **Format** pane, use the drop-down lists to change the default shading or border.

![A map chart with pie charts plotted on countries across a world map.](/tableau/current/en-us/public/desktop/en-us/Img/title4.png)

### Edit dashboard titles

For information on showing or hiding a title, see [Titles](https://help.tableau.com/current/public/desktop/en-us/view_parts.htm#Titles).

1. On a dashboard, double-click the title.
2. In the Edit Title dialog box that appears, format the title as you like. You can enter a new title for the dashboard or a description, and change the font type, size, emphasis, color, and alignment. You can also type in a website URL and Tableau will automatically create a hyperlink.
    
    **Note**: If you edit the hyperlink, make sure to delete the entire hyperlink and then reenter the new one. If you don’t do this, the text of the hyperlink updates, but the URL path won’t.
3. When finished, click OK. The dashboard title updates with the changes.

### Format tooltips

Tooltips are details that appear when you rest the pointer over one or more marks in the view. Tooltips also offer convenient tools to quickly filter or remove a selection, select marks that have the same value or view underlying data.

- For more information on tooltips, see [Tooltips](https://help.tableau.com/current/public/desktop/en-us/view_parts.htm#Tooltips).
- To show a visualization in a tooltip, see [Create Views in Tooltips (Viz in Tooltip)](https://help.tableau.com/current/public/desktop/en-us/viz_in_tooltip.htm).

You can edit the tooltip to include both static and dynamic text. You can also modify which fields are included in the automatic tooltip.

1. On the Marks card select Tooltip. Tooltips are specified for each sheet and can be formatted using the formatting tools along the top of the Edit Tooltip dialog box.
2. Use the Insert menu at the top of the dialog box to add dynamic text such as field values, sheet properties, and more.
3. Use the formatting tools along the top of the Edit Tooltip dialog box.

There are several optional customizations as well.

#### Change tooltip background color and opacity

You can customize the background shading and transparency of tooltips on your worksheet to fit your design or make text easier to read. To adjust background opacity and color settings, use either the Edit Tooltip dialog or the formatting pane.

##### Tableau Desktop version 26.3 and later:

1. Select Format > Shading.
2. In the Format Shading pane, locate Tooltip.
3. Select the Tooltip dropdown menu to open the color palette.
4. Select a color from the palette, or select More colors… for more choices.
5. Drag the Opacity slider or enter a percentage to adjust transparency.  
      
    ![Tooltip formatting dialog box.](/tableau/current/en-us/public/desktop/en-us/Img/tooltips.png)

##### Tableau Cloud and Server:

1. Select Format \> Worksheet.
2. Expand the Shading pane and locate Tooltip.
3. Select the Tooltip (or Fill) dropdown menu to open the color palette.
4. Select a color from the palette, or enter a custom hex code.
5. Drag the Opacity slider or enter a percentage to adjust transparency.

##### Edit Tooltip dialog:

1. On the Marks card, select Tooltip, or select Worksheet \> Tooltip.
2. In the Edit Tooltip dialog box, select the background shading dropdown menu (paint bucket icon) on the formatting toolbar.
3. Select a color swatch from the palette, or select More colors... for more choices.
4. Drag the Opacity slider or enter a percentage to adjust transparency.  
      
    ![Tooltip formatting options found in the edit tooltip dialog.](/tableau/current/en-us/public/desktop/en-us/Img/tooltipformat.png)

#### Dynamic text values

Use the Insert drop-down list at the top of the dialog box to add dynamic text such as field values, sheet properties, and more.

The All Fields option on the Insert menu adds all field names and values that are used in the view. Inserting the All Fields parameter updates the tooltip as you change the view. You can also use the All Fields option to exclude fields.

#### Command buttons

Select the Include command buttons option to show filtering and view data options in the tooltip.

For example, including command buttons adds Keep Only, Exclude, and View Data buttons to the tooltip. These command buttons are available both in Tableau Desktop and when the view is published to the web or viewed on a mobile device. Unchecking Include command buttons will also hide the aggregation summary if multiple marks are selected.

#### Selection by category

Select the Allow selection by category check box to select marks in a view that have the same value by selecting a discrete field in a tooltip. For more information see [Tooltips](https://help.tableau.com/current/public/desktop/en-us/view_parts.htm#Tooltips).

## Controls

As of Tableau version 2024.2, you can format controls, including legends, quick filters, highlighters, and parameter controls individually or all together. In Tableau versions 2024.1. and earlier, these controls take on whatever formatting is applied at the worksheet level.

### Show Controls

#### Legends

A legend automatically shows on the worksheet when you encode marks by dropping them on the Color, Shape, or Size cards.

#### Filters

If you aren't seeing a filter control, hover over the field in the filters box, expand the context menu, and select Show Filter.

#### Highlighters

A highlighter automatically shows on the worksheet when it has been turned on.

To learn more about highlighters, see [Highlight Data Points in Context.](https://help.tableau.com/current/pro/desktop/en-us/actions_highlight_highlighter.htm)

#### Parameters

If you aren't seeing a parameter control, hover over the parameter in the data pane, expand the context menu, and select Show Parameter.

To learn more about parameters, see [Create Parameters](https://help.tableau.com/current/pro/desktop/en-us/parameters_create.htm).

### Format Controls on Tableau Desktop

1. From the control, expand the context menu by clicking the dropdown arrow on the top right of the box.  
      
    ![Highlighted control context menu path.](/tableau/current/en-us/public/desktop/en-us/Img/format_individualcontrol_context.png)
2. Select Format…
3. Select This \[Control\]... or All \[Controls\]...
    
      
    ![Parameter control context menu](/tableau/current/en-us/public/desktop/en-us/Img/format_individualcontrol_desktop.png)  
    
    If you select This \[Control\]..., any formatting updates you make will apply to the selected control only. If you select All \[Controls\]..., any formatting you update will apply to all of that type of control, such as all parameters.
4. Make your formatting changes in the formatting pane on the left side of the viz. You can format the Title and Body text, including font, font style, text, and color. You can also format the background shading and border.

Note: On Tableau Desktop, formatting an individual control overrides formatting applied at the worksheet level. If you'd like to make subsequent formatting changes apply to all elements, you must first clear the formatting applied at the individual control level. Some formatting elements, such as borders, may not render on a worksheet, but will show on the viz when added to a dashboard.

### Format Controls on Tableau Cloud and Tableau Server

1. From the control, expand the context menu by clicking the down arrow on the top right of the box.
2. Select Format.
    
    A formatting pane appears to the right of the viz.  
      
    ![Format individual control pane in Tableau Cloud. Selected control is highlighted.](/tableau/current/en-us/public/desktop/en-us/Img/format_individualcontrol_cloud.png)
3. By default, changes are set to apply to the Selected control only. If you'd like to format all of the types of control for this view, such as all filters, select All.
4. Make your formatting changes. You can format the text, including font, font style, text, and color, and you can format the background shading and border. You can also choose to show or hide the title of the control from this pane.

Note: On Tableau Cloud, you can access individual formatting controls on the worksheet; formatting individual controls isn’t accessible on a dashboard.

For more information about adding controls, including legends, filters, and parameter controls to a worksheet, see [Additional Shelves, Legends, Cards, and Controls](https://help.tableau.com/current/pro/desktop/en-us/buildmanual_shelves.htm#additional-shelves-legends-cards-and-controls).