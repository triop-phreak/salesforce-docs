---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff5bb716ef1dfdb0a7c8bbba2d2c28ed15c0ab695f5d79e6f3a1dfb247826a7d
title: Retrieve Catalog Item Metadata
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/svc_retrieve_catalog_item_metadata.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.svc_retrieve_catalog_item_metadata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4360208357afd3a9c683c559a559301a89283cd6a76386cdd5b508e0d2fa168c
description: In Service Catalog, when you delete an item from the Service Catalog Builder, it’s put into a deactivated state. You can retrieve a deleted item’s metadata by retrieving the metadata for all items in your service catalog using either Salesforce CLI or Metadata API.
products:
  - Service Cloud
release: "264"
---
# Retrieve Catalog Item Metadata

In Service Catalog, when you delete an item from the Service Catalog Builder, it’s put into a deactivated state. You can retrieve a deleted item’s metadata by retrieving the metadata for all items in your service catalog using either Salesforce CLI or Metadata API.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

To retrieve all items, use this sample manifest file.

```

<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>SvcCatalogItemDef</name>
    </types>
    <version>53.0</version>
</Package>
```

1. To use Salesforce CLI, run the command `sf project retrieve start --manifest <manifestFile>`.
2. To use Metadata API, include the manifest file in your metadata zip file.