---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 49c990b4c0f8f849b72d8d67a1d9fe4c3cfd83b453a5dafa7b542b68663d4079
title: Use Accelerators to Quickly Visualise Data
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/accelerators.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/accelerators.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a746c5aeba30025171a12cd0c24957284ffed5612b464e2a5b5bcf792558f3d1
description: Deploy pre-built Accelerator dashboard templates by mapping your own data sources to the existing structure.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Use Accelerators to Quickly Visualise Data

Tableau Accelerators are pre-built dashboards designed to help you get a jumpstart on data analysis. Tailored to specific industries and enterprise applications, Accelerators are built with sample data that you can swap out for your own data, allowing you to discover insights with minimal setup.

![An example of an accelerator](/tableau/current/en-gb/public/desktop/en-gb/Img/accelerator_example.png)

Salesforce Sales Cloud Pipeline Accelerator

## Where to find Accelerators

You can access the complete set of Accelerators on the [Tableau Exchange](https://exchange.tableau.com) and in Tableau Desktop. Additionally, select Accelerators are available to use when you create a workbook in Tableau Cloud.

### On the Tableau Exchange website

1. Visit the [Accelerators page](https://exchange.tableau.com/accelerators) on the Tableau Exchange website. You can filter to find Accelerators based on the industry they’re applicable to and the type of data they connect to.
2. Sign in to the Tableau Exchange website. If you don't have an account, create one.
3. When you find an Accelerator you want to use, select Download to get the TWBX file.
    
    Because Accelerators are simply packaged workbooks, you can open the downloaded file in Tableau Desktop or upload it to your site on Tableau Cloud or Tableau Server. For information about uploading workbooks, see [Upload Workbooks to a Tableau Site](https://help.tableau.com/current/pro/desktop/en-gb/upload.htm).

### In Tableau Desktop

1. On the Start Page in Tableau Desktop, select More Accelerators.
    
    ![Accelerators on start page](/tableau/current/en-gb/public/desktop/en-gb/Img/accelerator_desktop_more.png)
2. The Accelerators in this list are the same as those shown on the Tableau Exchange website, with the added convenience that you can open the Accelerators without leaving Tableau Desktop.
3. When you find an Accelerator you want to use, select Open to start working with it.

### In Tableau Cloud

A limited number of Accelerators are available when you create a workbook in Tableau Cloud. These Accelerators connect to cloud-based data like Salesforce, ServiceNow ITSM, LinkedIn Sales Navigator, Marketo, and Oracle Eloqua.

1. If you're a Creator in Tableau Cloud, go to the Home or Explore page, then select the New button and select Workbook.
    
    ![Create button options](/tableau/current/en-gb/public/desktop/en-gb/Img/jumpstarts_new_workbook.png)
    
    **Note**: Site administrators can also access Accelerators from the Home page, under the section labelled Accelerators.
2. At the top of the Connect to Data window, select Accelerator to browse the Accelerators available to connect to on Tableau Cloud.

You can also upload additional Accelerators from the Tableau Exchange to Tableau Cloud and use them as you would in Tableau Desktop. However, you’ll need to follow the Tableau Desktop instructions to get your data into the Accelerator instead of the Tableau Cloud instructions.

## Use an accelerator from the Tableau Exchange

Follow the instructions in this section to use an Accelerator downloaded from the Tableau Exchange website or opened from within Tableau Desktop. For instructions on using Accelerators when you create a workbook in Tableau Cloud, see [Use an Accelerator directly in Tableau Cloud](#Create).

### Add your data to the Accelerator in Tableau Desktop

#### Use the data mapper

Data mapping was introduced for a limited number of Accelerators in Tableau Desktop in 2023.1.

Starting in 2023.2, the data mapper now:

- Saves your selections, if you close it, so that you can pick up where you left off
- Allows you to switch between different connected data sources
- Supports a larger number of Accelerators

The data mapper helps you connect to data and map the fields in your data to those required for the Accelerator. If the Accelerator you have downloaded supports the data mapper, a prompt will appear to help you get started. To find Accelerators that support the data mapper, select the filter Data Mapping enabled on the [Tableau Exchange website](https://exchange.tableau.com/accelerators).

For Accelerators that don't support the data mapper, follow the instructions in the next section to [Manually add your data](#manual).

When you open an Accelerator that supports it, the data mapper opens.

1. Select Get Started.
    
    If you close the data mapper, you can reopen it at any time by selecting Open Data Mapper from the Data menu.
2. If you’ve already connected to data, select the data source to use for mapping. Otherwise, select Connect to Data, then select the file or cloud-based data to use with the Accelerator.
3. For unpublished data sources with more than one table, you must add data to the canvas so that Tableau can access the fields. If you see a prompt to set up your data, drag one or more tables or sheets to the data source canvas. The data you add will be available to map to the Accelerator.
    
    ![Data source canvas](/tableau/current/en-gb/public/desktop/en-gb/Img/accelerator_data_source.gif)
    
    For more information about building a data source, see [Use Relationships for Multi-table Data Analysis](https://help.tableau.com/current/pro/desktop/en-gb/datasource_multitable_normalized.htm).
4. After you add your data, your fields appear in the To column on the data mapper. For each Accelerator field (From), select a field of the same data type as your data (To). Hover over fields to see details about them.
    
    - If you notice that a field in your data is marked as the wrong type, change the [data type](https://help.tableau.com/current/pro/desktop/en-gb/datafields_typesandroles_datatypes.htm) so that it can be mapped.
    
    - If you want to switch the data source you're bringing into the Accelerator, select the data source name after To, then select a different connected data source, or select New Data Source. Switching the data source clears any selections you have made for individual fields.
    
    ![Data mapper selection screen](/tableau/current/en-gb/public/desktop/en-gb/Img/data_mapper.png)
5. The indicator in the lower left of the data mapper shows how many fields you’ve assigned. After you complete your assignments, select Replace Data.
    
    Any fields you leave unmapped will cause the dashboards that use those fields to break. This is because all sample data is removed from the Accelerator when you replace the data.
6. Your data replaces the sample data in the Accelerator. Before you close the data mapper, check the dashboards to make sure that the data was mapped as you expected. If you notice issues with the data, select Make Changes to return to the assignment page. Make your adjustments, then replace the data again.

Starting in Tableau Desktop 2023.2, if you want to make adjustments after you've closed the data mapper, select Data > Open Data Mapper to refine your selections. In Tableau Desktop 2023.1, the selections you made don’t persist, and if you reopen the data mapper, you’ll need to repeat the process of adding a data source and making assignments for each field.

#### Manually add your data

There are two methods to add your data to the Accelerator: replace the data source with a new data source (method 1) or add a new connection to the existing data source (method 2).

| Method 1: Replace data source | Method 2: Add new connection |
| --- | --- |
| Works with data sources that have more than one table. | Data sources must have only one physical table. |
| Allows you to change field names to match the Accelerator. | Field names in your data source must match the fields in the Accelerator. |
| Doesn't preserve the folder structure in the Accelerator. | Preserves the folder structure, which keeps the fields used by the Accelerator organised. |

#### Method 1: Replace the data source

Use this method if you're adding a data source with multiple tables.

1. With the Accelerator open in Tableau Desktop, select Data > New Data Source.
    
    ![Data menu](/tableau/current/en-gb/public/desktop/en-gb/Img/accelerator_new_datasource.png)
2. Connect to the data you want to use. For more information, see [Connect to Your Data](https://help.tableau.com/current/pro/desktop/en-gb/basicconnectoverview.htm). If you're using a Salesforce Accelerator, make sure your account has API access to your Salesforce instance.
3. On the Data Source tab, drag tables onto the canvas to build your new data source. For more information, see [Use Relationships for Multi-table Data Analysis](https://help.tableau.com/current/pro/desktop/en-gb/datasource_multitable_normalized.htm).
4. Open a dashboard, then select the Go to Sheet icon for any of the sheets listed.
    
    ![Go to Sheet button](/tableau/current/en-gb/public/desktop/en-gb/Img/accelerator_go_to_sheet.png)
    
    This step is necessary because you can only replace data from a worksheet, not from a dashboard or story tab. For more information about the types of sheets in a workbook, see [Workbooks and Sheets](https://help.tableau.com/current/pro/desktop/en-gb/environ_workbooksandsheets.htm).
5. Select Data > Replace Data Source. For more information, see [Replace Data Sources](https://help.tableau.com/current/pro/desktop/en-gb/connect_basic_replace.htm).
    
    ![Data menu](/tableau/current/en-gb/public/desktop/en-gb/Img/accelerator_replace_datasource.png)
6. Under Replacement, select the data source you added, then select OK.
7. In the Data pane, right-click the original data source, then select Close. For more information, see [Close Data Sources](https://help.tableau.com/current/pro/desktop/en-gb/close_connection.htm).
    
    ![Data source menu](/tableau/current/en-gb/public/desktop/en-gb/Img/accelerator_datasource_close.png)

#### Fix broken references

If the new data source doesn’t have the same field names as the original, parts of the Accelerator will be blank. Replace the broken references so that they use the correct fields from your new data source.

1. Open a dashboard, then select the Go to Sheet icon for one of the sheets listed.
    
    ![Go to Sheet button](/tableau/current/en-gb/public/desktop/en-gb/Img/accelerator_go_to_sheet.png)
2. In the Data pane, identify the required fields for the Accelerator. The Accelerator page on the [Tableau Exchange](https://exchange.tableau.com) should list these fields in the description section.
3. Replace the field references for any fields that are marked with a red exclamation mark.
    - To do so, right-click on the field name and select Replace References.... Then select the correct field name from the list.
    - For more information, see [Replace Field References](https://help.tableau.com/current/pro/desktop/en-gb/howto_connect.htm#replace-field-references).
    
    ![Broken reference indicator](/tableau/current/en-gb/public/desktop/en-gb/Img/accelerator_broken_references.png)

#### Method 2: Edit the data source

Use this method if you have a data source with only one physical table that can directly replace the physical table in the Accelerator.

1. With the Accelerator open in Tableau Desktop, select the Data Source tab.
    
    ![Data source tab](/tableau/current/en-gb/public/desktop/en-gb/Img/accelerator_datasource_tab.png)
2. Next to Connections, select Add. Connect to the data you want to use. For more information, see [Connect to Your Data](https://help.tableau.com/current/pro/desktop/en-gb/basicconnectoverview.htm).
    
    ![Add connection](/tableau/current/en-gb/public/desktop/en-gb/Img/accelerator_add_datasource.png)
3. On the data source canvas, double-click the logical table to open the physical table. For information about logical and physical tables, see [Layers of the data model](https://help.tableau.com/current/online/en-gb/datasource_datamodel.htm#layers-of-the-data-model).
    
    ![Data source logical table](/tableau/current/en-gb/public/desktop/en-gb/Img/accelerator_table.png)
4. Drag the table from the data source you added and drop it onto the existing physical table to replace the sample data. Your data source must be only one physical table.
    
    ![Dragging new table to replace physical table](/tableau/current/en-gb/public/desktop/en-gb/Img/accelerator_table_replace.png)
5. Under connections, right-click the connection for the sample data, then select Remove.
    
    ![Remove connection](/tableau/current/en-gb/public/desktop/en-gb/Img/accelerator_connection_remove.png)

## Use an Accelerator directly in Tableau Cloud

A limited number of Accelerators are available for you to use when you create a workbook in Tableau Cloud. These Accelerators prompt you to connect directly to a cloud-based data source, rather than requiring you to add data manually.

1. On Tableau Cloud, create a new workbook.
2. At the top of the Connect to Data window, select Accelerator.
3. From the list of pre-built designs, find an option that reflects the data source and business metrics you need, and select Use Dashboard.
4. To quickly see how a workbook looks with sample data, select Continue without signing in. Or select Continue to create a workbook with your data.
5. Specify a name and containing project for the workbook.
6. If you chose to create a workbook with your data, connect to your data source. While Tableau prepares an extract of your data, sample data appears so you can explore the layout.

**Note:** If you download an Accelerator from the Tableau Exchange with the intention of uploading it to Tableau Cloud, you’ll need to replace the data by following the instructions under [Use an accelerator from the Tableau Exchange](#exchange).

## Change permissions to share Accelerators with colleagues

To avoid exposure of confidential data, workbooks for Accelerators are visible only to authors and administrators by default. To share an Accelerator with your colleagues, follow these steps:

1. In Tableau Cloud, [navigate to the workbook](https://help.tableau.com/current/pro/desktop/en-gb/navigating.htm) for the Accelerator.
2. On the workbook, select Actions > Permissions.
3. Give View permissions to any user or group you want to see the dashboard. For more information, see [Edit Permissions](https://help.tableau.com/current/online/en-gb/permissions.htm) in Tableau Cloud Help.

## Replace sample data with your data

If you chose to use sample data in a dashboard, you can replace it with your data at any time.

1. In Tableau Cloud, [navigate to the workbook](https://help.tableau.com/current/pro/desktop/en-gb/navigating.htm) for the Accelerator.
2. On the Data Sources tab, select the data source. From the Actions menu, select Edit Connection.
3. For authentication, select Embedded credentials in the connection, and either select an existing user account or add a new one. Then select Save.
4. On the Refresh Schedules tab, select the schedule. From the Actions menu, select Run Now.

## Fix greyed-out views by replacing field names

If your organisation has customised the data structure for a cloud-based system, you may need to match those changes in Accelerators after your data loads in them. For example, if your organisation has renamed the Salesforce “Account” field to “Customer”, you'll need to make a corresponding change in Accelerators to avoid greyed-out views like this:

![A greyed-out sales performance dashboard.](/tableau/current/en-gb/public/desktop/en-gb/Img/jumpstarts_grayed_out.png)

Replace the field references to fix the broken fields.

1. On the dashboard, select Edit.
2. [Navigate directly to the greyed-out sheet](https://help.tableau.com/current/pro/desktop/en-gb/help.htm#environ_workbooksandsheets_sheets_hideshow.htm#Temporar).
3. In the Data pane on the left, look for red exclamation points (!) next to field names, which indicate that your organisation uses different names.
4. Right-click each of those fields and select Replace References.... Then select the correct field name from the list.
    
    ![Context menu expanded from a measure with the option to replace references highlighted.](/tableau/current/en-gb/public/desktop/en-gb/Img/jumpstarts_replace_references.png)

## Fix empty dashboards by changing default date ranges

If a dashboard looks completely empty, the likely cause is a default date range that doesn't correspond to the dates in your source data.

1. [Download the workbook](https://help.tableau.com/current/pro/desktop/en-gb/help.htm#export.htm), then open it in Tableau Desktop.
2. Select the Data Source tab.
3. In the upper-left corner, select the arrow next to the data source name, and select Edit Connection. Then sign in.
    
    ![Context menu for a connection with the option to edit the connection selected.](/tableau/current/en-gb/public/desktop/en-gb/Img/jumpstarts_empty_connection.png)
4. Specify a date range that reflects the dates in your data, then select Connect.
5. Select Server > Publish Data Source to update extracts of the data on Tableau Cloud.