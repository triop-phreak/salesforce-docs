---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9606f6d652e0af6a42bd5903c4d196ad735d6a78fab8e3ced76d814b6727768e
title: Create a ZoomInfo Data Stream Using a Data Kit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/zoominfo/c360-a-zoominfo-data-stream-data-kit.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-zoominfo-data-stream-data-kit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a24568d7e3613cbf349790e063aebab55c166034df0e6e0c1861e330e8f27640
products:
  - Data 360
---
# Create a ZoomInfo Data Stream Using a Data Kit

You can create and deploy a ZoomInfo data stream from a ZoomInfo data kit.

1. Install the [ZoomInfo Data Cloud Data Kit](https://login.salesforce.com/packaging/installPackage.apexp?p0=04tWs000000RTh3IAG).
2. In Data Cloud, on the Data Streams tab, click **New**.

3. Under Other Sources, select **Installed Data Kits and Packages**.

4. In the left pane, select the ZoomInfo DataKit.

5. Select the Company ZoomInfo Connection bundle, and click **Next**.

6. Select Connection, select the Company object, and click **Next**.

7. Click **Deploy**.

   **note:** The minimum score configuration (`signalScoreMin`) must be less than or equal to the maximum score (`signalScoreMax`). If the minimum value is set higher than the maximum, you can't save the data stream.

   A ZoomInfo data stream with a default search filter is created. Edit the data stream to update the search filter to meet your business needs. To know how to install a data kit, watch the video.


## See Also

- [Salesforce Help: Data Stream Settings and Refresh Modes](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_edit_settings.htm&type=5)
