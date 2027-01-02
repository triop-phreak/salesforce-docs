---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fb464b5c9adedd359ac4d7741cc63cb796a34c859bf060ce91034d82bfa3d18e
title: Refresh Flow Data Using Incremental Refresh
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/prep/prep_incremental_refresh.md
canonical_url: https://help.tableau.com/current/prep/en-us/prep_incremental_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 55668d35ca9cf766a03f2c25e962cb517792dc85adb11295ba92966b88f08b32
description: Refresh flow data using incremental refresh in Tableau Prep.
---
[Skip to main content](#main-content)

# Refresh Flow Data Using Incremental Refresh

**Note**: Starting in version 2020.4.1, you can now create and edit flows in Tableau Server and Tableau Cloud. The content in this topic applies to all platforms, unless specifically noted. For more information about authoring flows on the web, see [Tableau Prep on the Web](https://help.tableau.com/current/server/en-us/prep_web_auth.htm) in the Tableau Server help.

Starting in Tableau Prep Builder version 2020.2.1 and on the web, you can configure your flow inputs and outputs to refresh incrementally so that only the new rows are retrieved and processed when the flow runs, saving you time and resources.

For example, if your flow includes transaction data that updates daily, you can set up incremental refresh to retrieve and process only the new transactions every day, then run a full refresh weekly or monthly to refresh all of your flow data.

## Incremental refresh requirements and limitations

### Requirements

To run your flow using incremental refresh, Tableau Prep needs the following information:

- The field that detects new rows in the input table.
- The field to use to compare the last processed values in the flow output with the values in the input to determine which rows are new. For more information, see [Incremental refresh with Append](#refreshAppend).
- How you want to write the new data to your tables. You can either add new data to your existing tables, overwrite your table data with the new data, or starting in Tableau Prep Builder version 2020.3.1 and on the web, replace data in an existing table.

### Limitations

- Tableau Prep version 2021.1.2 or later is required when running incremental refresh on flow inputs using the Salesforce connector.
- Incremental refresh is not currently supported when writing flow outputs to Microsoft Excel, Amazon S3, CRM Analytics, or Databricks.
- Outputs .csv files only supports Create table.
- Outputs to local or published .hyper extracts only supports Append to table.

## Flow refresh options

Tableau Prep enables you to select how your data is refreshed and how your tables are updated with the flow output. The following table describes the different options and their benefits.

<table style="width: 100%;" class="simple-table">
                    <colgroup><col>
                    <col>
                    <col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>Refresh Combination</th>
                            <th>Data Processed</th>
                            <th>Table Update </th>
                            <th>Benefits</th>
                        </tr>
                        <tr>
                            <td><span class="uicontrol">Full Refresh</span> + <span class="uicontrol">Create Table</span></td>
                            <td>All</td>
                            <td>Create or overwrite the existing table with the full data set.</td>
                            <td>
                                <p>Refresh all the data on every flow run.</p>
                            </td>
                        </tr>
                        <tr>
                            <td><span class="uicontrol">Full Refresh</span> + <span class="uicontrol">Append to Table</span></td>
                            <td>All</td>
                            <td>Add new rows to the existing table.</td>
                            <td>Keep track of both new and existing data on every flow run. <span class="uicontrol">Append to table</span> isn't available for .csv  output types.</td>
                        </tr>
                        <tr>
                            <td><span class="uicontrol">Full Refresh</span> + <span class="uicontrol">Replace data</span> </td>
                            <td>All</td>
                            <td>Replace rows in the existing table.</td>
                            <td>Maintain your existing table schema structure but replace all the data with every flow run.</td>
                        </tr>
                        <tr>
                            <td><span class="uicontrol">Incremental Refresh</span> + <span class="uicontrol">Create Table</span></td>
                            <td>New rows only</td>
                            <td>Create or overwrite the existing table with only the new rows.</td>
                            <td>
                        Create a new table with only the new rows as the complete data set.
						<p>If the output data source doesn't exist or can't be connected to when the flow runs, the flow will fail. A full refresh is necessary to create the output before it can be used incrementally.</p></td>
                        </tr>
                        <tr>
                            <td><span class="uicontrol">Incremental Refresh</span> + <span class="uicontrol">Append to Table</span></td>
                            <td>New rows only</td>
                            <td>Add the new rows to the existing table.</td>
                            <td>
                                <p>Add  only the new rows to the existing table.  <span class="uicontrol">Append to table</span> isn't available for .csv  output types. See <a href="#refreshAppend" class="xref">Incremental refresh with Append</a>.</p>
                            </td>
                        </tr>
                        <tr>
                            <td><span class="uicontrol">Incremental Refresh</span> + <span class="uicontrol">Replace data</span> </td>
                            <td>New rows only</td>
                            <td>Replace all rows in the existing table with only the new rows.</td>
                            <td>Maintain your existing table schema structure, but replace  all the data with  only the new rows, making this your complete data set.</td>
                        </tr>
                    </tbody>
                </table>

## Configure incremental refresh

To configure your flow to use incremental refresh, you need to specify settings on both the Input steps and the Output steps where you want to use this option. In the Input step, specify how Tableau Prep will find your new rows. In the Output step, specify how the new rows are written to your table. When you run the flow, you can select either a full or incremental refresh type.

> [!TIP]
> 
> After you configure your input and output steps for incremental refresh, you can preserve your configurations and reuse them. Copy and paste the steps to use them elsewhere in your current flow or in Tableau Prep Builder, use Save Steps as Flow to save the selected steps to a local file or to your server to reuse the steps in other flows. For more information about copying, pasting or reusing steps, see [Copy steps, actions and fields](https://help.tableau.com/current/prep/en-us/prep_copy_reuse_steps.htm).

1. In the flow pane, select the input step that you want to configure for incremental refresh.
2. In the Input pane on the Settings tab, under the Incremental Refresh (Set up Incremental Refresh section in prior versions), set the following options:
    
    - Select Enable incremental refresh (Enable in prior versions).
    - Input field (Identify new rows using field in prior versions): Select the field that you want to refresh in your input data. This field must be assigned a data type of Number (whole), Date, or Date & Time. Currently, you can only select a single field.
        
        **Note**: You can remove or rename this field later in the flow, as long as the field you specify in the Output field (Field name in output in prior versions) can be used to compare this field with the latest output to find new rows.
    - Output: Select the output that is related to your input and that includes the field that will be used to compare rows.
    - Output field (Field name in output in prior versions): Select the field to use to compare the last processed values in the flow output with the values in the input to find new rows. This field must have the same data type and name as the field you specified in the Input field (Identify new rows using field in prior versions).
        
        ![Input step settings with Incremental Refresh section highlighted. ](/tableau/current/en-us/prep/en-us/Img/prep_incremental_input.png)
    
    ### Incremental refresh with Append
    
    Incremental refresh first searches for the existing maximum value of the incremental field in the output. It then filters the rows from the input to add only rows with a value larger in the incremental field. For example:
    
    Existing table:
    
    <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 297px;"><col></colgroup><tbody><tr><td>Col1</td><td>Col2</td></tr><tr><td>ID 5</td><td>Row 5</td></tr></tbody></table>
    
    Append new rows to the table based on col1:
    
    <table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td>Col1</td><td>Col2</td></tr><tr><td>ID 1</td><td>NewRow1</td></tr><tr><td>ID 6</td><td>NewRow6</td></tr></tbody></table>
    
    - NewRow1 is not added.
    - NewRow6 is added.

## Configure write options

To finish setting up incremental refresh, set your output Write Options to specify how the new rows are written to your tables. All outputs that are related to the configured input step have a default write option selected, but you can change it to a supported option.

You can output your rows to a file (Tableau Prep Builder only), a published data source or a database. Some databases have data restrictions or requirements. For more information about database restrictions and requirements, see [Save flow output data to external databases](https://help.tableau.com/current/prep/en-us/prep_save_share.htm#save-flow-output-data--to-external-databases).

By default, outputs to local or published .hyper extracts are set to Append to table. Outputs to .csv file types are set to Create table.

1. In the flow pane, select the output step that you want to configure for incremental refresh.
2. In the Output pane, in the Write Options section, view the default write option and make any changes as needed.
    
    - Create table: This option creates a new table or replaces the existing table with the new output.
    - Append to table: This option adds the new data to your existing table.  If the table doesn't already exist, a new table is created when the flow is first run and subsequent runs will add new rows to this table. Not available for .csv output types. For more information about supported refresh combinations, see [Flow refresh options](#refresh-options)
    - Replace data (Tableau Prep Builder version 2020.3.1 and later and on the web): This option is available when you want to write your output back to an existing table in a database. It replaces the data in the database table with the flow data, but maintains the table schema structure.
    
    ![Save output to menu with Append to table option selected. ](/tableau/current/en-us/prep/en-us/Img/prep_incremental_output4.png)

## Run your flow

You can run individual flows using incremental refresh in Tableau Prep Builder, on the web, or from the command line. For information about running your flow from the command line, see [Run the flow with incremental refresh enabled](https://help.tableau.com/current/prep/en-us/prep_run_commandline.htm#incremental-refresh).

If you have Data Management with Tableau Prep Conductor enabled, you can run your flow using incremental refresh using a schedule on Tableau Server or Tableau Cloud.

**Note**: In prior version, write options are set in Tableau Prep Builder and can't be changed when running your flow in Tableau Server or Tableau Cloud. Starting in Tableau Server and Tableau Cloud version 2020.4, you can edit the flow directly in the web. For more information about using Tableau Prep On the web see see [Tableau Prep on the Web](https://help.tableau.com/current/server/en-us/prep_web_auth.htm) in the Tableau Server help.

Before you can run your flow using incremental refresh, you'll need to first run a full refresh to create the output data source in your output location. Subsequent flow runs can then use the incremental refresh process and retrieve and process only the new rows unless incremental refresh configuration data is missing or the existing output is removed.

To run a full refresh select Full refresh from the drop-down button on the top menu or Output pane, or click the Run Flow button on the flow.

- To run the flow in Tableau Prep using incremental refresh, select Incremental refresh from one of the following locations:
    - From the top menu, click the drop-down option on the Run button.
        
        ![A window that allows you to choose between a full or incremental refresh, with incremental refresh highlighted.](/tableau/current/en-us/prep/en-us/Img/prep_incremental_run_menu.png)
    - From the Output pane, click the drop-down option on the Run Flow button.
        
        ![A dialog box presenting the options "Full refresh" and "Incremental refresh" for executing a data flow.](/tableau/current/en-us/prep/en-us/Img/prep_incremental_run_button.png)
    - From the Flow pane, click the drop-down on the Run button next to the Output step.
        
        ![A dialog box with options to create a table using full refresh or incremental refresh.](/tableau/current/en-us/prep/en-us/Img/prep_incremental_run_menu_flow.png)
    
    If one input with incremental refresh enabled is associated with multiple outputs, those outputs must be run together and must use the same refresh type. When you run your refresh in Tableau Prep, a dialog shows letting you know that you must run both outputs together.
    
    ![Run flow (incremental refresh) dialog with a table containing output and refresh type and Run Flow button.](/tableau/current/en-us/prep/en-us/Img/prep_incremental_warning1.png)