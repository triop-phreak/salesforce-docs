---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67293251ff0defa504987e3fa247d0d2989af932c5f1654473e23b0b68555550
title: View the Status of Asset-Based Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_view_the_status_of_asset_based_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_view_the_status_of_asset_based_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ece04d4ba5369f1554039b9657b9a85dbab81d4aaef79d838a0d55eea445d73
description: Bulk processing of assets uses notifications to inform you about changes to the state of a bulk processing operation. For example, when you start a bulk processing operation, you receive a notification informing you that the job has started.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# View the Status of Asset-Based Orders

Bulk processing of assets uses notifications to inform you about changes to the state of a bulk processing operation. For example, when you start a bulk processing operation, you receive a notification informing you that the job has started.

1. Click the **Notifications** icon.
    
    In the Notifications dropdown, for each bulk update operation, a notification is displayed. Bulk processing sends a notification for each of the following states of the bulk processing operation:
    
    - The operation has started
    - The operation has completed successfully
    - The operation has failed due to an error
    
    ![Notifications](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/screenshot_2021_10_22_at_8_35_25_pm.png)
2. Click the notification to display the order or quote page of the operation. This page also displays the status of the process.
    
    ![Cart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/screenshot_2021_10_22_at_8_20_38_pm.png)

If you want to debug a process or see the jobs that make up the process, see [View Detailed Information About Bulk Processing Operations](https://help.salesforce.com/s/articleView?id=ind.comms_view_detailed_information_about_bulk_processing_operations.htm&release=264.0.0&type=5 "You can view detailed info about each operation and the jobs that make up the operation for all of your asynchronous bulk processes by using the Async Processes tab. If an operation fails, you can also see which job caused the failure and which jobs succeeded.")