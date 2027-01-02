---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 70457cb26ed54f6b9ac52deb26ab3986ed901bce65169590f36cecb0c0eadae3
title: Parameter Actions
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/actions_parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/actions_parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f26ba53416e2177407a7121d9b81e8e35cc144ae660e96d902ebd773a4bff1e4
description: Configure parameter actions so users change parameter values by selecting marks in a viz.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Parameter Actions

Use parameter actions to let your audience change a parameter value through direct interaction with a viz, such as clicking or selecting a mark. You can use parameter actions with reference lines, calculations, filters and SQL queries, and to customise how you display data in your visualisations.

Parameter actions open up new possibilities for creating summary values and statistics without using calculations. You can configure parameter actions to let users select multiple marks that are automatically aggregated into a single parameter value. For example, a parameter action could show the AVG(Sales) or COUNTD(Orders) for currently selected marks.

For examples of how parameter actions can be used, see [Examples of parameter actions](#Examples).

![A parameter action shows the AVG(Sales) or COUNTD(Orders) for currently selected marks.](/tableau/current/en-gb/public/desktop/en-gb/Img/parameter_actions_overview.gif)

You can create parameter actions in Tableau Desktop, Tableau Cloud and Tableau Server.

When you define a parameter action, it must include:

- the source sheet or sheets it applies to.
- the user behaviour that runs the action (hover, select or menu).
- the target parameter, the source field and the respective aggregation (if applicable).

The parameter referenced in the action must also be referenced in some part of the visualisation. You can do this in different ways, such as referencing the parameter in a calculated field or reference line that is used in the viz. You can also build a view that uses a source field that is referred to in the parameter action.

## General steps for creating parameter actions

1. Create one or more parameters. For more information, see [Create Parameters](https://help.tableau.com/current/public/desktop/en-gb/parameters_create.htm).
2. **Optional**: Depending on the behaviour you want to make available to users for their analysis, you might want to create a calculated field that uses the parameter. For details on creating calculated fields, see [Create a calculated field](https://help.tableau.com/current/public/desktop/en-gb/calculations_calculatedfields_create.htm#Create).
3. Build a visualisation that will make use of parameter actions.
    
    For example, if you created a calculated field that uses the parameter, build the view using that calculated field. Or, drag a field that you plan to tie to the parameter into the view.
4. Create a [parameter action](#Create) that uses a parameter. You can create multiple parameter actions for different purposes. The parameter action must refer to the sheet name of the visualisation, the parameter name and the source field that the parameter will be associated with.
5. Test the parameter action and adjust its settings or other related elements in your visualisation as needed to get the behaviour you want your audience to experience.

**Note**: It is helpful to understand how you can use parameters in Tableau before you start using them in parameter actions. For more information:

- Read the [Create Parameters](https://help.tableau.com/current/public/desktop/en-gb/parameters_create.htm) help topic and related parameter topics.
- See [Use Parameters to Add Multiple Views to Your Viz](http://www.tableau.com/en-gb/about/blog/2015/7/lrtt-parameters-alter-your-viz-40767) on the Tableau [blog](https://www.tableau.com/en-gb/about/blog) and multiple practical topics on how to use parameters on the [Data School](https://www.thedataschool.co.uk/) website, such as [Four Steps to Creating a Parameter](https://www.thedataschool.co.uk/tom-prowse/4-steps-to-creating-a-parameter/).
- For an in-depth presentation, watch [Parameters | Oh, the places you'll go!](https://youtu.be/Xk9HnpmWtsU) (45 minutes).

## Create a parameter action

1. In a worksheet, select Worksheet >Actions. In a dashboard, select Dashboard >Actions.
2. In the Actions dialog box, click Add Action and then select Change Parameter.
    
    ![Parameter action example.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_parameter_add.png)
3. In the Actions dialog box, specify a meaningful name for the action.
4. Select a source sheet or data source. The current sheet is selected by default. If you select a data source or dashboard you can select individual sheets within it.
    
    ![Parameter action example.](/tableau/current/en-gb/public/desktop/en-gb/Img/parameter-action-update3.png)
5. Select how users will run the action.
    
    - Hover - Runs when a user hovers the mouse cursor over a mark in the view. Also exposes an option for the action in the mark's tooltip.
    - Select - Runs when a user clicks a mark or selects multiple marks in the view.
    - Menu - Runs when a user right-clicks (macOS: control-clicks) a selected mark in the view, then selects an option on the context menu. Also exposes an option for the action in the mark's tooltip.
6. Under Target, specify the target parameter and a source field. All parameters in the workbook are available in the Parameter list.
    
    To let your users select multiple marks that get aggregated into a single parameter value, select an aggregation type.
    
    **Note**: If you want your users to be able to select multiple marks, you will need to select an aggregation. If Aggregation is set to None, and multiple marks that contain different values for the source field are selected, the parameter action will not run.
    
    ![Parameter action example.](/tableau/current/en-gb/public/desktop/en-gb/Img/parameter-action-update1.png)
    
    The aggregation that you choose for the parameter action can be different than the aggregation used for that field in the view. For example, you could create a view that uses SUM(Sales), but set the Sales source field referenced in the parameter action to use Average for the aggregation. Note that if you then change the aggregation of the Sales field in the view to AVG(Sales), you will need to update the parameter action to reference the Sales field again.
7. Specify what will happen when the selection is cleared.
    
    - Keep current value - Current parameter value will remain in the view.
    - Set value to - Parameter value will revert to the indicated value.
    
    ![Parameter action example.](/tableau/current/en-gb/public/desktop/en-gb/Img/parameter-action-update2.png)
8. Click OK to save your changes and return to the view.
9. Test the parameter action by interacting with the visualisation. Tweak some of the settings for the action to adjust the behaviour as needed.

## Examples of parameter actions

The following examples demonstrate how you can use parameter actions, but these are just the beginning of what is possible. To follow along, it helps to be familiar with creating and using parameters and calculated fields. For more information, see [Create Parameters](https://help.tableau.com/current/public/desktop/en-gb/parameters_create.htm) and [Create a calculated field](https://help.tableau.com/current/public/desktop/en-gb/calculations_calculatedfields_create.htm#Create).

For additional examples of how you can use parameter actions, see:

- [How and when to use parameter actions](https://www.tableau.com/en-gb/about/blog/2019/5/parameter-actions-extend-interactivity)
- [Parameter Actions: KPI Navigator](https://medium.com/@flymperopoulos/parameter-actions-kpi-navigator-8457b397be25)
- [Parameter Actions: Year over Year Comparison](https://medium.com/@flymperopoulos/parameter-actions-year-over-year-comparison-320a9a896553)
- [Parameter Actions: Layered Analysis](https://medium.com/@flymperopoulos/parameter-actions-layered-analysis-5f274728523e)
- [Parameter Actions: Concatenation](https://medium.com/@flymperopoulos/parameter-actions-concatenation-e0c9ec82a34e)
- [3 Creative Ways To Use Tableau Parameter Actions](https://playfairdata.com/3-creative-ways-to-use-tableau-parameter-actions/) from Tableau Visionary Ryan Sleeper on the [PlayfairData](https://playfairdata.com/) website.
- [Tableau Parameter Actions Sneak Peek](https://vizpainter.com/parameter-actions-in-tableau-2019-2-sneak-peek/) from Tableau Visionary Joshua Milligan on the [VizPainter](https://vizpainter.com/) website.

### Make reference lines dynamic

This example demonstrates how you could use a parameter action to interactively update a reference line, without using a calculation.

Reference lines provide a convenient way to compare values in a visualisation. You can then use parameter actions to make reference lines dynamic. You can associate the reference line with a parameter, and then use a parameter action to make the parameter interactive. As your users interact with the view, the reference lines automatically update to provide more context to the data.

![Updating a parameter action on a viz.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_parameters_reflineupdate.gif)

The following fields are used in this view.

![A time-series line chart displays the sales value over six months for apples, citrus fruit and pears in four different markets.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_parameters_fields.png)

Dynamic reference lines example details

1. Create the parameter. The parameter is named _Threshold_. The data type is set to Float.
    
    ![Parameter action example.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_parameters_reflineparam.png)
2. Create a reference line that uses the Threshold parameter. The label is set to Value. The Fill Below option is set to a light grey colour.

![Parameter action example.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_parameters_referenceline.png)

4. Create a parameter action. This action references the Threshold parameter and the Values field. The action runs on Hover.
    
    ![Parameter action example.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_parameters_reflineaction.png)
5. Test the parameter action in the sheet. Hovering over a mark in the view updates the reference line to see how that value appears in context with the other categories of data.
    
    ![Parameter action example.](/tableau/current/en-gb/public/desktop/en-gb/Img/parameter_actions_reflinetest.gif)

### Display a selective hierarchy

This example demonstrates how you could use a parameter action that is referenced by a calculated field to let your audience control what information is being displayed in a view.

![A parameter action shows the AVG(Sales) or COUNTD(Orders) for currently selected marks.](/tableau/current/en-gb/public/desktop/en-gb/Img/parameter_actions_overview.gif)

One common use for parameters is using a parameter to change the input value in a calculation. This example uses a parameter _ChooseAType_ for the type of fruit and a calculated field _Varieties_ that returns the varieties for the type of fruit. The calculated field has been added to the view instead of the original field _Fruit variety_. Users can select a fruit type using a parameter control to change the fruit type and varieties being displayed.

![Parameter action example.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_parameter_example_display1.png)

Using a parameter with a calculation and a parameter control to interactively change a parameter value

This is one way to let your users explore the data in the view. Parameter actions make this same scenario possible, but with added functionality and benefits. When you create a parameter action that updates the value of the parameter based on a user interacting with the marks in the view:

- User interaction with the viz is more natural. Your users can stay in the flow of exploring the data. Rather than needing to interact with a parameter control, your users can hover or click in the viz to update the parameter value.
- If the data source is updated at some time in the future, and more fruit type and fruit variety values are added, those values will automatically be displayed in the viz and are automatically available to the parameter.

To incorporate parameter actions, this example makes use of a second sheet (_Fruit Type_) that consists of the names of the fruit types. The two sheets (_Fruit Type_ and _Varieties_) are combined into a dashboard (_Fruits_).

Selective hierarchy example details

1. The workbook shown in the image above uses the _ChooseAType_ parameter and the _Varieties_ calculated field.
    
    The _ChooseAType_ parameter is set to allow _All Values_.
    
    ![Edit Parameter dialog box with fields for name, data type, current value, display format and allowable values.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_parameter_display5.png)
    
    The _Varieties_ calculated field references the _ChooseAType_ parameter to show the values from the _Fruit variety_ field based on the current value selected for _Fruit type_.
    
    ![The dialog box for creating a calculated field.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_parameter_display6.png)
2. The workbook uses a parameter action named _Select Fruit_. To create the parameter action, the author clicked a sheet, and then selected Worksheet > Actions > Add Action > Change Parameter.
    
    The action uses the Fruit data source. Because the parameter and calculation both need to be aware of the _Fruit type_ field to function, both the _Fruit Type_ and _Varieties_ sheets need to be selected.
    
    ![Edit Parameter Action dialog box with options to name, choose source sheet and run actions.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_parameter_display3.png)
    
    The parameter _ChooseAType_ is associated with the _Fruit type_ field. The parameter action will run whenever a user hovers over the fruit type text in the _Fruits_ dashboard, or in the _Fruit Type_ sheet.
    
    In the _Varieties_ sheet, the _Fruit type_ field is on the Rows shelf, but the Show Header option is unticked for that field to remove the fruit type label from this view.
    
    ![A line chart displays the weekly sales volume for each fruit variety.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_parameter_display4.png)
3. Test the parameter action in the Fruits dashboard. Hovering over the fruit type updates the view to show the varieties of that fruit.
    
    ![Parameter action example.](/tableau/current/en-gb/public/desktop/en-gb/Img/parameter_actions_display7.gif)

### Display summary data for selected marks

Getting summary statistics for a subset of data is a valuable analytical tool. This example shows how you can use aggregated parameter actions for selected marks to automatically generate summary data.

This view of a sheet named Options shows fruit varietals and their intended markets.

![A shape chart illustrates the average price of various fruits across different selling points.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_parameters_summarydata1.png)

The SUM(Values) field needs to be present on both sheets for the parameter to work. SUM(Values) is placed on Detail in the Marks card in this view.

The previous Options view will function as a selector for this second view, a scatter plot that plots the same marks against their total value and quantity. SUM(Values) is placed on Rows in this view.

![A scatter plot showing the relationship between the value and quantity of fruit sold, with colour coding for fruit variety and market.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_parameters_summarydata2.png)

A parameter action will be used to make the two views work together in a dashboard.

![A parameter action used to make two views work together in a dashboard.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_parameters_summarydata_dashboard.gif)

Summary data example details

1. Create the parameter. This parameter is named _Average Value_. The data type is set to Float.
    
    ![Parameter action example.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_parameters_summary_parameter.png)
2. Create a reference line that uses the Average Value parameter. The label is set to Custom with the text "Average value: <Value>". The Line option is set to a brown colour.

![Parameter action example.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_parameters_summary_refline.png)

4. The two sheets are combined in a dashboard. To create the parameter action, click the dashboard tab, and then select Dashboard > Actions > Add Action > Change Parameter.

The action is named _Average Value_. The target parameter references the Average Value parameter. The source field is set to SUM(Values) (Fruit).

The setting for aggregation is where the summary statistic information comes into play. By choosing Average, Median, Count, etc., you set the parameter to update with the statistic of your choosing.

The aggregation is set to Average. Also note that the aggregation for the source field in the view can be different from the aggregation that you use for the parameter action.

![](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_parameters_summarydata_createaction.png)

Optionally, you could also create a highlight action for marks selected in the Options view.

![](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_parameters_summarydata_highlightaction.png)

11. Test the parameter action in the dashboard. As you select headers and marks, the reference line updates dynamically and displays the average of the values.
    
    ![Parameter action example.](/tableau/current/en-gb/public/desktop/en-gb/Img/actions_parameters_summarydata_test.gif)