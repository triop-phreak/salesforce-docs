---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9a2e5fe9ed7e58c22be086873489ab6317852247f72c8f63b7a3dba000d1aa4
title: Set Up an Amazon Marketplace Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/amazonmarketplace/c360-a-set-up-amazonmarketplace-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-amazonmarketplace-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf03c2991b2d2bbc74c97922eba843a08671cf92667dab3ae4b0900c41008b83
products:
  - Data 360
---
# Set Up an Amazon Marketplace Connection (Beta)

Set up the Amazon Marketplace connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.
- Set up [OAuth based authentication](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_oauth_openid.htm&type=5).
- Create [external](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_external_credential.htm&type=5) and [named](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_named_credential.htm&type=5) credentials.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **Amazon Marketplace** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

6.  For Authentication Details, complete these fields.

    1.  Select a Named Credential from the dropdown.

    2.  Enter the values for the [AWS Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_access-keys.html) and [AWS Secret Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_access-keys.html).

    3.  Optionally, add an SSL Server Certificate or upload a file.

7.  For Connection Details, complete these optional fields.

    1.  Select the Schema that you want to use from the dropdown.

    2.  Enter an [AWS Region value](https://docs.aws.amazon.com/marketplace/latest/userguide/regions-and-countries.html). The default is NORTHERNVIRGINIA, but this value can be changed.

    3.  Enter a [Marketplace Region value](https://developer-docs.amazon.com/sp-api/docs/marketplace-ids). The default is United States, but this value can be changed.

    4.  Enter the App Id value for the Selling Partner app you created.

    5.  Select the Selling Partner (Vendor or Seller) that you want to use from the dropdown.

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create an Amazon Marketplace Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-amazonmarketplace-data-stream.md)
