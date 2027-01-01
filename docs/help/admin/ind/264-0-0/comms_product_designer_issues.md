---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e57ef48e21e38ca28d4817a44782dda1a662d77a7ebf2929f0f8f7a3b89f84be
title: Product Designer Issues
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_product_designer_issues.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_product_designer_issues.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 611b26b972a8002352820ff6873987c4d4c19f8344b33fa16b25a229742f7abf
description: Fix products that can't be opened in Product Designer due to a RecordTypeId error on Product2 records.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Product Designer Issues

Fix products that can't be opened in Product Designer due to a RecordTypeId error on Product2 records.

Products that can't be opened in Product Designer.

**Issue**

Products can't be opened in Vlocity Product Designer due to a RecordTypeId error.

**Cause**

Check if the default record type for Product2 is set to Master instead of Product, or if any of the existing products have a null RecordTypeId.

**Resolution**

1. Check if the default RecordType is configured on the Product2 object.
    
    ```sql
    SELECT Id FROM RecordType WHERE SObjectType = 'Product2' AND DeveloperName = 'Product'
    ```
2. Set the default record type to Product in Setup > Profiles > Object Settings > Product2.
3. Run this query to identify products without a RecordTypeId:
    
    ```sql
    SELECT Id, Name,RecordTypeId FROM Product2 WHERE RecordTypeId = null AND
            IsActive = true
    ```
4. Update existing Products containing a nullRecordTypeId with the appropriate RecordTypeId.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note Set theoduct for allprofiles that create products.