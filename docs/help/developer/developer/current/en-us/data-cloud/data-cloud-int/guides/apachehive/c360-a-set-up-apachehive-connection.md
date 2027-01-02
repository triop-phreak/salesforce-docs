---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3abebec949990e6e71449fc2509964bb6f4831ab0227019fae9afe232328aba6
title: Set Up an Apache Hive Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/apachehive/c360-a-set-up-apachehive-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-apachehive-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4eb8d3446554201916035131abed2d08f9ef8f3a77a9f008b49a946696e761e4
products:
  - Data 360
---
# Set Up an Apache Hive Connection (Beta)

Set up the Apache Hive connection to start the flow of data into Data 360.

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

4.  On the Source tab, select **Apache Hive** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

6.  For Authentication Details, enter the username and password to authenticate the user.

    1.  For SSL Server Certificate, enter the certificate string or upload the string as a .pem file.

7.  For Connection Details, provide these values.

    1.  For Connection URL, provide the URL in https format.

    2.  For Database, enter a value as a string.

    3.  For Port, enter the port that the server is running on. The default is 10000, but it can be changed.

    4.  Optionally, select the Transport Mode that you want to use from Binary or HTTP.

        If HTTP, provide the HTTP Path, Query Passthrough, and Failover Hosts.

    5.  Optionally, update Protocol Version from the default of 1.

    6.  Optionally, enter a value for Failover Hosts.

    7.  Select true or false for the Use Zookeeper Discovery.

        If true, enter the Zookeeper Namespace.

    **note:** To learn more about connecting to Apache Hive, review the [Apache Hive Docs](https://www.jetbrains.com/help/datagrip/apache-hive.html).

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create an Apache Hive Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-apachehive-data-stream.md)
