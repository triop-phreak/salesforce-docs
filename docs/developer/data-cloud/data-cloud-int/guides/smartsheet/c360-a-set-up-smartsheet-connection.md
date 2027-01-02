---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a143277dd6246bd60b0dca214bb3053d654f1a91a20b502e3f2841415a2db3c3
title: Set Up a Smartsheet Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/smartsheet/c360-a-set-up-smartsheet-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-smartsheet-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d5cca713e6ace32f1986a3037f711bca659ba3754a707ce77daafd2540e6a82
products:
  - Data 360
---
# Set Up a Smartsheet Connection (Beta)

Set up the Smartsheet connection to start the flow of data into Data 360.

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

4.  On the Source tab, select **Smartsheet** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

6.  For Authentication Method, select either Personal Access Token or Named Credential.

    1.  For Personal Access Token, enter the token to access your Smartsheet account. To generate an access token, follow [Smartsheet’s instructions](https://help.smartsheet.com/articles/2482389-generate-API-key).

    2.  For the SSL Server Certificate, enter the certificate string or upload the string as a .pem file.

    3.  For Named Credential, select a credential from the dropdown. For the SSL Server Certificate, enter the certificate string or upload the string as a .pem file.

7.  For Connection Details, select the region where your data is hosted from the dropdown. To figure out what your region is, see [Smartsheet’s guidance on regions](https://help.smartsheet.com/articles/2482446-introducing-smartsheet-regions).

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a Smartsheet Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-smartsheet-data-stream.md)
