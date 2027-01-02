---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76428f1b6293f3a9c4b0523994b14959509e47c48b4daeef9bbbfa114db0a9f2
title: Set Up a YouTube Analytics Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/youtubeanalytics/c360-a-set-up-youtubeanalytics-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-youtubeanalytics-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: afe025c42a47d2ec65f8fd526891cdd919388e7e650f97fee2d4629d4bde4a51
products:
  - Data 360
---
# Set Up a YouTube Analytics Connection (Beta)

Set up the YouTube Analytics connection to start the flow of data into Data 360.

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

4.  On the Source tab, select **YouTube Analytics** and click **Next**.

5.  Enter a connection name and connection API name.

6.  For Authentication Details, select the configured **Named Credential** from the dropdown.

7.  For Connection Details, optionally, enter a Channel ID and Content Owner ID.

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a YouTube Analytics Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-youtubeanalytics-data-stream.md)
