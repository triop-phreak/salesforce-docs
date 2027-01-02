---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0ff20ef18e27b75fff5b1f5c2bd0e279cac7d18271e281d3f7d322e3f1e3cf8
title: Set Up a ShipStation Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/shipstation/c360-a-set-up-shipstation-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-shipstation-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd4c1fb7de77a4bc87ca16e8c4ed5250f1e9c718c68d79fd7d1265208ed2248b
products:
  - Data 360
---
# Set Up a ShipStation Connection (Beta)

Create a connection to ingest data from ShipStation into Data 360.

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

Before you begin:

- Enable the ShipStation connector. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Review [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to make sure that the ShipStation connection has the necessary access.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under Configuration, select **Connectors**.

3.  On the Source tab, select **ShipStation** and click **Next**.

4.  Enter a connection name, connection API name, and provide the authentication and connection details.

5.  To review your configuration, click **Test Configuration**.

6.  Click **Save**.

After the connector details are accepted, the connection is created and ready to use. A Data Aware Specialist can now create data streams.

## Next Step

- [Create a ShipStation Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-shipstation-data-stream.md)
