---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6d81a2f433cd6153335fdcfa4f90909d457c7b8495dc057b76a21d877d70c6e5
title: Create Bins from a Continuous Measure
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/calculations_bins.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/calculations_bins.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 35f577141a08d853efc38706b54be9725ea0fbfa5aa11598d58dec6601ac1475
description: Create bins from a continuous measure to group values.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Create Bins from a Continuous Measure

Sometimes it's useful to convert a continuous measure (or a numeric dimension) into bins.

Any discrete field in Tableau can be considered as a set of bins. For example, suppose you create a view with Profit on Rows and State on Columns. You could consider the State field as a set of bins—each profit value is sorted into a bin corresponding to the state from which the value was recorded. But if you want to see values for Profit assigned to bins without reference to a dimension, you can create a numeric bin, with each individual bin corresponding to a range of values.

**Note:** You can bin data only for relational data sources and binned fields cannot be used in calculations. However, it is possible to create a calculated field that will replicate a bin of a specific size. For example: `(FLOOR([Sales]/1000)*1000)` will create bins with a size of 1000 that can be used with cube data sources and calculated fields.

When you create bins from a measure you create a new dimension. That's because you are creating a field with a limited and discrete set of possible values out of a field with an unlimited, continuous range of values. However, once the dimension is created, you can convert it to a continuous dimension. This can be useful, for example, if you want to create a histogram. See [Create a Histogram from a Binned Dimension](#CreateHisto).

**Create a Binned Dimension:**

1. In the Data pane, right-click (control-click on Mac) a measure and select Create \> Bins.
    
    ![A dropdown menu with options to create a new calculated field, group, or bin with bin selected.](/tableau/current/en-us/public/desktop/en-us/Img/calc_bins5.png)
2. In the Create Bins dialog box, accept the proposed New field name or specify a different name for the new field.
    
    ![A graphic depicting the Create Bins dialog
    box.](/tableau/current/en-us/public/desktop/en-us/Img/calc_bins3.png)
    
    On the web, the dialog box is named Edit Bins and has a slightly different appearance, but the options are the same.
3. Either enter a value in the Size of bins field or have Tableau calculate a value for you.
    - If Tableau can perform the optimizing calculation quickly enough, the value you see initially in Size of bins is Tableau's estimate of the optimal bin size.
    - If Tableau cannot perform the optimizing calculation quickly, the Size of bins field defaults to 10. In this case you can click Suggest Bin Size to have Tableau perform the optimizing calculation. The formula that Tableau uses to calculate an optimal bin size is `Number of Bins = 3 + log2(n) * log(n)`.
        
        In the formula, _n_ is the number of distinct rows in the table. The size of each bin is determined by dividing the difference between the smallest and the largest values by the number of bins.

The four read-only fields in the lower part of the Create Bins dialog box show you the data that Tableau uses to suggest a bin size. You can also consider these values if you want to set a bin size manually. The values are:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Min</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">The field's minimum value.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Max</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">The field's maximum value.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Diff</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">The difference between the field's minimum and maximum values.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">CntD</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">The number of distinct values (rows) in the data.</td></tr></tbody></table>

After you click OK to dismiss the Create Bins dialog box, a new binned field appears in the Data pane.

When you add a binned dimension to the view, each bin acts as an equal-sized container that summarizes data for a specific range of values. Column or row headers are created, where each bin label designates the lower limit of the range of numbers that is assigned to the bin. Note that the lower limit is inclusive.

## Create a Histogram from a Binned Dimension

If you create a binned dimension, you can use it as the starting point for creating a histogram. Using the Sales (bin) dimension created according to the instructions above, use the following steps to create a histogram.

**Note**: A quicker way to create a histogram is using Show Me. See [Build a Histogram](https://help.tableau.com/current/public/desktop/en-us/buildexamples_histogram.htm) in the Build-It-Yourself Exercises section for information on creating a histogram using Show Me.

1. Click the Sales (bin) dimension in the Data pane and choose Convert to continuous.
2. Drag the Sales (bin) dimension from the Data pane and drop it on the Columns shelf.
3. Drag the original Sales field from the Data pane and drop it on the Rows shelf.
4. Click SUM(Sales) on Rows and change the aggregation from Sum to Count.

The result is a histogram:

![A chart that displays the correlation between sales and count of sales.](/tableau/current/en-us/public/desktop/en-us/Img/calc_bins7.png)