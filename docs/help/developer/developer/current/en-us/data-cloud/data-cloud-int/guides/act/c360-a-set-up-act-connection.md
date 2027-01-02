---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aad0a42be42819ce392f77686b065ce7fd010dfd760240384f4ca58e28e1fe26
title: Set Up an Act! CRM Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/act/c360-a-set-up-act-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-act-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b803c6b11bbaac3b2b2a3fee254a4c7c99bae0a92e31fee034ddf51c8c1375c9
products:
  - Data 360
---
# Set Up an Act! CRM Connection (Beta)

Set up the Act! CRM connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.

1.  In Salesforce, click **Setup** and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **Act! CRM** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

6.  For Username and Password, enter the credentials to authenticate the user.

7.  For Connection URL, provide the hostname and port.

    The URL follows this format: ^https:\\\\api(us|uk|au|eu).act.com.

    Learn more about the [CData JDBC driver](https://cdn.cdata.com/help/FTK/jdbc/).

8.  For Database, select the Act! Database you wish to connect to Data Cloud.

    The database name can be found in the About Act! Premium menu of your account.

9.  To review your configuration, click **Test Connection**.

10. Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create an Act! CRM Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-act-data-stream.md)
