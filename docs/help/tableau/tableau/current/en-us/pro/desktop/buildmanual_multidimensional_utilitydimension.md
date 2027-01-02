---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aa4137b080e987b9a264b38e3f62e6aecf53e47050deb1b3c138fedcba921e60
title: Utility Dimensions
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/buildmanual_multidimensional_utilitydimension.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/buildmanual_multidimensional_utilitydimension.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 234b5dcf4461a197338f86b0b3907c464959c5e317ad2f3cd272117183d86a62
description: Set a utility dimension to model comparative cube values like Actual vs. Budgeted in Essbase.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Utility Dimensions

**Note**: The following applies only to certain multidimensional data sources.

Oracle Essbase databases sometimes have special dimensions used to model comparative values such as Actual vs. Budgeted or Current Year vs. Previous Years. These dimensions are the utility dimensions and are often set up as Scenario or Years. For example, the members of a Scenario dimension are shown below.

![A horizontal bar chart illustrating Gen2 scenario sales for actuals, budget, variance, and variance percentage.](/tableau/current/en-us/pro/desktop/en-us/Img/utility_dimension1.png)

In the above view, you can see Actual Sales, Budgeted Sales, and so on. However, what if you wanted compare Actual Sales to Budgeted Sales in a bullet graph? In that case you need to set the Scenario dimension to be used as the utility dimension. When you set a dimension as the utility dimension you can then specify which member of the utility dimension to use for each measure in the view. For example, below is a bullet graph showing actual sales to budgeted sales by region.

![A horizontal bar chart comparing sales by region.](/tableau/current/en-us/pro/desktop/en-us/Img/utility_dimension2.png)

You can see that the Sales measure is used twice in the view: once to show actual and once to show budgeted.

**To use a dimension as the utility dimension:**

1. Right-click the dimension in the Data pane and select **Set as utility dimension**.
    
    ![A dropdown menu with the option "Set as utility dimension" chosen.](/tableau/current/en-us/pro/desktop/en-us/Img/utility_dimension3.png)
    
    The dimension in the Data pane (in this example, Scenario) can no longer be used as a dimension field in the view. The Measures area of the Data pane indicates that there is a utility dimension (in this example, (by Scenario) indicates the utility dimension).
    
    ![A data pane with a scenario table and measures by scenario.](/tableau/current/en-us/pro/desktop/en-us/Img/utility_dimension4.png)
2. Drag a measure to the view.
3. Open the field menu for the measure in the view and select the member of the utility dimension you want to anchor the measure to.
    
    ![A menu of options for the "Sales" field, with the cursor hovering over the "Budget" option.](/tableau/current/en-us/pro/desktop/en-us/Img/utility_dimension5.png)

**To remove a utility dimension:**

Open the drop-down menu at the top of the Data pane and select **Clear utility dimension**.

![A dimensions context menu with the option to clear utility dimension (scenario).](/tableau/current/en-us/pro/desktop/en-us/Img/utility_dimension6.png)

When you remove the utility dimension, measures that reference it in the view are no longer valid.