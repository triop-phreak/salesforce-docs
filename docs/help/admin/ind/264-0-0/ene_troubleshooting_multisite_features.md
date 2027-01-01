---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3e070b5e1f6c91c5f12762336122f1b336b99d2f83ae88c4d29843d2d4bd1ee
title: Troubleshooting Multisite Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ene_troubleshooting_multisite_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ene_troubleshooting_multisite_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fbadf8eea73d3f76d6b2dae40872ac7c0da891a133ef7ba710c01d3f7c76d0db
description: Troubleshoot issues regarding sync notifications, product visibility, attribute propagation, and consumption calculations in the Multisite environment.
products:
  - Energy and Utilities
release: "264"
---
# Troubleshooting Multisite Features

Troubleshoot issues regarding sync notifications, product visibility, attribute propagation, and consumption calculations in the Multisite environment.

## Sync Completion Notification Isn’t Triggered

Check the job status in the Async Operation Tracker if the sync request notification is delayed.

Because the sync request is in a message queue, there can be a delay in picking up the request. Check the status of the job in the Async Operation Tracker entity. Go to the **App Launcher**, select **Async Operation Tracker**, and check the status of the job for the created quote record.

## Products Don’t Appear in the Catalog

Refresh the specific Lookup Tables to make sure that products appear correctly in the catalog.

Go to the **App Launcher** and select **Lookup Tables**. Refresh the **Price Book Entries V2**, **Attribute Discount Entries**, and **Tiered Adjustment Entries** tables.

## Attribute Not Getting Propagated from Parent to Child

Verify that the CML uses the correct API names and resync after updates.

Make sure that CML uses the correct API name of the attributes. Resync the CML after adding any new value in the picklist of attributes.

## Consumption Isn’t Calculated Correctly

Confirm the API name for the weighted distribution attribute and manually update total weights if values change.

Make sure that CML uses the correct API name of the weighted distribution attribute. Check that the total weight in the product parent type definition is correct. If you change the value, you should update the total weight manually and resync the CML.