---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 635a099b384dae6768148980991ae182ef5940ac3bceaacba5dcb34dfd6d2c39
title: Set Up a Confluence Unstructured Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/confluence/c360-a-set-up-confluence-unstructured-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-confluence-unstructured-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d549adae74992dbdaec49f0c0de0c737d28a906e9d8eca15a55056994c09b1d4
products:
  - Data 360
---
# Set Up a Confluence Unstructured Connection

Set up the Confluence connection to start the flow of unstructured data into Data 360.

| User Permissions Needed |                                                             |
| :---------------------- | :---------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Complete the [Prepare Your Confluence Unstructured Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-prepare-confluence-unstructured-connection.html) steps to gather the necessary credentials.
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.

1. In Data Cloud, click **Setup**, and select **Data Cloud Setup**.
2. Under External Integrations, select **Other Connectors**.
3. Click **New**.
4. On the Source tab, select **Confluence Unstructured** and click **Next**.
5. Enter the following connection details:
   - **Connection Name:** Enter a descriptive name for this connection.
   - **Cloud ID:** Enter the Confluence Cloud ID you collected from Step 1 of [Prepare Your Confluence Unstructured Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-prepare-confluence-unstructured-connection.html).
   - **Admin API Token:** Enter the Atlassian Admin API token you generated in Step 3 of [Prepare Your Confluence Unstructured Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-prepare-confluence-unstructured-connection.html). This token is used to retrieve user information from your Atlassian organization.
   - **Org ID:** Enter the Atlassian Organization ID you collected from Step 2 of [Prepare Your Confluence Unstructured Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-prepare-confluence-unstructured-connection.html).
   - **Named Credentials:** Click the dropdown and select the authentication provider. Select **Confluence 3LO** from the list and click **Authenticate**. This redirects you to Atlassian's authorization page where you sign in with your Confluence credentials and grant Data 360 access to your Confluence instance.
6. After authenticating, you are redirected back to Data 360.
7. To review your configuration, click **Test Connection**.
   - The system verifies if the provided authentication values allow a successful connection to Confluence.
   - Follow the instructions on the screen if the connection fails.
8. Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create unstructured data lake objects (UDLOs).

## Next Step

- [Create a Confluence Unstructured Data Lake Object](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-confluence-unstructured-udlo.html)
