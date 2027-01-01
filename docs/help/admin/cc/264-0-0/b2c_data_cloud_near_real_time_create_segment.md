---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8cccb5dfb534d28089d9a66840d4d3e7e8b9b774b6b6ce24b199f3eadb1e712e
title: Create a Segment for Near Real-Time Segmentation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_near_real_time_create_segment.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_near_real_time_create_segment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8eb6b3c299e6040ed667cf818e42b44dbb751c89a159f4932668aac3ef47ff5e
description: A segment groups B2C Commerce individuals for near real-time segmentation. Create a segment from the DataKit Segment template and set its publish schedule.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a Segment for Near Real-Time Segmentation

A segment groups B2C Commerce individuals for near real-time segmentation. Create a segment from the DataKit Segment template and set its publish schedule.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Before you perform the following steps, first [install the data kit](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_install_the_data_kit.htm&release=264.0.0&type=5 "The data kit makes it easy to define a data stream in Data 360 from B2C Commerce. It also makes it easy to configure a connector with the correct schema and mappings.").

1. From the Data 360 app, select **More** | **Segments**, and click **New**.
2. Select **DataKit Segment** and click **Next**.
3. Select **commerce-b2c-datakit**.
4. Select the **B2C\_Individual\_Segment** template, and click **Next**.
5. Accept the field values and click **Next**.
6. Select **Rapid Publish**, and click **Next**.
7. Specify values for **Publish Schedule**, **Start Date**, **Start Time**, and **End Date**, and click **Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note Your org must retain this default data kit segment on the Individual DMO. The default segment doesn't support custom filters. To apply your own filters, create another segment on the Individual DMO without selecting **DataKit Segment**.

#### See Also

- [Near Real-Time Customer Segmentation with Data 360](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_near_real_time_container.htm&release=264.0.0&type=5 "B2C Commerce storefronts can now leverage customer segments created in Data 360 on a near real-time basis, eliminating the need for batch activation. With up-to-date customer segments, your storefronts can provide timely, personalized, and targeted shopper experiences.")