---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 40a10803c7e61a1d21dfd845ab031cc31fb2336eae66baacb6ee1b5549780f2d
title: Compute Using and Data Partitioning in Predictive Modeling
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/predictions_compute_using.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/predictions_compute_using.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 219f869401d9ba9defce07b5aea4376d9244a797169ceb5960e5c711fb3a56dc
description: Understand Compute Using and data partitioning in predictive modeling functions.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Compute Using and Data Partitioning in Predictive Modeling

You make predictions from your data by including the [predictive modeling functions](https://help.tableau.com/current/pro/desktop/en-us/predictions_overview.htm), MODEL\_QUANTILE or MODEL\_PERCENTILE, in a table calculation.

Remember that all table calculations must have a Compute Using direction specified. For an overview of how different addressing and partitioning dimensions can affect your results, see [Transform Values with Table Calculations](https://help.tableau.com/current/public/desktop/en-us/calculations_tablecalculations.htm).

![context menu showing Compute Using](/tableau/current/en-us/public/desktop/en-us/Img/predict-compute1.png)

**Note:** When you add a table calculation, you must use all dimensions in the level of detail either for partitioning (scoping) or for addressing (direction). The dimensions that define how to group the calculation (the scope of data it is performed on) are called partitioning fields. The table calculation is performed separately within each partition. The remaining dimensions, upon which the table calculation is performed, are called addressing fields, and determine the direction of the calculation. For more details, see [The basics: addressing and partitioning](https://help.tableau.com/current/pro/desktop/en-us/calculations_tablecalculations.htm#the-basics-addressing-and-partitioning).

In predictive modeling functions, the Compute Using option is used to partition (scope) the data set that will be used to build the predictive model.

Predictive modeling functions _do not_ have a concept of addressing (direction), since the model returns a distinct result for each mark based on the predictors selected. That is, unlike Running Total, where the addressing dimension determines the order in which fields are added and results are returned, predictive modeling functions are inherently non-sequential. They calculate results using a model from the data defined by the function's target and predictors, at the level of detail specified by the visualization. Within that data, there's no concept of sequencing unless an ordered predictor, such as a date dimension, is used.

Additionally, the level of detail of the visualization is always used when defining the data used to build the model. All table calculations operate at the same level of detail as the viz itself, and predictive modeling functions are no exception.

## Recommendations for predictive modeling functions

It’s recommended you select a specific dimension to partition on when using predictive modeling functions. Since you may have multiple prediction calculations in a single viz or dashboard, selecting a specific partitioning dimension ensures that you’re building models using the same underlying data set for each individual function, and so comparing results from like models.

When working with predictive modeling functions in Tableau, it’s critical to ensure that you maintain consistency across the different instantiations, both in different iterations of your model (e.g., as you select different predictors), and in different vizzes. Using the directional Compute Using options opens up the possibility that a small change in your visualized data will significantly affect the data being used to build the model, thus affecting its validity and its consistency across different vizzes.

### Choosing dimensions

The following examples use the **Sample - Superstore** data source, which is included with Tableau Desktop.

When choosing a dimension, remember that Tableau will build a predictive model _across_ that dimension. That is, if you select Order Date as your partitioning dimension, Tableau will use data _within_ any other established partition, but _along_ values of Order Date.

The image below shows the data that is used to build the model highlighted in yellow, and the model output highlighted in orange. In this case, since there aren’t any predictors, all responses are identical within a given Sub-Category; selecting optimal predictors will help you generate more meaningful results. For more information on optimal predictors, see [Choosing Predictors](https://help.tableau.com/current/public/desktop/en-us/predictions_choosing_predictors.htm).

![table showing identical results](/tableau/current/en-us/public/desktop/en-us/Img/pmf_compute1.png)

Similarly, if Sub-Category had been selected as a partitioning dimension, Tableau would use the data _within_ a given month but _along_ multiple subcategories, as below. If the data is further subdivided into panes, the pane boundaries would be respected when building a model.

![table showing identical results for each subcategory](/tableau/current/en-us/public/desktop/en-us/Img/pmf_compute2.png)

## A note on partitioning

Note that partitioning your data visually has significant effects on the data that's used to build a model and generate your predictions. Adding a higher level of detail (for example, including both State and City on a single shelf) will partition your data by the higher LOD. This is true regardless of the order in which the pills are placed on the shelf. For instance, these will return identical predictions:

<table style="width: 100%;">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td> <img src="https://help.tableau.com/current/public/desktop/en-us/Img/pmf_compute3.png" alt="City pill and State pill on Rows shelf"></td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/pmf_compute4.png" alt="State pill and City pill on Rows shelf">
                            </td>
                        </tr>
                    </tbody>
                </table>

Adding a pill that modifies the level of detail will partition your data if it's added to either the Rows or Columns shelf, or to Color, Size, Label, Detail, or Shape on the Marks card. Adding a pill at a different level of detail to Tooltip will _not_ partition your data.

In the below example, the model is automatically partitioning by Category since the Category and Sub-Category pills are both on Rows. The prediction calculation is being computed across Sub-Category within the boundaries of the higher-level pill, Category.

![table showing identical results for each subcategory](/tableau/current/en-us/public/desktop/en-us/Img/pmf_compute2.png)

This has implications for how your predictors are applied. Let's look at the example below. In this case, we have three MODEL\_QUANTILE table calculations being applied:

<table style="width: 100%;" class="simple-table"><colgroup><col> <col> <col></colgroup><tbody><tr><td><b>Predict_Sales_City</b></td><td><b>Predict_Sales_State</b></td><td><b>Predict_Sales_Region</b></td></tr><tr><td><code>MODEL_QUANTILE(0.5,sum([Sales]),<br>ATTR([City]))</code></td><td><code>MODEL_QUANTILE(0.5,sum([Sales]),<br>ATTR([State]))</code></td><td><code>MODEL_QUANTILE(0.5,sum([Sales]),<br>ATTR([Region]))</code></td></tr></tbody></table>

For all three, we've selected Compute Using > City. Let's take a look at some cities in North Carolina:

![table showing results by City](/tableau/current/en-us/public/desktop/en-us/Img/pmf_compute5.png)

Notice that the results from all three calculations are identical within a given state, despite using different predictors.

If we remove Region from the Rows shelf, nothing happens to our results—they're still all identical within a given state:

![table showing same results if Region is removed](/tableau/current/en-us/public/desktop/en-us/Img/pmf_compute6.png)

But when we remove State from the Rows shelf, we see different results for each calculation:

![table showing different results when State is removed](/tableau/current/en-us/public/desktop/en-us/Img/pmf_compute7.png)

### What's going on?

In the first example, Region and State on the Rows shelf are partitioning the cities. Therefore, the models for **Predict\_Sales\_City**, **Predict\_Sales\_State**, and **Predict\_Sales\_Region** are receiving the same data and generating the same predictions.

Since we've already visually partitioned the data within State and Region, none of our predictors add any value to the model and have no impact on the results:

![table showing predictors don't add value to model](/tableau/current/en-us/public/desktop/en-us/Img/pmf_compute8.png)

When we remove Region from the Rows shelf, we're still partitioning by State—so there's no change to the data used to build the model. Again, since we've already visually partitioned the data within State, none of our predictors add any value to the model or have any impact on results:

![table showing predictors don't add value to model](/tableau/current/en-us/public/desktop/en-us/Img/pmf_compute9.png)

However, when we remove State, the data is de-partitioned and we see different predictions for each calculation. Let's take a closer look at what's happening there:

![table showing different predictions when State is removed](/tableau/current/en-us/public/desktop/en-us/Img/pmf_compute7.png)

For **Predict\_Sales\_City**, we're using [ATTR(\[City\])](https://kb.tableau.com/articles/howto/when-to-use-the-attribute-attr-function) as a predictor. Since this is at the same level of detail as the viz, it adds no value and is disregarded. We are aggregating Sales for all cities, passing them to the statistical engine, and computing the predicted sales. Since no other predictors are included, we see the same result for each city; if we had included one or more measures, we'd see variation in the results.

![table showing same results for each city](/tableau/current/en-us/public/desktop/en-us/Img/pmf_compute10.png)

For **Predict\_Sales\_State**, we're using ATTR(\[State\]) as a predictor. The _predictor_ is partitioning all the City data by State. We expect to see identical results _within_ a state, but different results for _each_ state.

But notice that isn't quite what we get. The cities of Cary, Chapel Hill, and Charlotte all have identical predictions of $2,084, as we expect. Burlington, however, shows us a different prediction of $9,366:

![table showing Burlington has different result](/tableau/current/en-us/public/desktop/en-us/Img/pmf_compute12.png)

That's because a city named "Burlington" exists within multiple states (Iowa, North Carolina, and Vermont). Therefore, State resolves to \*, meaning "more than one value." All marks where State resolves to \* are evaluated together, so any other city that also exists in multiple states would also have a prediction of $9,366.

For **Predict\_Sales\_Region**, we're using ATTR(\[Region\]) as a predictor. The _predictor_ is partitioning all the City data by Region. You expect to see identical results _within_ a region, but different results for _each_ region:

![table showing that Region resolves to Burlington's results](/tableau/current/en-us/public/desktop/en-us/Img/pmf_compute13.png)

Again, since Burlington exists within multiple regions (Central, East, and South), Region resolves to \*. Burlington's predictions will match only those cities that also exist within multiple regions.

As you can see, it's very important to ensure that any dimensional predictors are correctly aligned with both your visualization's level of detail and your partitioning. Subdividing your visualization by any dimension could have unintended effects on your predictions.