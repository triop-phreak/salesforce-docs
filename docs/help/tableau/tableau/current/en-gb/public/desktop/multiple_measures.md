---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e162e4a29c8c5df4e695fd76ba99978cafefc12c967844d4b6f4216f121b399d
title: Add Axes for Multiple Measures in Views
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/multiple_measures.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/multiple_measures.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4285049dfa203876cfd9df7ea79fc104e5dab43d168890b4a7a36d34c1900614
description: Add individual, blended, or dual axes to compare multiple measures in a view.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Add Axes for Multiple Measures in Views

There are several different ways to compare multiple measures in a single view. You can:

- Create individual axes for each measure.
- Blend two measures to share an axis.
- Add dual axes where there are two independent axes layered in the same pane.

In any of these cases you can customise the marks for each axis to use multiple mark types and add different levels of detail. Views that have customised marks are called combination or combo charts.

**Note**: For details on how to edit axes, see [Edit Axes](https://help.tableau.com/current/public/desktop/en-gb/formatting_editaxes.htm).

## Add individual axes for measures

To add individual axes for each measure, drag measures to the Rows and Columns shelves.

- Adding a continuous field on the Rows shelf adds an additional axis to the rows of the table.
- Adding a continuous field on the Columns shelf adds an additional axis to the columns of the table.

The example below shows quarterly sales and profit. The Sales and Profit axes are individual rows in the table and have independent scales.

The Order Date field on the Columns shelf is a discrete date dimension. Because it is discrete, it creates headers rather than an axis. For details on how to edit axes, see [Edit Axes](https://help.tableau.com/current/public/desktop/en-gb/formatting_editaxes.htm).

![A viz with two fields on the Rows shelf.](/tableau/current/en-gb/public/desktop/en-gb/Img/multiple_measures1.png)

## Blend axes for multiple measures into a single axis

Measures can share a single axis so that all the marks are shown in a single pane.

To blend multiple measures, drag one measure or axis and drop it onto an existing axis.

![Dragging a field onto a viz.](/tableau/current/en-gb/public/desktop/en-gb/Img/addfield2.gif)

Instead of adding rows and columns to the view, when you blend measures there is a single row or column and all of the values for each measure is shown along one continuous axis. For example, the view below shows quarterly sales and profit on a shared axis.

![Two measures on the Measure Values card.](/tableau/current/en-gb/public/desktop/en-gb/Img/multiple_measures2.png)

**Note:** If you drag a measure on to the canvas and only see a single ruler indicator instead of the double ruler indicator shown below, Tableau creates dual axes instead of a blended axis. For more information about how to create dual axes, see [Compare two measures using dual axes](#Dual).

Blending measures uses the Measure Names and Measure Values fields, which are generated fields that contain all of the measure names in your data source and all of the measure values. The shared axis is created using the Measure Values field. The Measure Names field is added to Colour on the Marks card so that a line is drawn for each measure. Finally, the Measure Names field is filtered to only include the measures you want to blend.

**Note:** Blending axes is most appropriate when comparing measures that have a similar scale and units. If the scales of the two measures are drastically different, the trends may be distorted.

## Compare two measures using dual axes

You can compare multiple measures using dual axes, which are two independent axes that are layered on top of each other. Dual axes are useful for analysing two measures with different scales.

To add a measure as a dual axis, drag the field to the right side of the view and drop it when you see a black dashed line appear.

You can also right-click (control-click on Mac) the measure on the Columns or Rows shelf and select Dual Axis.

![Dragging a field onto a viz.](/tableau/current/en-gb/public/desktop/en-gb/Img/addfield7.gif)

The result is a dual axis view where the Profit axis corresponds to the blue line and the Sales axis corresponds to the orange line.

You can add up to four layered axes: two on the Columns shelf and two on the Rows shelf.

## Synchronise axes to use the same scale

To align the two axes in a dual axes chart to use the same scale, right-click (control-click on Mac) the secondary axis, and select Synchronise Axis. This aligns the scale of the secondary axis to the scale of the primary axis.

In this example, the Sales axis is the secondary axis and the Profit axis is the primary axis.

**Note:** To synchronise axes, the data types for both measures must be the same. If the data types for your measures are different, see the section below.  
  
You can synchronise dual axes for numeric data types that don't match. For example, you can synchronise an axis that uses an integer data type and an axis that uses decimal data type.

If you would like to change which axis is the primary, and which axis is the secondary, select the field on the Columns or Rows shelf that is the secondary, and drag it in front of the primary field on the shelf until you see an orange triangle appear.

In this example, you can select the SUM(Sales) field on the Rows shelf, and drag it in front of the SUM(Profit) field. The Sales axis is now the primary and the Profit axis is the secondary.

![A field being added to the Rows shelf.](/tableau/current/en-gb/public/desktop/en-gb/Img/addfield11.png)

## Synchronise axes with measures of different data types

The **Synchronise Axis** option ensures that you make a scaled and correct comparison in a dual axes chart. However, sometimes this option may not be available (greyed out). This is because the data type of one of the axes is different from the other.

**Note**: In a chart with dual axes, starting with version 2018.1, you can synchronise dual axes for numeric data types that don't match. For example, you can synchronise an axis that uses an integer data type and an axis that uses decimal data type.

To resolve this issue, you must change the data type of one of the axes. Follow the example below to change the data type for an axis.

1. Click the new Worksheet ![New worksheet icon.](/tableau/current/en-gb/public/desktop/en-gb/Img/newworksheet_syncaxis.png) icon to open a new worksheet.
2. Drag Order Date to Columns, then click the drop-down arrow on the field on the shelf and select Monthfrom the context menu.
3. Drag Sales to Rows, then drag Quantity to the right side of the view and drop it when you see a black dashed line appear to create a dual axis.
    
    If you right-click on the Quantity Axis, you can see that the **Synchronise Axis** option is greyed out
4. In the Data pane, click on the drop-down arrow on the Quantity field, and select Change Data Type > Number (decimal) in the context menu. This changes the data type for this field.

![A dropdown menu with options to change the data type of a measure, with number (decimal) selected.](/tableau/current/en-gb/public/desktop/en-gb/Img/changedatatype_syncaxis.png)

6. Replace the Quantity measure on the view.
7. Right-click the secondary axis, and then select **Synchronise Axis**.

## Customise the marks for a measure

1. Select the Marks card for the measure that you want to customise. There is a Marks card for each measure on the Rows and Columns shelves.
    
    ![The Marks card with two measures for two axes.](/tableau/current/en-gb/public/desktop/en-gb/Img/multiple_measures5.png)
2. Select a new mark type for the measure.
    
    ![Change a marks type on multiple marks cards.](/tableau/current/en-gb/public/desktop/en-gb/Img/multiple_measures5a.gif)
    
    Any changes to the mark type, shape, size, colour, detail and other mark properties will be applied to the selected measure.
    
    For example, in the view below the Sales Marks card is active. The Mark Type has been changed to Bar and when Product Type is placed on Colour on theSales Marks card, the encoding and level of detail is only applied to the Sales marks. The Budget Sales mark is not broken down by Product Type.
    
    ![A bar chart and line chart displaying sales and budget sales for various coffee and tea products.](/tableau/current/en-gb/public/desktop/en-gb/Img/multiple_measures7.png)

### Tips

- Select a field in the Marks card to modify only its properties.
- Select the All Marks card to modify properties for all measures at once.
- To change the order of a field's marks in the view, right-click its axis, and then select **Move marks to front**.

## Create a combo chart (assign different mark types to measures)

When working with multiple measures in a view, you can customise the mark type for each distinct measure. Because each measure can have customised marks, you can customise the level of detail, size, shape, and colour encoding for each measure, too.

![Two measures on the Rows shelf. One is Sum of Sales, and the other is Sum of Profit.](/tableau/current/en-gb/public/desktop/en-gb/Img/multiple_measures4.png)

For example, you could create a view that uses two measures in dual axes. One measure shows Profit with a line mark, and the other measure shows Sales with bar marks. You could also choose to display the measures as individual axes or blended axes.

To create a combo chart like this example

1. Connect to the Sample - Superstore data source.
2. Drag the Order Date measure to the Columns shelf, and then click Order Date change Year to Month.
    
    ![Select the Order Date pill and expand menu to change Year to Month.](/tableau/current/en-gb/public/desktop/en-gb/Img/combochart_1.gif)
3. Drag the Sales measure to the Rows shelf.
    
    ![Drag Sum of Sales and drop it on the Rows shelf.](/tableau/current/en-gb/public/desktop/en-gb/Img/combochart_2.gif)
4. Drag the Profit measure to the right side of the view and drop it when you see a black dashed line appear.
    
    ![Drag the Profit measure to the right side of the view and drop it when you see a black dashed line appear.](/tableau/current/en-gb/public/desktop/en-gb/Img/combochart_3.gif)
5. Click the Sales card. Change the Sales mark type to Bar.
    
    ![Change the Sales mark type to Bar.](/tableau/current/en-gb/public/desktop/en-gb/Img/combochart_4.gif)
    
    **Optional**: To adjust the colours used for the Sales and Profit marks:
    
    1. Click the **All** card, click Colour, and then click Edit Colours.
    2. Click the Profit data item, and then click a different colour in the palette. Click the Sales data item, and then click a different colour in the palette.
    3. Click Apply, and then click OK.