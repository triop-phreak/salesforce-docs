---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd6b0b722f9f350c65e9d75404f6ac7ac3a829d88651f8d395e5636473e5b954
title: Set Up an Apache Impala Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/apacheimpala/c360-a-set-up-apacheimpala-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-apacheimpala-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da38f66a64727393f0a23a1e8a289cd5ea07443623a15dfad8b1141c1e63bb2e
products:
  - Data 360
---
# Set Up an Apache Impala Connection (Beta)

Set up the Apache Impala connection to start the flow of data into Data 360.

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

4.  On the Source tab, select **Apache Impala** and click **Next**.

5.  Enter a connection name and connection API name.

6.  For Authentication Details, enter the **Username** and **Password**.

7.  In **SSL Server Certificate**, enter the certificate string or upload a .pem file.

8.  For **URL**, enter your Apache Impala server host name. Don't include `https://`.

9.  For **Database**, enter the Apache Impala database name.

10. For **Port**, enter the Apache Impala server port. The default is 21050, but it can be changed.

11. For **Transport Mode**, select **BINARY** or **HTTP**. If you select **HTTP**, enter the **HTTP Path**.

12. To review your configuration, click **Test Connection**.

13. Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create an Apache Impala Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-apacheimpala-data-stream.md)
