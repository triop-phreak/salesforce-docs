---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 422301133ec366a1665b210e326b8895b2967cc792a435b49b2597410b103a39
title: Get Started with the Power BI Connector for Data 360
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/guides/get-started-dc-odbc/data-cloud-odbc.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/guide/data-cloud-odbc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61255dc0ac8b603cd8eae490877ce43eca7a8ce98dc9718e16b8a47f7c7cbd7a
products:
  - Data 360
---
# Get Started with the Power BI Connector for Data 360

Use the Power BI Desktop Connector to connect Microsoft Power BI Desktop to Data 360 and query your data. With this connector, you can authenticate using an OAuth-based flow, connect Power BI Desktop to Data 360, and build dashboards from your query results.

The Power BI Desktop Connector offers these benefits.

- DirectQuery Access: Query 360-degree datasets in real-time. Experience live data updates without the need for manual data imports.
- Streamlined Navigation: Browse your Data 360 tables and schemas natively within the Power BI Navigator with no SQL required.
- Secure OAuth Integration: Authenticate safely using your existing Salesforce credentials for a seamless, governed connection.

## Before You Begin

Make sure you have the following requirements met:

- [Turn on Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5)
- [Configure Users, Admins, and Permission Sets](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_walkthrough.htm&type=5)
- [Assign Data 360 Permission Sets](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_permission_sets.htm&type=5)
- Install Power BI Desktop on your local machine.
- [Create an External Client App](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm&type=5) with OAuth set up.

## Install the Power BI Desktop Connector

1. Download the <a href="https://org62.my.salesforce.com/sfc/p/000000000062/a/ed000001y3yX/HEy0sQdVoUZFvQZ_AXPg30hDoCvQeZTXInM7erQ1GlY" download>Power BI Desktop Connector</a>.
2. Run the setup executable.
3. If you receive a "could not copy important connector files" error during installation, manually copy the `Salesforce.SalesforceData360.pqx` file from `C:\\Program Files\\Salesforce\\Power BI Connector for Salesforce Data 360 to C:\\Users\\\<your username\>\\Documents\\Power BI Desktop\\Custom Connectors`.
4. If prompted, install the Microsoft Visual C++ 2015-2022 Redistributable.
5. Restart Power BI Desktop after the installation is complete.

## Configure a Data Source Name (DSN)

The installation process typically creates a user DSN called **Salesforce SalesforceData360 Source** and a system DSN called **PBI SalesforceData360 Sys**. Use the Microsoft ODBC Data Source Administrator to configure these.

1. Open **ODBC Data Sources** from the Windows Start menu.
2. Select either the **User DSN** or **System DSN** tab.
   - Note: Use a System DSN if you are using Power BI's On-Premises Data Gateway.
3. Select your Data 360 DSN and click **Configure**.
4. On the **Connection** tab, provide the following:
   - **Login URL:** Your org’s login URL. For example, your My Domain URL.
   - **AuthScheme:** Set to **OAuth**.
   - **Client ID / Client Secret:** From your configured external client app (required for custom OAuth applications).
   - **Callback URL:** The URL of the instance running your desktop Power BI. For example, `http://localhost:3333`.
5. Save the DSN and test the connection.

## Connect from Power BI Desktop

1. In Power BI Desktop, select **Get data**.
2. Search for and select **Salesforce Data 360**.
3. Choose the **Data 360 DSN** you configured.
4. Choose a **Connectivity Mode**.
   - Select **Import** to import a copy of the data into your project. You can refresh this data on demand.
   - Select **DirectQuery** to work with the remote data.
5. When prompted, complete the OAuth sign-in flow in your browser to grant permissions.
6. Select the data objects you wish to query and load them into Power BI.

**important:** Usage is calculated based on the number of records processed.
The count of records processed depends on the structure of a query as well as other related factors such as the total number of records in the objects being queried. When an object is queried in the context of a data space, the number of rows processed is based on the total number of processed rows in the source object, not the number of rows pertaining to the particular data space.

If you choose **DirectQuery** Power Bi periodically queries your data to keep your dashboards and views up to date. When you choose **Import**, the Power Bi queries your data only one time.

## Next Steps

Review the help documentation included in the connector executable.
