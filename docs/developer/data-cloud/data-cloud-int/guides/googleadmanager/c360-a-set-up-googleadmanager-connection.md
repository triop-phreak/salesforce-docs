---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 205d1695f3b36450dda537f8e19edb7d1681841bb8cef0db1ff5a7c97a49984c
title: Set Up a Google Ad Manager Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/googleadmanager/c360-a-set-up-googleadmanager-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-googleadmanager-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 614a4246f7a4f1bc093a772101c204647d2f02edd779ea70278e6a3dd7e6f9e0
products:
  - Data 360
---
# Set Up a Google Ad Manager Connection (Beta)

Set up the Google Ad Manager connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.
- Set up [OAuth based authentication for Open ID](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_oauth_openid.htm&type=5) or for [Google](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_oauth_google.htm&type=5).
- Create external and named credentials.

**note:** Steps and links that are outside of Salesforce content aren’t regularly updated and may not be accurate.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **Google Ad Manager** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

    Learn more about the configuration details in [Google Ad Manager's documentation](https://developers.google.com/ad-manager/api/start).

6.  For Authentication Details, select a Named Credential from the dropdown.

7.  For Connection Details, enter these fields.

    1.  Enter a value for Network Code. The network code must be set in the connection string. Find the value for this connection property in the URL after signing in to Google Ad Manager. For example, in the URL `https://admanager.google.com/2032576/#inventory`, 2032576 is your network code.

    2.  Enter the latest Google Ad Manager API version for the version value. The default is set to v202308, but this value can be changed. The value for this connection property can be found in the Google Ad Manager API documentation.

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

## Next Step

- [Create a Google Ad Manager Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-googleadmanager-data-stream.md)
