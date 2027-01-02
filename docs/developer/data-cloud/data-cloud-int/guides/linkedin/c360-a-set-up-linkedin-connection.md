---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6bcc51e2422fe819f3d3ca3a1d89f9775019e9ef7571f1bc70c0a5a0b8fa635
title: Set Up a LinkedIn Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/linkedin/c360-a-set-up-linkedin-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-linkedin-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b766aca14cdd525ae1ffa34031c1f9a2d64adf00332efbbb4c3e3282f6d7a27d
products:
  - Data 360
---
# Set Up a LinkedIn Connection

Set up the LinkedIn connection to start the flow of data into Data 360.

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.
- Set up OAuth based authentication with [LinkedIn](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_oauth_linkedin.htm&type=5).
- Create external and named credentials.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **LinkedIn** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

6.  For Authentication Details, select a Named Credential.

    1.  Optionally add an SSL Server Certificate. Enter the certificate string or upload the string as a .pem file.

7.  For Connection Details, complete these optional fields.

    1.  For the API version, enter 202502 or enter the API version of your LinkedIn App.Use the default API version, 202308 or edit.

    2.  For Company ID, enter the Client ID of your LinkedIn App.Enter a Company ID value. To find your Client ID, see this LinkedIn’s FAQ: [Where can I find my API key?](https://developer.linkedin.com/support/faq)

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a LinkedIn Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-linkedin-data-stream.md)
