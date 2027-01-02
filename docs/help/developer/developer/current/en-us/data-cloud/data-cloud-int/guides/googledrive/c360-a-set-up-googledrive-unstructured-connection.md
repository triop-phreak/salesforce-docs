---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0274903f1e2ceb3f351c80af1a47181fe3fbf9a42d491fe367f58603bb284e4
title: Set Up a Google Drive Unstructured Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/googledrive/c360-a-set-up-googledrive-unstructured-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-googledrive-unstructured-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5502ca9c017c0daf9a2d8edb96b6ebaf4a84679d257e6d059f036b4e95916a08
products:
  - Data 360
---
# Set Up a Google Drive Unstructured Connection

Set up the Google Drive connection to start the flow of unstructured data into Data 360.

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Complete the [Prepare Your Google Drive Unstructured Data Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-prepare-googledrive-unstructured-connection.html) steps to gather the necessary Google Console app credentials.
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=sf.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.

1.  In Salesforce, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **Google Drive Unstructured Data** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication details.

    - Client ID: Enter the client ID from the private key JSON.
    - Service Account Email Address: Enter the service account email address (ID) to access Google APIs with the format `service-account@project-id.iam.gserviceaccount.com`.
    - Private Key: Enter the private key value from the private key JSON to access Google APIs.
    - Scopes: Select **Content Only** from the dropdown. The connector automatically sets the required Google API scopes (`drive.readonly` and `drive.labels.readonly`).
    - Customer ID (required): The unique, permanent ID assigned to your organization's Google Workspace account. Find it in your [Google Workspace account settings](https://admin.google.com/ac/accountsettings/profile). Customer ID is required so the connector can call the Drive Labels API and ingest labels along with your files.

6.  To review your configuration, click **Test Connection**.

7.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create unstructured data lake objects (UDLOs).

## Next Step

- [Create a Google Drive Unstructured Data Lake Object](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-googledrive-unstructured-udlo.md)
