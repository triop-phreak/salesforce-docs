---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 66806e3804539a36c94f718a047ae5332a9345e364a9875405781b09cb8987b5
title: Set Actions
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/actions_sets.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/actions_sets.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 571739c1f59a6b26741c816c80e4315ceb2e907294ce283d3800abca12b20dca
description: Create set actions to enable users to interact directly with a viz or dashboard to control aspects of their analysis.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Set Actions

Use set actions to let your audience interact directly with a viz or dashboard to control aspects of their analysis. When someone selects marks in the view, set actions can change the values in a set. For examples on how set actions can be used, see [Examples of set actions](#Examples).

![Image showing dashboard that using set actions. A user selects a mark in one part of the dashboard to control the values that display in another part of the dashboard.](/tableau/current/en-gb/public/desktop/en-gb/Img/setactions_overview.gif)

Set actions take an existing set and update the values contained in that set based on user actions in a viz. You can define the set action to include:

- the source sheet or sheets it applies to.
- the user behaviour that runs the action (hover, select or menu).
- the target set (the data source and set to be used).
- what happens when the selection is cleared.

To change or affect a visualisation, the set referenced in the action must be used somehow in the visualisation. For example, use the set in a calculation, or use the set on a shelf or the Marks card.

You can create set actions in Tableau Desktop, Tableau Cloud and Tableau Server. However, set actions can't be used with [Stories](https://help.tableau.com/current/public/desktop/en-gb/stories.htm).

## General steps for set actions

1. Create one or more sets. The sets you create will be associated with the data source that is currently selected. For details on creating sets, see [Create Sets](https://help.tableau.com/current/public/desktop/en-gb/sortgroup_sets_create.htm).
2. Create a [set action](#Create) that uses one of the sets you created. You can create multiple set actions for different purposes.
3. Create a calculated field that uses the set. For details on creating calculated fields, see [Create a calculated field](https://help.tableau.com/current/public/desktop/en-gb/calculations_calculatedfields_create.htm#Create).
4. Build a visualisation that uses a set referenced by a set action. For example, if you create a calculated field that uses the set, build the view with that calculation. Or, drag the set to Colour in the Marks card.
5. Test the set action and adjust its settings as needed to get the behaviour you want your audience to experience.

**Getting Started**: For an overview of what you need to know to create set actions, see [On Your Marks, Get Set, Go: Everything You Need to Know to Get Started with Set Actions](http://www.lindseypoulter.com/2018/12/18/getsetgo/) on the [Data Viz Linds](http://www.lindseypoulter.com/category/how-to/) blog.

## Create a set action

1. In a worksheet, select Worksheet >Actions. In a dashboard, select Dashboard >Actions.
2. In the Actions dialog box, click Add Action and then select Change Set Values.
    
    ![Actions dialog box with Add Action button clicked and Change Set Values action selected to create a set action.](/tableau/current/en-gb/public/desktop/en-gb/Img/Actions_dialog.png)
3. In the Add/Edit Set Action dialog box, specify a meaningful name for the action.
4. Select a source sheet or data source. The current sheet is selected by default. If you select a data source or dashboard you can select individual sheets within it.
    
    ![Add or Edit Set Action dialog box showing different settings for set actions.](/tableau/current/en-gb/public/desktop/en-gb/Img/Edit_Set_Action_dialog1.png)
5. Select how users will run the action.
    
    - Hover – Runs when a user hovers the mouse cursor over a mark in the view.
    - Select – Runs when a user clicks a mark in the view. This option works well for set actions.
    - Menu – Runs when a user right-clicks (control-clicks on Mac) a selected mark in the view, then selects an option on the context menu.
6. Specify the target set. First, select the data source, and then select the set.
    
    The sets available in the Target Set come from the selected the data source or sets created in the workbook for that data source.
    
    ![Add or Edit Set Action dialog box showing different settings for set actions.](/tableau/current/en-gb/public/desktop/en-gb/Img/Edit_Set_Action_dialog2.png)
    
    In this example, the target set is using _Global Superstore 2016_ as the data source and _High Delivery Cost Orders_ as the set.
7. Specify what happens when the action is run in the view:
    
    - **Assign values to set** – Replaces all values in the set with the values selected.
    - **Add values to set** – Adds individually selected values to the set.
    - **Remove values from set** – Removes individually selected values from the set.

**Note:** Selecting **Add values to set** or **Remove values from set** in the Set Action dialog modifies the values selected in the General tab of the set’s definition, just like **Assign values to set** does. This differs from the **Add to** and **Remove from** functionality in authoring mode on the set’s context menu in the tooltip. The latter unions or removes values to and from the set after the condition specified has been applied.

9. Specify what happens when the selection is cleared in the view:
    
    - **Keep set values** – Current values in the set remain in the set.
    - **Add all values to set** – Adds all possible values to the set.
    - **Remove all values from set** – Removes previously selected values from the set.
10. Click OK to save your changes and return to the view.
11. Test the set action by interacting with the visualisation. Tweak some of the settings for the action to adjust the selection behaviour as needed.

## Examples of set actions

The following examples show just a few of the ways you can use set actions. To follow along, you’ll need to be familiar with creating and using sets and calculated fields. For details, see [Create Sets](https://help.tableau.com/current/public/desktop/en-gb/sortgroup_sets_create.htm) and [Create a calculated field](https://help.tableau.com/current/public/desktop/en-gb/calculations_calculatedfields_create.htm#Create).

**Learn more**: For additional in-depth examples of how you can use set actions demonstrated in Tableau, see:

- [8 ways to bring powerful new comparisons to viz audiences with set actions](https://www.tableau.com/en-gb/about/blog/2018/11/8-ways-bring-powerful-new-comparisons-viz-audiences-set-actions-97207) in the [Tableau blog](https://www.tableau.com/en-gb/about/blog)
- [8 analytic concepts to express with Tableau set actions](https://www.tableau.com/en-gb/about/blog/2018/12/8-analytic-concepts-express-tableau-set-actions-99108) (Tableau blog)
- [Designing advanced analytics applications with Tableau set actions](https://www.tableau.com/en-gb/about/blog/2019/1/designing-advanced-analytics-applications-tableau-set-actions-100554) (Tableau blog)
- Topics on set actions on the [Data Viz Linds](http://www.lindseypoulter.com/category/how-to/) blog
- Set action examples in the [Art of the Vizable](https://www.artofthevizable.com/#) website by TabLabs.

**Watch a video**:

- [Ready, set, action!](https://youtu.be/rs8VpWXxhsI) (1 hour)
- [Sets Appeal](https://youtu.be/MwNpmHCl19E) (1 hour)
- [Beyond set actions | Interactive statistics](https://youtu.be/3cwTcKlRLjw) (1 hour)

### Proportional brushing

A classic use case for set actions is proportional brushing. See [How to do proportional highlighting with set actions](https://www.tableau.com/en-gb/about/blog/2018/8/how-do-proportional-highlighting-set-actions-latest-tableau-beta-92168) on the [Tableau blog](https://www.tableau.com/en-gb/about/blog) and [Tableau Set Actions](https://www.theinformationlab.com/2018/08/13/tableau-set-actions/) from [The Information Lab blog](https://www.theinformationlab.com/category/blog/) (along with other examples).

![Set action example showing proportional brushing in a dashboard. Clicking a bar in view shows the proportion of values in the other bar chart.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_set_pb7.gif)

Proportional brushing example details

This example uses the Sample – Superstore data source. This set action changes the colour of marks based on the proportion of the mark that is in or out of the set.

1. Connect to **Sample – Superstore** data in Tableau Desktop.
2. In a new sheet, drag the **Sales** measure to Columns, and drag the **Segment** dimension to Rows.
    
    ![Fields that are used to create a Sales by Segment visualisation.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_set_pb1.png)
3. In another blank sheet, drag the **Sales** measure to Columns, and drag the **Sub-Category** dimension to Rows.
    
    ![Fields that are used to create a Sales by Subcategory visualisation.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_set_pb2.png)
4. Create a set for the Segment dimension named _Segment Set_.
    
    ![Right-click Segment field, select Create and then select Set.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_set_pb3.png)
5. In the sheet that shows Sales by Sub-Category, drag Segment Set onto Colour in the Marks card.
    
    ![Segment set placed on the Colour property in the Marks card.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_set_pb4.png)
    
    Swap the colours used to show marks IN or OUT of the set.
    
    ![Example of a set action with colour formatting.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_sets_editcolors.gif)
6. Create a new dashboard. Drag both sheets into the dashboard.
    
    On the Dashboard menu, select Actions. Click Add Action, and then select Change Set Values.
    
    ![Open the Actions dialog box from the Dashboards menu.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_set_pb5.png)
7. Configure the action using these settings:
    
    ![Name set action Proportional Brushing, select the dashboard and both sheets, Run action on Select, set Target Set to Superstore database and Segment set, set clear selection to Add all values to set.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_set_pb6.png)
8. Click OK to save your changes and return to the view.
9. Test the set action by clicking the marks for each segment.

### Asymmetric drill down

Set actions can also be used across multiple sets for more complex interactions. If a dataset has hierarchical information, such as Category, Sub-Category and Manufacturer, normally drilling down the hierarchy expands all values at a given level. However, you can use set actions for asymmetric drill down, opening only the next hierarchy level for the selected value.

![Set action example.](/tableau/current/en-gb/public/desktop/en-gb/Img/set-actions-demo-asymdrill.gif)

Asymmetric drill down example details

This example uses the **Sample – Superstore** data source.

Set actions are used here in conjunction with two calculated fields to create an asymmetric drill down experience.

1. Create a set for the Category field named _Category set_.
    
    Choose any category to be a member of that set. The membership is temporary and will be overwritten by the set action.
2. Create a calculated field named _Asymmetric Sub-Category_.
    
    Right-click the Sub-Category field in the Data pane, and then select Create Calculated Field.
    
    Type the following calculation:
    
    `IF [Category set] THEN [Sub-Category] ELSE [Category] END`
    
    ![Calculation window showing calculation.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_set_ad1.png)
    
    If the category of the mark or marks in the view is in the Category Set, the calculation will return the Sub-categories for that Category. Otherwise, it will return the Category again.
    
    The set isn’t in use in the view yet and has no action associated with it, so it’s static for the moment.
3. Build the view by dragging the Category and Asymmetric Sub-Category fields to Rows (in that order). Then drag **Sales** to Text in the Marks card.
    
    ![Set action example.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_set_ad3.png)
4. Create a set action.
    
    On the Worksheet menu, select Actions. Click Add Action, and then select Change Set Values.
    
    Name the action _Asymmetric Drill to Sub-Category_.
    
    ![Add Set Action dialog box with settings.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_set_ad4.png)
    
    Select the following options:
    
    - Source Sheets: Make sure the only the current sheet is selected.
    - Run action on: Choose Select. This will make the action apply when the user selects a mark or marks in the view.
    - Target Set: Select the current data source from the first drop-down list and the Category set from the second drop-down list.
    - Clearing the selection: Select Remove all values from set.
    
    Click OK to save your changes.
5. Test the set action.
    
    When you click on a header or mark in the view, it will expand out to the next level. Clicking a category bar will expand its sub-categories.

### Colour scaling

Colour values in a viz often can be distorted by outliers. When one country has a significantly higher value than other countries, the nuance of differences between those non-extreme values can be lost.

A set action can update the values in a country set based on the selection in the viz. That set is then used in a calculated field that computes the value of the relevant measure for only countries in that set, and that calculated field is placed on colour. Now, when countries are selected in the map, the colour palette is based only on those countries, showing greater visual differences between those values.

![Example showing selection of subset of marks in world map. Colour value range changes depending on the selection.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_sets_colorscaling.gif)

Colour scaling example details

This example uses the [Global Superstore data source](http://www.tableau.com/sites/default/files/training/global_superstore.zip).

1. Create a set on the Country field named _Country set_. Select any country to be a member of the set. The membership is temporary and will be overwritten by the set action.
2. Create a calculated field named _Country Shipping Cost_.
    
    Right-click in the Data pane, and then select Create Calculated Field.
    
    Type the following calculation:
    
    `IF [Country set] THEN ([Shipping Cost]) END`
    
    ![Calculations window showing calculation.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_set_cs1.png)
    
    If the country of the mark(s) in the view is in the Country set, the calculation returns the Shipping Cost. Otherwise, it does nothing.
    
    The calculated field ties the set into the view.
3. Double-click the **Country** dimension to create a map automatically.
4. Drag Country Shipping Cost to Colour in the Marks card. The map should automatically update to a filled map.
    
    ![World map with Country Shipping Cost on colour.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_set_cs2.png)
5. Create the set action: _Country colour scaling_.
    
    On the Worksheet menu, select Actions. Click Add Action, and then select Change Set Values.
    
    Name the action _Country colour scaling_.
    
    ![Edit Set Action dialog box.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_set_cs3.png)
    
    Select the following options:
    
    - Source Sheets: Select only the current sheet.
    - Run action on: Select Select. This will make the action apply when the user selects a mark or marks in the view.
    - Target Set: Select the current data source from the first drop-down list and the Category set from the second drop-down list.
    - Clearing the selection: Select Add all values to set.
6. Click OK to save your changes.
7. Test the set action.
    
    When you select a mark or group of marks in the view, the colour palette updates for those marks, not the entire dataset.

### Relative dates

This dashboard example contains multiple relative date calculations. Based on a target date, the dashboard displays: the difference from the previous day, the percentage change from the same month in the previous year, the year-to-date sales for the current year and the year-to-date sales for the previous year.

The set action in this dashboard updates the target date and relevant date calculations in response to a user clicking a mark on a timeline.

![Example that shows how clicking a timeline date updates other parts of the dashboard.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_sets_relativedate.gif)

Relative date example details

This example uses the [Global Superstore data source](http://www.tableau.com/sites/default/files/training/global_superstore.zip).

The set action in this example is applied to the Timeline and uses that sheet to drive the behaviour of the dashboard. When a user selects a mark in the Timeline view, the set action updates the Selected Date set with a single date value.

In this example:

- A Selected Date set is built on the Order Date field.
- An Update Target Date set action updates the Selected Date set so the selected mark's date is the only value in the set.
- A Target Date calculated field captures the date value from the Selected Date set. That calculated field is used by other relative date calculations in the viz.
- Each sheet in the dashboard uses calculated fields to update its values.

**Note**: Because this example is more complex, the description below gives a summary of the major steps and settings involved, rather than specific details.

Timeline sheet settings

Sales is on Rows. A calculated field named Target Date is placed on Detail to make it available to the reference line.

![Sales field placed on Rows shelf. Target Date calculated field place on Detail.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_set_rd2.png)

**Starting in Tableau 2020.2**: The preceding image doesn’t reflect the latest user interface. For each table or folder in the Data pane, a grey line separates dimensions (above line) and measures (below line). The Dimensions and Measures labels are no longer used in the Data pane.

Order Date is on Columns as Exact Date.

![Order Date placed on Columns self. Right-click Order Date field in the view to set the date type to Exact Date.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_set_rd4.png)

The reference line is applied to the Order Date field and is set to be the Minimum of Target Date.

![Reference line applied to Order Date field. Reference line is set to be the minimum of Target Date.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_set_rd3.png)

A set action is applied to this sheet that updates the Selected Date set based on what mark is selected in the view.

![Set action that acts on Selected Date set based on the selected mark.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_set_rd1.png)