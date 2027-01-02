---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f4d1145e1c11a7a4ad0c43f8095351806f3802480f602fb1479ddee58d135a50
title: Save and Share Tableau Prep Work
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/prep/prep_save_share.md
canonical_url: https://help.tableau.com/current/prep/en-us/prep_save_share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4bc0f757388d0e73891c14b167f646bf16f824c9fc2927a2a1b51695af0bd960
description: Save and share Tableau Prep work, including extracts and published data sources.
---
[Skip to main content](#main-content)

# Save and Share Your Work

> [!WARNING]
> 
> As of October 14, 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

At any point in your flow you can manually save your work, or let Tableau automatically do it for you when creating or editing flows on the web. When working with flows on the web, there are a few differences.

For more information about authoring flows on the web, see **Tableau Prep on the Web** in the [Tableau Server](https://help.tableau.com/current/server/en-us/prep_web_auth.htm) and [Tableau Cloud](https://help.tableau.com/current/online/en-us/prep_web_auth.htm) help.

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 50%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>Tableau Prep Builder</th>
                            <th>Tableau Prep on the web</th>
                        </tr>
                        <tr>
                            <td>
                                <ul>
                                    <li>View a preview of the data in your flow in <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>.</li>
                                    <li>Include direct file connections in your flow input or package your files and publish the packaged flow to your server.</li>
                                    <li>Output your flow to a file, published data source, or to a database.</li>
                                </ul>
                            </td>
                            <td>
                                <ul>
                                    <li>Create and edit flows on the web.</li>
                                    <li>Upload files for your flow inputs and connect to various data sources. </li>
                                    <li>Output your flow to a published data source or to a database. </li>
                                </ul>
                            </td>
                        </tr>
                    </tbody>
                </table>

To keep data fresh you can manually run your flows from Tableau Prep Builder or from the command line. You can also run flows published on Tableau Server or Tableau Cloud manually or on a schedule. For more information about running flows, see [Publish a Flow to Tableau Server or Tableau Cloud](https://help.tableau.com/current/prep/en-us/prep_conductor_publish_flow.htm#run_flows).

## Save a flow

In Tableau Prep Builder, you can manually save your flow to back up your work before performing any additional operations. Your flow is saved in the Tableau Prep flow (.tfl) file format.

You can also package your local files (Excel, Text Files, and Tableau extracts) with your flow to share with others, just like packaging a workbook for sharing in Tableau Desktop. Only local files can be packaged with a flow. Data from database connections, for example, aren't included.

In web authoring, local files are automatically packaged with our flow. Direct file connections aren't yet supported.

Flow performance settings (such as Query Optimization and Collation rules configured in the Performance Settings dialog) are saved in the flow definition file (.tfl / .tflx). For more information about this setting, see [Optimize Flow Performance](https://help.tableau.com/current/prep/en-us/prep_optimize_performance.htm).

When you save a packaged flow, the flow is saved as a Packaged Tableau Flow File (.tflx).

- To manually save your flow, from the top menu, select File > Save.
- In Tableau Prep Builder, to package your data files with your flow, from the top menu, do one of the following:
    - Select File > Export Packaged Flow
    - Select File > Save As. Then in the Save As dialog, select Packaged Tableau Flow Files from the Save as type drop down menu.

### Automatically save your flows on the web

If you create or edit flows on the web, when you make a change to the flow (connect to a data source, add a step, and so on) your work is automatically saved every few seconds as a draft so you won't lose your work.

You can only save flows to the server you’re currently signed into. You can't create a draft flow on one server and try to save or publish it to another server. If you want to publish the flow to a different project on the server, use the File > Publish As menu option, then select your project from the dialog.

Draft flows can only be seen by you until you publish them and make them available to anyone who has permissions to access the project on your server. Flows in a draft status are tagged with a Draft badge so you can easily find your flows that are in progress. If the flow has never been published, a Never Published badge is shown next to the Draft badge.

![A table of flows by name and status, such as draft or never published.](/tableau/current/en-us/prep/en-us/Img/prep_save_drafts.png)

After a flow is published and you edit and republish the flow, a new version is created. You can see a list of flow versions in the Revision History dialog. From the Explore page, click the ![The More Options menu represented by 3 dots.](/tableau/current/en-us/prep/en-us/Img/prep_moreoptions_icon.png) **Actions** menu and select Revision History.

For more information about managing revision history, see [Work with Content Revisions](https://help.tableau.com/current/pro/desktop/en-us/qs_revision_history.htm) in the Tableau Desktop help.

**Note**: Autosave is enabled by default. It’s possible, but not recommended, for administrators to disable autosave on a site. To turn off autosave, use the Tableau Server REST API method "Update Site" and set the `flowAutoSaveEnabled` attribute to false. For more information, see [Tableau Server REST API Site Methods: Update Site](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_sites.htm#update_site).

### Automatic file recovery

By default, Tableau Prep Builder automatically saves a draft of any open flows if the application freezes or crashes. Draft flows are saved in your Recovered Flows folder in your My Tableau Prep repository. The next time you open the application, a dialog is shown with a list of the recovered flows to select from. You can open a recovered flow and continue where you left off, or delete the recovered flow file if you don't need it.

**Note**: If you have recovered flows in your Recovered Flows folder, this dialog shows every time you open the application until that folder is empty.

![The File recovery dialog showing a single recovered file named "Superstore," last modified on August 7, 2020.](/tableau/current/en-us/prep/en-us/Img/prep_filerecovery.png)

If you don't want this feature enabled, as an Administrator, you can turn it off during install or after install. For more information about how to turn off this feature, see [Turn off file recovery](https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_setting_changes.htm#turn-off-autosave-tableau-desktop-only) in the Tableau Desktop and Tableau Prep Deployment Guide.

### Recover deleted flows

_Supported in Tableau Prep Web Authoring in Tableau Cloud and Tableau Server version 2025.3 and later._

In web authoring, you can retrieve previously deleted flows from the Recycle Bin. If Recycle Bin is turned on, instead of being permanently deleted, flows are temporarily moved to the recycle bin where you can retrieve or permanently delete them. Flows in a draft state are still permanently deleted. For more information about Recycle Bin, see [Recycle Bin](https://help.tableau.com/current/online/en-us/recycle_bin.htm).

**Note**: This feature is not available in Tableau Prep Builder.

The following is required to use this feature:

- **Permissions**: You must be assigned the role of Site Administrator, Server Administrator, Creator, or Explorer (can publish).
- **Site setting**: Recycle bin is turned on for your site
- **Flow status**: Flow must be published.

The length of time that flows are stored in the Recycle Bin is set by your administrator.

#### Recover a flow

1. From the Home page, expand the side pane, and then select Recycle Bin.
2. On the Recycle Bin page, select Flows from the Content Type drop-down menu.
    
    ![Recycle Bin page, drop-down-menu options showing Flows selected.](/tableau/current/en-us/prep/en-us/Img/prep_recycle_bin_content_type.png)
3. Select the More actions menu for the flow that you want to restore, and then select Restore.
    
    ![Recycle Bin page showing the flow's More Actions menu to restore a deleted flow.](/tableau/current/en-us/prep/en-us/Img/prep_recycle_bin_restore_menu.png)
4. Select a project as the restore location.
    
    ![Restore dialog where you select a project to restore the deleted flow to from the Recycle Bin.](/tableau/current/en-us/prep/en-us/Img/prep_recycle_bin_restore_dialog.png)
5. Select Restore.

## View flow output in Tableau Desktop

**Note**: This option isn’t available on the web.

Sometimes when you’re cleaning your data you might want to check your progress by looking at it in Tableau Desktop. When your flow opens in Tableau Desktop, Tableau Prep Builder creates a permanent Tableau .hyper file and a Tableau data source (.tds) file. These files are saved in your Tableau repository in the Datasources file so you can experiment with your data at any time.

When you open the flow in Tableau Desktop, you can see the data sample that you’re working with in your flow with the operations applied to it, up to the step that you selected.

**Note**: While you can experiment with your data, Tableau only shows you a sample of your data and you won't be able to save the workbook as a packaged workbook (.twbx). When you’re ready to work with your data in Tableau, create an output step in your flow and save the output to a file or as a published data source, then connect to the full data source in Tableau.

To view your data sample in Tableau Desktop do the following:

1. Right-click the step where you want to view your data, and select Preview in Tableau Desktop from the context menu.
    
    ![A data flow diagram with the Preview in Tableau Desktop option selected.](/tableau/current/en-us/prep/en-us/Img/prep_preview_in_desktop.png)
2. Tableau Desktop opens on the Sheet tab.

## Create data extract files and published data sources

To create your flow output, run your flow. When you run your flow, your changes are applied to your entire data set. Running the flow results in a Tableau Data Source (.tds) and a Tableau Data Extract (.hyper) file.

**Note**: Flows that include spatial data can only be output to .hyper files or as a published data source. Other output types aren’t currently supported. For more information about working with spatial data, see [Create Spatial Calculations and Joins.](https://help.tableau.com/current/prep/en-us/prep_spatial_calculations_and_joins.htm)

#### Tableau Prep Builder

You can create an extract file from your flow output to use in Tableau Desktop or to share your data with third parties. Create an extract file in the following formats:

- Hyper Extract (.hyper): This the latest Tableau extract file type.
- Comma Separated Value (.csv): Save the extract to a .csv file to share your data with third parties. The encoding of the exported CSV file will be UTF-8 with BOM.
- Microsoft Excel (.xlsx): A Microsoft Excel spreadsheet.

#### Tableau Prep Builder and on the web

Publish your flow output as a published data source or output to a database.

- Save your flow output as a data source to Tableau Server or Tableau Cloud to share your data and provide centralized access to the data you’ve cleaned, shaped, and combined.
- Save your flow output to a database to create, replace, or append the table data with your clean, prepared flow data. For more information, see [Save flow output data to external databases](#write_to_DB).

Use incremental refresh when running your flow to save time and resources by refreshing only new data instead of your full data set. For information about how to configure and run your flow using incremental refresh, see [Refresh Flow Data Using Incremental Refresh](https://help.tableau.com/current/prep/en-us/prep_incremental_refresh.htm) .

If you have flow performance settings (such as Query Optimization and Collation rules configured in the Performance Settings dialog) turned on, when publishing flows to Tableau Server for scheduled flow runs, the saved query performance settings will govern batch execution on the backgrounder engine just as they do during interactive authoring in Tableau Prep Builder. For more information see [Optimize Flow Performance](https://help.tableau.com/current/prep/en-us/prep_optimize_performance.htm).

**Note**: To publish Tableau Prep Builder output to Tableau Server, the Tableau Server REST API must be enabled. For more information see [Rest API Requirements](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_requ.htm) in the Tableau Rest API Help. To publish to a server that uses Secure Socket Layer (SSL) encryption certificates, additional configuration steps are needed on the machine running Tableau Prep Builder. For more information, see the [Before you Install](https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_intro.htm) in the Tableau Desktop and Tableau Prep Builder Deployment Guide.

#### Include parameters in your flow output

_Supported in Tableau Prep Builder and on the web starting in version 2021.4_

Include parameter values in your flow output file names, paths, table names, or custom SQL scripts (version 2022.1.1 and later) to easily run your flows for different data sets. For more information, see [Create and Use Parameters in Flows](https://help.tableau.com/current/prep/en-us/prep_parameters.htm).

### Create an extract to a file

**Note**: This output option is not available when creating or editing flows on the web.

1. Click the plus icon ![A button with a plus sign.](/tableau/current/en-us/prep/en-us/Img/prep_addicon.png) on a step and select Add Output.
    
    If you have run the flow before, click the run flow ![The Run Flow button shown as a right facing arrow.](/tableau/current/en-us/prep/en-us/Img/prep_run_flow.png) button on the Output step. This runs the flow and updates your output.
    
    The Output pane opens and shows you a snapshot of your data.
    
    ![Tableau Prep output pane.](/tableau/current/en-us/prep/en-us/Img/prep_outputpane.png)
2. In the left pane select File from the Save output to drop-down list. In prior versions, select Save to file.
3. Click the Browse button, then in the Save Extract As dialog, enter a name for the file and click Accept.
4. In the Output type field, select from the following output types:
    - Tableau Data Extract (.hyper)
    - Comma Separated Values (.csv)
    
    **Note**: Starting in version 2026.3, when outputting to a .csv file you can include a field separator (such as comma, Vertical Bar, or Broken Bar). If you use this output as an input for another flow, Tableau Prep will auto-detect the field separator when ingesting the data source.
5. (Tableau Prep Builder) In the Write Options section, view the default write option to write the new data to your files and make any changes as needed. For more information, see [Configure write options](https://help.tableau.com/current/prep/en-us/prep_incremental_refresh.htm#flow-writeoptions).
    
    - Create table: This option creates a new table or replaces the existing table with the new output.
    - Append to table: This option adds the new data to your existing table.  If the table doesn't already exist, a new table is created and subsequent runs add new rows to this table.
        
        **Note**: Append to table isn't supported for .csv output types. For more information about supported refresh combinations, see [Flow refresh options](https://help.tableau.com/current/prep/en-us/prep_incremental_refresh.htm#refresh-options).
6. Click Run Flow to run the flow and generate the extract file.

### Create an extract to a Microsoft Excel Worksheet

_Supported in Tableau Prep Builder version 2021.1.2 and later. This output option is not available when creating or editing flows on the web or when creating outputs for flows that include spatial data._

When you output flow data to a Microsoft Excel worksheet you can create a new worksheet or append or replace data in an existing worksheet. The following conditions apply:

- Only Microsoft Excel .xlsx file formats are supported.
- The worksheet rows begin at cell A1.
- When appending or replacing data, the first row is assumed to be headers.
- Header names are added when creating a new worksheet, but not when adding data to an existing worksheet.
- Any formatting or formulas in existing worksheets aren't applied to the flow output.
- Writing to named tables or ranges is not currently supported.
- Incremental refresh is not currently supported.

**Output flow data to a Microsoft Excel worksheet file**

1. Click the plus icon ![A button with a plus sign.](/tableau/current/en-us/prep/en-us/Img/prep_addicon.png) on a step and select Add Output.
    
    If you have run the flow before, click the run flow ![The Run Flow button shown as a right facing arrow.](/tableau/current/en-us/prep/en-us/Img/prep_run_flow.png) button on the Output step. This runs the flow and updates your output.
    
    The Output pane opens and shows you a snapshot of your data.
    
    ![Output flow data to a Microsoft Excel worksheet file](/tableau/current/en-us/prep/en-us/Img/prep_write_to_excel3.png)
2. In the left pane select File from the Save output to drop-down list.
3. Click the Browse button, then in the Save Extract As dialog, enter or select the file name and click Accept.
4. In the Output type field, select Microsoft Excel (.xlsx).
    
    ![Output flow data to a Microsoft Excel worksheet file](/tableau/current/en-us/prep/en-us/Img/prep_write_to_excel4.png)
5. In the Worksheet field, select the worksheet you want to write your results to, or enter a new name in the field instead, then click on Create new table.
6. In the Write Options section, select one of the following write options:
    - Create table: Creates or re-creates (if the file already exists) the worksheet with your flow data.
    - Append to table: Adds new rows to an existing worksheet. If the worksheet doesn't exist, one is created and subsequent flow runs add rows to that worksheet.
    - Replace data: Replaces all of the existing data except the first row in an existing worksheet with the flow data.
        
        A field comparison shows you the fields in your flow that match the fields in your worksheet, if it already exists. If the worksheet is new, then a one-to-one field match is shown. Any fields that don't match are ignored.
        
        ![Output flow data to a Microsoft Excel worksheet file](/tableau/current/en-us/prep/en-us/Img/prep_write_to_Excel2.png)
7. Click Run Flow to run the flow and generate the Microsoft Excel extract file.

### Create a published data source

1. Click the plus icon ![A button with a plus sign.](/tableau/current/en-us/prep/en-us/Img/prep_addicon.png) on a step and select Add Output.
    
    **Note**: Tableau Prep Builder refreshes previously published data sources and maintains any data modeling (for example calculated fields, number formatting, and so on) that might be included in the data source. If the data source can’t be refreshed, the data source, including data modeling, will be replaced instead.
2. The output pane opens and shows you a snapshot of your data.
    
    ![The Save output to field is set to Published data source. A table of data is displayed.](/tableau/current/en-us/prep/en-us/Img/prep_publishasdatasource2.png)
3. From the Save output to drop-down list, select Published data source (Publish as data source in previous versions) . Complete the following fields:
    - Server (Tableau Prep Builder only): Select the server where you want to publish the data source and data extract. If you aren't signed in to a server you will be prompted to sign in.
        
        **Note**: Starting in Tableau Prep Builder version 2020.1.4, after you sign into your server, Tableau Prep Builder remembers your server name and credentials when you close the application. The next time you open the application, you are already signed into your server.
        
        On the Mac, you may be prompted to provide access to your Mac keychain so Tableau Prep Builder can securely use SSL certificates to connect to your Tableau Server or Tableau Cloud environment.
        
        If you are outputting to Tableau Cloud include the pod your site is hosted on in the "serverUrl". For example, "https://eu-west-1a.online.tableau.com" not "https://online.tableau.com".
    - Project: Select the project where you want to load the data source and extract.
    - Name: Enter a file name.
    - Description: Enter a description for the data source.
4. (Tableau Prep Builder) In the Write Options section, view the default write option to write the new data to your files and make any changes as needed. For more information, see [Configure write options](https://help.tableau.com/current/prep/en-us/prep_incremental_refresh.htm#flow-writeoptions)
    - Create table: This option creates a new table or replaces the existing table with the new output.
    - Append to table: This option adds the new data to your existing table.  If the table doesn't already exist, a new table is created and subsequent runs will add new rows to this table.
5. Click Run Flow to run the flow and publish the data source.

## Save flow output data to external databases

_This output option is not available when creating outputs for flows that include spatial data._

> [!IMPORTANT]
> 
> This feature enables you to permanently delete and replace data in an external database. Be sure that you have permissions to write to the database.  
> To prevent data loss, you can use the Custom SQL option to make a copy of your table data and run it before writing the flow data to the table.

You can connect to data from any of the connectors that Tableau Prep Builder or the web supports and output data to an external database. This enables you to add or update data in your database with clean, prepped data from your flow each time the flow is run. This feature is available for both incremental and full refresh options unless otherwise noted. For more information about how to configure incremental refresh, see [Refresh Flow Data Using Incremental Refresh](https://help.tableau.com/current/prep/en-us/prep_incremental_refresh.htm) .

When you save your flow output to an external database, Tableau Prep does the following:

1. Generates the rows and runs any SQL commands against the database.
2. Writes the data to a temporary table (or staging area if outputting to Snowflake) in the output database.
3. If the operation is successful, the data is moved from the temporary table (or your staging area for Snowflake) into the destination table.
4. Runs any SQL commands that you want to run after writing the data to the database.

If the SQL script fails, the flow will fail. However your data will still be loaded to your database tables. You can try running the flow again or manually run your SQL script on your database to apply it.

### Output options

You can select the following options when writing data to a database. If the table doesn't already exist, it's created when the flow is first run.

- Append to table: This option adds data to an existing table. If the table doesn't exist, the table is created when the flow is first run and data is added to that table with each subsequent flow run.
- Create table: This option creates a new table with the data from your flow. If the table already exists, the table and any existing data structure or properties defined for the table is deleted and replaced with a new table that uses the flow data structure. Any fields that exist in the flow are added to the new database table.
- Replace data: This option deletes the data in your existing table and replaces it with the data in your flow, but preserves the structure and properties of the database table. If the table doesn't exist, the table is created when the flow is first run and the table data is replaced with each subsequent flow run.

### Additional options

In addition to the write options, you can also include custom SQL scripts or add a new tables to your database.

- **Custom SQL scripts**: Enter your custom SQL and select whether to run your script before, after or both before and after data is written to the database tables. You can use these scripts to create a copy of your database table before the flow data is written to the table, add an index, add other table properties, and so on.
    
    **Note**: Starting in version 2022.1.1, you can also insert parameters in your SQL scripts. For more information, see [Apply user parameters to output steps](https://help.tableau.com/current/prep/en-us/prep_parameters.htm#output_parameters).
- **Add a new table**: Add a new table with a unique name to the database instead of selecting one from the existing table list. If you want to apply a schema other than the default schema (Microsoft SQL Server and PostgreSQL), you can specify it using the syntax `[schema name].[table name]`.

### Supported databases and database requirements

Tableau Prep supports writing flow data to tables in a select number of databases. Flows that run on a schedule in Tableau Cloud can only write to these databases if they are cloud-hosted.

If you connect to on-premises data sources, starting in version 2025.1, you can use a Tableau Bridge Client to connect to and refresh your data in Tableau Cloud. This requires a Tableau Bridge client configured in a Bridge Client pool, with the domain added to the Private Network Allowlist. In Tableau Prep Builder and on the web, when you connect to your data source, make sure that the server URL matches the domain in the bridge pool. For more information, see "Databases" in the Tableu Cloud section in [Publish a flow from Tableau Prep Builder](https://help.tableau.com/current/prep/en-us/prep_conductor_publish_flow.htm#publish-a-flow-from-tableau-prep-builder).

Some databases have data restrictions or requirements. Tableau Prep may also impose some limits to maintain peak performance when writing data to the supported databases. The following table lists the databases where you can save your flow data and any database restrictions or requirements. Data that doesn't meet these requirements can result in errors when running the flow.

**Note** Setting character limits for your fields isn’t yet supported. However, you can create the tables in your database that include character limit constraints, then use the Replace data option to replace your data but maintain the table's structure in your database.

<table style="width: 100%;" class="simple-table">
                        <colgroup><col>
                        <col>
                        </colgroup><tbody>
                            <tr>
                                <th>Database</th>
                                <th>Requirements or restrictions</th>
                            </tr>
                            <tr>
                                <td>Amazon Redshift</td>
                                <td>
                                    <ul>
                                        <li>Collation sequences aren't supported. See the <a href="https://docs.aws.amazon.com/redshift/index.html" target="_blank">Amazon Redshift</a> documentation for more information.</li>
                                        <li>Field names are converted to all lowercase.</li>
                                        <li>Up to 8192 characters can be written for text field values. Longer values are truncated.</li>
                                    </ul>
                                </td>
                            </tr>
                            <tr>
                                <td>Amazon S3 (Output only)</td>
                                <td>See <a href="#AmazonS3" class="xref">Save flow output data to Amazon S3</a></td>
                            </tr>
                            <tr>
                                <td>Databricks</td>
                                <td>
                                    <ul>
                                        <li>
                                            <p>Tableau Prep Builder or Tableau Server requires  the Databricks ODBC driver version 2.8.2 or newer. Required drivers are automatically deployed in Tableau Cloud environments.</p>
                                        </li>
                                        <li>
                                            <p>Supported in Tableau Cloud or when publishing to Tableau Cloud (starting in version 2025.3).</p>
                                        </li>
                                        <li>
                                            <p>The Table name cannot exceed 255 characters or include any of the following characters:</p>
                                            <ul>
                                                <li>
                                                    <p>Period (.)</p>
                                                </li>
                                                <li>
                                                    <p>Space ( )</p>
                                                </li>
                                                <li>
                                                    <p>Forward slash (/)</p>
                                                </li>
                                                <li>
                                                    <p>All ASCII control characters (00-1F hex)</p>
                                                </li>
                                                <li>
                                                    <p>The DELETE character (7F hex)</p>
                                                </li>
                                                <li>
                                                    <p>semicolon (;)</p>
                                                </li>
                                            </ul>
                                        </li>
                                        <li>
                                            <p>Supports the <span class="uicontrol">Create</span> and <span class="uicontrol">Replace</span> write options only. <span class="uicontrol">Append</span> isn't currently supported.</p>
                                        </li>
                                        <li>
                                            <p>Supports <span class="uicontrol">Full</span> refresh only. Incremental refresh not supported.</p>
                                        </li>
                                    </ul>
                                </td>
                            </tr>
                            <tr>
                                <td>Google BigQuery</td>
                                <td>
                                    <ul>
                                        <li>
                                            <p>Tableau can write up to 2 GB as output to the table.</p>
                                        </li>
                                    </ul>
                                </td>
                            </tr>
                            <tr>
                                <td>Microsoft SQL Server</td>
                                <td>
                                    <ul>
                                        <li>
                                    Up to 3072 characters can be written for text field values. Longer values are truncated.
                                </li>
                                        <li>(Version: 2022.3.1 and later)&nbsp;Flow outputs published to Tableau Server are allowed write access to a Microsoft SQL Server database using Run As credentials. See <code>maestro.output.write_to_mssql_using_runas</code> in <a href="https://help.tableau.com/current/server/en-us/cli_configuration-set_tsm.htm">tsm configuration set Options</a>.                             </li>
                                    </ul>
                                </td>
                            </tr>
                            <tr>
                                <td>MySQL</td>
                                <td>
                                    <ul>
                                        <li>Up to 8192 characters can be written for text field values. Longer values are truncated.</li>
                                    </ul>
                                </td>
                            </tr>
                            <tr>
                                <td>Oracle</td>
                                <td>
                                    <ul>
                                        <li>Field and table names can't exceed 30 characters.</li>
                                        <li>Up to 1000 characters can be written for text field values. Longer values are truncated.</li>
                                        <li>Special characters in field names may cause errors.</li>
                                    </ul>
                                </td>
                            </tr>
                            <tr>
                                <td>Pivotal Greenplum Database</td>
                                <td>
                                    <ul>
                                        <li>Up to 8192 characters can be written for text field values. Longer values are truncated.</li>
                                    </ul>
                                </td>
                            </tr>
                            <tr>
                                <td>PostgreSQL</td>
                                <td>
                                    <ul>
                                        <li>Up to 8192 characters can be written for text field values. Longer values are truncated.</li>
                                    </ul>
                                </td>
                            </tr>
                            <tr>
                                <td>SAP HANA</td>
                                <td>
                                    <ul>
                                        <li>Up to 8192 characters can be written for text field values. Longer values are truncated.</li>
                                    </ul>
                                </td>
                            </tr>
                            <tr>
                                <td>Snowflake</td>
                                <td>
                                    <ul>
                                        <li>Up to 8192 characters can be written for text field values. Longer values are truncated.</li>
                                        <li>
                                            <p>Warehouse options must be set to auto-resume to enable Tableau Prep  to write data to the database warehouse. For more information, see <a href="https://docs.snowflake.com/en/user-guide/warehouses-overview.html#auto-suspension-and-auto-resumption" target="_blank">Auto-suspension and Auto-resumption</a> in the Snowflake documentation.</p>
                                        </li>
                                    </ul>
                                </td>
                            </tr>
                            <tr>
                                <td>Teradata</td>
                                <td>
                                    <ul>
                                        <li>Up to 1000 characters can be written for text field values. Longer values are truncated.</li>
                                    </ul>
                                </td>
                            </tr>
                            <tr>
                                <td>Vertica</td>
                                <td>
                                    <ul>
                                        <li>Up to 8192 characters can be written for text field values. Longer values are truncated.</li>
                                    </ul>
                                </td>
                            </tr>
                        </tbody>
                    </table>

### Save flow data to a database

**Note**: You can embed your credentials for the database when publishing the flow. For more information about embedding credentials, see the **Databases** section in [Publish a flow from Tableau Prep Builder](https://help.tableau.com/current/prep/en-us/prep_conductor_publish_flow.htm#Publish)

1. Click the plus icon ![A button with a plus sign.](/tableau/current/en-us/prep/en-us/Img/prep_addicon.png) on a step and select Add Output.
2. From the Save output to drop-down list, select Database and Cloud Storage.
3. In the Settings tab, enter the following information:
    - In the Connection drop down list , select the database connector where you want to write your flow output. Only supported connectors are shown. This can be the same connector that you used for your flow input or a different connector. If you select a different connector, you'll be prompted to sign in.
        
        > [!IMPORTANT]
        > 
        > Make sure you have write permission to the database you select. Otherwise the flow might only partially process the data.
        
        ![Save flow data to a database.](/tableau/current/en-us/prep/en-us/Img/prep_wtdb1_254.png)
    - In the Database drop-down list, select the database where you want to save your flow output data. Schemas or databases must have at least one table in them to be visible in the drop-down list.
    - In the Table drop-down list, select the table where you want to save your flow output data. Depending on the Write Option you select, a new table will be created, the flow data will replace any existing data in the table, or flow data will be added to the existing table.
        
        To create a new table in the database, enter a unique table name in the field instead, then click on Create new table. When you run the flow for the first time, no matter which write option you select, the table is created in the database using the same schema as the flow.
        
        ![Save output to dialog.](/tableau/current/en-us/prep/en-us/Img/prep_wtdb3.png)
4. The output pane shows you a snapshot of your data. A field comparison shows you the fields in your flow that match the fields in your table, if the table already exists. If the table is new, then a one-to-one field match is shown.
    
    ![Save flow data to a database.](/tableau/current/en-us/prep/en-us/Img/prep_wtdb1.png)
    
    If there are any field mismatches, a status note shows you any errors.
    
    - **No match: Field is ignored**: Fields exist in the flow but not in the database. The field won't be added to the database table unless you select the Create table write option and perform a full refresh.  Then the flow fields are added to the database table and use the flow output schema.
    - **No match: Field will contain Null values**: Fields exist in the database but not in the flow. The flow passes a Null value to the database table for the field. If the field does exist in the flow, but is mismatched because the field name is different, you can navigate to a cleaning step and edit the field name to match the database field name. For information about how to edit field name, see [Apply cleaning operations](https://help.tableau.com/current/prep/en-us/prep_clean.htm#clean_list).
    - **Error: Field data types do not match**: The data type assigned to a field in both the flow and the database table you are writing your output to must match, otherwise the flow will fail. You can navigate to a cleaning step and edit the field data type to fix this. For more information about changing data types, see [Review the data types assigned to your data](https://help.tableau.com/current/prep/en-us/prep_explore.htm#reviewdatatypes).
5. Select a write option. You can select a different option for full and incremental refresh and the option is applied when you select your flow run method. For more information about running our flow using incremental refresh, see [Refresh Flow Data Using Incremental Refresh](https://help.tableau.com/current/prep/en-us/prep_incremental_refresh.htm) .
    - Append to table: This option adds data to an existing table. If the table doesn't exist, the table is created when the flow is first run and data is added to that table with each subsequent flow run.
    - Create table: This option creates a new table. If the table with the same name already exists, the existing table is deleted and replaced with the new table.  Any existing data structure or properties defined for the table are also deleted and replaced with the flow data structure. Any fields that exist in the flow are added to the new database table.
    - Replace data: This option deletes the data in your existing table and replaces it with the data in your flow, but preserves the structure and properties of the database table.
6. (optional) Click on the Custom SQL tab and enter your SQL script. You can enter a script to run Before and After the data is written to the table.
    
    ![Save output to database table.](/tableau/current/en-us/prep/en-us/Img/prep_wtdb4.png)
7. Click Run Flow to run the flow and write your data to your selected database.

## Save flow output data to Datasets in CRM Analytics

_Supported in Tableau Prep Builder and on the web starting in version 2022.3._

**Note**: CRM Analytics has several requirements and some limitations when integrating data from external sources. To make sure that you can successfully write your flow output to CRM Analytics, see [Considerations before integrating data into datasets](https://help.salesforce.com/s/articleView?id=sf.bi_integrate_considerations.htm) in the Salesforce help.

Clean your data using Tableau Prep and get better prediction results in CRM Analytics. Simply connect to data from any of the connectors that Tableau Prep Builder or Tableau Prep on the web supports. Then, apply transformations to clean your data and output your flow data directly to Datasets in CRM Analytics that you have access to.

Flows that output data to CRM Analytics can't be run using the command line interface. You can run flows manually using Tableau Prep Builder or using a schedule on the web with Tableau Prep Conductor.

### Prerequisites

To output flow data to CRM Analytics, check that you have the following licenses, access, and permissions in Salesforce and Tableau.

#### Salesforce Requirements

<table class="table--plain">
                            <colgroup><col style="width: 30%;">
                            <col style="width: 70%;">
                            </colgroup><thead>
                                <tr>
                                    <th class="table--plain" style="text-align: left;">requirement</th>
                                    <th class="table--plain" style="text-align: left;">description</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td class="table--plain"><b>Salesforce Permissions</b>
                                    </td>
                                    <td class="table--plain">
                                        <p>You must be assigned to either the<span class="uicontrol"> CRM Analytics Plus</span> or<span class="uicontrol"> CRM Analytics Growth</span> license. </p>
                                        <p>The <span class="uicontrol">CRM Analytics Plus</span> license includes the permission sets:</p>
                                        <ul>
                                            <li>
                                                <p><span class="uicontrol">CRM Analytics Plus Admin</span>: Enables all permissions required to administer the CRM Analytics platform and Einstein Discovery, including permissions to create and manage CRM Analytics templated apps and Apps.</p>
                                            </li>
                                            <li>
                                                <p><span class="uicontrol">CRM Analytics Plus User</span>: Enables all permissions required to use the CRM Analytics platform, Einstein Discovery, and CRM Analytics templated apps and Apps.</p>
                                            </li>
                                        </ul>
                                        <p>The <span class="uicontrol">CRM Analytics Growth</span> license includes the permission sets:</p>
                                        <ul>
                                            <li>
                                                <p><span class="uicontrol">CRM Analytics Growth Admin:</span> Enables all permissions required to administer the CRM Analytics platform, including permissions to create and manage CRM Analytics templated apps and Apps.</p>
                                            </li>
                                            <li>
                                                <p><span class="uicontrol">CRM Analytics Growth User:</span> Enables all permissions required to use the CRM Analytics platform and CRM Analytics templated apps and Apps.</p>
                                            </li>
                                        </ul>
                                        <p>For more information, see <a href="https://help.salesforce.com/s/articleView?id=sf.bi_help_setup_general.htm" target="_blank">Learn About CRM Analytics Licenses and Permissions Sets</a> and <a href="https://help.salesforce.com/s/articleView?id=sf.bi_help_setup_basic.htm" target="_blank">Select and assign user permissions sets</a> in the Salesforce help.</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td class="table--plain">
                                        <p><b>Administrator settings</b>
                                        </p>
                                    </td>
                                    <td class="table--plain">
                                        <p>Salesforce administrators will need to configure:</p>
                                        <ul>
                                            <li><b>Tableau Prep Extensions</b>: Configure Salesforce to <a href="https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm" target="_blank">create an external client app</a> (recommended) or <a href="https://help.tableau.com/current/server/en-us/config_oauth_sfdc.htm#step-1-create-a-salesforce-connected-app" target="_blank">create a connected app</a> (deprecated) for Tableau Server (basic). Required for Tableau Server only.</li>
                                        </ul>
                                    </td>
                                </tr>
                            </tbody>
                        </table>

#### Tableau Prep Requirements

<table class="table--plain">
                            <colgroup><col style="width: 30%;">
                            <col style="width: 70%;">
                            </colgroup><thead>
                                <tr>
                                    <th class="table--plain" style="text-align: left;">requirement</th>
                                    <th class="table--plain" style="text-align: left;">description</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td class="table--plain">
                                        <p><b>Tableau Prep license and permissions</b>
                                        </p>
                                    </td>
                                    <td class="table--plain">
                                        <p>Creator license.</p>
                                        <p>As a creator you need to  sign into your Salesforce org account and authenticate before you can select Apps and Datasets to output your flow data.</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td class="table--plain">
                                        <p><b>OAuth Data Connections</b>
                                        </p>
                                    </td>
                                    <td class="table--plain">
                                        <p>As a Server Administrator, configure Tableau Server with an OAuth client ID and secret on the connector. This is required to run flows on Tableau Server.</p>
                                        <p>For more information see <a href="https://help.tableau.com/current/server/en-us/config_oauth_sfdc.htm#step-2-configure-tableau-server-for-salesforcecom-oauth" target="_blank">Configure <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> for Salesforce.com Oauth</a> in the Tableau&nbsp;Server help.</p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>

### Save flow data to CRM Analytics

The following CRM Analytics input limits apply when saving from Tableau Prep Builder to CRM Analytics.

- Maximum file size for external data uploads: 40 GB
- Maximum file size for all external data uploads in a rolling 24-hour period: 50 GB

1. Click the plus icon ![A button with a plus sign.](/tableau/current/en-us/prep/en-us/Img/prep_addicon.png) on a step and select Add Output.
2. From the Save output to drop-down list, select CRM Analytics.
    
    ![Dataset save options with the Connection drop-down expanded.](/tableau/current/en-us/prep/en-us/Img/prep_output_crma_signin.png)
3. In the Dataset section, connect to Salesforce.
    
    Sign in to Salesforce and click Allow to give Tableau access to CRM Analytics Apps and datasets or select an existing Salesforce connection
4. In the Name field, select an existing data set name. This will overwrite and replace the data set with your flow output. Otherwise, type a new name and click Create new dataset to create a new dataset in the selected CRM Analytics App.
    
    **Note**: Dataset names can’t exceed 80 characters.
    
    ![Dataset save options with MyDataSet entered in the name field.](/tableau/current/en-us/prep/en-us/Img/prep_output_crma_dataset.png)
5. Below the Name field, verify that the App shown is the App you have permissions to write to.
    
    To change the App, click Browse Datasets, then select the App from the list, enter the dataset name in the Name field, and click Accept.
    
    ![Select Dataset dialog box showing a list of data sets.](/tableau/current/en-us/prep/en-us/Img/prep_output_crma_dataset_app.png)
6. In the Write Options section, Full refresh and Create table are the only supported options.
7. Click Run Flow to run the flow and write your data to the CRM Analytics dataset.
    
    If your flow run is successful, you can verify the output results in CRM Analytics in the Monitor tab of the data manager. For more information about this feature, see [Monitor an External Data Load](https://help.salesforce.com/s/articleView?id=sf.bi_integrate_systemjob_monitoring.htm) in the Salesforce help.

## Save flow output data to Data Cloud

_Supported in Tableau Prep Builder and on the web starting in version 2023.3._

Prepare your data with Tableau Prep and then associate the data with existing data sets in Data Cloud. Use any of the connectors that Tableau Prep Builder or Tableau Prep on the web supports to import your data, clean and prep your data, and then output your flow data directly to Data Cloud using Ingestion API.

### Permission prerequisites

<table class="table--plain">
                        <colgroup><col style="width: 30%;">
                        <col style="width: 70%;">
                        </colgroup><tbody>
                            <tr>
                                <td class="table--plain">
                                    <p><b>Salesforce license</b>
                                    </p>
                                </td>
                                <td class="table--plain">
                                    <p>For information about Data Cloud editions and add-on licenses, see <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_dc_editions.htm">Data Cloud Standard Editions and Licenses</a> in the Salesforce help.</p>
                                    <p>Also see <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_limits_and_guidelines.htm">Data Cloud Limits and Guidelines</a>.</p>
                                </td>
                            </tr>
                            <tr>
                                <td class="table--plain"><b>Data Space permissions</b>
                                </td>
                                <td class="table--plain">
                                    <p>You must be assigned to a Data Space and be assigned to one of the following permission sets in Data Cloud:</p>
                                    <ul>
                                        <li>Customer Data Cloud Admin</li>
                                        <li>Data Cloud for Marketing Admin</li>
                                        <li>Data Cloud for Marketing Data Aware Specialist</li>
                                    </ul>
                                    <p>For more information, see <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_data_spaces.htm" target="_blank">Manage Data Spaces</a> and <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_data_space_permission_sets.htm" target="_blank">Manage Data Spaces with Legacy Permission Sets</a>.</p>
                                </td>
                            </tr>
                            <tr>
                                <td class="table--plain">
                                    <p><b>Ingestion to Data Cloud permission</b>
                                    </p>
                                </td>
                                <td class="table--plain">
                                    <p>You must be assigned to the following for field access for ingestion to Data Cloud:</p>
                                    <ul>
                                        <li>Data Cloud Salesforce Connector</li>
                                    </ul>
                                    <p>For more information, see <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_user_permissions_external_salesforce_org.htm">Enable Object and Field Permissions</a>.</p>
                                </td>
                            </tr>
                            <tr>
                                <td class="table--plain"><b>Salesforce Profiles</b>
                                </td>
                                <td class="table--plain">
                                    <p>Enable the profile access for:
</p>
                                    <ul>
                                        <li>Administrative Permissions: API Enabled
</li>
                                        <li>App Access (External Client App or Connected App): <i>NameOfApp</i></li>
                                    </ul>
                                </td>
                            </tr>
                            <tr>
                                <td class="table--plain"><b>Tableau Prep license and permissions</b>
                                </td>
                                <td class="table--plain">Creator license.
As a creator you must sign into your Salesforce org account and authenticate before you can select Apps and Datasets to output your flow data.</td>
                            </tr>
                        </tbody>
                    </table>

### Save flow data to Data Cloud

If you’re already using Ingestion API and manually calling the APIs to save data sets to Data Cloud, you can simplify that workflow using Tableau Prep. The prerequisite configurations are the same for Tableau Prep.

If this is the first time you’re saving data to Data Cloud, follow the setup requirements in [Data Cloud setup prerequisites](#saveDC_setup).

1. Click the plus icon ![A button with a plus sign.](/tableau/current/en-us/prep/en-us/Img/prep_addicon.png) on a step and select Add Output.
2. From the Save output to drop-down list, select **Salesforce Data Cloud**.

![A dropdown menu of options for saving your output.](/tableau/current/en-us/prep/en-us/Img/prep_saveDC.png)

4. From the Object section, select the Salesforce Data Cloud org to sign into.
    
    ![Example of saving output to Salesforce Data Cloud.](/tableau/current/en-us/prep/en-us/Img/prep_saveDCName.png)
5. From the Salesforce Data Cloud menu, click Sign In.

A browser window will open to _https://login.salesforce.com/_.

![The Salesforce Data Cloud authentication window prompts users to sign in using OAuth.](/tableau/current/en-us/prep/en-us/Img/prep_saveDC_login.png)

8. Sign into the Data Cloud org using your user name and password.
9. In the Allow Access form, click **Allow**.

![The Allow Access form displayed when signing in to Data Cloud.](/tableau/current/en-us/prep/en-us/Img/prep_saveDC_allow.png)

11. In the Save output to section enter the Ingestion API Connector and Object Name.

![A form for saving output to Salesforce Data Cloud.](/tableau/current/en-us/prep/en-us/Img/prep_saveDC_ingestion.png)

13. To find the Ingestion API Connector name and corresponding Object Name, do the following:
    - Log in to Salesforce Data Cloud and navigate to Data Cloud Setup.
        
        ![The Setup menu in a Salesforce org showing the Data Cloud Setup menu option.](/tableau/current/en-us/prep/en-us/Img/prep_wtdb_DC_setup.png)
    - In the Quick Find box, type Ingestion API, then select Ingestion API from the results.
        
        ![The Salesforce Org Data Cloud Setup Quick Find menu showing the Ingestion API menu option.](/tableau/current/en-us/prep/en-us/Img/prep_wtdb_DC_Ingestion_API_menu.png)
    - In the Ingestion API page, you'll see the available connectors listed under Connector Name.
        
        ![SAlesforce Data Cloud API Ingestion page showing the list of API Ingestion Connector names.](/tableau/current/en-us/prep/en-us/Img/prep_wtdb_DC_Ingestion_API_Connectors.png)
    - To find the corresponding Object Name for the connector you want to use, select a connector in the list. In the Connector Details page under the Schema section, you will see the corresponding objects listed under Object Name.
        
        ![Salesforce Data Cloud Ingestion API Connector Details page, showing corresponding objects for the connector.](/tableau/current/en-us/prep/en-us/Img/prep_wtdb_DC_Ingestion_API_Connectors_Object.png)
14. The Write Options section indicates that existing rows will be updated if the specified value already exists in a table, or a new row will be inserted if the specified value doesn't already exist.
15. Click Run Flow to run the flow and write your data to Data Cloud.
16. Validate the data in Data Cloud by viewing the run status in the Data Stream and the objects in the Data Explorer.

#### Considerations

- You can run one flow at a time. The run must be completed in Data Cloud before another Save output can be run.
- Wait times for saving a flow to Data Cloud can take some time to complete. Check the status in Data Cloud.
- The data is saved to Data Cloud using the Upsert function. If a record in a file matches an existing record, the existing record is updated with the values in your data. If no match is found, the record is created as a new entity.
- For Prep Conductor, if you schedule the same flow to run automatically, the data won’t be updated. This is because only Upsert is supported.
- You can’t abort the job during the save to Data Cloud process.
- There’s no validation of fields that are saved to Data Cloud. Validate the data in Data Cloud.

### Data Cloud setup prerequisites

These steps are a prerequisite for saving Tableau Prep flows to Data Cloud. For detailed information about Data Cloud concepts and mapping data between Tableau data sources and Data Cloud, see [About Salesforce Data Cloud](https://help.salesforce.com/s/articleView?id=sf.c360_a_data_cloud.htm).

#### Set up an Ingestion API Connector

Create an Ingestion API data stream from your source objects by uploading a schema file in OpenAPI (OAS) format with a .yaml file extension. The schema file describes how data from your website is structured. For more information, see the [YAML file example](#YMAL) and [Ingestion API.](https://help.salesforce.com/s/articleView?id=sf.c360_a_ingestion_api.htm)

1. Click the Setup gear icon and then Data Cloud Setup.
2. Click Ingestion API.
3. Click New and provide a Connector name.
4. On the details page for the new connector, upload a schema file in OpenAPI (OAS) format with a `.yaml` file extension. The schema file describes how data transferred via the API is structured.

**Note**: Ingestion API schemas have set requirements. See [Schema requirements](#saveDC_schemReq) before ingestion.

6. Click Save on the Preview Schema form.

#### Create a data stream

Data streams are a data source that is brought into Data Cloud. It consists of the connections and associated data ingested into Data Cloud.

1. Go to App Launcher and select Data Cloud.
2. Click the Data Streams tab.
3. Click New and select Ingestion API, then click Next.
4. Select the ingestion API and objects.
5. Select the Data Space, Category, and Primary Key, then click Next.

A true Primary Key must be used for Data Cloud. If one doesn’t exist, you need to create a Formula Field for the Primary Key.

For Category, choose between Profile, Engagement or Other. A datetime field must be present for objects that are intended for the engagement category. Objects of type profile or other don’t impose this same requirement. For more information, see [Category](https://help.salesforce.com/s/articleView?id=sf.c360_a_category.htm) and [Primary Key](https://help.salesforce.com/s/articleView?id=sf.c360_a_primary_key.htm).

8. Click Deploy.

You now have a data stream and a data lake object. Your data stream can now be added to a data space.

![A data stream page in Salesforce Data Cloud.](/tableau/current/en-us/prep/en-us/Img/prep_saveDC_data_stream.png)

#### Add your data stream to a data space

When you bring in data from any source to the Data Cloud, you associate the Data Lake Objects (DLOs) to the relevant data space with or without filters.

1. Click the Data Spaces tab.

![A table of recently viewed data spaces.](/tableau/current/en-us/prep/en-us/Img/prep_saveDCSF_recent.png)

3. Choose the default Data Space or the name of the Data Space that you’re assigned to.
4. Click Add Data.
5. Select the Data Lake Object you created and click Next.
6. (Optional) select filters for the object.
7. Click Save.

#### Map the Data Lake Object to Salesforce objects

Data mapping relates Data Lake Object fields to Data Model Object (DMO) fields.

1. Go to the Data Stream tab and select the Data Stream you created.
    
    ![Data mapping status form with Start button.](/tableau/current/en-us/prep/en-us/Img/prep_saveDC_map.png)
2. From the Data Mapping section, click Start.

The field-mapping canvas shows your source DLOs on the left and target DMOs on the right. For more information, see [Map Data Model Objects](https://help.salesforce.com/s/articleView?id=sf.c360_a_map_custom_data_model_objects.htm).

#### Create an External Client App or Connected App for Data Cloud Ingestion API

Before you can send data into Data Cloud using Ingestion API, you must configure a Salesforce to use an external client app (recommended) or connected app (deprecated). For more details, see the following in the Salesforce Help:

- For external client apps: [Configure the External Client App OAuth Settings](https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_oauth_settings.htm&type=5) and [Create an External Client App](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5)
- For connected apps: [Enable OAuth Settings for API Integration](https://help.salesforce.com/s/articleView?id=sf.connected_app_create_api_integration.htm) and [Create a connected App for Data Cloud Ingestion API](https://help.salesforce.com/s/articleView?id=sf.c360_a_create_ingestion_api_connected_app.htm)

As part of your External Client App or Connected App set up for Ingestion API, you must select the following OAuth scopes:

- Access and manage your Data Cloud Ingestion API data (cdp\_ingest\_api)
- Manage Data Cloud profile data (cdp\_profile\_api)
- Perform ANSI SQL queries on Data Cloud data (cdp\_query\_api)
- Manage user data via APIs (api)
- Perform requests on your behalf at any time (refresh\_token, offline\_access)

#### Schema requirements

To create an ingestion API source in Data Cloud, the schema file you upload must meet specific requirements. See [Requirements for Ingestion API Schema](https://help.salesforce.com/s/articleView?id=sf.c360_a_ingestion_api_schema_req.htm).

- Uploaded schemas have to be in valid OpenAPI format with a .yml or .yaml extension. OpenAPI version 3.0.x is supported.
- Objects can’t have nested objects.
- Each schema must have at least one object. Each object must have at least one field.
- Objects can’t have more than 1000 fields.
- Objects can’t be longer than 80 characters.
- Object names must contain only a-z, A-Z, 0–9, \_, -. No unicode characters.
- Field names must contain only a-z, A-Z, 0–9, \_, -. No unicode characters.
- Field names can’t be any of these reserved words: date\_id, location\_id, dat\_account\_currency, dat\_exchange\_rate, pacing\_period, pacing\_end\_date, row\_count, version. Field names can’t contain the string \_\_.
- Field names can’t exceed 80 characters.
- Fields meet the following type and format:
    - For text or boolean type: string
    - For number type: number
    - For date type: string; format: date-time
- Object names can’t be duplicated; case-insensitive.
- Objects can’t have duplicate field names; case-insensitive.
- DateTime data type fields in your payloads must be in ISO 8601 UTC Zulu with format yyyy-MM-dd’T’HH:mm:ss.SSS’Z'.

When updating your schema, be aware that:

- Existing field data types can’t be changed.
- Upon updating an object, all the existing fields for that object must be present.
- Your updated schema file only includes changed objects, so you don’t have to provide a comprehensive list of objects each time.
- A datetime field must be present for objects that are intended for the engagement category. Objects of type `profile` or `other` don’t impose this same requirement.

#### YAML file example

openapi: 3.0.3
  components:
    schemas:
      owner:
        type: object
        required:
          - id
          - name
          - region
          - createddate 
        properties: 
          id: 
            type: integer 
            format: int64 
          name: 
            type: string 
            maxLength: 50 
          region: 
            type: string 
            maxLength: 50 
          createddate: 
            type: string 
            format: date-time 
       car: 
         type: object 
         required: 
           - car\_id 
           - color 
           - createddate 
         properties: 
           car\_id: 
             type: integer 
             format: int64 
         color:
           type: string 
           maxLength: 50
         createddate: 
           type: string 
           format: date-time 

## Save flow output data to Amazon S3

_Available in Tableau Prep Builder 2024.2 and later, Web Authoring, Tableau Cloud, and Tableau Server version 2024.2.3 and later_

You can connect to data from any of the connectors that Tableau Prep Builder or the web supports and save your flow output as a .parquet or .csv file to Amazon S3. The output can be saved as new data or you can overwrite existing S3 data. To prevent data loss, you can use the Custom SQL option to make a copy of your table data and run it before saving the flow data to S3.

Saving your flow output and connecting to the S3 connector are independent of each other. You can’t reuse an existing S3 connection that you used as a Tableau Prep input connection.

The total volume of data and number of objects you can store in Amazon S3 are unlimited. Individual Amazon S3 objects can range in size from a minimum of 0 bytes to a maximum of 5 TB. The largest object that can be uploaded in a single PUT is 5 GB. For objects larger than 100 MB, customers should consider using the multipart upload capability. See [Uploading and copying objects using multipart upload](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html).

#### Permissions

To write to your Amazon S3 bucket, you need your bucket region, bucket name, access key ID, and secret access key. To get these keys you will need to create an Identity and Access Management (IAM) user within AWS. See [Managing access keys for IAM users](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_access-keys.html).

### Save flow data to Amazon S3

1. Click the plus icon ![A button with a plus sign.](/tableau/current/en-us/prep/en-us/Img/prep_addicon.png) on a step and select Add Output.
2. From the Save output to drop-down list, select **Database and Cloud Storage**.
3. From the Table > Connection section, select Amazon S3 (Output Only).
4. In the Amazon S3 (Output Only) form, add the following information:
    
    - **Access Key ID**: The Key ID that you used to sign the requests you send to Amazon S3.
    - **Secret Access Key**: Security credentials (passwords, access keys) used to verify that you have permission to access the AWS resource.
    - **Bucket Region**: The Amazon S3 bucket location (AWS Region endpoint). For example: us-east-2.
    - **Bucket name**: The name of the S3 bucket where you want to write the flow output. The bucket names of any two AWS accounts in the same region can't be the same.
    
    **Note**: To find your S3 region and bucket name, login to your AWS S3 account and navigate to the AWS S3 console.
5. Click Sign In.
6. In the S3 URI field, enter the name of the `.csv` or `.parquet` file. By default, the field is populated with `s3://<your_bucket_name>`. The file name must include the extension `.csv` or `.parquet.`
    
    You can save the flow output as a new S3 object or overwrite an existing S3 object.
    
    - For a new S3 object, type the name of the `.parquet` or `.csv` file. The URI is shown in the Preview text. For example: `s3://<bucket_name><name_file.csv>`.
    - To overwrite an existing S3 object, type the name of the `.parquet` or `.csv` file or click Browse to find existing S3 `.parquet` or `.csv` files.
        
        **Note**: The Browse Object window will only show files that have been saved from previous sign-ins to Amazon S3.
7. For Write Options, a new S3 object is created with the data from your flow. If the data already exists, any existing data structure or properties defined for the object is deleted and replaced with new flow data. Any fields that exist in the flow are added to the new S3 object.
8. Click Run Flow to run the flow and write your data to S3.
    
    You can verify the data was saved to S3 by login to your AWS S3 account and navigating to the AWS S3 console.

## Other articles in this section