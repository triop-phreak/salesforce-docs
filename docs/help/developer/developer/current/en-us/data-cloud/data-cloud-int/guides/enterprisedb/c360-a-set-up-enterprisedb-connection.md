---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e96acc954c61e38ae930e5335185c99d2f7b5de8bd1d28fed31f93fd869edad1
title: Set Up an EnterpriseDB Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/enterprisedb/c360-a-set-up-enterprisedb-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-enterprisedb-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e0a49aec74c33d7329ff2579057805fa36922e79526bd0965ec807c29a88821
products:
  - Data 360
---
# Set Up an EnterpriseDB Connection (Beta)

Set up the EnterpriseDB connection to start the flow of data into Data 360.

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

4.  On the Source tab, select **EnterpriseDB** and click **Next**.

5.  Enter a connection name and connection API name.

6.  For Authentication Details, enter the **Username** and **Password**.

7.  (Optional) If your EnterpriseDB server uses a private certificate authority, enter the certificate string in **SSL Server Certificate** or upload a `.pem` file.

8.  For **URL**, enter your EnterpriseDB server host name. Don't include `https://`.

9.  For **Port**, enter the port that the server is running on. The default is 5444, but it can be changed.

10. For **Database**, enter a database that the EnterpriseDB credentials can access.

    **note:** To learn more about EnterpriseDB, refer to the [EDB Docs](https://www.enterprisedb.com/docs/).

11. To review your configuration, click **Test Connection**.

12. Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create an EnterpriseDB Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-enterprisedb-data-stream.md)
