---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1eea0ae5337ea600165a3d57f1256fd8235e73b715c43aeaefd60650199fdb47
title: Reference Lines, Bands, Distributions, and Boxes
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/reference_lines.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/reference_lines.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b3ded4174f16b81d501ac2f347c6ea76ddc9c3a1cef1be0e6574687d1fdb70f9
description: Add reference lines, bands, distributions, and box plots to a continuous axis.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Skip to main content](#main-content)

# Reference Lines, Bands, Distributions, and Boxes

You can add a reference line, band, distribution, or box plot to identify a specific value, region, or range on a continuous axis. For example, if you’re analyzing the monthly sales for several products, include a reference line for average sales for comparison.

Tableau supports as many reference lines, bands, distributions, and box plots to a view as you require.

## Types of Reference Lines, Bands, Distributions, and Boxes

You can add reference lines, bands, distributions, or (in Tableau Desktop but not on the web) box plots to any continuous axis in the view.

- **Reference Lines** — add a reference line at a constant or computed value on the axis. Computed values can be based on a specified field. You can also include confidence intervals with a reference line.
    
    ![A bar chart that displays sales for three different segments with a reference line.](/tableau/current/en-us/public/desktop/en-us/Img/reflines1.png)
- **Reference Bands** — Reference bands shade an area behind the marks in the view between two constant or computed values on the axis.
    
    ![A bar chart that displays sales for three different segments with a reference line.](/tableau/current/en-us/public/desktop/en-us/Img/reflines2.png)
- **Reference Distributions** — Reference distributions add a gradient of shading to indicate the distribution of values along the axis. Distribution can be defined by percentages, percentiles, quantiles (as in this image), or standard deviation.
    
    ![A bar chart that displays sales for three different segments with a reference line.](/tableau/current/en-us/public/desktop/en-us/Img/reflines3.png)
    
    Reference distributions can also be used to create bullet charts. See [Add a Bullet Graph](#Add_Bullet_Graphs) later in this article for specifics.
- Box Plots — Box plots (also known as box and whisker charts) are a standardized graphic for describing the distribution of values along an axis. Box plots show quartiles (also known as hinges) and whiskers. Tableau provides different box plot styles, with configuration options for the location of the whiskers and other details.
    
    ![A box plot comparing two sets of data.](/tableau/current/en-us/public/desktop/en-us/Img/refline_boxplot_modern.png)

## Add a Reference Line

You can add a reference line to any continuous axis in the view.

**To add a reference line:**

1. Drag Reference Line from the Analytics pane into the view. Tableau shows the possible destinations. The range of choices varies depending on the type of item and the current view.
    
    In a simple case, the drop target area offers three options:
    
    ![Drag and drop a reference band.](/tableau/current/en-us/public/desktop/en-us/Img/reference_bands_simple_drop_web.png)
    
    This view is from a web editing session. In Tableau Desktop, the process is the same but the user interface looks a bit different. The terms Table, Pane, and Cell define the scope for the item:
    
    ![Three bar charts comparing sales for three regions in 2009 and 2010, showing the average sales for the entire table, per pane, and per cell.](/tableau/current/en-us/public/desktop/en-us/Img/reflines_scope1.png)
    
    For a more complicated view—for example, a view with dual axes—Tableau shows you an expanded drop target area:
    
    ![Add a reference band option with Table, Pane, and Cell type.](/tableau/current/en-us/public/desktop/en-us/Img/reference_lines_notsimple_drop_web.png)
    
    If you drop the item in one of the three larger boxes in the header, a separate reference line is added for each continuous field in the view:
    
    ![A line chart of profit and sales over time.](/tableau/current/en-us/public/desktop/en-us/Img/reference_lines_we2.png)
    
    If you drop the item in a lower box aligned with a specific continuous field, the line is added to that axis, with the specified scope.
    
    When you drop the line in the target area, Tableau shows a dialog box:
    
    <table style="width: 100%;">
                            <colgroup><col>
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
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/addline2.png" style="text-align: center;" alt="A dialog box with options to edit reference lines, bands, or boxes.">
                                        </p>
                                    </td>
                                    <td>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/reference_lines_web3.png" alt="Edit Line dialog bot for a line, band, or distribution line.">
                                        </p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
2. The Line option is selected at the top of the dialog box.
3. Select a continuous field from the Value field to use as the basis for your reference line. You can also select a parameter.
    
    You can’t select a continuous field that isn't currently in the view as the basis for your reference line. If you want to use such a continuous field, do the following:
    
    1. Drag the continuous field from the Data pane to the Details target on the Marks card.
    2. Change the continuous field's aggregation if necessary.
        
        This won’t change the view, but it will allow you to use that continuous field as the basis for your reference band.
    3. Click on the reference line in the view and select Edit to reopen the Edit Line dialog box.
4. Select an aggregation. The aggregations that appear depend on the continuous field you select:
    
    - **Total** — places a line at the aggregate of all the values in either the cell, pane, or the entire view. This option is particularly useful when computing a weighted average rather than an average of averages. It’s also useful when working with a calculation with a custom aggregation. The total is computed using the underlying data and behaves the same as selecting one of the totals option the Analysis menu.
    - **Sum** — places a line at the SUM of all the values in either the cell, pane, or entire view.
    - **Constant** — places a line at the specified value on the axis.
    - **Minimum** — places a line at the minimum value.
    - **Maximum** — places a line at the maximum value.
    - **Average** — places a line at the average value along the axis.
    - **Median** — places a line at the median value.
5. Select how you want to label the line:
    
    - **None** — select this option to not show a label for the reference line.
    - **Value** — select this option to show a label corresponding to the line's value on the axis.
    - **Computation** — select this option to show the name of the field the reference line is based on and any computation that is performed.
    - **Custom** — select this option to build a custom label in the text box. You can use the menu to the right of the text box to insert values such as the computation or the value. You can also type text directly into the box, so you could create a value such as `<Field Name> = <Value>`.
6. Select how you want the tooltip to appear.
    - **None** — select this option to not show a tooltip for the reference line.
    - **Automatic** — select this option to show the default tooltip for the reference line.
    - **Custom** — select this option to build a custom label in the tooltip. You can use the menu to the right of the text box to insert values such as the computation or the value. You can also type text directly into the box, so you could create a value such as `<Field Name> = <Value>`.
7. Specify whether to show the line with a confidence interval, just the line, or just the confidence interval.
    
    Confidence interval distribution bands shade the region where the population average will fall _n_% of the time. _n_ is the value you select in the drop-down on the right. You can choose one of the listed numeric values or select a parameter:
    
    ![A dropdown menu with various options for average, including 95.](/tableau/current/en-us/public/desktop/en-us/Img/reference_lines_web4.png)
    
    The higher the value you select, the wider the bands will be.
8. In Tableau Desktop, you can also specify formatting options for the line.
    
    ![A dialog box with options for formatting a line, including line type, color, and weight.](/tableau/current/en-us/public/desktop/en-us/Img/addline5.png)
9. Optionally, add a fill color above and below the line.
    
    ![The format lines dialog box showing options to fill above and below the lines with a color palette of 18 shades, from deep black to pale blue.](/tableau/current/en-us/public/desktop/en-us/Img/addline6.png)
    
    When you’re showing a line and a confidence interval, the shading will be darker within the confidence interval, and lighter beyond it:
    
    ![Box plot illustrating the median internet usage by region and lines added in at confidence levels.](/tableau/current/en-us/public/desktop/en-us/Img/addline8.png)
    
    When you’re showing a confidence interval without a line, the fill colors are disregarded. Your settings are applied if you decide later to show a line.
10. Specify whether to Show recalculated line for highlighted or selected data points. For more information, see [Compare marks data with recalculated lines](https://help.tableau.com/current/public/desktop/en-us/data_explore_analyze_interact.htm#RecalcLines).

## Add Reference Bands

Reference bands are shaded areas behind the marks in the view between two constant or computed values on the axis. You can add reference bands to any continuous axis in the view.

**To add a reference band:**

1. Drag Reference Band from the Analytics pane into the view. Tableau shows the possible destinations. The range of choices varies depending on the type of item and the current view.
    
    In a simple case, the drop target area would offer just three options:
    
    ![Drag and drop a reference band.](/tableau/current/en-us/public/desktop/en-us/Img/reference_bands_simple_drop_web.png)
    
    The terms Table, Pane, and Cell define the scope for the item:
    
    ![Three bar charts comparing sales for three regions in 2009 and 2010, showing the average sales for the entire table, per pane, and per cell.](/tableau/current/en-us/public/desktop/en-us/Img/reflines_scope1.png)
    
    For a more complicated view—for example, a view with dual axes—Tableau shows you an expanded drop target area that looks like this:
    
    ![Add a reference band option with Table, Pane, and Cell type.](/tableau/current/en-us/public/desktop/en-us/Img/reference_bands_notsimple_drop_web.png)
    
    If you drop the item in one of the three larger boxes in the header, a separate set of bands is added for each continuous field in the view:
    
    ![Sales Forecast for Consumer, Corporate, and Home Office by Month.](/tableau/current/en-us/public/desktop/en-us/Img/reference_bands_web2.png)
    
    But if you drop the item in any of the lower boxes aligned with a specific field, the band is added its axis, with the specified scope.
    
    When you drop the band in the target area, Tableau shows a dialog box:
    
    <table style="width: 100%;">
                            <colgroup><col>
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
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/addband2.png" style="text-align: center;" alt="A dialog box for editing reference lines, bands, or boxes in a chart.">
                                        </p>
                                    </td>
                                    <td>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/reference_bands_web3.png" alt="A form for editing a band, with options for minimum and maximum values, and the ability to recalculate the band for selected data.">
                                        </p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
2. The Band area is already selected at the top of the dialog box.
3. Select two continuous fields to use as the basis for your reference band one in each Value field. You can also select a parameter from the drop-down lists. Don’t select the same continuous field and aggregation in both areas.
    
    You can’t select a continuous field that isn't currently in the view as the basis for your reference band. If you want to use such a continuous field, do the following:
    
    1. Drag the continuous field from the Data pane to the Details target on the Marks card.
    2. Change the continuous field's aggregation if necessary.
        
        This won’t change the view, but it will allow you to use that continuous field as the basis for your reference band.
    3. Click on the reference band in the view and select Edit to re-open the Edit Band dialog box, and select the continuous field in in the Value (From) area and one in the Value (To) area.
4. Select a computation for each value. The aggregations that appear depend on the continuous field you select:
    
    - **Total** — extends the band to a value that is at the aggregate of all the values in either the cell, pane, or the entire view. This option is particularly useful when computing a weighted average rather than an average of averages. It’s also useful when working with a calculation with a custom aggregation. The total is computed using the underlying data and behaves the same as selecting one of the totals option the Analysis menu.
    - **Sum** — extends the band to a value that is at the SUM of all the values in either the cell, pane, or entire view.
    - **Constant** — extends the band to a value that is at the specified value on the axis.
    - **Minimum** — extends the band to a value that is at the minimum value.
    - **Maximum** — extends the band to a value that is at the maximum value.
    - **Average** — extends the band to a value that is at the average value along the axis.
    - **Median** — extends the band to a value that is at the median value.
5. Select how you want to label the bands:
    
    - **None** — select this option to not show a label for the reference band.
    - **Value** — select this option to show a label corresponding to the band's value on the axis.
    - **Computation** — select this option to show the name of the continuous field that is the basis for your reference band and any computation that is performed.
    - **Custom** — select this option to build a custom label in the text box. You can use the menu to the right of the text box to insert values such as the computation or the value. You can also type text directly into the box, so you could create a value such as `<Field Name> = <Value>`.
6. Select how you want the tooltip to appear.
    
    - **None** — select this option to not show a tooltip for the reference band.
    - **Automatic** — select this option to show the default tooltip for the reference band.
    - **Custom** — select this option to build a custom label in the tooltip. You can use the menu to the right of the text box to insert values such as the computation or the value. You can also type text directly into the box, so you could create a value such as `<Field Name> = <Value>`.

1. In Tableau Desktop, you can also specify formatting options for the bands. You can mark the two values with a line or select a shading color for the band.
    
    ![A dialog box to edit bands with line and background color options.](/tableau/current/en-us/public/desktop/en-us/Img/addband8.png)
2. Specify whether to Show recalculated line for highlighted or selected data points. For more information, see [Compare marks data with recalculated lines](https://help.tableau.com/current/public/desktop/en-us/data_explore_analyze_interact.htm#RecalcLines).

## Add Reference Distributions

When you add a reference distribution, you specify one, two, or more values. With one value, the result is a line; with two or more values the result is a set of one, two, or more bands.

**To add a reference distribution:**

1. Drag Distribution Band from the Analytics pane into the view. Tableau shows the possible destinations. The range of choices varies depending on the type of item and the current view.
2. Select a scope for the distribution. The terms Table, Pane, and Cell define the scope for the item:
    
    ![Three bar charts comparing sales for three regions in 2009 and 2010, showing the average sales for the entire table, per pane, and per cell.](/tableau/current/en-us/public/desktop/en-us/Img/reflines_scope1.png)
3. Select the computation that will be used to create the distribution:
    
    - **Percentages** — shades the interval between the specified percentage values. Use a comma to separate two or more percentage values (for example, `60, 80`), and then specify which measure and aggregation to use for the percentages.
        
        ![A dialog box showing computation percentages of 60%, 80%](/tableau/current/en-us/public/desktop/en-us/Img/distribution6.png)
    - **Percentiles** — shades intervals at the specified percentiles. Select _Enter a value_ from the Value drop-down list, and then enter two or more numerical values, delimited by commas (for example, `60,80` or `25, 50, 75`).
    - **Quantiles** — breaks the view into the specified number of tiles using shading and lines. When you select this computation, you must also specify the number of tiles (from 3 to 10, inclusive). For example, if you select 3, Tableau calculates the boundaries between the first, second, and third terciles by calling the general quantile function and asking for the 33.33 and the 66.66 quantiles. It then shades the three terciles differently.
        
        Tableau uses estimation type 7 in the R standard to compute quantiles and percentiles.
    - **Standard Deviation** — places lines and shading to indicated the specified number of standard deviations above and below the mean. When you select this option you must specify the factor, which is the number of standard deviations and whether the computation is on a sample or the population.
4. Specify how you want to label the distribution bands:
    
    - **None** — select this option to not show a label for the distribution bands.
    - **Value** — select this option to show a label corresponding to each distribution band's value on the axis.
    - **Computation** — select this option to show the name of the continuous field that is the basis for your distribution bands and any computation that is performed.
    - **Custom** — select this option to build a custom label in the text box. You can use the menu to the right of the text box to insert values such as the computation or the value. You can also type text directly into the box, so you could create a value such as `<Field Name> = <Value>`.
5. Specify whether to Show recalculated band for highlighted or selected data points. For more information, see [Compare marks data with recalculated lines](https://help.tableau.com/current/public/desktop/en-us/data_explore_analyze_interact.htm#RecalcLines) in the Tableau Desktop online help.

## Add a Bullet Graph

Reference distributions can also be used to create bullet graphs. A bullet graph is a variation of a bar graph developed to replace dashboard gauges and meters. The bullet graph is generally used to compare a primary measure to one or more other measures in the context of qualitative ranges of performance such as poor, satisfactory, and good. You can create a bullet graph by adding a distribution to indicate the qualitative ranges of performance, and a line to indicate the target. The following procedure uses Show Me to make this process easier.

1. Select one or more dimensions, and two measures in the Data pane. The bullet graph will compare measure values. For example, budget vs. actual; actual vs. target; and so on Select multiple fields in the Data pane by holding down the Ctrl key as you click fields. If you’re using the Superstore sample workbook, you can select the fields show below:
    
    ![A list of dimensions and measures from the Superstore data set, with Product category and sub-category selected, as well as profit and sales measures.](/tableau/current/en-us/public/desktop/en-us/Img/bulletgraph1web.png)
2. Click the **Show Me** button in the toolbar.
    
    ![Data pane with Order Date dimension and Profit measure highlighted.](/tableau/current/en-us/public/desktop/en-us/Img/example6b_10.0.png)
3. Select **Bullet Graph** in the Show Me pane.
    
    ![Show Me pane with several viz type options available. Bullet graphs is selected and text reads "For bullet graphs try 0 or more dimensions, or 2 measures."](/tableau/current/en-us/public/desktop/en-us/Img/bulletgraph3_10.0.png)

Tableau adds a reference distribution that is defined at 60% and 80% of the Average of the measure on Detail. It also adds a reference line that marks the Average of that same measure. The other measure is placed on the Rows shelf.

![A bullet graph viz displaying profit by category and sub-category.](/tableau/current/en-us/public/desktop/en-us/Img/bulletgraph4.png)

You can edit either of these to change its definition. For example, you may want to add 100% to the set of distribution band values, or draw a line at a constant value. Click on the outer edge or a distribution band, or on the line, and select Edit.

## Add a Box Plot

In Tableau Desktop, but not on the web, you can add box plots to a continuous axis.

Use box plots, also known as box-and-whisker plots, to show the distribution of values along an axis.

Boxes indicate the middle 50 percent of the data (that is, the middle two quartiles of the data's distribution). You can configure lines, called _whiskers_, to display all points within 1.5 times the interquartile range (in other words, all points within 1.5 times the width of the adjoining box), or all points at the maximum extent of the data, as shown in the following image:

![A box plot that displays average weight by gender.](/tableau/current/en-us/public/desktop/en-us/Img/boxplot1.png)

Box plots are also available from the Show Me pane when you have at least one measure in the view:

![Show Me grid of chart options with option for creating a box plot selected.](/tableau/current/en-us/public/desktop/en-us/Img/boxplot2.png)

For information on Show Me, see [Use Show Me to Start a View](https://help.tableau.com/current/public/desktop/en-us/buildauto_showme.htm)

**To add a box plot:**

1. Right-click (Control-click on a Mac) on a quantitative axis and select Add Reference Line.
    
    ![Context menu for a chart axis, with options to edit the axis range, select marks, synchronize the axis, format the axis, show the header, and add a reference line.](/tableau/current/en-us/public/desktop/en-us/Img/addline1.png)
2. In the Add Reference Line, Band, or Box dialog box, select Box Plot.
    
    ![A dialog box with options to add a line, band, distribution, or box plot.](/tableau/current/en-us/public/desktop/en-us/Img/boxplot3.png)
3. Under Plot Options, specify placement for the whiskers:
    
    - Data within 1.5 times the IQR — places whiskers at a location that is 1.5 times the interquartile range—that is, 1.5 times further out than the width of the adjoining box. This is also known as a schematic box plot.
    - Maximum extent of the data — places whiskers at the farthest data point (mark) in the distribution. This is also known as a skeletal box plot.
4. Specify whether to Hide underlying marks (except outliers)—that is, whether to hide all marks except those beyond the whiskers.
5. Configure the appearance of the plot by selecting a Style , Fill, Border, and Whiskers.

### Box Plot Alternatives: Show Me Vs. Add Reference Line, Band, or Box

The difference between adding a box plot using Show Me and adding a box plot using Add Reference Line is that with Show Me, the box plot is your visualization, whereas with Add Reference Line, Band, or Box, you’re adding a box plot to an existing visualization. For example, create the following view by selecting a circle view in Show Me, and then adding a box plot from Add Reference Line:

![A box plot with orange circles.](/tableau/current/en-us/public/desktop/en-us/Img/boxplot4.png)

## Edit Existing Reference Lines, Bands, and Distributions

You can edit existing lines, bands, or distributions. To do this, click a line or on the outer edge of a band and select Edit to reopen the edit dialog box for that object.

![A line chart of consumer sales forecasts, with a drop-down menu for adjusting or removing the maximum value.](/tableau/current/en-us/public/desktop/en-us/Img/reference_lines_web5.png)

## Remove Reference Lines, Bands, or Distributions

To remove a reference line, band, or distribution, click on a line or on the outer edge of a band and select Remove. You can also drag a line or band off the view.