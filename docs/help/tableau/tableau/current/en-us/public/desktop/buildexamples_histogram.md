---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d768040cff2f97667216d99dedb6dd0ae2e29ef8efa5b374e6c165a989238b1b
title: Build a Histogram
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/buildexamples_histogram.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/buildexamples_histogram.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9ff4cca324f3881f258b7cee212b8303a277cf8f9c183bf8a12851e1b7999fb0
description: Build a histogram to display the distribution of a continuous measure grouped into bins.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Build a Histogram

A histogram is a chart that displays the shape of a distribution. A histogram looks like a bar chart but groups values for a continuous measure into ranges, or bins.

The basic building blocks for a histogram are as follows:

- **Mark type**: Automatic
- **Rows shelf**: Continuous measure (aggregated by Count or Count Distinct)
- **Columns shelf**: Bin (continuous or discrete)._**Note**: This bin should be created from the continuous measure on the Rows shelf. For more information on how to create a bin from a continuous measure, see [Create Bins from a Continuous Measure](https://help.tableau.com/current/public/desktop/en-us/calculations_bins.htm)._

In Tableau you can create a histogram using Show Me.

1. Connect to the **Sample - Superstore** data source (if necessary, you can download it from the [Tableau Public sample data page](https://public.tableau.com/app/learn/sample-data)).
2. Drag Quantity to Columns.
3. Click Show Me on the toolbar, then select the histogram chart type. The histogram chart type is available in Show Me when the view contains a single measure and no dimensions.
    
    ![Show Me menu with a histogram selected.](/tableau/current/en-us/public/desktop/en-us/Img/histogram1.png)
    
    Three things happen after you click the histogram icon in Show Me:
    
    - The view changes to show vertical bars, with a continuous x-axis (1 – 14) and a continuous y-axis (0 – 5,000).
    - The Quantity measure you placed on the Columns shelf, which had been aggregated as SUM, is replaced by a continuous Quantity (bin) dimension. (The green color of the field on the Columns shelf indicates that the field is continuous.)
    - The Quantity measure moves to the Rows shelf and the aggregation changes from SUM to CNT (Count).
    
    ![A histogram displaying the distribution of quantity.](/tableau/current/en-us/public/desktop/en-us/Img/histogram3_10.0.png)

The Quantity measure captures the number of items in a particular order. The histogram shows that about 4,800 orders contained two items (the second bar), about 2,400 orders contained 4 items (the third bar), and so on. The bin size is 1.77, so the bars don't align with the axis tick marks. (To see or change the bin size, in the Data pane, right-click the bin and select Edit....)

![The Edit Bins dialog showing the bin size](/tableau/current/en-us/public/desktop/en-us/Img/histogram_binsize.png)

Let's take this view one step further and add Segment to Color to see if we can detect a relationship between the customer segment (consumer, corporate, or home office) and the quantity of items per order.

1. Drag Segment to Color.
    
    ![A stacked histogram displaying the quantity distribution by segment.](/tableau/current/en-us/public/desktop/en-us/Img/histogram4_10.0.png)
    
    The colors don't show a clear trend. Let's show the percentage of each bar that belongs to each segment.
2. Hold down the Ctrl key and drag the CNT(Quantity) field from the Rows shelf to Label.
    
    Holding down the Ctrl key copies the field to the new location without removing it from the original location.
3. Right-click (Control-click on a Mac) the CNT(Quantity) field on the Marks card and select Quick Table Calculation > Percent of Total.
    
    Now each colored section of each bar shows its respective percentage of the total quantity:
    
    ![A stacked histogram displaying the count of quantity by segment and bin.](/tableau/current/en-us/public/desktop/en-us/Img/histogram6_10.0.png)
    
    But we want the percentages to be on a per-bar basis.
4. Right-click the CNT(Quantity) field on the Marks card again and select Edit Table Calculation.
5. In the Table Calculation dialog box, change the value of the Compute Using field to Cell.
    
    ![A table calculation window that demonstrates the process of calculating the percentage of the total quantity count.](/tableau/current/en-us/public/desktop/en-us/Img/histogram7_10.0.png)

Now we have the view that we want:

![A stacked histogram showing quantity count by segment.](/tableau/current/en-us/public/desktop/en-us/Img/histogram8_10.0.png)

There's still no evidence that the percentages by customer segment show any trend as the number of items in an order increases.