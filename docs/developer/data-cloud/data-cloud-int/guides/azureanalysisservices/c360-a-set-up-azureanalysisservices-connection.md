---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ace41f8bc49e6b36c1998ffa0d100985222332c7d0676bde21d95de2dfc4131
title: Set Up an Azure Analysis Services Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/azureanalysisservices/c360-a-set-up-azureanalysisservices-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-azureanalysisservices-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5ecae46865596cb83c6b8a4794d7d5b57afc4aa13ada74b9ddb76d29475636c
products:
  - Data 360
---
# Set Up an Azure Analysis Services Connection (Beta)

Set up the Azure Analysis Services connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.
- If using named credentials for Authentication Method, set up [OAuth based authentication](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_oauth_openid.htm&type=5) or for [Microsoft](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_oauth_microsoft.htm&type=5).
- Create external and named credentials.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **Azure Analysis Services** and click **Next**.

5.  Enter a connection name and connection API name.

6.  For Authentication Details, select an **Authentication Method** from the dropdown.

    1.  For Azure Password, provide a username and password.

    2.  For Named Credential, select from the dropdown.

7.  For Connection Details, provide the URL in this format: asazure://[a-z0-9-]{1,32}.asazure.windows.net/[a-z0-9-]{1,64}.

    1.  Optionally, add the tenant ID of the OAuth Azure App you’re using for the Azure Tenant.

    2.  Optionally, select Global or China from the Azure Environment dropdown.

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create an Azure Analysis Services Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-azureanalysisservices-data-stream.md)
