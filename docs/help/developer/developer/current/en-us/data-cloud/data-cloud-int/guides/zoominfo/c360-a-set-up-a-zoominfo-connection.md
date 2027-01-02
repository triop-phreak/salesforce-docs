---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2351d2a7ee25809d8796d05c22c0b75d1a32d03ccb44974363030d4fef093a2
title: Set Up a ZoomInfo Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/zoominfo/c360-a-set-up-a-zoominfo-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-a-zoominfo-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c566234e1d1f0199122eeac3d90d59c92d2379867b99408e46fb7fdcbb6198a
products:
  - Data 360
---
# Set Up a ZoomInfo Connection

Create a ZoomInfo connection to use as a data source into Data 360.

| Required Editions |
| ----------------- |
| Available in:     |

| User Permissions Needed          |                                                             |
| -------------------------------- | ----------------------------------------------------------- |
| To create a ZoomInfo connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- If you don't have the ZoomInfo authentication details, visit the [ZoomInfo AppExchange listing](https://appexchange.salesforce.com/appxListingDetail?listingId=56e41c35-ce06-41b3-b2ca-c2bf3bad5650) to purchase the required API version.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, click **Connectors**.

3.  Click **New**.

4.  On the Source tab, select the ZoomInfo connector, and click **Next**.

5.  Enter a connection name, connection API name, and provide your ZoomInfo authentication details.

6.  To review your configuration, click **Test Connection**.

7.  Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. A Data-Aware Specialist can now create data streams.

## Next Step

- [Create a ZoomInfo Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-zoominfo-data-stream.md)
