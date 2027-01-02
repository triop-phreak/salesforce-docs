---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a8fc6d234d302a6c34fdd9057fcce43b137daab2fec22ad3fbd741375980225
title: Set Up a Pipedrive Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/pipedrive/c360-a-set-up-pipedrive-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-pipedrive-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68b518eb817ef238f04fba946c51b185ccd49e13993de301caf18e6b68858d2f
products:
  - Data 360
---
# Set Up a Pipedrive Connection (Beta)

Set up the Pipedrive connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.
- Set up [OAuth based authentication](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_oauth_openid.htm&type=5) with OpenId.
- Create external and named credentials.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **Pipedrive** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

    **note:** To learn more about connecting with Pipedrive, review their [documentation](https://pipedrive.readme.io/docs/getting-started).

6.  For Authentication details, select an Authentication Method.

    1.  For API token, enter the token generated in Pipedrive. To get the API token, go to your Pipedrive account > Settings > Personal Preferences > API.

    2.  If you select Named Credential, select an option from the dropdown.

7.  For Connection Details, enter the URL in this format: `https://{subdomain}.pipedrive.com`.

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a Pipedrive Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-pipedrive-data-stream.md)
