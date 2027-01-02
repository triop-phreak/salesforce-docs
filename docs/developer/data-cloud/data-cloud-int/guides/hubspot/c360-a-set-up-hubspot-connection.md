---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe9c08e100647904f75aeb716549d96c63b48aa806df2c506ac95194c1155f37
title: Set Up a HubSpot Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/hubspot/c360-a-set-up-hubspot-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-hubspot-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: adc7de1008ce8ae5847dea6b8f7fb98551d5bacf1343cd39da414eaada68e047
products:
  - Data 360
---
# Set Up a HubSpot Connection (Beta)

Set up the HubSpot connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.
- Set up [OAuth based authentication](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_oauth_openid.htm&type=5).
- Create external and named credentials.

**note:** Steps and links that are outside of Salesforce content aren’t regularly updated and may not be accurate.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select HubSpot and click **Next**.

5.  Enter a connection name and connection API name.

6.  For Authentication Details, select the **Authentication Method** that you want to use from the dropdown.

    1.  For Private App Token, enter a `Private Access Token`. Generate a HubSpot private app token in HubSpot.

        Learn how to navigate to Private Apps in HubSpot from their [documentation](https://developers.hubspot.com/docs/api/private-apps?_gl=1*1vqt9e1*_ga*MjAwNDc2NTUyOS4xNzI0ODc0NzMw*_ga_LXTM6CQ0XK*MTcyNDg3NDcyOS4xLjAuMTcyNDg3NDcyOS42MC4wLjA.).

    2.  For Named Credential, select a **Named Credential** from the dropdown.

7.  To review your configuration, click **Test Connection**.

8.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a HubSpot Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-hubspot-data-stream.md)
