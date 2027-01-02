---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21372ff8b3873c897e70a94d88deaa21b4ca4d85c406118d0a427358b69edce9
title: Set Up a Monday Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/monday/c360-a-set-up-monday-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-monday-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ca1cd543261bacbb3087372564a1eff8b0161552722025249989a85ef16774b
products:
  - Data 360
---
# Set Up a Monday Connection (Beta)

Set up the Monday connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.
- If using Named Credentials as your authentication method, set up [OAuth based authentication](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_oauth_openid.htm&type=5). Then create external and named credentials.

**note:** Steps and links that are outside of Salesforce content aren’t regularly updated and may not be accurate.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **Monday** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

    Learn more about the configuration details in [Monday's documentation](https://support.monday.com/hc/en-us/sections/360003537260-Developers).

6.  For Authentication Method, select either API Token or Named Credential.

    1.  For API Token, enter your token.

    2.  For Named Credential, select a credential from the dropdown.

7.  For Connection Details, optionally add the schema and domain.

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a Monday Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-monday-data-stream.md)
