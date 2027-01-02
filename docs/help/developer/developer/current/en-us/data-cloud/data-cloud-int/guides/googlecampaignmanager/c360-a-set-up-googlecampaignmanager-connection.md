---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3923d644aaa2c5370008b52fc0dd2c86446bab24c19b436114006c6e21d2bd6a
title: Set Up a Google Campaign Manager Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/googlecampaignmanager/c360-a-set-up-googlecampaignmanager-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-googlecampaignmanager-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 437ec7fea581f1a8f4ec6b5d02ae9cf2e0ec6c82e4ab2a7ef20644f422de0eb4
products:
  - Data 360
---
# Set Up a Google Campaign Manager Connection (Beta)

Set up the Google Campaign Manager connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.
- Set up OAuth based authentication for [OpenID](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_oauth_openid.htm&type=5) or for [Google](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_oauth_google.htm&type=5).
- Create external and named credentials.

**note:** Steps and links that are outside of Salesforce content aren’t regularly updated and may not be accurate.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **Google Campaign Manager** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

    Learn more about the configuration details in [Google Campaign Manager's documentation](https://support.google.com/campaignmanager/answer/10157783?hl=en&ref_topic=2758513&sjid=6308096127520424853-NA).

6.  For Authentication Details, select a Named Credential from the dropdown

7.  For Connection Details, enter a value for Profile ID. This value can be retrieved from the UserProfiles table or can be retrieved automatically if this value isn’t set.

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a Google Campaign Manager Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-googlecampaignmanager-data-stream.md)
