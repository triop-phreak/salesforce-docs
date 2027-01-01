---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 061ee41697008924492ea969f6ba2aeac9079304bd0d92055561af3590ab6b40
title: Map Object Type Versions to Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_map_object_type_versions_to_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_map_object_type_versions_to_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c3759cb96bf397bfb245532dfa2914db5dbc42ef58f3f36f19046c02aac3052
description: Product designers can change the object type version for multiple products simultaneously without going to the DETAILS tab of every product in Product Designer. Object type version mapping creates new versions of products if the selected products are in the Released state. If the selected products are in the Draft status, you can update existing product versions or create new product versions. The map version capability is available only in Vlocity Product Designer.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Map Object Type Versions to Products

Product designers can change the object type version for multiple products simultaneously without going to the DETAILS tab of every product in Product Designer. Object type version mapping creates new versions of products if the selected products are in the Released state. If the selected products are in the Draft status, you can update existing product versions or create new product versions. The map version capability is available only in Vlocity Product Designer.

Before You Begin

- Enable versioning. See [Enable Versioning in EPC](https://help.salesforce.com/s/articleView?id=ind.comms_enable_versioning_in_epc.htm&release=264.0.0&type=5 "To use the versioning feature in Product Designer and CPQ, you must update the product data and enable the feature.").
- Map the selected object type version to at least one product.

1. In Vlocity Product Designer, select**Vlocity Objects and Object Types** from the Products menu.
2. On the Vlocity Objects and Object Types page, select the **Product2 Object** list view.
3. Click **Product2 Object**.
4. To map an object type version to one or more products, click **Map Version** ![Map Version Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_map_version_icon.png)next to the object type.![Map Version icon on the Vlocity Objects and Object Types page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_map_version.png)
5. In the Map Object Type version to products window, make these selections.
    
    ![Map Object Type version to products window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_map_object_type_screen.png)
    
    1. Select the to object type version.
    2. Indicate whether you want to update products in the draft status or create new product versions.
    3. Indicate whether you want to map the object type version to all products or to selected products.
        
        If you choose to map the object type version to selected products, you can select the products from the next window. To add a product, click the plus icon (+) next to the product name.
        
        ![The plus icon next to a product name in the Map Object Type version to products window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_map_to_selected_products.png)
    4. Click **Save**.

The system notifies the org user via email when the batch job to propagate the object type version changes to all or selected products begins. The system sends another email when the job is completed. The CSV file attached with the completion email has details on the object type version mapping status of all selected products.

If you start a map version job for an object type version, wait for the job to end before mapping the same object type version to other products.

See Also: [Object Type Version Mapping to Products Using Apex](https://help.salesforce.com/s/articleView?id=ind.comms_map_object_type_version_to_products_using_apex_.htm&release=264.0.0&type=5 "Propagate object type version changes to multiple products by running Apex code in the developer console.")