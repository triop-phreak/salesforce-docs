---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cae259ad0ebe9dd01b41f3be68179be5b5d96b5c7efcebde9c2db60cb025ff35
title: Set Up a Square Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/square/c360-a-set-up-square-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-square-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5502ca88b010c5fd08e699d795d880821214adbb548751e10ea154c22800f90
products:
  - Data 360
---
# Set Up a Square Connection (Beta)

Set up the Square connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.
- Set up [OAuth based authentication](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_oauth_openid.htm&type=5).
- Create external and named credentials.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **Square** and click **Next**.

5.  Enter a connection name and connection API name.

    Learn more about Square APIs in their [documentation](https://developer.squareup.com/docs/devtools/api-explorer).

6.  For Authentication Details, select a **Named Credential** from the dropdown.

7.  For Connection Details, optionally provide these inputs.

    1.  Check the **Use Sandbox** values to use a sandbox environment.

    2.  Enter a **LocationId** value.

    3.  Select a Schema version from the dropdown.

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a Square Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-square-data-stream.md)
