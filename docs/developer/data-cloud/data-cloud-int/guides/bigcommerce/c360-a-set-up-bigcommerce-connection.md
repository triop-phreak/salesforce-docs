---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ab23fb7bd1668bdc9b41a59f15485464dd2b81cd2cd47aef2fa95671c4304a2
title: Set Up a BigCommerce Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/bigcommerce/c360-a-set-up-bigcommerce-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-bigcommerce-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09c554ed30ed9687ce29fe3c96c316b39004c211023a71b28b35a5288a3d83a2
products:
  - Data 360
---
# Set Up a BigCommerce Connection (Beta)

Set up the BigCommerce connection to start the flow of data into Data 360.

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

4.  On the Source tab, select **BigCommerce** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

6.  For Authentication Details, enter the Personal Access Token to authenticate using OAuth Access Token.

    To obtain your access token, login to your BigCommerce account. From the left pane, select Advanced Settings > API Accounts.

    **note:** To learn more about BigCommerce access tokens, review the [API Accounts documentation](https://support.bigcommerce.com/s/article/Store-API-Accounts?language=en_US#creating).

7.  For Connection Details, enter the Store ID for your BigCommerce store.

    The store ID can be found in your BigCommerce account in a text box named API Path. Inside you will see a URL with the following structure: `https://api.bigcommerce.com/stores/{Store Id}/v3`.

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a BigCommerce Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-bigcommerce-data-stream.md)
