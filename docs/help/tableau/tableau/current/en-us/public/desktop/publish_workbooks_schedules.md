---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 543724c4cab1a52b9d235d3be7f681170e0915b9eca1bbaabd13df9b58c48332
title: Schedule Extract Refreshes as You Publish a Workbook
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/publish_workbooks_schedules.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/publish_workbooks_schedules.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 90af16ab19db98ddba4f8532dd469d5f76d5eaaac57427e064538d14068719a4
description: Schedule extract refreshes when publishing a workbook that uses extracts.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Schedule Extract Refreshes as You Publish a Workbook

When you publish workbooks that connect to extracts, you can set up a schedule for updates (refreshes) for those extracts, so the views in those workbooks stay current.

The ways you can set up and manage extract refresh schedules depends on where you publish and on the original data type.

- When you publish to **Tableau Server**, the schedule runs and is managed on the server.
- When you publish to **Tableau Cloud**:
    
    - If extracts are from cloud data (for example, Google Analytics or Salesforce), schedules run and are managed on Tableau Cloud.
    - If extracts are from on-premises or web data connector (WDC) data, you set up and manage refresh schedules using Tableau Bridge.

**Note:** In many organizations a server content manager or administrator manages all refresh schedules. We recommend that, before you publish, you find out from your administrator whether they have guidelines for these schedules.

## Set up a schedule as you publish content

During the publishing process, after you click the Publish button, the scheduling options appropriate for your data types and publishing destination appear.

If you are publishing a multi-connection data source, you need to set a refresh schedule for each extract connection in the data source.

To use refresh schedules with connections to a database that requires you to sign in to it, you must store (embed) a database user’s credentials with the connection. For more information, see [Set Credentials for Accessing Your Published Data](https://help.tableau.com/current/public/desktop/en-us/publishing_sharing_authentication.htm).

**Publish and refresh on Tableau Cloud** 

For the subtleties around refreshing each type of data you publish to Tableau Cloud, see [Keep Data Fresh](https://help.tableau.com/current/online/en-us/help.htm#to_keep_data_fresh.htm). Here are examples of things you need to know:

- If your workbook connects to cloud data, add Tableau Cloud to your cloud data provider’s authorized list (allowlist). The IP address range for your site location is listed in [Authorize Access to Data Published to Tableau Cloud](https://help.tableau.com/current/public/desktop/en-us/publish_tableau_online_ip_authorization.htm).
- Tableau Bridge starts during the publishing process if your data source or workbook connects to on-premises data.
    
    Tableau Bridge supports standard database authorization and cannot refresh data you connect to through OAuth. To learn more, see [Use Tableau Bridge to Expand Data Freshness Options](https://help.tableau.com/current/online/en-us/help.htm#to_sync_local_data.htm).
- When you publish a multi-connection data source to Tableau Cloud, if any one connection requires using Tableau Bridge, you must use Bridge to refresh _all_ connections in the data source.
    
    For example, say you publish a data source with an extract connection to a MySQL data hosted in the cloud, and a live connection to an on-premises SQL Server database. Although Tableau Cloud supports refreshing hosted MySQL data, in this case, you would need to use the Bridge client to keep both the SQL Server and MySQL connections fresh.
    
    For information about using both live and extract connections in a data source, see [About working with multi-connection data sources](https://help.tableau.com/current/pro/desktop/en-us/joining_tables.html%23aboutmulticonnection).

### Refreshing web data connector extracts

When you publish a workbook with a web data connector (WDC) data source, you must _import_ the web data connector to Tableau Server before you can set up a refresh schedule. You can do this only on Tableau Server. For information, see [Web Data Connectors in Tableau Server](https://help.tableau.com/current/server/en-us/help.htm#datasource_wdc.htm#refreshing_extracts) in the Tableau Server Help.

For information about refreshing web data connector data sources published to Tableau Cloud, see [Use Tableau Bridge to Expand Data Freshness Options](https://help.tableau.com/current/online/en-us/help.htm#to_sync_local_data.htm) in the Tableau Cloud Help.