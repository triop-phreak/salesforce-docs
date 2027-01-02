---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 717bda9e7be51aaa52d4629e1f23e67d8a208800fcd6d38478c6a30c6366c2f7
title: Set Up a GraphQL Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/graphql/c360-a-set-up-graphql-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-graphql-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 904cb73d34038a3e8440c42d4f9fcd49868eb94570db75bec72d83ad0e871088
products:
  - Data 360
---
# Set Up a GraphQL Connection (Beta)

Set up the GraphQL connection to start the flow of data into Data 360.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.
- Set up [OAuth based authentication for OpenID](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_oauth_openid.htm&type=5).
- Create external and named credentials.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **GraphQL** and click **Next**.

5.  Enter a connection name and connection API name.

6.  For Authentication Details, select the **Authentication Method** that you want to use from the dropdown.

    1.  For Basic Authentication, enter the username and password to authenticate the user. For the SSL Server Certificate, enter the certificate string or upload the string as a .pem file.

    2.  For Named Credential authentication, enter the SSL server certificate, and select a **Named Credential**.

7.  For Connection Details, enter the connection URL by providing the hostname and port.

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a GraphQL Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-graphql-data-stream.md)
