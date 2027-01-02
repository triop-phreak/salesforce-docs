---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25468bb6ab35d2a26577b9f30de9818b9a6ad72acb507b69a6b809ecac57c483
title: Set Up an ADP Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/adp/c360-a-set-up-adp-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-adp-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8dec39942fe74aecd5223f1b06c93df2444a29db86396a94b9b7d4099ab65fd
products:
  - Data 360
---
# Set Up an ADP Connection (Beta)

Set up the ADP connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.
- Set up [OAuth based authentication](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_oauth_openid.htm&type=5).
- Create [external and named credentials](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-adp-cred.html).

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **ADP** and click **Next**.

5.  Enter a connection name and connection API name.

6.  For Authentication Details, select a Named Credential from the dropdown.
7.  Optionally, add a SSL Server Certificate. Enter the whole SSL certificate string, an SHA-1 certificate string, or upload the string as a .pem file.

8.  For Connection Details, check the Use UAT value if you want to connect to a UAT environment.

9.  To review your configuration, click **Test Connection**.

10. Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create an ADP Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-adp-data-stream.md)
