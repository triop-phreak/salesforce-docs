---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ec1034b3853b3768ff7c688ad197bf09866609678c1d3719de71183d3aa5932
title: Set Up an Elasticsearch Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/elasticsearch/c360-a-set-up-elasticsearch-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-elasticsearch-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1267f7f514d8910a1761a6b4f18df95e0642fdbe2bf0b7f779b8493a81fd7e45
products:
  - Data 360
---
# Set Up an Elasticsearch Connection (Beta)

Set up the Elasticsearch connection to start the flow of data into Data 360.

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

Before you begin:

- Enable the Beta connector through the feature manager. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **Elasticsearch** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

6.  For Authentication Details, enter the username and password to authenticate the user.

7.  For Connection Details, enter the connection URL and port.

    1.  For Connection URL, the expected format is `^(https:\/\/)?([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\-]{0,61}[a-zA-Z0-9])(\.([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\-]{0,61}[a-zA-Z0-9]))*((\.aws\.sfdc\.cl)|(\.azure\.elastic-cloud\.com)|(\.io))$`

    2.  For Port, the default is 9200, but it can be changed.

8.  To review your configuration, click **Test Configuration**.

9.  Click **Save**.

After the connector details are accepted, the connection is created and ready to use. It’s listed under Connectors.

A Data Aware Specialist can now create data streams.

## Next Step

- [Create an Elasticsearch Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-elasticsearch-data-stream.md)
