---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 835167563cd8b7b288dd8e26fff3bd6fd84dab805e48df0bb9850ebe1b20d87a
title: Build a Histogram
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/buildexamples_histogram.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/buildexamples_histogram.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fb14a12de4b1e783643eae71fb2c8c6b650f8c92f1329c4ba1ff78d4d236e8e2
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
- **Columns shelf**: Bin (continuous or discrete). _**Note**: This bin should be created from the continuous measure on the Rows shelf. For more information on how to create a bin from a continuous measure, see [Create Bins from a Continuous Measure](https://help.tableau.com/current/public/desktop/en-gb/calculations_bins.htm)._

In Tableau you can create a histogram using Show Me.

1. Connect to the **Sample - Superstore** data source (if necessary, you can download it from the [Tableau Public sample data page](https://public.tableau.com/app/learn/sample-data)).
2. Drag Quantity to Columns.
3. Click Show Me on the toolbar, then select the histogram chart type. The histogram chart type is available in Show Me when the view contains a single measure and no dimensions.
    
    ![Show Me menu with a histogram selected.](/tableau/current/en-gb/public/desktop/en-gb/Img/histogram1.png)
    
    Three things happen after you click the histogram icon in Show Me:
    
    - The view changes to show vertical bars, with a continuous x-axis (1 - 14) and a continuous y-axis (0 - 5,000).
    - The Quantity measure you placed on the Columns shelf, which had been aggregated as SUM, is replaced by a continuous Quantity (bin) dimension. (The green colour of the field on the Columns shelf indicates that the field is continuous.)
    - The Quantity measure moves to the Rows shelf and the aggregation changes from SUM to CNT (Count).
    
    ![A histogram displaying the distribution of quantity.](/tableau/current/en-gb/public/desktop/en-gb/Img/histogram3_10.0.png)

The Quantity measure captures the number of items in a particular order. The histogram shows that about 4,800 orders contained two items (the second bar), about 2,400 orders contained 4 items (the third bar), and so on. The bin size is 1.77, so the bars don't align with the axis tick marks. (To see or change the bin size, in the Data pane, right-click the bin and select Edit....)

![The Edit Bins dialog showing the bin size](/tableau/current/en-gb/public/desktop/en-gb/Img/histogram_binsize.png)

Let's take this view one step further and add Segment to Colour to see if we can detect a relationship between the customer segment (consumer, corporate or home office) and the quantity of items per order.

1. Drag Segment to Colour.
    
    ![A stacked histogram displaying the quantity distribution by segment.](/tableau/current/en-gb/public/desktop/en-gb/Img/histogram4_10.0.png)
    
    The colours don't show a clear trend. Let's show the percentage of each bar that belongs to each segment.
2. Hold down the Ctrl key and drag the CNT(Quantity) field from the Rows shelf to Label.
    
    Holding down the Ctrl key copies the field to the new location without removing it from the original location.
3. Right-click (Control-click on a Mac) the CNT(Quantity) field on the Marks card and select Quick Table Calculation > Percent of Total.
    
    Now each coloured section of each bar shows its respective percentage of the total quantity:
    
    ![A stacked histogram displaying the count of quantity by segment and bin.](/tableau/current/en-gb/public/desktop/en-gb/Img/histogram6_10.0.png)
    
    But we want the percentages to be on a per-bar basis.
4. Right-click the CNT(Quantity) field on the Marks card again and select Edit Table Calculation.
5. In the Table Calculation dialog box, change the value of the Compute Using field to Cell.
    
    ![A table calculation window that demonstrates the process of calculating the percentage of the total quantity count.](/tableau/current/en-gb/public/desktop/en-gb/Img/histogram7_10.0.png)

Now we have the view that we want:

![A stacked histogram showing quantity count by segment.](/tableau/current/en-gb/public/desktop/en-gb/Img/histogram8_10.0.png)

There’s still no evidence that the percentages by customer segment show any trend as the number of items in an order increases.