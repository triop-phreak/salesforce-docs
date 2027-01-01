---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2515628c965214926f28f037af1b72d2a11bd32b92a8491127bbedc91fe2ab38
title: Add and Delete Data Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_add_remove_data_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_add_remove_data_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca2597cb0564dd0ab0c6599fcee05580b1479997edbdd4edab1ca0148c63191e
description: Add Data Model Objects (DMOs), Data Lake Objects (DLOs), and Calculated Insight Objects (CIOs) from your org to a local model.
products:
  - Data 360
release: "264"
---
# Add and Delete Data Objects

Add Data Model Objects (DMOs), Data Lake Objects (DLOs), and Calculated Insight Objects (CIOs) from your org to a local model.

1. Right-click `dataObjects.json` in your model folder and choose **Add Data Objects**.
2. Browse the available DMOs, DLOs, and CIOs from your org.
3. Select objects to add.
4. Choose which dimensions and measurements to include for each object.

The extension appends the selected objects to your local model.

## Remove Data Objects from a Model

Remove a data object from a local model and clean up any joins that reference it.

1. Open `dataObjects.json`.
2. Delete the object definition from the `items` array.
3. Save the file.
4. Update `relationships.json` to remove any joins referencing the deleted object.