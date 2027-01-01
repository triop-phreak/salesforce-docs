---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f8e5b45e354965160f76b2840c20ea329585f653619cf1b9ebdfbec7df9a156
title: Completing Cycle Count
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_modules_completing_cycle_count.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_completing_cycle_count.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 016098a3d2c99ce3d851928111976f9ff11b401975993600aa61d6c78c8c04ae
description: Finalize cycle counts after verifying all batches are complete and items are scanned. Configure settings to automatically update inventory counts or send files for corporate review.
products:
  - Commerce
release: "264"
---
# Completing Cycle Count

Finalize cycle counts after verifying all batches are complete and items are scanned. Configure settings to automatically update inventory counts or send files for corporate review.

After all batches are completed and closed, and all necessary items are scanned, managers can review variances. If satisfied with the counts, managers or equivalent roles can complete the cycle count and optionally, have the event files posted.

If `overlayStoreInventoryOnCycleCountCompletion` is enabled in CMS (**Store Management > Store Settings > Inventory**) counts made during the inventory check automatically update the available inventory. For instance, consider a scenario where the QTYOH was 10, the available quantity was 8, and the latest count is 7. In this case, both the QTYOH and Available buckets are adjusted to 7.

Finalizing the Cycle Count

To finalize the cycle count, tap **Complete Cycle Count**. Upon completion, the app displays the cycle count results, including gains, losses, total variance, and variance cost. Results can be emailed as a CSV file by enabling `Allow emailing cycle count data` (**Store Management > Store Settings > Inventory**).

A completed cycle count produces a cycle count event file and is sent to the SFTP site. If canceled, the user is able to return to the app to create batches and add to the cycle count if needed.

## Cycle Count File Posting Options

Configure how a cycle count event file is posted in Point of Sale CMS based on your business needs.

The cycle count event file can be posted in different ways based on the configuration settings.

If Point of Sale is the controller of inventory or immediate updates are needed, the inventory can be overlaid with the cycle count data or the file can pass to the SFTP site without the updates. To configure:

1. In CMS, go to Store Management > Store Settings > Inventory.
2. Turn on overlayStoreInventoryOnCycleCountCompletion.
    
    If the overlay option is disabled, the file can be reviewed by corporate before posting it to the system of record. Inventory delta files can be sent back to Point of Sale for updated inventory. Overlays are any updates in the inventory. For example, if the QTYOH is 100 and the count is at 85, the QTYOH is updated/overlayed to 85.

## Cycle Count Mapping the Event File

Map the event file generated during a cycle count to all or selected fields based on the data you need.

The event file generated during the cycle count can be mapped to all fields or selected fields based on the required data.

To configure this mapping:

1. In CMS, go to **Feeds > Field Mappings > Export Inventory Events.**
2. Select the event type(s), CYC.
3. Map the events accordingly.![An example of mapping an event file](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_modules_mapped_event_file.png)

## Cycle Count Data Review

View completed cycle counts on Point of Sale CMS through the Inventory Ledger and Inventory Webhooks.

The information from completed cycle counts is accessible for viewing through both the Inventory Ledger and Inventory Webhooks.

The Inventory Ledger shows a complete picture of all transactions related to inventory movement. It includes item details, quantities, costs, dates, and balances. Furthermore, it offers the option to delve into detailed information for each transaction.

### Access Inventory Ledger

In CMS, go to **Inventory \\> Inventory Ledger**.

### Configure Inventory Webhooks

Leveraging Point of Sale's [Inventory Webhooks](https://developer.salesforce.com/docs/commerce/retail-cloud/guide/inventory-event-webhooks.html) facilitates the integration and automated interaction with inventory management systems. This feature lets you easily share real-time data for inventory events, like transfers, changes, cycle counts, purchase orders, and inventory movements like sales and returns.

1. In CMS, go to **Integrations \\> Custom Connectors**.
2. Configure the fields and save your changes. Failed webhooks can be reposted in CMS by going to **Reporting and Analytics \\> Repost Failed Webhook Events**.