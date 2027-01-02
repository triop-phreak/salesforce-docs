---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fb66da5ace23d5ff44a7928f5b1ee4e717c3e582297d456c620081b04aca3e0e
title: Salesforce
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/examples_salesforce.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/examples_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2afb379b51f9f3b2917e8cfc3f27e2734636205767cedff26ad373b5a5d77745
description: Connect Tableau to Salesforce.com CRM data using OAuth and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Salesforce

This article describes how to connect Tableau to Salesforce.com data and set up a data source.

**Notes**:  
\- Tableau Desktop uses OAuth for all Salesforce sign-ins. Signing in with username and password is not an available.  
\- Tableau Prep Builder supports connecting to Salesforce.com data. However, not all connector options described in this article are supported. For information about what Tableau Prep Builder supports, see the [Connect to Salesforce data](https://help.tableau.com/current/prep/en-us/prep_connect.htm#salesforce_data) section of Connect to Data in the Tableau Prep help.  
\- Tableau Desktop, Tableau Server, and Tableau Cloud are limited to extracts when using the Salesforce connector.  

## Before you connect

Before you begin, gather this connection information:

- Credentials for signing in to Salesforce domain (either Salesforce.com or a custom domain) using OAuth

## Recommendation

### Setup a custom OAuth Client to use your company's IT policies

You can fully control your OAuth configuration according to your own IT policies with a custom OAuth client. The option to use your own OAuth client frees you from being tied to Tableau release cycles and Tableau’s OAuth client rotation schedule. For information on how to configure your own OAuth client see, [Configure Custom OAuth for a site.](https://help.tableau.com/current/server/en-us/config_oauth_sfdc.htm#configure-custom-oauth-for-a-site)

## Make the connection and set up the data source

1. Start Tableau and under Connect \> To a Server, click More... and select Salesforce. Then do the following:
    
    1. Verify that the instance URL is correct. The default is `login.salesforce.com`.
    2. Click Sign In. You will be automatically redirected to the URL specified above.
    3. Enter your sign-in credentials for `Salesforce.com`.
    4. Select Log In.
    5. In the Allow Access dialog box, select Allow.
        
        If the connection is unsuccessful, verify that the authentication information is correct. If the connection continues to fail, your computer is having trouble locating the server or you may not have permission to access the data. Contact your network administrator or Salesforce administrator.
2. On the **Data Source** page, do the following:
    
    1. (Optional) Select the default data source name at the top of the page, and then enter a unique data source name for use in Tableau. For example, use a data source naming convention that helps other users of the data source figure out which data source to connect to.
    2. Select a standard connection or create your own custom connection.
        
        Under Standard Connection, select from a list of predefined queries, which represent commonly used objects, and drag it to the canvas. Or, under Table, select a single table, which includes any custom objects your company has created, and drag it to the canvas.
    3. Select the sheet tab to start your analysis.

### Connecting to a Sandbox or Custom Domain

You can also choose to connect to a different domain, such as a sandbox to try out new features or a customized installation not hosted on the main Salesforce domain.

1. Click Sign In like instructed above to go to the login.salesforce.com page.
2. Click Use Custom Domain.
3. Enter your new sandbox or custom domain, in the format `[domain]--[sandbox name].sandbox`. For example: `mycustomdomain4--qa.sandbox`.

### Work with a subset of columns

You can use custom SQL to work with a subset of columns.

If you want to select a subset of columns to work with, double-click New Custom SQL and use this syntax:

`SELECT <_column1_, _column2_, […]_columnN_> FROM <_table_>`

For example, to work with three columns from the Org table ( Account Rep, Department, and Cost Code) you could type:

`SELECT AccountRep, Department, CostCode FROM Org`

For more information, see [Connect to a Custom SQL Query](https://help.tableau.com/current/pro/desktop/en-us/customsql.htm).

### Refresh Salesforce data

After you click the sheet tab, Tableau imports the data by creating an extract.

**Note:** The initial extract may take some time depending on the amount of data that is included.

After the initial extract, you can do a full or incremental refresh of the extract. Incremental refreshes for Salesforce data include any Salesforce object that has been added or changed since the last incremental refresh. Results returned are limited to the previous 30 days.

To refresh, select Data\> \[data source name\] > Extract\> Refresh (Incremental) | Refresh (Full).

**Note:** The incremental refresh option doesn't support Custom SQL.

## Use Accelerators

You can use an Accelerator to quickly build informative dashboard designs made specifically for key business metrics on Tableau Desktop and Tableau Cloud. For more information, see [Use Accelerators to Quickly Visualize Data](https://help.tableau.com/current/pro/desktop/en-us/accelerators.htm).

## Use joins in Salesforce

When you drag a table to the canvas on the **Data Source** page, the list of tables you can select from to join is filtered. You can create joins on any string fields and on fields that are constrained references between tables. (Only left and inner joins are supported.) You can also add joins later. For more information, see [Join Your Data](https://help.tableau.com/current/pro/desktop/en-us/joining_tables.htm).

Note that Salesforce connections do not support non-equi joins and must use the equality operator (=).

### Cross-database join limitations with Salesforce

Salesforce also supports combining tables from different databases using a cross-database join. For more information, see the "Combine tables from different databases" section in [Join Your Data](https://help.tableau.com/current/pro/desktop/en-us/joining_tables.htm).

When a Salesforce connection is included in a multi-connection data source, the data source won't support the following features:

- Live connections
- Extract filters
- Incremental updates to the extract
- Viewing your data in the data grid

## Troubleshoot Salesforce connections

Tableau leverages the various force.com APIs to connect to Salesforce.com, Force.com, and Database.com data. These services have some restrictions on the type of data and the amount of data that you can access at a given time. If you are having trouble connecting, the following list of common restrictions may help you find a solution.

### Company account and user profile configuration

In order for Tableau to connect to Salesforce data, all of the following must be enabled on both your company's account and your user profile:

- SOAP API for signing in
- REST API for getting metadata
- BULK API for downloading objects
- REST API for downloading objects that the BULK API does not support
- Replication SOAP APIs for retrieving changes in the data

To optimize for performance and ensure the APIs are available for all of their customers, Salesforce.com balances the load by limiting the number of concurrent API requests as well as limiting the total number of API requests overall. An error occurs if these limits are reached while connected using Tableau. See the Salesforce.com developer documentation to learn more about these limits.

Note: Some editions of Salesforce may not allow API access at all. Contact your Salesforce administrator to verify that your account has access to the above list of APIs.

### Errors during extract

When you connect to Salesforce using Tableau, the data is automatically extracted into a Tableau Data Extract file. In some cases, certain fields cannot be extracted because of character limits. Specifically, text fields that are greater than 4096 characters and calculated fields will not be included in the extract. If you have calculated fields in your data, you will need to recreate them in Tableau after creating the extract.

In addition, the Force.com API restricts queries to 10,000 total characters.

## See also

- [Set Up Data Sources](https://help.tableau.com/current/pro/desktop/en-us/datasource_prepare.htm) – Add more data to this data source or prepare your data before you analyze it.
- [Build Charts and Analyze Data](https://help.tableau.com/current/pro/desktop/en-us/design_and_analyze.htm) – Begin your data analysis.

- [5 Ways to Maximize Your Salesforce Data](https://www.tableau.com/learn/whitepapers/5-ways-maximize-your-salesforce-data) - Read the Tableau whitepaper (registration or sign in required).