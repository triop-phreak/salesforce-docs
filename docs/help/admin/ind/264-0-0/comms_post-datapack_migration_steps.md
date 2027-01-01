---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef928f09f1742ced4ad82f5c5553cf7842f5a5e50dc95c33b5312295f7f3c032
title: Post-DataPack Migration Steps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_post-datapack_migration_steps.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_post-datapack_migration_steps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a90d35a548f591c9516a0c1540f06fc43f166197e26b0728d48fd00ed0afd56f
description: Perform these steps after the DataPack migration is complete. This section applies to Salesforce orgs released before Winter '24.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Post-DataPack Migration Steps

Perform these steps after the DataPack migration is complete. This section applies to Salesforce orgs released before Winter '24.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note When migrating from managed package components to standard at run time components, manually activate your scripts to prevent errors in the **CPQ\_ChangeToOrder** Omniscript or other standard processes. If a custom Omniscript nests a standard script but remains turn off, the runtime process fails.

After the DataPack migration and activation of all components, add your changes to the current components with these steps.

1. Clone the new migrated components and add all your changes.
2. When modifying the response format for Integration Procedures (IPs) that use Standard Cart APIs, the data structure shifts to a JSONResult format.
3. Here are the names for the IPs:
    
    - CPQ\_GetAssetViewerLineItems
    - CPQ\_SubmitDiscountsForApproval
    - CPQ\_SubmitOrder
    - MultiService\_CheckoutOrder
    - CPQ\_UpdateCartItem
    - CPQGetCarttems
    - CPQDeletedItemFromCartIP
    - getCartProducts IP: getProducts, getPromotions remote actions
4. To restore the original data format, update your IP by using these steps:
    
    1. Identify the Remote Action step within the IP that calls the Standard Cart API.
    2. In the **Additional Input** section for that step, add an entry for **convertJSONResultToJSON** and set it to true.
    3. Preview the step to verify that the response format matches your requirements.
    4. Save and activate the IP.
    
    When by using the standard Omnistudio Runtime and standard cart API if you encounter the error: Apex Type unsupported in JSON: Schema.SObjectType, add **convertJSONResultToJSON** setting to the IP and set its value to true. Conversely, if switching to the classic API, remove **convertJSONResultToJSON** or set its value to false.