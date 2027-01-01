---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 870c9d82842eba0589979469e610f14aa46b280d99052c15fbf7206be393e565
title: Assign Different Languages for Picklists on Mobile Devices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_assign_language_picklist.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_assign_language_picklist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfc943490e53eb873613ba19a4d33069721759d0530f92f6bd397d9f95af94fe
description: Picklist values that mobile devices show for languages depend on the language preferences that you defined in the user profile.
products:
  - Consumer Goods
release: "264"
---
# Assign Different Languages for Picklists on Mobile Devices

Picklist values that mobile devices show for languages depend on the language preferences that you defined in the user profile.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

1. From the App Launcher, find and select **Mobile App Picklist Mapping**.
2. For a picklist, enter or upload Mobile App Domain details.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)
    
    Note You can either manually enter the Mobile App Domain details or upload the domain file that you downloaded from Static Resource to Salesforce by using Data Loader.
3. Save your changes, and then refresh the page.
4. In Mobile App Domain, click **Extension**.
5. If you don’t want to add the picklist mapping to the picklist repository, select **IGNORE FOR MOBILITY**.
6. Select a business unit.
7. In the TEXT LANGUAGE 1 field, enter picklist values in the language that you’ve defined for your business unit.
8. Repeat step 7 for other text languages, short text languages, and picklist values.
9. Save your changes.
    
    The Mobile App Picklist Mapping page appears.

Run the PicklistAttributesMappingBatch job or run this script manually.

```
cgc_sync.PicklistAttributesMappingBatch p = new cgc_sync.PicklistAttributesMappingBatch(); 
Id batchJobId = Database.executeBatch(p, 1);
```

#### See Also

- [Static Resources](https://help.salesforce.com/s/articleView?id=platform.pages_static_resources.htm&type=5&language=en_US)
- [About Data Loader](https://help.salesforce.com/s/articleView?id=xcloud.data_loader_about.htm&type=5&language=en_US)