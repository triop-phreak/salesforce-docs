---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf67a6b153ad371ffdb09452c1191086bc578dfe078755a5dbd378b051180822
title: Set Up a CockroachDB Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/cockroachdb/c360-a-set-up-cockroachdb-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-cockroachdb-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23acb14f67103469807a6a7866575df6bac705b6ecf042d848ef11ccb831a93e
products:
  - Data 360
---
# Set Up a CockroachDB Connection (Beta)

Set up the CockroachDB connection to start the flow of data into Data 360.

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

4.  On the Source tab, select **CockroachDB** and click **Next**.

5.  Enter a connection name and connection API name.

6.  For Authentication Details, enter the **Username** and **Password**.

7.  (Optional) In **SSL Server Certificate**, enter the certificate string or upload a `.pem` file.

8.  For **Database**, enter the database name.

9.  For **Port**, enter the port that the server is running on. The default is 26257, but it can be changed.

    **note:** To learn more about connecting to CockroachDB, review the [Cockroach Labs Docs](https://www.cockroachlabs.com/docs/stable/connection-parameters).

10. For **URL**, enter the URL for your CockroachDB server.

11. To review your configuration, click **Test Connection**.

12. Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a CockroachDB Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-cockroachdb-data-stream.md)
