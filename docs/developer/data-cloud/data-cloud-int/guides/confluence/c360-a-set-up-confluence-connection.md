---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5cba50733cae12c697308dd074559533a832792f09a0d7b61685b887223b5120
title: Set Up a Confluence Structured Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/confluence/c360-a-set-up-confluence-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-confluence-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18c23b8cb23ec5a2990720d3b7ae22325deeec246b07ae5fc1735537c99f24b6
products:
  - Data 360
---
# Set Up a Confluence Structured Connection (Beta)

Set up the Confluence connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **Confluence Structured Data** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

6.  For Authentication Details, provide the username and API token to authenticate the user.

    -  For Username, enter the username to authenticate the user.

    -  For API Token, enter the UID or base64 encoded token.

7.  For Connection Details, provide the connection URL and TimeZone.

    -  For Connection URL, provide the hostname and port. The hostname ends with atlassian.net plus the port.

    -  For TimeZone, provide the timezone for your Confluence Cloud account.

    **note:** In Confluence Cloud, the time zone is defined in your Atlassian user profile settings and reflects the time zone configured for the authenticated account. Enter a valid IANA time zone identifier in the format Region/City (for example, America/New_York).
    
    To learn more about connecting to Confluence, review the [Confluence Knowledge Base](https://confluence.atlassian.com/confkb/confluence-knowledge-base-179443496.html).

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a Confluence Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-confluence-data-stream.html)
