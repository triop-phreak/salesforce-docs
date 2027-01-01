---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bac0d9171bd1ade3619da9662a7ffc4c2a3dd8204887511c116498008457970b
title: Enable Maps and Addresses for Store Locations (Base Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_task_admin_enable_maps.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_enable_maps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb7ab7d22c454dece73d68e3982320f6c316ca54e79bdf6d3c82e759679c71c9
description: If GPS is enabled on a field rep’s mobile device, they can view map images and store addresses. To generate a map image, always include the required address information such as street and city, and either state, postal code, or country. Also, provide latitude and longitude details for the location.
products:
  - Consumer Goods
release: "264"
---
# Enable Maps and Addresses for Store Locations (Base Model)

If GPS is enabled on a field rep’s mobile device, they can view map images and store addresses. To generate a map image, always include the required address information such as street and city, and either state, postal code, or country. Also, provide latitude and longitude details for the location.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

A map image on an address is static, but a field rep can click a map image to open the Google Map app.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note Field reps can use maps only if their devices are online.

1. From Setup, enter Maps in the Quick Find box, select **Maps and Location Settings**, then click **Edit**.
2. Check **Enable Maps and Location Services**.
3. Click **Save**.