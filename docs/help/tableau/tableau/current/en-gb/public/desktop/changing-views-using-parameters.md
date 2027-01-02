---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 04e56143712cbb50250228f51e49e328a5ffb164a462c627669db9b4cc5d3d87
title: Use Parameters to Make Views More Interactive
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/changing-views-using-parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/changing-views-using-parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1f014ec0c6f87e2e6979f03b101649e2276cda48340c189b6daa6b62355bef45
description: Use parameters and calculated fields to let viewers interactively change what a view displays.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Use Parameters to Make Views More Interactive

Parameters are useful when you want to add interactivity and flexibility to a report, or to experiment with what-if scenarios. Suppose you are unsure which fields to include in your view or which layout would work best for your viewers. You can incorporate parameters into your view to let viewers choose how they want to look at the data.

When you use parameters, you need to tie them to the view in some way:

- You can use parameters in calculations and calculated fields that are used in the view.
- You can display the parameter control in the view for users to select parameters.
- You can reference parameters in [parameter actions](https://help.tableau.com/current/public/desktop/en-gb/actions_parameters.htm).

Before you begin, decide which fields you want to make interactive. For example, you could allow users to view the categories within a dimension by colour, or to view sales data over a period of time that they choose, and so on. The example described here sets up a table for which users can select the dimensions to display in the columns and rows.

**Watch a video:** For an in-depth presentation, watch [Parameters | Oh, the places you'll go!](https://youtu.be/Xk9HnpmWtsU) (45 minutes).  
  
Learn more: See [Use Parameters to Add Multiple Views to Your Viz](http://www.tableau.com/en-gb/about/blog/2015/7/lrtt-parameters-alter-your-viz-40767) on the Tableau [blog](https://www.tableau.com/en-gb/about/blog) and multiple practical topics on how to use parameters on the [Data School](https://www.thedataschool.co.uk/) website.

## Create the parameters

These steps use the Superstore sample workbook to create new parameters.

1. Open Tableau Desktop and open the sample workbook “Superstore”.
2. In the Data pane, click the drop-down arrow in the upper right corner and select Create Parameter.
3. In the Create Parameter dialog box, complete the following steps:

1. Name the parameter so that viewers can tell what changing it will do. This example uses **Select Column 1 Heading**.
2. For **Data type**, select **String**.
3. For **Allowable Values**, select **List**, type **None** as the first value in the list, and then press **Enter**.
4. Complete the list by typing the names of the additional dimension fields that you want to expose through the parameter.
    
    **Note:** This example uses the customer name, customer segment, region, department, and category fields. These are all dimensions of the same data type (string). If you wanted to include a measure such as profit in this list, one option would be to convert the measure to a string value. You would do this when you build the calculated field, using the `STR()` function. This article covers only the single data type scenario.
    
    The **Display As** aliases default to the field name, and for this exercise you can leave them as they are.
    
    ![](/tableau/current/en-gb/public/desktop/en-gb/Img/change-view-parameters-DPV.png)
5. Click **OK** to return to the Calculated Field dialog box.

5. Repeat the previous step to create the following additional parameters:
    
    - Select Column 2 Heading
    - Select Row 1 Heading
    - Select Row 2 Heading
    
    **Tip:** Instead of typing each value in the list, click **Add values from > Parameters** to add them from **Select Column 1 Heading**.

## Create the calculated fields

These steps use the Superstore sample to build the calculated fields that will take advantage of your parameters.

1. In the Data pane, click the drop-down arrow in the upper right-hand corner and select Create Calculated Field.
2. In the Calculated Field dialog box, for Name, type Column 1 Category.
3. In the Calculated Field dialog box, for **Formula**, build the following calculation:
    
    `CASE [Select Column 1 Heading]   WHEN 'Customer Name' THEN [Customer Name]   WHEN 'Customer Segment' THEN [Customer Segment]   WHEN 'Region' THEN [Region]   WHEN 'Department' THEN [Department]   WHEN 'Category' THEN [Category]   ELSE ''   END`
    
    ![](/tableau/current/en-gb/public/desktop/en-gb/Img/change-views-parameters2.png)
    
    Confirm that the status message indicates that the formula is valid, and then click **OK**.
    
    **Note:** ELSE accounts for the **None** value that you included in the parameter, and it returns an empty string.
4. Create three more calculated fields, one for each of the additional parameters you created:
    
    | Parameter name | Calculated field name |
    | --- | --- |
    | Select Column 2 Heading | Column 2 Category |
    | Select Row 1 Heading | Row 1 Category |
    | Select Row 2 Heading | Row 2 Category |
    
    The basic formula for each calculated field is the same as in the previous step, except that you reference a different parameter in each `CASE``statement.`

## Give viewers a way to interact with views

Next, expose the parameter control so users can select the categories they want to display.

1. For each parameter you created, do the following:
    
    Under Parameters, right-click the parameter and select **Show Parameter Control**.
    
    ![](/tableau/current/en-gb/public/desktop/en-gb/Img/change-views-parameters4.png)
2. From the Data pane, drag the calculated fields you created to the Columns and Rows shelves.
3. From the Data pane, drag a measure to the view. In this example, **Sales** is placed on **Label** on the Marks card.
4. Test your parameters by selecting fields in the parameter controls.
    
    **Tips:**
    
    - Sort the dynamic dimension fields alphabetically.
    - Hide field labels for rows and columns.
    
    ![](/tableau/current/en-gb/public/desktop/en-gb/Img/change-views-parameters5.png)
5. Reset all parameters to **None** and publish the workbook to Tableau Server.
    
    ![](/tableau/current/en-gb/public/desktop/en-gb/Img/change-views-parameters6.png)
    
    Viewers can set up their own reports, save their parameter settings, and share views with others.

## Additional information

For information about building views dynamically, see [Swap Measures Using Parameters](https://help.tableau.com/current/pro/desktop/en-gb/parameters_swap.htm).

For information about the different areas in the Tableau interface in which you can create and incorporate parameters, see [Create Parameters](https://help.tableau.com/current/public/desktop/en-gb/parameters_create.htm) and its related topics in the Tableau Help.

**Disclaimer**: This topic includes information about parameters from a third-party blog, [The Information Lab: Data School](http://www.thedataschool.co.uk/blog/). Please note that while we make every effort to keep references to third-party content accurate, the information we provide here might change without notice as content on their website changes.