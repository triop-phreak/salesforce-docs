---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3bf4122adbc32c36037e1cbcc7c8a82005ad9d5a6eeec48277e5fa1a91ff1187
title: Set Up an Oracle Sales Cloud Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/oraclesalescloud/c360-a-set-up-oraclesalescloud-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-oraclesalescloud-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d2f21c377bc3261a2d883e9a9ba2e416b1e06e681cef9e7312b33b9a15f7c0d
products:
  - Data 360
---
# Set Up an Oracle Sales Cloud Connection (Beta)

Create a connection to ingest data from Oracle Sales Cloud into Data 360.

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

Before you begin:

- Make sure that the Oracle Sales Cloud connector is enabled. See [Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5).
- Review [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to make sure the Oracle Sales Cloud connection has the necessary access.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under Configuration, select **Connectors**.

3.  On the Source tab, select **Oracle Sales Cloud** and click **Next**.

4.  Enter a connection name, connection API name, and provide the authentication and connection details.

    1.  In Authentication Details, enter the Oracle username and password.

    2.  In Connection Details, enter the connection URL.

5.  To review your configuration, click **Test Configuration**.

6.  Click **Save**.

After the connector details are accepted, the connection is created and ready to use. It’s listed under Connectors.

A Data Aware Specialist can now create data streams.

## Next Step

- [Create an Oracle Sales Cloud Data Stream (Beta)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-oraclesalescloud-data-stream.md)
