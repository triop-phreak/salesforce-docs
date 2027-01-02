---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4066b92c2d82610874f7ab1fef30f153e56889cec2e2e3f6dd68af09c5ad9e5
title: Set Up an Azure SQL Server Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/azuresqlserver/c360-a-set-up-azuresqlserver-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-azuresqlserver-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8abc1c708c8b9ab2ed7d7ee8d354ef69fb74f76ff0a46aa1141053dbe66e2ed1
products:
  - Data 360
---
# Set Up an Azure SQL Server Connection (Beta)

Set up the Azure SQL Server connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.
- Ensure your SQL Server is publicly accessible.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under Configuration, select **Connectors**.

3.  Click **New**.

4.  On the Source tab, select **Azure SQL Server** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

6.  For Authentication Details, select the **Authentication Method** that you want to use from the dropdown.
    1. For SQL Username and Password, enter the SQL Server username and password to authenticate the user.
    2. For Microsoft Entra (formerly Active Directory) Username and Password, enter the Microsoft Entra username and password to authenticate the user.

7.  For Connection URL, enter a Connection URL in this format: `{subdomain}.database.windows.net:{optional port}`
    1. Subdomains are 1–63 lowercase letters (a–z), numbers (0–9), or hyphens (-). Subdomains can't start or end with ‌a hyphen.
    2. The port is optional. If included, the port is 4–5 numbers (0–9) and prefixed with a colon (:).
    3. For example: `myserver.database.windows.net:1433`.

8.  For Schema, enter the database schema that the user's access is limited to for this connection.

9.  For Database, enter the SQL Server database that the user's credentials are authorized to authenticate to.

10. To review your configuration, click **Test Connection**.

11. Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors.

## Next Step

- [Create an Azure SQL Server Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-azuresqlserver-data-stream.md)
