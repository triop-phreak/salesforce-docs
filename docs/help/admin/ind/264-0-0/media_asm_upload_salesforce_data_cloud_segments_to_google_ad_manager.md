---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 480e3bde913d52d0f5030b3687d8eebdbefb276522c0dc5461d138e333a7fe84
title: Upload Salesforce Data 360 Segments to Google Ad Manager
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_upload_salesforce_data_cloud_segments_to_google_ad_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_upload_salesforce_data_cloud_segments_to_google_ad_manager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0db1908c9aafc6d05990247d0d244cabc20ec1e5cc6ce9e54f81f0ef3c2121d
description: After you've imported Salesforce Data 360 segments to Advertising Sales Management, manually upload relevant Salesforce Data 360 segments to Google Ad Manager.
products:
  - Media
release: "264"
---
# Upload Salesforce Data 360 Segments to Google Ad Manager

After you've imported Salesforce Data 360 segments to Advertising Sales Management, manually upload relevant Salesforce Data 360 segments to Google Ad Manager.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. From your Salesforce Data 360, [create a cloud file storage activation target](https://help.salesforce.com/s/articleView?id=data.c360_a_create_cloud_file_storage_activation_target.htm&type=5&language=en_US).
2. Navigate to **Segments** and click the segment for which you want to export data.
3. Go to **Related**, and under **Activations**, click **New**.
4. Select the activation target you created and proceed.
    
    This might take some time, depending on the size of the segment you've selected.
5. Transform the data you've exported to your cloud file storage instance to a format that's compliant with Google Ad Manager's batch upload, and then upload the file to Google Ad Manager.