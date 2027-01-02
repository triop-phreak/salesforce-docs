---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 465ad2c834889775351e21a74ae8ffee00f7c987c3e9ec21c52fe381c63d29ff
title: Set Up an Act-On Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/acton/c360-a-set-up-acton-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-acton-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ebcbaed1026ba6e81fb1d4d7bc9d0936d0578e7f7ce95b62e727a97b1dac70a
products:
  - Data 360
---
# Set Up an Act-On Connection (Beta)

Set up the Act-On connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.
- Set up [OAuth based authentication](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_oauth_openid.htm&type=5)
- Create external and named credentials.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **Act-On** and click **Next**.

5.  Enter a connection name and connection API name.

6.  Select a Named Credential value from the dropdown

7.  To review your configuration, click **Test Connection**.

8.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create an Act-On Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-acton-data-stream.md)
