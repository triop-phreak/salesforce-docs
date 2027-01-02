---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d37b7f858e2a29ede64cedb204ff9e0351b5361ecc0267fb90189abd02e65c5
title: Create a Demandbase Data Stream by Using a Data Kit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/demandbase/c360-a-create-demandbase-connection-data-kit.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-demandbase-connection-data-kit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6d5395aea46e7ebc7de64681a043b6bbd213dc15f261cc56d1bcf8b31a9669a
products:
  - Data 360
---
# Create a Demandbase Data Stream by Using a Data Kit

For a smooth transition of the intent data into Data 360, you can create and deploy a Demandbase data stream from a Demandbase data kit. A Demandbase data stream is recommended, but not required.

1. Go to [Demandbase’s AppExchange listing](https://appexchange.salesforce.com/appxListingDetail?listingId=b3c81a23-31ed-4b21-adbf-0a5cff605d15), and purchase and download the Data Kit.
2. In Data Cloud, on the Data Streams tab, click **New**.
3. Under Other Sources, select **Installed Data Kits and Packages**.
4. In the left pane, select the Demandbase DataKit.
5. Select the Demandbase Connection bundle, and click **Next**.
6. Select **Connection**, select the Company object, and click **Next**.
7. Click **Deploy**.

A Demandbase data stream with a default file path is created. Edit the data stream to update the search filter to meet your business needs.

## See Also

- [Salesforce Help: Data Stream Settings and Refresh Modes](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_edit_settings.htm&type=5)
- [Install a data kit](https://play.vidyard.com/FFrBHQ82k5jvQHzLNbRobq.html?v=3.1.1)
