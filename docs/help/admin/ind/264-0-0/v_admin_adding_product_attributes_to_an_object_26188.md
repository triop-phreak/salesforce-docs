---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b789b8284c0f37be91a4935d52fbf52ff55c85180c8712ec8d30cfa33b5b5a5
title: Adding Product Attributes to an Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_adding_product_attributes_to_an_object_26188.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_adding_product_attributes_to_an_object_26188.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a70d0eea38d215e3c2737f6bf49cb61133a1543745c1a99e9a4c1db69637c62
description: Product Attributes are designed for use with objects related to CPQ. However, you can add Product Attributes to any custom object by adding the JSONAttribute field and configuring the DRJSONAttributeSObjects setting. You must be in Lightning Experience to follow these instructions.
products:
  - Communications Cloud
  - Media Cloud
  - Energy Utilities
release: "264"
---
# Adding Product Attributes to an Object

Product Attributes are designed for use with objects related to CPQ. However, you can add Product Attributes to any custom object by adding the JSONAttribute field and configuring the DRJSONAttributeSObjects setting. You must be in Lightning Experience to follow these instructions.

1. To add the JSONAttribute field to a custom object:
    1. In Setup, click **Object Manager**.
    2. Click the name of the custom object to which you want to add Product Attributes.
    3. Click **Fields & Relationships**, then click **New**.
    4. Select **Text Area (Long)** and click **Next**.
    5. Set the **Field Label** to JSONAttribute and the **Length** to the maximum value, 131072, then click **Next**.
    6. Check the boxes for the profiles that require access to the attribute, then click **Next**.
    7. Check the boxes for the Visualforce pages that will display the attribute, then click **Save**.
2. To add the custom object to the DRJSONAttributeSObjects setting:
    
    1. In Setup, in the Quick Find box, type Custom Settings, then click **Custom Settings**.
    2. Click **G** in the alphabet listing, then click **Manage** next to General Settings.
    3. Create or edit the DRJSONAttributeSObjects setting:
        
        - If the setting doesn't exist, click **New**, specify DRJSONAttributeSObjects as the **Name** and the object name as the **Value**, then click **Save**.
        - If the setting exists, click **DRJSONAttributeSObjects**, click **Edit**, add a comma and the object name to the end of the **Value**, then click **Save**.
        - You must specify the full object name, for example vlocity\_cmt\_\_MyCustomObject\_\_c.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    When you create Attribute Categories, you won't see this object name in the **Applicable Types** list, so set **Applicable Types** to **Any**.