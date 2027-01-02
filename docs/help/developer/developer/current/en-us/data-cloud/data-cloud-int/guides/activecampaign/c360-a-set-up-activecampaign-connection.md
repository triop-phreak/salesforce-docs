---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad0ebb10f005f6e43a9260d8ee8cd3426e997a5ce68ab8670133e088c3561795
title: Set Up an ActiveCampaign Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/activecampaign/c360-a-set-up-activecampaign-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-activecampaign-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a9fc5759fcb44d63a472680c697cf890250c79f927a52a6bb2a484c015a2d63
products:
  - Data 360
---
# Set Up an ActiveCampaign Connection (Beta)

Set up the ActiveCampaign connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Connectors**.

3.  Click **New**.

4.  On the Source tab, select ActiveCampaign and click **Next**.

5.  Enter a connection name and connection API name, and provide the authentication and connection details.

6.  Enter the API Key and Connection URL values.

    These can found in ActiveCampaign under Settings > Developer under API Access. For the Connection URL, provide the URL in this format: .(api-us1|activehosted).com.

7.  To review your configuration, click **Test Connection**.

8.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create an ActiveCampaign Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-activecampaign-data-stream.md)
