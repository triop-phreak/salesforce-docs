---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91b08f0573717c6c99e125f7d5fb5f3279f2ade9361609c02c243161f3fbdd22
title: Set Up an Odoo Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/odoo/c360-a-set-up-odoo-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-odoo-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 642f0ed6c811ffa2a8b9dbb7126135568eaee0b31b89dcd9e303688c5ecd444d
products:
  - Data 360
---
# Set Up an Odoo Connection (Beta)

Set up the {label} connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **Odoo** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

6.  For Authentication Details, provide the username and API token or password.

    - For Username, enter the username to authenticate the user.
    - For API Token, enter the UID or base64 encoded token.

7.  For the Connection Details, provide the URL and database.

    - For Connection URL, provide the URL in https format that ends with .odoo.com
    - For Database, enter a schema value.
      **note:** To learn more about Oodo integrations, refer to [Oodo Developer Docs](https://www.odoo.com/documentation/17.0/developer.html).

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create an Odoo Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-odoo-data-stream.md)
