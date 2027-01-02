---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4f2b1d1a760471445087e91ec1375605994bfd5f7855adcf7a679fc3fc7d9ab
title: Set Up a Google Sheets Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/googlesheet/c360-a-set-up-googlesheet-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-googlesheet-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a2a499b0d63c9c8e579d2fa352e309b6714e60f038d414e947c3729fd6e8170
products:
  - Data 360
---
# Set Up a Google Sheets Connection (Beta)

Set up the Google Sheets connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.

1.  In Salesforce, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **Google Sheets** and click **Next**.

5.  Enter a connection name and connection API name.

6.  In the Authentication Details section, select how Data 360 authenticates to Google Sheets.

    - **Named Credentials**: Reference the named credential that you created earlier. See [Create External Credentials for Google Sheets](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-googlesheet-cred.md).

    - **Auth Provider**: Select an authentication provider:

        - **Google Drive Data Cloud** (Salesforce-managed): Select **Google Drive Data Cloud**, click **Authenticate**, and complete the Google authentication flow. Then confirm access. Salesforce automatically creates the external credential and named credential.

        - **Custom Authentication Provider**: To use an authentication provider that you configured, see [OAuth-Based Authentication for Google](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_oauth_google.htm&type=5).

    - **External Auth Identity Provider**: Reference an external auth identity provider that manages outbound OAuth 2.0 authentication. It works with external credentials and named credentials to authenticate Salesforce with external APIs. See [External Credentials](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_external_credential.htm&type=5).

7.  To review your configuration, click **Test Connection**.

8.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a Google Sheets Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-googlesheet-data-stream.md)
