---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d0cb085d4270edad7cb48a4a47cfa5b5eb61d454130b654551d91285b44606e
title: Upgrade to Product Selling Period Dates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_upgrade_to_product_selling_period_dates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_upgrade_to_product_selling_period_dates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9512e2ff5cf870c537ff99d3a9dd37107658a710d87425b5d7fc14f45dccdd62
description: If your deployment is on an earlier release of ​Salesforce Industries Communications, Media, and Energy, you must upgrade to Fall '18 before you can set up your shared catalog to use product selling period dates.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Upgrade to Product Selling Period Dates

If your deployment is on an earlier release of ​Salesforce Industries Communications, Media, and Energy, you must upgrade to Fall '18 before you can set up your shared catalog to use product selling period dates.

1. Update existing products in your catalog to use the new fields.
    
    The previous effectivity dates will not be deleted. Use the batch job to copy the values from the existing Effective Date field to the new Selling Start Date(time) and the existing End Date field into the Selling End Date(time).
    
    For example, a product could have an Effective Start Date of 7/7/2018. After running the batch job, this date is converted to the Selling Start Date, and it is a DateTime of 7/7/2018 00:00:00.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    The Populate Product Selling Period batch job processes all products, both commercial and technical, in your shared catalog.
2. Add the new fields to your existing commercial product object type layouts. See [Upgrade EPC Schema](https://help.salesforce.com/s/articleView?id=ind.comms_upgrade_epc_schema.htm&language=en_US).
3. Update existing customizations or integrations.
    
    Ensure that any customizations that evaluate the legacy effectivity date fields are updated to use both the new product selling period fields and the DateTime data type. The legacy effectivity dates continue to be supported and will automatically be kept in sync with the new product selling period dates for backward compatibility. New installations will receive the new product selling period dates automatically and no conversion is necessary.