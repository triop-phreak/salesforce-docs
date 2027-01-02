---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d5abc3b5b97861e1e1fd1c53527261b7cda074aeb61320b232d368c05c38238
title: Set Up a IBM Cloudant Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/cloudant/c360-a-set-up-cloudant-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-cloudant-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85907ace3bbef1e84e723320de503bf518d08289237d0e84e2ad3792911ec151
products:
  - Data 360
---
# Set Up a IBM Cloudant Connection (Beta)

Set up the IBM Cloudant connection to start the flow of data into Data 360.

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

4.  On the Source tab, select **IBM Cloudant** and click **Next**.

5.  Enter a connection name and connection API name.

6.  For Authentication Details, select the Authentication Method that you want to use.

    1.  For Basic Authentication, enter a username and password to authenticate the user.

    2.  For OAuth Authentication, enter an API key.

7.  For Connection URL, provide the hostname and port.

    For the URL format use, https://{subdomain}.cloudantnosqldb.appdomain.cloud. Subdomains can include multiple subdomains separated by a period.

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a IBM Cloudant Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-cloudant-data-stream.md)
