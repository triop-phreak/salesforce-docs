---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1be75757ecae197aa71b665243258957526330e62d9d1f583cdc35de504642d2
title: Set Up a Neo4j Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/neo4j/c360-a-set-up-neo4j-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-neo4j-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b3f38559910988fc41e9e72d45533b0609cdcd1f106790d97a2d935c12cebdb
products:
  - Data 360
---
# Set Up a Neo4j Connection (Beta)

Set up the Neo4j connection to start the flow of data into Data 360.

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

4.  On the Source tab, select **Neo4j** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

6.  For Authentication Details, provide the username, password and SSL Server Certificate.

    1.  For Username and Password, enter the credentials to authenticate the user.

    2.  For SSL Server Certificate, enter the certificate string or upload the string as a .pem file.

7.  For Connection Details, provide the connection URL, database and port.

    1.  For Connection URL, enter the URL that starts with https://.

    2.  For Database, enter the schema. The default is neo4j.

    3.  For Port, enter the port that the server is running on. The default is 7473, but it can be changed.

    **note:** To learn more about connecting to Neo4j, review the [Neo4j Operations Manual](https://neo4j.com/docs/operations-manual/current/).

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a Neo4j Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-neo4j-data-stream.md)
