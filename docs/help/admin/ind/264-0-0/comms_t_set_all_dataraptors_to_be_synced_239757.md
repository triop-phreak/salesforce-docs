---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 720c47f25a9d1097dc030d7e646a15082653cce62e8b8522f74a98f437ff0d7b
title: Set all DataRaptors to be synced
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_set_all_dataraptors_to_be_synced_239757.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_set_all_dataraptors_to_be_synced_239757.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a3eb98cbf2d7f8dce8c0f78f41bfd19ca3a1cead65fe2f98e42f8e3dc6debb9
description: "To set all dataraptor bundles to be synced, follow these steps:"
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set all DataRaptors to be synced

To set all dataraptor bundles to be synced, follow these steps:

1. Click the gear icon, then click **Developer Console**.
    
    ![The Developer Console menu item.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_developer_con_btn.png)
2. From the **Debug** menu, select **Open Execute Anonymous Window**.
    
    ![The Debug menu, with the Open Execute Anonymous Window option highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_developer_debug_menu.png)
3. Replace whatever is in the window with the following text, then click **Execute**.
    
    ```
    // Update DRBundles where OMplusSyncEnabled__c = NULL
    // associated DRMapItems will be updated through triggers
    
    List<vlocity_cmt__DRBundle__c> bundles = [
            SELECT Id, vlocity_cmt__OMplusSyncEnabled__c
            FROM vlocity_cmt__DRBundle__c
            WHERE vlocity_cmt__OMplusSyncEnabled__c = NULL
    ];
    
    for (vlocity_cmt__DRBundle__c bundle : bundles)
    {
        bundle.vlocity_cmt__OMplusSyncEnabled__c = true;
    }
    
    update bundles;
    
    
    // Update DRMapItems where OMplusSyncEnabled__c = NULL
    // just in case the triggers were disabled
    
    List<vlocity_cmt__DRMapItem__c> mapItems = [
            SELECT Id, vlocity_cmt__OMplusSyncEnabled__c
            FROM vlocity_cmt__DRMapItem__c
            WHERE vlocity_cmt__OMplusSyncEnabled__c = NULL
    ];
    
    for (vlocity_cmt__DRMapItem__c mapItem : mapItems)
    {
        mapItem.vlocity_cmt__OMplusSyncEnabled__c = true;
    }
    
    update mapItems;
    ```
4. Click the **Logs** tab at the bottom of the window to make sure that the script executed correctly. If not, there will be some information about what went wrong.
    
    ![The Logs tab, showing success.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_script_success.png)