---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: be7153a69fccbcdc5a7133dd05a3bb06ae779ec8886a851c380c82fdf645ac53
title: Filter Actions
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/actions_filter.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/actions_filter.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d54a202a5547e085cc08d073fa7ff5d7c2bd99bc3d2e02f034c082f8bf6117e1
description: Configure filter actions to pass data values from a source sheet to related target sheets.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Filter Actions

Filter actions send information between worksheets. Typically, a filter action sends information from a selected mark to another sheet showing related information. Behind the scenes, filter actions send data values from the relevant source fields as filters to the target sheet.

For example, consider a view showing the sales price of houses. When you select a particular house, a filter action can show all comparable houses in a different view based on sales price and square footage.

**Watch a video to see real-world examples of actions. Filter actions are covered at the 2:20 mark.** The video has outdated UI and no downloadable workbook, but the content is still relevant.

## Create or edit a filter action

1. Do either of these:
    
    - On a worksheet, select Worksheet \> Actions.
    - On a dashboard, select Dashboard > Actions.
        
        From the dropdown menu of a dashboard sheet, you can also select Use as Filter. In the Actions dialog box, "generated" appears in the default names of actions created this way.
        
        ![A menu with options for using a chart as a filter.](/tableau/current/en-gb/pro/desktop/en-gb/Img/filter_actions1.png)
2. In the Actions dialog box, click Add Action, and then select Filter. Or select an existing action, and select Edit.
    
    ![Actions window with options to add, edit or remove actions in a sheet. The Add Actions menu is expanded, and the Filter option is selected.](/tableau/current/en-gb/pro/desktop/en-gb/Img/filteraction1.png)
3. Specify a name for the action.
    
    ![Portion of the Add Filter Action dialog box with the filter name.](/tableau/current/en-gb/pro/desktop/en-gb/Img/filteraction2.png)
    
    **Tip:** If you plan to open an action from a tooltip menu, use a descriptive name so users will understand the action’s purpose. From the menu to the right of the Name box, you can [insert variables that are drawn from the values of selected fields](https://help.tableau.com/current/pro/desktop/en-gb/actions_fieldvalues_names.htm).
4. Select a source sheet or data source. If you select a data source or dashboard, you can select related sheets you want to open the action from.
    
    ![Portion of the Add Filter Action dialog box with the Source Sheets options highlighted.](/tableau/current/en-gb/pro/desktop/en-gb/Img/filteraction3.png)
5. Specify how the action runs:
    
    - Hover – Runs when you hover on marks in the view.
    - Select – Runs when you click marks in the view. If you want to avoid running the action when multiple marks are selected, also choose Single-select only.
    - Menu – Runs when you right-click (Windows) or Control-click (macOS) a mark in the view, and then click an option in the tooltip menu.
6. Select a target sheet. When you select a dashboard, you can select one or more sheets within it.
    
    ![Target Sheets section of the Add Filter Action dialog box.](/tableau/current/en-gb/pro/desktop/en-gb/Img/filteraction5.png)
7. Specify what happens when the selection is cleared in the view:
    
    - **Leave the filter** – Continues to show filtered results on the target sheets. (In web-authoring mode, this is labelled Keep filtered values.)
    - **Show all values** – Changes the filter to include all values.
    - **Exclude all values** – Changes the filter to exclude all values. This option is useful when you're building dashboards that only show some sheets if a value in another sheet is selected.
8. Specify the data that you want to show on the target sheets. You can filter on All Fields or Selected Fields.
9. If you picked Selected Fields, click a dropdown menu in the Source Field column and select a field. Then select a target data source and field.
    
    ![A table with columns for a source field, a target data source and a target field. An empty cell in the table is highlighted with text that reads "Click to add".](/tableau/current/en-gb/pro/desktop/en-gb/Img/filteraction_web.png)
    
    **Note**: Filter actions that depend on a [user function](https://help.tableau.com/current/pro/desktop/en-gb/functions_functions_user.htm), such as USERNAME(), won’t work because [row-level security](https://help.tableau.com/current/pro/desktop/en-gb/publish_userfilters.htm) restricts access to the data.

## Understanding available target fields

In the Add Filter dialog box, the fields available in the Target Field drop-down list are limited to the data type of the Source Field. For example, if you select a text field for the source, only text fields are available as targets.

If you’re connected to a relational data source, you can add sheet links across data sources even if the field names don’t match. For example, if one data source has a Latitude field and one has a Lat field, you can associate the fields by using the dropdown lists in the Add Filter dialog box. When using a multidimensional data source, the destination sheet must use the same data source as the source sheet, and the source and target field names must match. (In Tableau, multidimensional data sources are supported only in Windows.)