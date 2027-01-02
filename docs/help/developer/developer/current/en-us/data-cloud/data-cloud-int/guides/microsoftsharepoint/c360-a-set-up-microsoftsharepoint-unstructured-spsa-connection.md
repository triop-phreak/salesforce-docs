---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5978a759f1f29a3ec9a3c5bfbaa7a2a2bd8f36b98647bc76d74d101a820eb74
title: Set Up a Microsoft SharePoint Unstructured (Site Pages & Site Assets) Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/microsoftsharepoint/c360-a-set-up-microsoftsharepoint-unstructured-spsa-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-microsoftsharepoint-unstructured-spsa-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68bccec1a71d528e7774a87dc70c16080de961b9e84057f07a6636f3fe149b5e
products:
  - Data 360
---
# Set Up a Microsoft SharePoint Unstructured (Site Pages & Site Assets) Connection

Set up the Microsoft SharePoint connection to start the flow of data into Data 360.

| User Permissions Needed |                                                             |
| :---------------------- | :---------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Complete the [Prepare Your Microsoft SharePoint Unstructured (Site Pages & Site Assets) Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-prepare-microsoftsharepoint-unstructured-spsa-connection.html) steps to gather the necessary Microsoft Azure app credentials.
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=sf.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.

1. In Data Cloud, click **Setup**, and select **Data Cloud Setup**.
2. Under External Integrations, select **Other Connectors**.
3. Click **New**.
4. On the Source tab, select **Microsoft SharePoint Unstructured (Site Pages & Site Assets)** and click **Next**.
5. Enter a connection name, connection API name, and provide the authentication details.
6. For Authentication Details, enter the information you collected from [Prepare Your Microsoft SharePoint Unstructured (Site Pages & Site Assets) Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-prepare-microsoftsharepoint-unstructured-spsa-connection.html):
   - Client ID: Enter the Application (client) ID from the Azure AD App Registration.
   - Private Key: Enter the certificate associated with the specified thumbprint.
   - OAuth Scope: Enter the OAuth 2.0 scope for accessing SharePoint resources with the format `https://<tenant_name>.sharepoint.com/.default`, where `.default` requests all permissions for the application. Replace `<tenant_name>` with your SharePoint tenant name.
   - Certificate Thumbprint: Enter the hexadecimal SHA-1 thumbprint found in your Azure AD App Registration under Certificates & Secrets.
   - Token Endpoint: Enter the OAuth 2.0 token endpoint URL for your Azure AD tenant with the format `https://login.microsoftonline.com/<tenant_id>/oauth2/v2.0/token`.
7. For Connection Details, provide details for base URI:
   - Base URI: Enter the SharePoint Site Address, including the Site Name with the format `https://<tenant>.sharepoint.com/sites/<site_name>`.
8. To review your configuration, click **Test Connection**.
   - The system verifies if the provided authentication values allow a successful connection to Microsoft SharePoint.
   - Follow the instructions on the screen if the connection fails.
9. Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create unstructured data lake objects (UDLOs).

## Next Step

- [Create a Microsoft SharePoint Unstructured (Site Pages & Site Assets) Lake Object (UDLO)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-microsoftsharepoint-spsa-udlo.md)
