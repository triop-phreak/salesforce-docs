---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c7fe22b7d30e8466b3b64194396c436ead30d68832726732acca8d64114d1362
title: "Step 2: Drag and drop to take a first look"
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/guides/get-started-tutorial/get-started-tutorial-drag.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/en-us/get-started-tutorial-drag.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 826e2d51e187be6a46729bd18bbcc6f235a7f72d715e4bb3420678d88598b9f1
description: "Tutorial step 2: drag and drop fields to build visualizations and take a first look at your data."
---
[Skip to main content](#main-content)

# Step 2: Drag and drop to take a first look

## Create a view

You set out to identify key areas for improvement, but where to start? With four years' worth of data, you decide to drill into the overall sales data to see what you find. Start by creating a simple chart.

For related resources and videos, see [Navigating the Workspace in Tableau Desktop](https://www.tableau.com/learn/tutorials/on-demand/navigating-workspace-tableau-desktop?playlist=509089).

Learn more: Terms in this section

<table class="table--plain">
                            <colgroup><col style="width: 194px;">
                            <col style="width: 677px;">
                            </colgroup><tbody>
                                <tr class="Body-Body1">
                                    <td class="BodyE-Column1-Body1"><b>Term</b>
                                    </td>
                                    <td class="BodyD-Column1-Body1"><b>Description</b>
                                    </td>
                                </tr>
                                <tr class="Body-Body2">
                                    <td class="BodyE-Column1-Body2">Aggregation vs Granularity</td>
                                    <td class="BodyD-Column1-Body2">
                                        <p>Aggregation is how row-level quantitative data is rolled up to a higher category, such as <i>sum</i> of sales or <i>average</i> profit. Tableau does this automatically so you can break data down to the level of detail that you want to work with.</p>
                                        <p> Granularity means how detailed the data is—for example, dates can have a granularity of days, months, years, etc.</p>
                                    </td>
                                </tr>
                                <tr class="Body-Body1">
                                    <td class="BodyE-Column1-Body1">Dimension vs Measure</td>
                                    <td class="BodyD-Column1-Body1">
                                        <p>Dimensions are qualitative data, such as a name or date. By default, Tableau automatically classifies data that
contains qualitative or categorical information as a dimension, for example, any field with text or Boolean (true/false) values. These fields generally appear as column headers for rows of data, such as Customer Name or Order Date, and also define the level of granularity that shows in the view.</p>
                                        <p>Measures are quantitative numerical data. By default, Tableau treats any field containing this kind of data as a measure, for example, sales transactions or profit. Data that is classified as a measure can be aggregated based on a given dimension, for example, <i>total sales  by region</i>, where <i>sales</i> is the measure, <i>total</i> (or sum)&nbsp;is the aggregation, and <i>region</i> is the dimension.</p>
                                    </td>
                                </tr>
                                <tr class="Body-Body2">
                                    <td class="BodyB-Column1-Body2">Continuous vs. Discrete</td>
                                    <td class="BodyA-Column1-Body2">
                                        <p>Continuous fields  can contain an infinite number of values. This can be a range of values such as sales within a specific date range or quantities. Continuous fields are colored green in Tableau.</p>
                                        <p>Discrete fields contain a finite number of values such as country, state, or customer name. Discrete fields are colored blue in Tableau.</p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>

**More on Dimensions and Measures** in the [Learning Library](https://help.tableau.com/current/guides/get-started-tutorial/en-us/get-started-tutorial-next.htm).

Learn more: Tableau workspace controls and elements

In this section, you'll drag fields to the Columns and Rows shelves, and you'll also work with the Marks card. The image below identifies some of the workspace controls and elements that you'll use.

![An overview of workspace elements](/tableau/current/en-us/guides/get-started-tutorial/en-us/Img/gs_Drag28.png)

<table class="table--plain">
                            <colgroup><col style="width: 306px;">
                            <col>
                            </colgroup><tbody>
                                <tr class="Body-Body1">
                                    <td class="BodyE-Column1-Body1"><b>Element</b>
                                    </td>
                                    <td class="BodyD-Column1-Body1"><b>Description</b>
                                    </td>
                                </tr>
                                <tr class="Body-Body2">
                                    <td class="BodyE-Column1-Body2">
                                        <p style="font-weight: normal;"><b>A</b> Undo</p>
                                    </td>
                                    <td class="BodyD-Column1-Body2">
                                        <p>With Tableau, feel free to experiment with your data. You can always get back to where you started with the <span class="uicontrol">Undo</span> button. Use this button to reverse the last action you performed in your workbook. </p>
                                        <p>You can undo an unlimited number of times, back to the last time you opened the workbook, even after you  saved your work.<br></p>
                                    </td>
                                </tr>
                                <tr class="Body-Body1">
                                    <td class="BodyE-Column1-Body1">
                                        <p><b>B</b> Data pane</p>
                                    </td>
                                    <td class="BodyD-Column1-Body1">
                                        <p>Displays the name of the data source that is included in the view and the available fields. Fields can be grouped based on their source table or by folder.</p>
                                        <p><b>More on  the Data Pane</b> in the <a href="https://help.tableau.com/current/guides/get-started-tutorial/en-us/get-started-tutorial-next.htm">Learning Library</a>.</p>
                                    </td>
                                </tr>
                                <tr class="Body-Body2">
                                    <td class="BodyE-Column1-Body2">
                                        <p>
                                            <b>C</b> and <b>D</b> Cards and Shelves</p>
                                    </td>
                                    <td class="BodyD-Column1-Body2">
                                        <p>Cards are containers for the different controls that are available in&nbsp;Tableau. Shelves are a type of card control. When you drag fields from the <b>Data</b> pane to the Columns or Rows shelves, the data is added as a column or a row on the axes in your view.</p>
                                        <p>When you drag fields from the <b>Data</b> pane to the Marks card, you can control visual properties like type, color, size, shape, and more. Only the marks in your view are impacted by this action; axes do not change.</p>
                                        <p><b>More on  Cards and Shelves</b> in the <a href="https://help.tableau.com/current/guides/get-started-tutorial/en-us/get-started-tutorial-next.htm">Learning Library</a>.</p>
                                    </td>
                                </tr>
                                <tr class="Body-Body1">
                                    <td class="BodyB-Column1-Body1">
                                        <p><b>E</b> Show/Hide Cards</p>
                                    </td>
                                    <td class="BodyA-Column1-Body1">
                                        <p>Did you accidentally hide a card that you now need? No problem! Just about everything on the Tableau workspace can be turned on or off to provide the maximum amount of room for you to create your visualizations.</p>
                                        <p>To show or hide  cards like <span class="uicontrol">Pages</span>, <span class="uicontrol">Filters</span> or <span class="uicontrol">Legends</span>, click the drop-down arrow on the <span class="uicontrol">Show/Hide Cards</span><img src="https://help.tableau.com/current/guides/get-started-tutorial/en-us/Img/gs_Drag30.png" alt="Show/Hide Cards icon"> button on the toolbar and clear or enable the check mark for the card.</p>
                                        <p>You can even collapse the <b>Data and Analytics</b> pane to the lower left corner of the workspace by clicking the <span class="uicontrol">Minimize</span><img src="https://help.tableau.com/current/guides/get-started-tutorial/en-us/Img/gs_Drag29.png" alt="Minimize Data and Analytics pane"> button at the top-right corner of the pane. Click the button again to restore the pane like it was.</p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>

> [!TIP]
> 
>  The dates in the Superstore sample data is regularly adjusted to keep it looking fresh. The underlying data is the same. If your years don't match the images and text in this tutorial, you can mentally adjust the years, such as "2025 in the tutorial is 2026 for me". Most importantly, the visuals should still match if you ignore the labels.

1. From the **Data** pane, drag **Order Date** to the **Columns** shelf.
    
    **Note:** When you drag Order Date to the **Columns** shelf, Tableau creates a column for each year in your data set. Under each column is an Abc indicator. This indicates that you can drag text or numerical data here, like what you might see in an Excel spreadsheet. If you were to drag Sales to this area, Tableau creates a crosstab (like a spreadsheet) and displays the sales totals for each year.
2. From the **Data** pane, drag **Sales** to the **Rows** shelf.
    
    Tableau generates the following chart with sales rolled up as a sum (aggregated). You can see total aggregated sales for each year by order date.

![Line chart that uses Order Date for the Columns Shelf and Sum(Sales) for the Rows shelf](/tableau/current/en-us/guides/get-started-tutorial/en-us/Img/gs_Drag1.png)

_When you first create a view that includes time (in this case Order Date), Tableau automatically generates a line chart._

This line chart shows that sales look pretty good and seem to be increasing over time. This is good information, but it doesn't really tell you much about which products have the strongest sales and if there are some products that might be performing better than others. Since you just got started, you decide to explore further and see what else you can find out.

Learn more: Explore your options

To quickly change the chart type, select the drop-down menu on the **Marks** card.

For example, for an area chart, you can select **Area**.

![Chart types listed in the Marks menu](/tableau/current/en-us/guides/get-started-tutorial/en-us/Img/gs_Drag2.png)

Tableau supports many different chart types, referred to as mark types. For more information, see **More on Mark Types** in the [Learning Library](https://help.tableau.com/current/guides/get-started-tutorial/en-us/get-started-tutorial-next.htm).

**Note:** Before you continue the tutorial, make sure your chart type is set back to **Automatic**.

Check your work! Watch "Create a view" in action

_Click the image to replay it._  

**Note**: Details in this gif may not match exactly what's on your screen.

## Refine your view

To gain more insight into which products drive overall sales, try adding more data. Start by adding the product categories to look at sales totals in a different way.

1. From the **Data** pane, drag **Category** to the **Columns** shelf and place it to the right of YEAR(Order Date). You might need to expand the Product hierarchy to see the Category field.

Your view updates to a bar chart. By adding a second discrete dimension to the view you can categorize your data into discrete chunks instead of looking at your data continuously over time. This creates a bar chart and shows you overall sales for each product category by year.

![A bar chart that has Year(Order Date) and Category on the Columns shelf and Sum(Sales) on the Rows shelf](/tableau/current/en-us/guides/get-started-tutorial/en-us/Img/gs_Drag4.png)

Learn more: Change your perspective

To display the bar chart horizontally instead of vertically, click **Swap Rows and Columns** on the toolbar.

**Note:** Undo this action before continuing the Get Started tutorial.

![A bar chart that highlights the Swap Rows and Columns icon](/tableau/current/en-us/guides/get-started-tutorial/en-us/Img/gs_Drag7.png)

Learn more: Show me the numbers

You can view or add data point information to your view. In this example, this information shows exact sales totals by category.

To view information about each data point (that is, mark) in your view, hover over one of the bars to reveal a tooltip. The tooltip displays total sales for that category. Here is the tooltip for the Office Supplies category for 2025:

![A tooltip that shows Sales for Office Supplies in 2021](/tableau/current/en-us/guides/get-started-tutorial/en-us/Img/gs_Drag5.png)

To add data point information as labels to your view, click **Show Mark Labels** on the toolbar. Below, we show the total sales for each category and year.

**Note:** Undo this action before continuing the Get Started tutorial.

![A bar chart that highlights the Show Mark Labels icon](/tableau/current/en-us/guides/get-started-tutorial/en-us/Img/gs_Drag6.png)

Your view is doing a great job showing sales by category—furniture, office supplies, and technology. An interesting insight is revealed!

From this view, you can see that sales for furniture is growing faster than sales for office supplies, even though Office Supplies had a really good year in 2025 (or whatever your latest year is). Perhaps you can recommend that your company focus sales efforts on furniture instead of office supplies? Your company sells a lot of different products in those categories, so you'll need more information before you can make a recommendation.

To help answer that question, you decide to look at products by sub-category to see which items are the big sellers. For example, for the Furniture category, you want to see details about bookcases, chairs, furnishings, and tables. Looking at this data might help you gain insights into sales and later on, overall profitability, so add sub-categories to your bar chart.

1. Double-click or drag **Sub-Category** to the **Columns** shelf.

**Note:** You can drag and drop or double-click a field to add it to your view, but be careful. Tableau makes assumptions about where to add that data, and it might not be placed where you expect. You can always click Undo to remove the field, or drag it off the area where Tableau placed it to start over.

Sub-Category is another discrete field. It creates another header at the bottom of the view, and shows a bar for each sub-category (68 marks) broken down by category and year.

![A bar chart that shows Order Date, Category, and Sub-Category on the Columns shelf and Sum(Sales) on the Rows shelf](/tableau/current/en-us/guides/get-started-tutorial/en-us/Img/gs_Drag9.png)

Now you are getting somewhere, but this is a lot of data to visually sort through. In the next section, you will learn how you can add color, filters, and more to focus on specific results.

Learn more: Use a different view to compare product sales

If you want to see how your products contribute to overall sales by category, Tableau gives you another option.

If you drag the **Sub-Category** to **Color** on the Marks card, you create a stacked bar chart with additional marks for each sub-category identified by a unique color. Tableau automatically displays a legend card to the right for the Sub-Category values.

**Note:** Undo this action before continuing the Get Started tutorial.

![A bar chart that shows Order Date and Category on the Columns shelf, Sum(Sales) on the Rows shelf, and Sub-Category on Color on the Marks card](/tableau/current/en-us/guides/get-started-tutorial/en-us/Img/gs_Drag8.png)

This quickly shows you the amount of sales that each product contributes to the overall total for each category and year, and it immediately shows the large and small contributors at a glance.

Sub-categories are displayed as stacked bars in the order that they are listed in the legend, not according to where they fall on the Sales axis.

For example, the above view shows Bookcases at the top of each Furniture bar because Bookcases are listed above Chairs, Furnishings, and Tables in the legend. The sub-categories are displayed in the legend so that you can move them around and examine your data in a way that makes sense to you.

Depending on the kind of analysis you want to do, the stacked bar chart might or might not be the chart for you.

Check your work! Watch "Refine your view" in action

_Click the image to replay it_  

**Note**: Details in this gif may not match exactly what's on your screen.

## Step summary

This step was all about getting to know your data and starting to ask questions about your data to gain insights. You learned how to:

- Create a chart in a view that works for you.
- Add fields to get the right level of detail in your view.

Now you're ready to begin focusing on your results to identify more specific areas of concern. In the next section, you will learn how to use filters and colors to help you explore your data visually.

Continue to [Step 3: Focus your results](https://help.tableau.com/current/guides/get-started-tutorial/en-us/get-started-tutorial-focus.htm).