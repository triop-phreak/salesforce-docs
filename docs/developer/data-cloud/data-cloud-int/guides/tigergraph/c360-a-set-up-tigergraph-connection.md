---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1cb1be72f04140d17521737cd3c98599169ea8bfa5fa64edc8bed3134c1a8e4
title: Set Up a TigerGraph Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/tigergraph/c360-a-set-up-tigergraph-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-tigergraph-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2cfa17d861a53c361fa6c1e9abc12f29af111ddb13899aa34eaa1a7ed2cc541
products:
  - Data 360
---
# Set Up a TigerGraph Connection (Beta)

Set up the TigerGraph connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.

**note:** Steps and links that are outside of Salesforce content aren’t regularly updated and may not be accurate.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **TigerGraph** and click **Next**.

5.  Enter a connection name and connection API name

6.  For Authentication Details, enter a username and password to authenticate the user.

7.  For Connection Details, provide these inputs.

    1.  For URL, provide as an FQDN, not an https, or http URL.

    2.  For Schema, enter a database schema value.

        For more information, learn more about the TigerGraphs's schema definition in their [help content](https://docs.tigergraph.com/gsql-ref/current/ddl-and-loading/).

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a TigerGraph Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-tigergraph-data-stream.md)
