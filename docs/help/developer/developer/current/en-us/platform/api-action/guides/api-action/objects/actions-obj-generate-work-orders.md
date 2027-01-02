---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8d14306f19e166d83e82b766d67032a2cb3949f87b3989e4f57259881a92918
title: Generate Work Orders Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-generate-work-orders.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-generate-work-orders.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25a2e438e856e49c1a257790874c64157ae9501b25d0340321f928acee89a6f0
products:
  - Salesforce Platform
---

# Generate Work Orders Actions

Generates work orders from a maintenance plan. This object supports manual work order generation only. Before using this object, make sure that Auto-Generate Work Orders isn't selected on the maintenance plan.

This object is available in API version 40.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/generateWorkOrders`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`recordId`|reference|The ID of the maintenance plan from which you want to generate work orders.|

