---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7216b95b86f531d94a9b8753b4b86597aae88ef01581974049beef63d79aaab3
title: Create and Use Parameters in Flows
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/prep/prep_parameters.md
canonical_url: https://help.tableau.com/current/prep/en-us/prep_parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dd7783f8f7e644e1c8304e31c77eda739b21fa4e25ca5cea996d52499f7e7f22
description: Create and use parameters in Tableau Prep flows.
products:
  - Tableau Prep
---
[Skip to main content](#main-content)

# Create and Use Parameters in Flows

_Supported in Tableau Prep Builder version 2021.4.1 and later and on the web in Tableau Cloud and Tableau Server version 2021.4.0 and later_

**Note**: The content in this topic applies to authoring flows in Tableau Prep Builder and on the web, unless specifically noted. For more information about authoring flows on the web, see Tableau Prep on the Web in the [Tableau Server](https://help.tableau.com/current/server/en-us/prep_web_auth.htm) and [Tableau Cloud](https://help.tableau.com/current/online/en-us/prep_web_auth.htm) help.

If you often reuse flows using different data with the same schema, you can create and apply user parameters to your flows to easily transition between scenarios. A parameter is a global placeholder value such as a number, text value, or boolean value that can replace a constant value in a flow.

Instead of building and maintaining multiple flows, you can now build one flow and use parameters to run the flow with your different data sets. For example, you can create a parameter for various sales regions, then apply a parameter value to the input file path to run the flow using just that region's data.

![Tableau Prep Builder with the "Create Parameter" dialog open. A parameter called "Regions" is being created.](/tableau/current/en-us/prep/en-us/Img/prep_parameters_add.png)

Starting in Tableau Prep Builder and Tableau Cloud version 2023.2, you can also add system parameters to the file or published data source output name to automatically add a time stamp each time you run the flow.

![Add system parameters to the file or published data source output name to automatically add a time stamp each time you run the flow.](/tableau/current/en-us/prep/en-us/Img/prep_system_parameters.png)

## Where can I apply parameters?

You can apply user Parameters to file names, paths, table names, filter expressions, and calculated fields, depending on the step type. Starting in version 2022.1.1, you can even include parameter override values when running flows using the REST API. For more information, see [Flow Methods](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_flow.htm) in the Tableau Rest API help.

You can apply system parameters (version 2023.2 and later) to output names for file and published data source output types.

The following table lists the locations where you can apply parameters for each step type.

<table style="width: 100%;" class="simple-table">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>Step type</th>
                            <th>Parameter location</th>
                        </tr>
                        <tr>
                            <td>Input</td>
                            <td>
                                <p>User parameters:</p>
                                <ul>
                                    <li>Connect to file: Use  parameters in the file name or file path</li>
                                    <li>Connect to database: Use parameters for the table name and in Custom SQL</li>
                                    <li>Expression editor: Filters </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>Output</td>
                            <td>
                                <p>User or system parameters:</p>
                                <ul>
                                    <li>Output to file: Apply user parameters to the file name or file path and starting in version 2022.1.1, to the Microsoft Excel worksheet name. Apply system parameters to the file name.</li>
                                    <li>Output to server: Apply user or system parameters to the published data source name</li>
                                    <li>Output to database: Apply user parameters to the table name and starting in version 2022.1.1, to SQL scripts that you run before or after writing the flow output to a database.</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>Clean, New Rows, Pivot, Join, Union</td>
                            <td>
                                <p>User parameters:</p>
                                <ul>
                                    <li>Expression editor: Filters and calculated field values </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>Aggregate</td>
                            <td>
                                <p>User parameters:</p>
                                <ul>
                                    <li>Expression editor: Filters</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>Script</td>
                            <td>
                                <p>User parameters:</p>
                                <ul>
                                    <li>Expression editor: Filters and calculated field values </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>Prediction</td>
                            <td>
                                <p>User parameters:</p>
                                <ul>
                                    <li>Expression editor: Filters and calculated field values </li>
                                </ul>
                            </td>
                        </tr>
                    </tbody>
                </table>

## Create user parameters

User parameters are specific to the flow where they are used. Create parameters from the top menu, then define the values that apply to them. You can also define parameters that accept all values, which means any flow user can enter any value when running the flow.

You can make flow parameter values required or optional. When running the flow, users are prompted to enter the parameter values. Required parameter values must be entered before the user can run the flow. Optional parameter values can be entered or you can accept the current (default) value. The parameter values are then applied to the flow run everywhere that parameter is used.

**Note**: To run or schedule flows that include parameters on Tableau Server or Tableau Cloud, your administrator must enable the Flow Parameter settings on your server. For more information, see **Create and Interact with Flows on the Web** in the [Tableau Server](https://help.tableau.com/current/server/en-us/web_author_flows.htm#flow-parameters) or [Tableau Cloud](https://help.tableau.com/current/online/en-us/web_author_flows.htm#flow-parameters) help.

1. From the top menu, click the Parameter ![The Tableau Prep parameters icon.](/tableau/current/en-us/prep/en-us/Img/prep_parameter_icon.png) icon, then click Create Parameter.
    
    ![The "Create a Parameter" dialog box with the description "Define variables that users can specify when running flows on Tableau Prep Builder or on the web." The"Create Parameter" button is selected.](/tableau/current/en-us/prep/en-us/Img/prep_parameters_create.png)
2. In the Create Parameter dialog, enter a name and a description (optional). The parameter name must be unique. This is the value that shows in the user interface when you add a parameter.
    
    If you include a description, users can see this information on hover (starting in version 2022.1.1) in the parameters list and where parameters are used.
    
    ![The “Create Parameter" dialog box is open, and a parameter named “Regions” is being created. The description is “Sales regions,” the data type is “String,” and the current value is “South.” The allowable values is set to “List.” The “Require selection at run time” box is checked. ](/tableau/current/en-us/prep/en-us/Img/prep_parameters_create2.png)
3. Select one of the following data types. Parameter values must match the data type that you select.
    - Number (whole or decimal)
    - String
    - Boolean
4. Specify the Allowable values.  These are the values that users can enter in the parameter.
    - All: This option lets users type in any value for the parameter, even when running the flow.
        
        **Note**: Using this option for parameters that can be used in input and output steps can be a security risk. For example, Custom SQL queries that allow any value to be entered can expose your data assets to SQL injection attacks.
    - List: Enter a list of values that users can choose from when applying the parameter. To enter multiple values, press **Enter** after each entry.
5. (optional) Select Require selection at run time (Prompt for value at run time in prior releases). This makes the parameter required. The user is required to enter a value when running or scheduling the flow.
6. Enter a Current value. This is a required value and acts as a default value for the parameter.
    - All: Enter a value.
    - List: Tableau uses the first value in your list. Use the drop-down option to change it.
    - Boolean: Select True or False.
7. Click OK to save the parameter.

### Change the user parameter default value

When you create a user parameter, you have to specify a current (default) value. If a parameter is included in a flow, this value is used to:

- Run Custom SQL queries defined in an input step.
- Fill in optional parameters that aren't specified at run time.
- Replace the parameter as a static value in saved steps (version 2022.1.1 and later).
- Replace the parameter as a static value in file paths when publishing flows with packaged data sets.

You can change the value at any time. From the top menu you can edit the parameter or use the Set button on the parameter list. From within the flow, you can use the Set button anywhere the parameter is applied. When you do this, it resets the parameter's current (default) value everywhere that parameter is used, even in Custom SQL queries.

#### Edit user parameters

1. From the top menu, click the Parameter![The Tableau Prep parameters icon.](/tableau/current/en-us/prep/en-us/Img/prep_parameter_icon.png) icon.
2. Click Edit parameter.
3. In the Edit Parameter dialog, make any changes, then click OK.
    
    ![The “Edit Parameter" dialog box is open, and a parameter named “Regions” is being edited. The description is “Sales regions,” the data type is “String,” and the current value is “Central.” The allowable values is set to “List.” The “Require selection at run time” box is checked.](/tableau/current/en-us/prep/en-us/Img/prep_parameters_edit2.jpg)

#### Reset user parameter default values

To quickly reset the parameter default value, use the Set button. The button shows you a count indicating the number of places in the flow where the parameter is used.

To highlight the steps in the flow that use the parameter, click View in flow on the parameter dialog. If there is only one place the parameter is used, you are taken directly to that step with the profile pane opened.

1. Do one of the following:
    - From the top menu, select the Parameter![The Tableau Prep parameters icon.](/tableau/current/en-us/prep/en-us/Img/prep_parameter_icon.png) icon. Use this option to reset parameter values used anywhere in the flow, or when used in filters and calculated fields.
        
        ![The “Parameter” dialog is open, and the “String Any” description is “CoffeeChain.” The “View in flow” option shows it exists in 4 flows. The “String List” description is “North,” and the “View in flow” option shows it exists in 5 flows.](/tableau/current/en-us/prep/en-us/Img/prep_parameters_edit3.jpg)
    - Select the parameter where it is applied in the flow. You can use this option for parameters used in file names, file paths, table names, custom SQL, and pre and post SQL scripts.
        
        ![A dialog box with the Region set to Central.](/tableau/current/en-us/prep/en-us/Img/prep_parameters_set2.png)
2. Select or enter the parameter value.
3. Select Set to apply the change.

## Apply parameters to your flow

After you create user parameters, you can apply them to various places throughout your flow, depending on the step type. When the flow is run, the parameter values are applied to that flow run to produce the output for the specific data scenario.

System parameters (version 2023.2 and later) are automatically generated when you run the flow. Simply apply them to your output step name and every time the flow is run, the parameter is dynamically updated with the flow run start date or time.

### Apply parameters to input steps

In an Input step you can use user parameters to replace a file name, sections of your file path, a database table name, or when using Custom SQL.

#### File name or file path

_This option is not available when editing or authoring flows on the web._

You can include user parameters in your file path with some exceptions. Starting in version 2022.1.1, you can also see a preview of the parameter values.

**Exceptions**

- Starting in version 2022.1.1, you can schedule and run flows on the web that include parameters in the input file path. If using an earlier version, run flows in Tableau Prep Builder or from the command line.
- To include parameters in the file path when publishing flows to the web, a direct file connection is required. Otherwise, the parameter is converted to a static value using the Current value.
    
    **Note**: Direct file connections require that the file locations are included in your organization's safe list. For more information see [Safe List Input and Output Locations](https://help.tableau.com/current/server/en-us/prep_conductor_configure_network_shares.htm) in the Tableau Server help.

**Apply a user parameter to a file name or path**

1. In the Settings tab, in the file path, place your cursor in the location where you want to add the parameter.
2. Select the parameter ![The Tableau Prep parameters icon.](/tableau/current/en-us/prep/en-us/Img/prep_parameter_icon.png) icon and select your parameter.
    
    ![The “Settings” tab is selected, and the “Parameter” icon is chosen. The options listed are “Regions” and “Sales Year”](/tableau/current/en-us/prep/en-us/Img/prep_parameters_file2.png)
3. View a preview of the parameter value. The current (default) value is shown in the preview. You'll be prompted to select or enter the parameter value when you run the flow.
    
    ![The “Settings” tab is selected, and the Connection Details, including the file location, is displayed.](/tableau/current/en-us/prep/en-us/Img/prep_parameters_file_preview.jpg)

#### Database table

When using user parameters in table names, the entire table name must be the parameter. Using parameters for parts of a table name is not currently supported.

**Note**: Using a parameter for a table name in a Google BigQuery input connection is not yet supported.

1. In the Settings tab, in the Table field, click the drop-down menu.
2. Select Use Parameter, then select the parameter from the list.
    
    ![The Table field lists possible Returns.](/tableau/current/en-us/prep/en-us/Img/prep_parameters_table.png)

#### Custom SQL

1. In the Connections pane, click Custom SQL.
2. In the Custom SQL tab, type or paste the query into the text box.
3. Select the parameter ![The Tableau Prep parameters icon.](/tableau/current/en-us/prep/en-us/Img/prep_parameter_icon.png) icon and select your parameter.
    
    ![The “Custom SQL” tab is selected, showing a SQL query editor with the query "SELECT \* FROM \[dbo\]. \[Orders\] WHERE \[Orders\]." ](Img/prep_parameters_CustomSQL.png)
4. Select Run to run your query. You won't be prompted to enter a parameter value until you run the flow. Instead the query will run initially using the parameter's Current value.
    
    **Note**: If the parameter is used elsewhere in the flow and the Current Value is reset, that change can impact your query.

### Apply user parameters to output steps

In an Output step you can apply user parameters to the following places:

- File name
- Sections of your file path
- Published data source name
- Database table name
- Microsoft Excel worksheet name (version 2022.1.1 and later)
- Custom SQL scripts that run before or after writing flow output data to a database (version 2022.1.1 and later)

#### File name or file path

_This output option is not available when creating or editing flows on the web_

1. In the Output pane, select File from the Save output to drop-down list.
2. In the Name or Location field, click the parameter ![The Tableau Prep parameters icon.](/tableau/current/en-us/prep/en-us/Img/prep_parameter_icon.png) icon and select your parameter.
    
    For file path, place your cursor in the location where you want to add the parameter.
    
    ![The “Save output to” dialog is set to “File.”](/tableau/current/en-us/prep/en-us/Img/prep_parameters_output_file_name2.png)
    
    When you run the flow you'll be prompted to enter your parameter values.

#### Published data source name

1. In the Output pane, in the Save output to drop-down list, select Published data source.
2. In the Name field, click the parameter ![The Tableau Prep parameters icon.](/tableau/current/en-us/prep/en-us/Img/prep_parameter_icon.png) icon and select your parameter.
    
    ![The “Save output to” dialog is open. The “Parameter” icon has been chosen, and a menu to choose the parameter is open. ](/tableau/current/en-us/prep/en-us/Img/prep_parameters_output_pds_name.png)
    
    When you run the flow you'll be prompted to enter your parameter values.

#### Database table and Before and After Custom SQL

1. In the Output tab, in the Save output to drop-down list, select Database table.
2. In the Table field, select Use Parameter, then select the parameter from the list.
    
    ![The “Save output to” dialog is set to “Database table.” The Table option is open, and “Use Parameter” is selected.](/tableau/current/en-us/prep/en-us/Img/prep_parameters_output_table_name.png)
3. (Optional) Click on the Custom SQL tab. Starting in version 2022.1.1, you can enter a SQL script with parameters to run Before and After the data is written to the table. To include a parameter, click Insert Parameter, and select your parameter.
    
    For more information about using SQL scripts when writing output to a database, see [Save flow output data to external databases](https://help.tableau.com/current/prep/en-us/prep_save_share.htm#write_to_DB).
    
    **Note**: Parameters used in SQL scripts must be manually deleted. See [Manually delete user parameters](#delete_earlier_version) for more information.
    
    ![The “Save output to” option is set to “Database table”. The “Custom SQL” tab is selected, and a parameter is being inserted.](/tableau/current/en-us/prep/en-us/Img/prep_parameters_before_after_sql.jpg)
    
    When you run the flow you'll be prompted to enter your parameter values.

### Apply system parameters to output steps

In an Output step you can apply date and time system parameters to the following places:

- File name
- Published data source name

#### File name

_This output option is not available when creating or editing flows on the web_

1. In the Output pane, select File from the Save output to drop-down list.
2. In the Name field, click the parameter ![The Tableau Prep parameters icon.](/tableau/current/en-us/prep/en-us/Img/prep_parameter_icon.png) icon and select from the following run date or run time parameters. You can combine multiple system parameters to create whatever time stamp you need.
    
    **Run date**
    
    - Date: YYYY-MM-DD, YYYMMDD, DD-MM-YYYY
    - Month: Month Name, Month Number
    - Week Number
    - Quarter Number
    - Year Number
    
    Run time
    
    - YYYY-MM-DD\_HH-MM-SS (24 hour)
    - YYYYMMDD\_HHMMSS (24 hour)
    
    When you run the flow Tableau Prep applies the flow start run time using your local time zone or the server time zone.

#### Published data source name

1. In the Output pane, in the Save output to drop-down list, select Published data source.
2. In the Name field, click the parameter ![The Tableau Prep parameters icon.](/tableau/current/en-us/prep/en-us/Img/prep_parameter_icon.png) icon and select from the following run date or run time parameters. You can combine multiple system parameters to create whatever time stamp you need.
    
    **Run date**
    
    - Date: YYYY-MM-DD, YYYMMDD, DD-MM-YYYY
    - Month: Month Name, Month Number
    - Week Number
    - Quarter Number
    - Year Number
    
    Run time
    
    - YYYY-MM-DD\_HH-MM-SS (24 hour)
    - YYYYMMDD\_HHMMSS (24 hour)
    
    When you run the flow Tableau Prep applies the flow start run time using your local time zone or the server time zone.

### Apply user parameters to filter calculations

Use user parameters to filter data throughout your flow. Filter your data set in the input step or apply filter parameters at the step or field value level. For example use a filter parameter to only input data for a specific region or filter data in a step to a specific department.

**Note**: Starting in version 2022.1, you can use copy and paste to reuse filter calculations with parameters in other flows when the same parameter exists with the same name and data type.

1. From the Input step or toolbar on the profile pane, click Filter Values. To add a parameter filter to a field, from the More options![The More Options menu represented by 3 dots.](/tableau/current/en-us/prep/en-us/Img/prep_moreoptions_icon.png)menu select Filters > Calculation.
2. In the Add Filter calculation editor, type the name of the parameter to select it from the list (the parameter shows in purple), then click Save to save your filter.
    
    ![The “Add Filter” dialog box with the calculation "\[Region\]=\[Regions\]".](Img/prep_parameters_filter.png)
    
    When you run the flow you'll be prompted to enter your parameter values.

### Apply user parameters to calculated fields

Use user parameters to replace constant values in calculations that you use throughout your flow. You can apply calculation parameters at the step or field value level.

**Note**: Starting in version 2022.1, you can use copy and paste to reuse calculations with parameters in other flows when the same parameter exists with the same name and data type.

1. From the toolbar on the profile pane, click Create Calculated Field. To add a parameter to a calculation on a field, from the More options![The More Options menu represented by 3 dots.](/tableau/current/en-us/prep/en-us/Img/prep_moreoptions_icon.png)menu select Create Calculated Field > Custom Calculation.
2. In the Add Field calculation editor, enter your calculation, type the name of the parameter to select it from the list, then click Save to save your calculation.
    
    ![The “Add Field” dialog is open. The “Field Name” is “In Year of Sale?” The calculation area shows the formula YEAR(\[Order Date\]) = \[year of Sale\]. The dialog confirms the calculation is valid, and this returns the year of a given date as an integer. ](Img/prep_parameters_calc.png)
    
    When you run the flow you'll be prompted to enter your parameter values.

## Delete user parameters

To delete user parameters that you no longer need, click Delete Parameter in the Edit Parameter dialog. This removes any instance of the parameter used throughout the flow and replaces it with the parameter's Current value. This action can't be undone.

**Note**: The options to delete parameters in a flow vary depending on your version. Use the instructions below for version 2022.1 and later. Use [Manually delete user parameters](#delete_earlier_version) for previous versions and to delete parameters used in Custom SQL scripts that run before or after writing output to a database.

1. From the top menu, click the parameter ![The Tableau Prep parameters icon.](/tableau/current/en-us/prep/en-us/Img/prep_parameter_icon.png) icon drop-down menu, then click Edit parameter for the parameter you want to delete.
2. In the Edit Parameter dialog, click Delete Parameter.
    
    ![The “Edit Parameter” dialog is open, and the “Delete Parameter” button is selected. ](/tableau/current/en-us/prep/en-us/Img/prep_parameters_delete.png)
3. In the confirmation dialog, click Delete Parameter again. You can click View in flow to highlight the steps and investigate where the parameter is used before you delete it.
    
    ![The  "Delete Parameter" confirmation dialog is open, and the description says "Are you sure you want to delete the parameter? 2 instances of the parameter will be removed from the flow and replaced with the current value 'South'." The dialog box displays the parameter name "Region," and the option to view the 2 instances of the parameter is selected.](/tableau/current/en-us/prep/en-us/Img/prep_parameters_delete3.jpg)

Manually delete user parameters

_Applies to version 2021.4.4 and earlier and parameters used in pre and post Custom SQl scripts_

Before you can delete a user parameter from your parameters list, you must first find and remove all instances of the parameters from your flow, even from the Changes pane.

1. From the top menu, click the parameter ![The Tableau Prep parameters icon.](/tableau/current/en-us/prep/en-us/Img/prep_parameter_icon.png) icon drop-down menu.
2. For the parameter that you want to delete, click View in flow to find all instances where the parameter is used in the flow.
    
    If the parameter is not used anywhere in the flow skip to step 4.
3. For each step where the parameter is used, remove the parameter, including deleting any changes listed in the Changes pane.
4. From the top menu, click the parameter ![The Tableau Prep parameters icon.](/tableau/current/en-us/prep/en-us/Img/prep_parameter_icon.png) icon drop-down menu and for the parameter you want to delete, click Edit parameter.
5. In the Edit Parameter dialog, click Delete Parameter.
    
    ![The “Edit Parameter” dialog is open, and the “Delete Parameter” button is selected. ](/tableau/current/en-us/prep/en-us/Img/prep_parameters_delete.png)
    
    The parameter will be replaced with the parameter's Current value.

## Run flows with parameters

Running flows that include parameters is the same as running flows that don't have them, except that users are prompted to enter user parameter values at run time or when adding the flow to a schedule in Tableau Server or Tableau Cloud.

System parameters are applied automatically when the flow is run.

If a user parameter is marked as a required, users must enter a value before they can run the flow. If a parameter is optional, users can enter a value or accept the parameter's Current value by default.

Required parameters are those that have the Require selection at run time (Prompt for value at run time in prior releases) check box selected.

![The Tableau Edit Parameter dialog box with options to define the "Region" parameter. The “Require selection at runtime” box is checked.](/tableau/current/en-us/prep/en-us/Img/prep_parameter_required.png)

If you run flows using the command line interface and want to override the current (default) parameter values, create a parameters override .json file and include the -p --parameters syntax in your command line. For more information, see [Refresh flow output files from the command line](https://help.tableau.com/current/prep/en-us/prep_run_commandline.htm).

### Run flows manually

When you run a flow from Tableau Prep Builder or manually in Tableau Server or Tableau Cloud, the Parameters dialog opens when you click Run.

1. Enter or select the user parameter values. If there are optional parameters in the flow, you can enter the values at this time or accept the current (default) parameter value.
2. Click Run Flow to run the flow.

![The "Parameters dialog with two required parameters: Regions and Years](/tableau/current/en-us/prep/en-us/Img/prep_parameters_required_run.png)

For more information about running flows, see [Publish a Flow to Tableau Server or Tableau Cloud](https://help.tableau.com/current/prep/en-us/prep_conductor_publish_flow.htm#run_flows).

### Run flows on a schedule

When you schedule flows to run on Tableau Server or Tableau Cloud, you will need to enter any required user parameter values when scheduling the flows.

1. On the New Tasks or Linked Tasks tab, in the Set Parameters section, enter or select the parameter values. If there are optional parameters in the flow, you can enter the values at this time or leave the field empty to use the current (default) parameter value.
2. Click Create Tasks to schedule your flow.