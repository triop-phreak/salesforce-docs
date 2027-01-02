---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 31a9a7df177380712a57642894e840f32355251e6df22600e3bfb50785784666
title: Set Up an Adobe Analytics Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/adobeanalytics/c360-a-set-up-adobeanalytics-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-adobeanalytics-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1fd4d03bf834823be5c594d19019febe6e1438c94598e0493419fb220173932
products:
  - Data 360
---
# Set Up an Adobe Analytics Connection (Beta)

Set up the Adobe Analytics connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Complete [Prepare Your Adobe Analytics Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-prepare-adobeanalytics-connection.md).
- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.
- Set up [OAuth based authentication](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_oauth_openid.htm&type=5) with OpenId.
- Create external and named credentials.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **Adobe Analytics** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

    Learn more about the configuration details in [Adobe Analytics APIs](https://adobedocs.github.io/analytics-2.0-apis/).

6.  For Authentication Details, select the **Named Credential** from the dropdown.

7.  For Connection Details, optionally add the global company ID and report suite ID.

    1.  Enter the Global Company ID that you gathered in [Prepare Your Adobe Analytics Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-prepare-adobeanalytics-connection.md).

    2.  Enter the Report Suite ID that you gathered in [Prepare Your Adobe Analytics Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-prepare-adobeanalytics-connection.md).

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create an Adobe Analytics Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-adobeanalytics-data-stream.md)
