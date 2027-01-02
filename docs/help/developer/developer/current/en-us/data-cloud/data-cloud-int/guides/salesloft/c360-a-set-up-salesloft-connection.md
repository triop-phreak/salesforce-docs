---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6fb1d01352cccb7d11bca5db10c077a043b438a4b3bd549d691af6eccbeb4793
title: Set Up a Salesloft Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/salesloft/c360-a-set-up-salesloft-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-salesloft-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06994790b9315b22a17e97e69237954871c821553601c7942f26aeed70f268b2
products:
  - Data 360
---
# Set Up a Salesloft Connection (Beta)

Set up the Salesloft connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.
- Set up [OAuth based authentication](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_oauth_openid.htm&type=5) with OpenID.
- Create external and named credentials.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **Salesloft** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

6.  For Authentication Details, select an Authentication Method.

    1.  For API Key, enter your Salesloft API Key value. To figure out your API Key, see [Salesloft’s API Key Authentication guide](https://developers.salesloft.com/docs/platform/api-basics/api-key-authentication/).

    2.  For Named Credential, select an option from the dropdown.

7.  To review your configuration, click **Test Connection**.

8.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a Salesloft Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-salesloft-data-stream.md)
