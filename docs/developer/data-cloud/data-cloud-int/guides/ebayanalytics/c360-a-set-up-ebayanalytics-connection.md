---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19c4d60cf7452b5a33af098c832b2c80fdc406e43949d496c561f5a82010fc78
title: Set Up an eBay Analytics Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/ebayanalytics/c360-a-set-up-ebayanalytics-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-ebayanalytics-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc484a90303a96e091f3da9fafc13a27795e868df2b74ee8cb8989f4493697fc
products:
  - Data 360
---
# Set Up an eBay Analytics Connection (Beta)

Set up the eBay Analytics connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.
- Set up [OAuth based authentication](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_oauth_openid.htm&type=5).
- Create external and named credentials.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **eBay Analytics** and click **Next**.

5.  Enter a connection name and connection API name.

6.  For Authentication Details, select a **Named Credential** from the dropdown.

7.  For Connection Details, enter these inputs.

    1.  Select a Marketplace Id from the dropdown.

    2.  Enter a RuName value.

    3.  Optionally, check **Use Sandbox** to use a sandbox in your connection.

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create an eBay Analytics Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-ebayanalytics-data-stream.md)
