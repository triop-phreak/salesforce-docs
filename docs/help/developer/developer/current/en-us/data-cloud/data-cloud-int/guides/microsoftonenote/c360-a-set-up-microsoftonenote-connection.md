---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 37aa70692d333eb21f7156e10c72fba38174572f5ca5b208b4ae076b468ce58a
title: Set Up a Microsoft OneNote Unstructured Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/microsoftonenote/c360-a-set-up-microsoftonenote-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-microsoftonenote-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db97a476f02dc77ee5a2a3db5ab8e3ca3013d876dc9a530eed7fd052f86e4e73
products:
  - Data 360
---
# Set Up a Microsoft OneNote Unstructured Connection

Set up the Microsoft OneNote unstructured connection to start the flow of data into Data 360.

| User Permissions Needed |                                                             |
| :---------------------- | :---------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Complete the [Prepare Your Microsoft OneNote Unstructured Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-prepare-microsoftonenote-connection.md) steps to gather the necessary Microsoft Azure app credentials.
- Verify that your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.

1. In Data Cloud, click **Setup**, and select **Data Cloud Setup**.
2. Under **External Integrations**, select **Other Connectors**.
3. Click **New**.
4. On the Source tab, search for and select the **Microsoft OneNote Unstructured Data** connector. Click **Next**.
5. Enter a **Connection Name** and **Connection API Name**.
6. In the Authentication Details section, select how Data 360 authenticates to Microsoft OneNote.
   - **Named Credentials**: Reference the named credential that you created earlier. See [Named Credentials](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_named_credential.htm&type=5).
   - **Auth Provider**: Reference an authentication provider that authenticates Salesforce with an external service, such as an OpenID Connect provider. See [OAuth based authentication](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_oauth_openid.htm&type=5).
   - **External Auth Identity Provider**: Reference an external auth identity provider that manages outbound OAuth 2.0 authentication. It works with external credentials and named credentials to authenticate Salesforce with external APIs. See [External Credentials](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_external_credential.htm&type=5).
7. Click **Test Connection** to verify the setup.
8. After the connection is successfully established, click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create unstructured data lake objects (UDLOs).

## Next Step

- [Create a Microsoft OneNote Unstructured Data Lake Object (UDLO)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-microsoftonenote-udlo.md)
