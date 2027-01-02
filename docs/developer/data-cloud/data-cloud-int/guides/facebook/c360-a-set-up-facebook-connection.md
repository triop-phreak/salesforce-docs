---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a889546d3dbc8ca86a6758ce2ecbe7fe2f9edf59aa767b6e8129fb4589a9df2
title: Set Up a Facebook Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/facebook/c360-a-set-up-facebook-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-facebook-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f521808b7bb82747ea0663f0107bac73b90cd29fd42daa8d7155fee5d8474e2
products:
  - Data 360
---
# Set Up a Facebook Connection (Beta)

Set up the Facebook connection to start the flow of data into Data 360.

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

4.  On the Source tab, select **Facebook** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

6.  For Authentication Details, selected a Named Credential from the dropdown.

7.  For Connection Details, enter the values for Page ID and Target.

    1. To figure out your Page ID, follow Meta’s instructions on how to [Find your Facebook Page ID](https://www.facebook.com/business/help/2814101678867149).
    2. The Target filters the results of all streams to records that match this specified target.

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a Facebook Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-facebook-data-stream.md)
