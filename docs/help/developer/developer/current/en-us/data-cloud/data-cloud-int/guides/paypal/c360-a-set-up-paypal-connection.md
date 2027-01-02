---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 129108c1b232b7e3c73f4bb690c2685cc3944a0e1e3bf3f02e8f7f90c8fef755
title: Set Up a PayPal Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/paypal/c360-a-set-up-paypal-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-paypal-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e05ac4c3ccacf44d8e0a81fc212052ffe986faaaca94c410bfb6cc5feedad2f0
products:
  - Data 360
---
# Set Up a PayPal Connection (Beta)

Set up the PayPal connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.
- If using Named Credentials as your authentication method, set up [OAuth based authentication](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_oauth_openid.htm&type=5) Then create external and named credentials.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **PayPal** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

6.  For Authentication Details, select the PayPal API that you want to use from the dropdown.

    1.  For SOAP API, enter a username and password to authenticate the user. Then enter a value for the signature.

    2.  For REST API, select a named credential from the dropdown.

7.  For Connection Details, check **Use Sandbox** to use a sandbox in your connection.

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a PayPal Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-paypal-data-stream.md)
