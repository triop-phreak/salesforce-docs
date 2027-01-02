---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9aff4f27dc2afb3ec9ce92f0e739c11dd2d2a02c9a977f44f8023415402a015a
title: Parts of the View
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/view_parts.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/view_parts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8aebe63adb739e9b54b5c833ec095fbb0c6f9deb99498d49c4e65c5f60d36277
description: Understand the basic parts of a Tableau view.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Parts of the View

This section describes the basic elements of views that you can create in Tableau. You can show or hide parts of the view as needed (described below). Every view has a table in some form, which may include rows, columns, headers, axes, panes, cells, and marks. Views can optionally include tooltips, titles, captions, field labels, and legends.

## The View area

Data views are displayed in a table on every worksheet. A table is a collection of rows and columns, and consists of the following components: Headers, Axes, Panes, Cells, and Marks. In addition to these, you can choose to show or hide Titles, Captions, Field Labels, and Legends.

![The components of a viz with labels that correspond to the following text descriptions.](/tableau/current/en-us/public/desktop/en-us/Img/view_parts3.png)

**A.** [Field Labels](#FieldLabels) - The label of a discrete field added to the row or column shelf that describes the members of that field. For example, Category is a discrete field that contains three members; Furniture, Office Supplies and Technology.

**B.** [Titles](#Titles) - The name that you give your worksheet, dashboard, or story. Titles display automatically for worksheets and stories and you can turn them on to display them in your dashboards.

**C.** [Marks](#Marks) - The data that represents the intersection of the fields (dimensions and measures) included in your view. Marks can be represented using lines, bars, shapes, maps and so on.

**D.** [Legends](#Legends) - A key that describes how the data is encoded in your view. For example if you use shapes or colors in your view, the legend describes what each shape or color represents.

**E.** [Axes](#Axes) - Created when you add a measure (fields that contain quantitative, numerical information) to the view. By default, Tableau generates a continuous axis for this data.

**F.** [Headers](#Headers) - The member name of a field.

**G.** [Captions](#Captions) - Text that describes the data in the view. Captions can be automatically generated and can be toggled on and off.

Also see information on [Cells](#Cells) and [Panes](#Panes).

## Headers

Headers are created when you place a dimension or discrete field on the Rows shelf or the Columns shelves. The headers show the member names of each field on the shelves. For example, in the view below the column headers show the members of the Order Date field and the row headers show the members of the Sub-Category field.

![View showing column headers that display the members of the Order Date field and row headers that display the members of the Sub-Category field.](/tableau/current/en-us/public/desktop/en-us/Img/headers1.png)

You can show and hide row and column headers at anytime.

**To hide headers:**

- Right-click (control-click on Mac) the headers in the view and select Show Header.
    
    ![A context menu with the Show Header option selected.](/tableau/current/en-us/public/desktop/en-us/Img/headers4.png)

**To show headers:**

- Select the field in the view whose headers you want to show and select Show Header on the field menu.
    
    ![A dropdown menu with the Show Header option selected.](/tableau/current/en-us/public/desktop/en-us/Img/headers5.png)

Hiding headers can be useful when you are working with multiple measures. For example, the view below shows both the sales and profit for each region along a single axis. You can see the view looks cluttered with the Measure Names headers showing. Because Measure Names is also indicated by the mark color, you can hide the excess headers to clean up the view.

![Show a header.](/tableau/current/en-us/public/desktop/en-us/Img/headers6.gif)

## Axes

Axes are created when you place a measure or continuous field on the Rows or Columns shelves. By default, the values of the measure field are displayed along a continuous axis.

![Stacked column chart displaying sales by region and segment.](/tableau/current/en-us/public/desktop/en-us/Img/axes1.png)

You can show and hide axes at any time.

**To hide axes:**

- Right-click (control-click on Mac) the axis in the view and select Show Header to clear the check mark next to this option.
    
    ![Stacked column chart displaying sales figures by region. A context menu shows option to Show Header selected.](/tableau/current/en-us/public/desktop/en-us/Img/axes2.png)

**To show axes:**

- Right-click (control-click on Mac) the measure in the view whose axis you want to show and select Show Header on the field menu.
    
    ![Stacked column chart displaying sales figures by region. A context menu shows option to Show Header selected, as well as Include in Tooltip and Measure.](/tableau/current/en-us/public/desktop/en-us/Img/axes3.png)

## Panes

A pane is defined by the intersection of fields on the rows and columns shelves.

In a table calculation, this is seen as one or more cells that belong to the same field, which are computed down or across according to the calculation, as in the example below:

![](/tableau/current/en-us/public/desktop/en-us/Img/table_calculations5.png)

For more information, see [Transform Values with Table Calculations](https://help.tableau.com/current/public/desktop/en-us/calculations_tablecalculations.htm).

## Cells

Cells are the basic components of any table you can create in Tableau, defined by the intersection of a row and a column. For example, in a text table, a cell is where the text is displayed, as shown in the view below:

![A table depicting Sales by Sub-Category and Quarter, with the cell for sales of accessories in Q1 highlighted.](/tableau/current/en-us/public/desktop/en-us/Img/cells1.png)

## Marks

When you drag fields to the view, the data are displayed using marks. Each mark represents the intersection of all of the dimensions in the view.

For example, in a view with Region and Year dimensions, there is a mark for every combination of those two dimensions (East 2011, East 2012, West 2011, West 2012, etc.). In this case, the mark type is set to Text, so the **Abc** represents the location where the value for the text mark will appear—once a measure such as **Sales** is added to the view.

![A table with columns for order date by year and rows for regions.](/tableau/current/en-us/public/desktop/en-us/Img/viewparts_marks1_9.2.png)

For details on creating and customizing marks, see [Marks card](https://help.tableau.com/current/public/desktop/en-us/buildmanual_shelves.htm#Marks), [Control the Appearance of Marks in the View](https://help.tableau.com/current/public/desktop/en-us/viewparts_marks_markproperties.htm), [Change the Type of Mark in the View](https://help.tableau.com/current/public/desktop/en-us/viewparts_marks_marktypes.htm), [Stack Marks](https://help.tableau.com/current/public/desktop/en-us/viewparts_marks_stacking.htm)

Marks can be displayed in many different ways including lines, shapes, bars, maps, and so on. You can show additional information about the data using mark properties such as color, size, shape, labels, etc. The type of mark you use and the mark properties are controlled by the Marks card. Drag fields to the Marks card to show more data. For example, the same view above is shown again below but this time with Profit on Color. With this additional information, it is clear that the West region had the highest profit in 2014.

![A table displaying profit by region for the years 2011 through 2014.](/tableau/current/en-us/public/desktop/en-us/Img/viewparts_marks2_9.2.png)

Control the marks in the view using the Marks card. Use the drop-down menu to specify the type of mark to show. Drag fields to the Marks card and use the drop-down controls to add more information to the view and control the color, shape, size, labels, and number of marks in the view.

## Tooltips

Tooltips are additional data details that display when you hover over one or more marks in the view. When you select one or more marks and hover, tooltips also include options to filter marks (exclude or keep only), display marks that have the same values, create groups, create sets, or display the underlying data. If you don't want users to be able to access tooltip commands, you can disable them.

![A tooltip showing additional information about the marks selected in the view.](/tableau/current/en-us/public/desktop/en-us/Img/environ_workspace_tooltips1.png)

For details on formatting tooltips and other tooltip settings, also see [Format Individual Parts of the View](https://help.tableau.com/current/public/desktop/en-us/formatting_specific_titlecaption.htm), [Add tooltips to marks](https://help.tableau.com/current/public/desktop/en-us/viewparts_marks_markproperties.htm#TooltipProp), and [Create Views in Tooltips (Viz in Tooltip)](https://help.tableau.com/current/public/desktop/en-us/viz_in_tooltip.htm). For details on analysis options in tooltips, see [Explore and Inspect Data in a View](https://help.tableau.com/current/public/desktop/en-us/data_explore_analyze_interact.htm)

### Tooltip command buttons for exploring data in a viz

The top of the tooltip lists commands for filtering data, creating a group, sorting the selection, and view the underlying data. For example, you can use the tooltip to quickly remove an outlier in a scatter plot. Each of the commands are described below.

To see tooltip commands, hover over a mark and then keep the cursor still. The

- Keep Only - creates a filter that removes all other data. See [Select to keep or exclude data points in your view](https://help.tableau.com/current/public/desktop/en-us/filtering.htm#SelectData) to learn more.
- Exclude - creates a filter that removes the selected data. See [Select to keep or exclude data points in your view](https://help.tableau.com/current/public/desktop/en-us/filtering.htm#SelectData) to learn more.
- Group Members - creates a group based on the selection. If the selection contains multiple dimensions, you can group on one dimension or all dimensions. See [Correct Data Errors or Combine Dimension Members by Grouping Your Data](https://help.tableau.com/current/public/desktop/en-us/sortgroup_groups.htm) to learn more.
- Create Set (Tableau Desktop only) - creates a new set containing the selected members. You can create a new set or add members to an existing set. See [Create Sets](https://help.tableau.com/current/public/desktop/en-us/sortgroup_sets_create.htm) to learn more.
- View Data - opens a window displaying the data. You can view the summarized data or the underlying data. See [View Underlying Data](https://help.tableau.com/current/public/desktop/en-us/inspectdata_viewdata.htm) to learn more.

These commands are visible by default. You can disable the commands in the Edit Tooltip dialog box by deselecting **Include command buttons**. Doing so will also hide the aggregation summary if multiple marks are selected.

### Disable tooltip commands

If you don't want users to be able to access tooltip commands, you can disable them.

1. Click Tooltip on the Marks card or select Worksheet \>Tooltip.
2. In the Edit Tooltip dialog box, clear the Include command buttons check box.

Tooltip settings apply to the active worksheet and can be different for each sheet in the workbook.

### Body text and markup in tooltips

The body of a tooltip contains details about a specific mark or a selection of multiple marks. For example, in a bar chart showing sales by region, the tooltip body may include the actual sales amount and the region name. The default tooltip is based on the fields used in the view. You can customize what is shown in the tooltip by dragging fields to Tooltip on the Marks card.

To customize a tooltip and its formatting, click Tooltip on the Marks card.

Alternatively, you can select Worksheet > Tooltip.

### Action links

If the sheet has any actions, the action links are listed below the body of the tooltip. An action adds context and interactivity to your data through filters, highlighting, and links to external resources. See [Actions](https://help.tableau.com/current/public/desktop/en-us/actions.htm) to learn more about adding actions to your workbook.

## Titles

You can show titles on any worksheet, dashboard, or story. For worksheets and stories, a title is displayed by default, but you can remove it. For dashboards, you can add a title. By default, the title is the name of the sheet, but you can edit the title to change the text and include dynamic values such as page number and sheet name. For more information about how to format titles, see [Format Individual Parts of the View](https://help.tableau.com/current/public/desktop/en-us/formatting_specific_titlecaption.htm).

### Show and hide titles in worksheets

Titles are shown by default for worksheets and are included as part of the worksheet, shown at the top of the view. You can move the title to the sides or the bottom of the view. However, when you move the title from the top of the view, it becomes a Title card and displays like any other card in the view.

**Note:** If you move a title from the top position and then hide it; when you show the title again, it appears back at the top of the worksheet in its default position.

![Example of seamless titles.](/tableau/current/en-us/public/desktop/en-us/Img/SeamlessTitles.png)

**To show or hide titles in a worksheet**

- From the toolbar menu, click Worksheet > Show Title.
- On the toolbar, click the drop-down arrow on the Show/Hide Cards button and select Title from the context menu.
    
    Toggle the check mark on or off to show or hide the title.

### Show and hide titles in dashboards

You can turn on titles for dashboards. The title appears as part of the dashboard.

To show or hide titles on a dashboard, from the toolbar menu, select Dashboard > Show Title.

![A bar chart presents 2013 sales figures by region, alongside a choropleth map of the United States, which depicts sales performance by state.](/tableau/current/en-us/public/desktop/en-us/Img/title2.png)

When you add worksheets to the dashboard, the title of the worksheet automatically shows, even if you turned off the title on the worksheet itself. To turn off the title for the worksheet on the dashboard, do the following steps:

1. In the dashboard, select the worksheet to highlight it.
2. In the top right corner of the highlighted worksheet, click the drop-down arrow and select Title in the context menu to clear the check mark.

### Show and hide titles in stories

Story titles are displayed by default. To toggle story titles on or off, in the top menu, select Story > Show Title to add or remove the check mark.

## Captions

All views can have a caption that is either automatically generated or manually created. The caption is displayed on the Caption card.

To show a caption in a worksheet, select it on the Show/Hide Cards toolbar menu ![The Show/Hide Cards icon.](/tableau/current/en-us/public/desktop/en-us/Img/worksheet_windows.png) or select Worksheet > Show Caption.

![A caption box reads "Sum of Sales for each Category. Colors shows details about Region. The view is filtered on Region, which keeps Central, East and South."](/tableau/current/en-us/public/desktop/en-us/Img/caption_1.png)

The caption is automatically generated by default.

To edit the caption, double-click the Caption area in the view. In the Edit Caption dialog box, you can use change the font, size, color, and alignment and style.

![The Edit Caption dialog shows a text field for caption editing.](/tableau/current/en-us/public/desktop/en-us/Img/caption_2.png)

Click the Insert menu to add automatic text such as page number, sheet name, and field and parameter values.

The caption can optionally be included when printing, printing to PDF, and publishing to Tableau Server. When you export the view as an image to another application like Microsoft PowerPoint, you can optionally include the caption.

## Field Labels

Placing discrete fields on the rows and column shelves creates headers in the view that display the members of the field. For example, if you place a field containing products on the rows shelf, each product name is shown as row headers.

In addition to showing these headers, you can show field labels, which are labels for the headers. In this example, the rows are labeled Category, to indicate that the discrete category names are members of the Category field.

![Category and Region/Order Date field labels highlighted in a viz.](/tableau/current/en-us/public/desktop/en-us/Img/field_label1.png)

Field labels apply only to discrete fields. When you add continuous fields to the view, Tableau creates an axis. The axis is labeled with a header.

By default, field labels are shown.

To hide or show field labels, select Analysis > Table Layout > Show Field Labels for Rows or Show Field Labels for Columns.

![Analysis menu expanded with Table Layout and Show Field Labels for Rows selected.](/tableau/current/en-us/public/desktop/en-us/Img/field_labels2.png)

You can format the fonts, alignment, shading, and separators for field labels.

## Legends

When you add fields to Color, Size, and Shape on the Marks card, a legend displays to indicate how the view is encoded with relation to your data.

**Color Legend**

![Color legend showing different colors for each of four separate regions.](/tableau/current/en-us/public/desktop/en-us/Img/legend4.png)

**Size Legend**

![Size legend showing different sized circles for sum of sales values, where the size of each circle increases in correlation with the sales values.](/tableau/current/en-us/public/desktop/en-us/Img/legend6.png)

**Shape Legend**

![Shape legend showing different shapes for three product categories.](/tableau/current/en-us/public/desktop/en-us/Img/legend5.png)

Not only do legends help you understand encodings, you can also use legends to sort, filter, and highlight specific sets of data. For more information, see [Legend Highlighting](https://help.tableau.com/current/public/desktop/en-us/actions_highlight_colorlegend.htm).

## Measure values and color legends

If you include the Measure Values and Measure names fields in your views, you can create either a single combined color legend or separate color legends for your measures. If you drag the Measure Values field to Color on the Marks card, by default Tableau creates a single color legend that applies one color palette to all marks in the view. If you want to differentiate certain measures in the view you can create separate color legends for the measures and assign a unique color palette to each legend.

For more information about Measure Values and Measure Names, see [Measure Values and Measure Names](https://help.tableau.com/current/public/desktop/en-us/datafields_understanddatawindow_meavalues.htm).

The following example shows how to create separate color legends. This example uses the Sample Superstore data set.

1. Connect to the Sample-Superstore data set.
2. From the Data pane:
    
    - Drag Order Date to the Columns shelf and Category and Sub-Category to the Rows shelf.
    - Drag Measure Names to the columns shelf and drop it to the right of Order Date.
    - Drag Measure Values to Color on the Marks card.
3. In the Measure Values card, drag measures off the card so that you keep SUM(Sales), and SUM(Profit) only.
4. Click Label on the Marks card and select Show mark labels to show the measure values in the view.
    
    When you drag Measure Values to Color on the Marks card, Tableau creates a single color legend and adds it to the view. Your view should look something like this.
    
    ![Viz where measure values was dragged to Color on the Marks card, resulting in a single color legend.](/tableau/current/en-us/public/desktop/en-us/Img/legends_permeasure_combined1.png)
5. To create separate legends for each measure on the view, click the drop-down arrow on the Measure Values field in the Marks card and select Use Separate Legends from the context menu.
    
    <table style="width: 100%;">
                            <colgroup><col style="width: 347px;">
                            <col>
                            </colgroup><tbody>
                                <tr>
                                    <td><b><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> version</b>
                                    </td>
                                    <td><b>Web version</b>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/legends_permeasure_separateoption.png" style="text-align: center;" alt="Tableau Desktop view of selecting the Use Separate Legends options from the Measure Values field on the Marks card.">
                                        </p>
                                    </td>
                                    <td>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/legends_permeasure_separateoption_web.png" alt="Web version view of selecting the Use Separate Legends options from the Measure Values field on the Marks card.">
                                        </p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
    
    Tableau creates an individual color legend for each measure in the view using the default color palette.
    
    ![Viz with separate color legends for each of the two measured values using the default color palette.](/tableau/current/en-us/public/desktop/en-us/Img/legends_permeasure_separate2.png)
    
    To assign a different color palette to the color legend, do one of the following:
    
    - In Tableau Desktop, click the drop-down arrow in the top right corner for each color legend and select Edit Colors. Then select a color from the Palette drop-down list.
    - In Tableau Server or Tableau Cloud, click the drop-down arrow in the top right corner for each color legend. Then select a color from the Palette drop-down list.
    
    Your view might look something like the following example:
    
    ![Viz with separate color legends for each of the two measured values using a custom color palette.](/tableau/current/en-us/public/desktop/en-us/Img/legends_permeasure_separate1.png)
6. To combine the separate legends back to a single legend, click the drop-down arrow on the Measure Values field on the Marks card and select Combine Legends from the context menu.
    
    <table style="width: 100%;">
                            <colgroup><col style="width: 347px;">
                            <col>
                            </colgroup><tbody>
                                <tr>
                                    <td><b><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> version</b>
                                    </td>
                                    <td><b>Web version</b>
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/legends_permeasure_combinedoption.png" style="text-align: center;" alt="Tableau Desktop view of selecting the Combine Legends option from the Measure Values field context menu.">
                                        </p>
                                    </td>
                                    <td>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/legends_permeasure_combinedoption_web.png" alt="Web version view of selecting the Combine Legends option from the Measure Values field context menu.">
                                        </p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>