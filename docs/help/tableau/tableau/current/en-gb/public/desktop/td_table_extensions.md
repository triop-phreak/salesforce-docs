---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 402fe3e6754d37aa8f5c56204b63e226bfbfd6289f2507ed6cc07a73e9487476
title: Table Extensions
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/td_table_extensions.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/td_table_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 03d76f102766f97d128fa367d751670f44aaa3e89f1960c500894c9eeb664216
description: Create table extensions with analytics extension scripts in Tableau Desktop.
---
[Skip to main content](#main-content)

# Table Extensions

Table extensions allow you to create data tables with an analytics extensions script. You can write a custom TabPy or Rserve script and optionally add one or more input tables.

**Note:** A table extension refreshes every time you open up a workbook or refresh a data source.

### Benefits

Table extensions have the following benefits for both new and experienced users.

- Easily integrate scripts or advanced functions into Tableau
- Easily drag data from Tableau data connections as input into scripts
- A low code editor makes adding code to data sources easy
- Integrates with [Data Guide](https://help.tableau.com/current/server/en-gb/data_guide.htm) and [Explain Data](https://help.tableau.com/current/server/en-gb/explain_data_basics.htm)
- Integrates with TabPy, Rserve and other analytics extensions
- Results can be used to construct dashboards or visualisations

## Prerequisites

Before you can use table extensions, you must complete the following list.

- Open a data source in Tableau Desktop or Web Authoring.
- Configure an analytics extension
    - For steps to configure analytics extension connections, see [Pass Expressions with Analytics Extensions](https://help.tableau.com/current/pro/desktop/en-gb/r_connection_manage.htm).

## Create a Table Extension

To create a table extension, complete the following steps.

1. Open a workbook.
2. Open a data source or create a one.
3. Under **Connections**, choose **New Table Extension**.
4. Drag the sheet into the data model.
5. _(Optional)_ Drag tables from the data connection into the table extension pane to use as input into your analytics extensions script or function.
    
    By default, data from Tableau is passed to the analytics extension and defined as the `variable _arg1`, a dictionary-like structure such as: `{‘column_name’: [1,2,3], ‘column_name_2’: [3,4,5]`
    
    - **Python input data:** The input data could be converted to a pandas dataframe using the following: `import pandas as pddf = (pd.DataFrame(_arg1))`
    - **RServe input data:** The input data is defined as the `variable.arg1` and the data type are a named list of lists.
    - **Custom SQL input data:** For supported relational data sources, you can use Custom SQL as an input into a table extension. When parameters are used in the Custom SQL query, changing the parameter causes the query to rerun and the script to recompute. This creates a path to dynamically update parameters in a dashboard and filter or otherwise pass values to the table extension script.
        
        Note: If a parameter is used in a table extension, that parameter can't be deleted until it's removed from the extension. Deleting a parameter called in table extension can trigger a fatal error.
        
        ![relational data sources](/tableau/current/en-gb/public/desktop/en-gb/Img/table_ext_1.PNG)

1. Under **Script**, enter your script or function call. The script must return a dictionary or list of lists, such as a JSON object. A script for RServe must return a data.frame or list of named lists. A script for Python must return a dictionary.
    - **Python example:** Use the following explicit return command: `return df.to_dict(orient='list')`
    
    **Note:** Table extensions don't support directly calling TabPy endpoints if TABPY\_EVALUATE\_ENABLE is disabled in TabPy.
2. Select **Apply** to run the script.
    
    ![script dialog](/tableau/current/en-gb/public/desktop/en-gb/Img/table_ext_2.PNG)
3. _(Optional)_ If you’re relating the table extension to another table in the data model, define the relationship between at least one field in each table.
4. In the data grid under **Output** **Table**, choose **Update Now.** The results appear in the Output Table tab.
    
    ![output results table](/tableau/current/en-gb/public/desktop/en-gb/Img/table_ext_3.PNG)

**Note**: If you don't define a relationship to a table in the data model, the Input Table tab is empty and displays the message ‘Data preview unavailable’.

1. _(Optional)_ In the **Name** field, enter a unique name for your new table extension.
2. Go to the **Sheet** tab to start exploring and visualising the data.
3. Publish the workbook to share it. The publishing destination must have an analytics extension of the appropriate type enabled and configured.

> [!TIP]
> 
> **Troubleshooting tip**: If your table extension is hitting an error, first ensure all code and formatting is correct. Then try using the circular Refresh Data Source button in the toolbar or click Apply again.

### **Compare extension types**

While some of the following products aren't related, table extensions and analytics extensions share several features. The table extensions feature relies on a connection with analytics extensions to work. Let's break down each feature.

#### Dashboard Extensions

[Dashboard extensions](https://help.tableau.com/current/pro/desktop/en-gb/dashboard_extensions.htm) allow custom web applications to be added to dashboards using the Dashboard Extension SDK.

#### Table Extensions

Table extensions let you create a table in a data source that can send data and a script to your analytics extension and return a full table as a result. The returned results are displayed as a table in the data model and as measures and dimensions in a workbook.

#### Analytics Extensions

The [Analytics extensions](https://www.tableau.com/en-gb/developer/learning/getting-started-analytics-extensions-api) feature allows you to extend Tableau calculations with programming languages like Python, external tools and external platforms.

After you create a connection to an analytics extension, you can communicate with your external server through calculated fields called `SCRIPT_X` or `MODEL_EXTERNAL_X`, where `X` is the data type of the expected return values. For more information, see [Pass Expressions with Analytics Extensions](https://help.tableau.com/current/pro/desktop/en-gb/r_connection_manage.htm).