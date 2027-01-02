---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e9cb529593aec27725c65e1a11515946c0be8f118e206f41188b0135ac721dde
title: Shelves and Cards Reference
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/buildmanual_shelves.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/buildmanual_shelves.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b4d918e4bc3daf31448c6d5a96db7a61d72d04e831627eae721beb167dec4da8
description: Reference of Tableau worksheet shelves and cards-Columns, Rows, Marks, Filters, Pages-and their roles.
---
[Skip to main content](#main-content)

# Shelves and Cards Reference

Every worksheet in Tableau contains shelves and cards, such as Columns, Rows, Marks, Filters, Pages, Legends and more.

By placing fields on shelves or cards, you:

- Build the structure of your visualisation.
- Increase the level of detail and control the number of marks in the view by including or excluding data.
- Add context to the visualisation by encoding marks with colour, size, shape, text and detail.

Experiment with placing fields on different shelves and cards to find the optimal way to look at your data.

## Options for starting a view

If you aren't sure where to place a field, you can get let Tableau help you determine the best way to display the data.

- You can drag fields from the Data pane and drop them onto the cards and shelves that are part of every Tableau worksheet.
- You can double-click one or more fields in the Data pane.
- You can select one or more fields in the Data pane and then choose a chart type from Show Me, which identifies the chart types that are appropriate for the fields you selected. For details, see [Use Show Me to Start a View](https://help.tableau.com/current/public/desktop/en-gb/buildauto_showme.htm).
- You can drop a field on the Drop field here grid, to start creating a view from a tabular perspective.
    
    ![A table with three locations labelled "drop field here".](/tableau/current/en-gb/public/desktop/en-gb/Img/dropFieldHere.png)

## Columns and Rows shelves

Drag fields from the Data pane to create the structure for your visualisations.

The Columns shelf creates the columns of a table, while the Rows shelf creates the rows of a table. You can place any number of fields on these shelves.

When you place a dimension on the Rows or Columns shelves, headers for the members of that dimension are created. When you place a measure on the Rows or Columns shelf, quantitative axes for that measure are created. As you add more fields to the view, additional headers and axes are included in the table and you get an increasingly detailed picture of your data.

In the view shown below, the members of the Segment dimension are displayed as column headers, while the Profit measure is displayed as a vertical axis.

![A graphic depicting a quantitative axis and column headers in a view.](/tableau/current/en-gb/public/desktop/en-gb/Img/wwd_shelf_cr1.png)

Tableau displays data using marks, where every mark corresponds to a row (or a group of rows) in your data source. The inner fields on the Rows and Columns shelves determine the default mark type. For example, if the inner fields are a measure and a dimension, the default mark type is a bar. You can manually select a different mark type using the Marks card drop-down menu. For more information, see [Change the Type of Mark in the View](https://help.tableau.com/current/public/desktop/en-gb/viewparts_marks_marktypes.htm).

Adding more fields to the Rows and Columns shelves adds more rows, columns and panes to the table.

![A graphic depicting a quantitative axis and column headers in a view.](/tableau/current/en-gb/public/desktop/en-gb/Img/wwd_shelf_cr2.png)

## Hide rows and columns

Generally you will add dimensions and measures to create the rows and columns of the table and you’ll either include all data or add filters to only show a subset. However, when you filter data it is also excluded from calculations and other computations performed on the summarised data in the table. Instead of filtering the data, you can hide the row or column so it doesn't display in the view but it is still included in calculations.

> [!TIP]
> 
> Hiding columns is especially useful when using table calculations that compare to a previous or next date value. In these cases, there will be a row or column that doesn’t show data because there is no data to be compared to. Hide the empty column to keep the table calculation intact. For more details on table calculations, see [Table Calculation Types](https://help.tableau.com/current/public/desktop/en-gb/calculations_tablecalculations_definebasic_runningtotal.htm).

For example, when calculating year-over-year growth, the first year wouldn't have a previous year to compare to, so the column is left blank. Filtering the first year would remove it from the view but it would also remove it from the calculation (the second year then doesn't have a previous year to compare to and is left blank). Instead of filtering, hiding the blank column keeps the calculation intact.

**To hide a row or column:**

Right-click (control-click on Mac) the row or column you want to hide, and then select **Hide**.

![Hide columns on a viz from the header.](/tableau/current/en-gb/public/desktop/en-gb/Img/hide_columns1.gif)

**To show hidden data:**

Open the field menu for a field that has hidden columns or rows and select **Show Hidden Data**.

![Hide columns on a viz from the columns shelf.](/tableau/current/en-gb/public/desktop/en-gb/Img/hide_columns2.gif)

## Marks card

The Marks card is a key element for visual analysis in Tableau. As you drag fields to different properties in the Marks card, you add context and detail to the marks in the view.

You use the Marks card to set the mark type (see [Change the Type of Mark in the View](https://help.tableau.com/current/public/desktop/en-gb/viewparts_marks_marktypes.htm)), and to encode your data with colour, size, shape, text and detail. To change the mark settings, see [Control the Appearance of Marks in the View](https://help.tableau.com/current/public/desktop/en-gb/viewparts_marks_markproperties.htm).

![Marks card with shelves for Segment, Region and Sum (Quantity).](/tableau/current/en-gb/public/desktop/en-gb/Img/build_manual_shelves_marks1.png)

In this example, three different fields have been dragged to different properties in the Marks card. Segment is on Colour, Region is on Shape and Quantity is on Size.

After you add a field to the Marks card, you can click the icon next to the field to change the property it is using. You can also click the property buttons in the Marks card to change those settings.

![Marks card with shelves for Segment, Region and Sum (Quantity). For the Sum (Quantity) measure, a context menu shows options for Colour, Label, Shape, Detail and Tooltip.](/tableau/current/en-gb/public/desktop/en-gb/Img/build_manual_shelves_marks2.png)

Many properties can have multiple fields. For example, you can add multiple fields to Label, Detail, Tooltip and Colour. Size and Shape can only have one field at a time. For more details, see [Control the Appearance of Marks in the View](https://help.tableau.com/current/public/desktop/en-gb/viewparts_marks_markproperties.htm).

**Note:** By default, dragging a new field to Colour replaces the existing fields. To add a new field to colour without replacing the existing field, hold the SHIFT key on your keyboard while dragging a new field to Colour on the Marks card.

## Filters shelf

The Filters shelf allows you to specify which data to include and exclude. For example, you might want to analyse the profit for each customer segment, but only for certain shipping containers and delivery times. By placing fields on the Filters shelf, you can create such a view.

**Note:** This section presents a brief overview of filtering. For more information on filtering, see [Filter Data from Your Views](https://help.tableau.com/current/public/desktop/en-gb/filtering.htm).

You can filter data using measures, dimensions or both at the same time. Additionally, you can filter data based on the fields that make up the columns and rows of the table. This is called an internal filter. You can also filter data using fields that don’t contribute headers or axes to the table. This is called an external filter. All filtered fields display on the Filters shelf.

To illustrate the basic concepts of filtering, consider the following view.

![The segment dimension is placed on the columns shelf and the profit measure is placed on the rows shelf.](/tableau/current/en-gb/public/desktop/en-gb/Img/wwd_shelf_cr1.png)

Suppose you are not interested in the Home Office data. You can remove this column from the view by filtering the Segment dimension. To do so, select Filter on the field menu or drag the Segment dimension to the Filters shelf. The Filter dialog box opens. By default all members are selected. Clear the check box for Home Office to exclude it from the view. All selected members will be included.

![A graphic depicting the filter dialog.](/tableau/current/en-gb/public/desktop/en-gb/Img/filter_shelf2.png)

As shown below, the view updates and the Home Office column is removed. The filter is indicated by the Segment field on the Filters shelf.

![A graphic depicting a filter applied to the Market Segment field.](/tableau/current/en-gb/public/desktop/en-gb/Img/filter_shelf3.png)

Suppose you want to only view profit for a category of the products. Even though the Category field is not used on the Rows and Columns shelves or on the Marks card, you can still add a filter. Drag the Category dimension to the Filters shelf. This is an example of an external filter because Category is not part of the view.

The Filter dialog box automatically opens. By default, none of the members are selected. Select the members you want to keep as part of the view. All cleared members are excluded. In this example, Office Supplies is selected.

The modified data view is shown below. The mark label shows that the sum of the profit for the Consumer segment has decreased to $56,330. This number is derived by summing all the rows in the data source that are associated with the Corporate market and are part of the Office Supplies category.

![A graphic depicting a bar chart using a filter on the Market Segment and Ship Container fields.](/tableau/current/en-gb/public/desktop/en-gb/Img/filter_shelf5.png)

The order of fields placed on the Filters shelf does not affect the data view because the filters are independent. In other words, the result of filtering by customer segment, and then by container is the same as filtering by container and then by customer segment. For more information about the filtering order of operations, see [Filter Data from Your Views](https://help.tableau.com/current/public/desktop/en-gb/filtering.htm).

## Pages shelf

The Pages shelf lets you break a view into a series of pages so you can better analyse how a specific field affects the rest of the data in a view. When you place a dimension on the Pages shelf you are adding a new row for each member in the dimension. When you place a measure on the Pages shelf, Tableau automatically converts the measure into a discrete measure.

The Pages shelf creates a set of pages, with a different view on each page. Each view is based on a member of the field you placed on the Pages shelf. You can easily flip through the views and compare them on a common axis, using the controls that get added to the view when you move a field to the Pages shelf. For example, the view below shows the Profit vs. Sales by Region for each day throughout the month. The image below shows days 1, 2, 3 and 4. You would have to scroll down to see other days in the month.

![A scatterplot that visualises the correlation between profit and sales across different regions.](/tableau/current/en-gb/public/desktop/en-gb/Img/pages_shelf1.png)

To make this view more user-friendly, move DAY(Order Date) to the Pages shelf and use the associated control to flip through the pages (one for each day). You can quickly discover hidden insights. In this example, it is interesting that the 19th is an especially big day in terms of sales and profit in the Western region.

![Move DAY(Order Date) to the Pages shelf and use the associated control to flip through the pages.](/tableau/current/en-gb/public/desktop/en-gb/Img/pages6.gif)

When you add a field to the Pages shelf, a page control is automatically added to the right of your view.

Use this control to navigate through the pages. There are three ways to navigate through the pages in a view:

- Jump to a specific page
- Manually advance through the pages
- Automatically advance through pages

### Jump to a specific page

Select the member or value you want to view from the drop-down list to display a specific page.

![Jump to a specific page.](/tableau/current/en-gb/public/desktop/en-gb/Img/pages_shelf7.gif)

### Manually advance through the pages

You can manually advance through the sequence of pages by doing any of the following:

- Use the forward and back buttons on either side of the drop-down list to navigate through the pages one at a time.
- Use the Page Slider to quickly scroll forward and backward in the sequence of pages.
- Use any of the following keyboard shortcuts to scroll forward and backward in the sequence of pages.
    
    <table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">F4</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Starts and stops forward playback</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">SHIFT + F4</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Starts and stops backward playback</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">CTRL + .</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Skip forward one page</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">CTRL + ,</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Skip backward one page</td></tr></tbody></table>
    
    On a Mac, these are the equivalent keyboard shortcuts.
    
    <table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">F4</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Starts and stops forward playback</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Shift-F4</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Starts and stops backward playback</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Command-full stop</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Skip forward one page</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Command-comma</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Skip backward one page</td></tr></tbody></table>

### Automatically advance through pages

Use the playback controls to watch a slide show of the pages in the view. You can play forward or backward, and stop the playback at any time. You can control the speed of playback with the speed controls in the bottom right corner of the control. The smallest bar indicates the slowest playback speed.

![A slider with buttons to navigate and view Order Data on a visualisation.](/tableau/current/en-gb/public/desktop/en-gb/Img/pages_shelf8.png)

### Show the Page history

Show page history using the Show History check box. With page history, marks from previous pages are shown on the current page.

_In Tableau Desktop only_: Open the drop-down control for history to specify what marks to show and when to show them.

![A form with options for displaying the history of data, including length, type and format.](/tableau/current/en-gb/public/desktop/en-gb/Img/pages7.png)

The history drop-down control has the following options:

- Marks to show history for – select whether you want to show history for just selected marks, highlighted marks, marks that you’ve manually selected to show history for, or all marks. To manually show history for marks, right-click (control-click on Mac) the mark in the view and select an option on the Page History menu.
- Length – select the number of pages to show in the history.
- Show – specify whether to show the historical marks, a line tracing through the previous values (trails), or both.
- Marks – format the historical marks including the colour and how much to fade them if the colour is set to automatic, the marks will either use the default mark colour or the colour encoding on the Colour shelf.
- Trails – format the lines that are drawn through the historical marks. This option is only available if Trails is selected in the Show options.

Page trails may not display if there are multiple marks per colour on a page. Make sure that the level of detail for the view is less than or equal to the level of detail on the Pages shelf and on the Colour target. Also, trails are only supported for discrete mark types such as squares, circles or shapes. They are not supported when the mark type is Automatic.

### Pages on dashboards (Tableau Desktop only)

When a dashboard contains multiple views that use the same field on the Pages shelf, you can control all of the views with a single page control by selecting the Synchronised option. This option is only available on the page control shown on a dashboard.

![Control all of the views with a single page control by selecting the Synchronised option.](/tableau/current/en-gb/public/desktop/en-gb/Img/pages9.gif)

## Additional Shelves, Legends, Cards and Controls

Some shelves, legends, cards or controls are only displayed as a result of things that you do as you work with views. For example, the Colour legend is only displayed when there is a field on Colour.

![A legend displays shipping modes with corresponding colours.](/tableau/current/en-gb/public/desktop/en-gb/Img/color1.png)

Tableau provides controls for moving or otherwise customising these elements of the view.

The following list describes each such shelf, legend, card or control.

- Measure Values Shelf – Measure Values is a special field that always appears in the Data pane and contains all the measures of your data collected into one field. Tableau automatically adds Measure Values to the view when multiple measures are sharing the same axis. When Measure Values is in the view, Tableau displays a Measure Values shelf that shows which measures are being included. You can add measures to or remove measures from this card. For more information, see [Measure Values and Measure Names](https://help.tableau.com/current/public/desktop/en-gb/datafields_understanddatawindow_meavalues.htm).
- Colour Legend – Shows how colours are allocated when there is a field on Colour. For more information, see [Assign colours to marks](https://help.tableau.com/current/public/desktop/en-gb/viewparts_marks_markproperties.htm#ColorProp).
- Shape Legend – Shows how shapes are allocated when there is a field on Shape. For more information, see [Change the shape of marks](https://help.tableau.com/current/public/desktop/en-gb/viewparts_marks_markproperties.htm#ShapeProp).
- Size Legend – Shows how sizes are allocated when there is a field on Size. For more information, see [Change the size of marks](https://help.tableau.com/current/public/desktop/en-gb/viewparts_marks_markproperties.htm#SizeProp).
- Map Legend – Shows the legend for the symbols and patterns on a map. The map legend is not available for all map providers.
- Parameter Controls – A separate parameter control is available for every parameter in the workbook. For more information, see [Create Parameters](https://help.tableau.com/current/public/desktop/en-gb/parameters_create.htm).
- Title – A title is displayed by default for every view. The default title is the sheet name. Double-click a title (Control-click on a Mac) to edit it. For more information, see [Format Individual Parts of the View](https://help.tableau.com/current/public/desktop/en-gb/formatting_specific_titlecaption.htm).
- Caption – Choose Show caption from the Worksheet menu to display a caption for the view.
- Summary Card – Choose Show summary from the Worksheet menu to display a summary card for the view. For more information, see [Summary Card](https://help.tableau.com/current/public/desktop/en-gb/inspectdata_summary.htm).
- Page Control – Provides options for navigating through pages when there is a field on the Pages shelf. For more information, see [Pages shelf](#Pages).