---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae580a9c85d77215a7545d1df29dde6361f7094027fb03e71efb94fc87e679d4
title: Set Up a Greenplum Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/greenplum/c360-a-set-up-greenplum-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-greenplum-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 789b29528f94cedc04070389aba16958409e49842ac13a4c05915eeef9212371
products:
  - Data 360
---
# Set Up a Greenplum Connection (Beta)

Set up the Greenplum connection to start the flow of data into Data 360.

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

4.  On the Source tab, select **Greenplum** and click **Next**.

5.  Enter a connection name and connection API name.

6.  For Authentication Details, enter the **Username** and **Password**.

7.  (Optional) If your Greenplum server uses a private certificate authority, enter the certificate string in **SSL Server Certificate** or upload a `.pem` file.

8.  For **URL**, enter your Greenplum server host name. Don't include `https://`.

9.  For **Port**, enter the port that the server is running on. The default is 5432, but it can be changed.

10. For **Database**, enter a database that the Greenplum credentials can access.

11. To review your configuration, click **Test Connection**.

12. Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a Greenplum Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-greenplum-data-stream.md)
