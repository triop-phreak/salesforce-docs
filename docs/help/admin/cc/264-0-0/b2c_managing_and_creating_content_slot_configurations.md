---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ecc89c7c9f22ae19d56b17a1dea0d114fa76efa5082d136238c3ab25e7a62431
title: Manage and Create Slot Configurations in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_managing_and_creating_content_slot_configurations.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_managing_and_creating_content_slot_configurations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2961e4cf41b1998fed7853df163130a0da0679dcf5a94cfff37fe17418386816
description: Salesforce B2C Commerce scans all templates to identify where slots have been defined. The resulting list appears on the Content Slots page.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Manage and Create Slot Configurations in B2C Commerce

Salesforce B2C Commerce scans all templates to identify where slots have been defined. The resulting list appears on the Content Slots page.

After a slot exists, you can create one or more content slot configurations for that slot.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note If you see no slots listed and no New button to create slot configurations, it means that a developer must add required <isslot> tags to the rendering templates in your cartridges. When B2C Commerce finds the slots, then slot configurations can be created for them. Click the slot name to get to the slot configuration page.

The processes and tasks involved in creating and managing content slot configurations are the same for global, category, and folder content slot configurations.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note These instructions also apply to modifying an existing slot configuration.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Exceeding the 10-MB limit for slot content configurations is know to return an error exception.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **site** | **Merchant Tools** | **Online Marketing** | **Content Slots**.
    
    The category listing tree contains an `Undefined Category Slots` node for <isslot> tags with a `context="category"` in templates that aren’t defined as a rendering template for a category.
    
    A content slot can be referenced from many different templates. When referenced from a template that is not defined as a rendering template for a category, the content slot is listed under Undefined Category Slots.
    
    The folder listing tree contains an `Undefined Folder Slots` node for <isslot> tags with a `context="folder"` in templates that aren’t defined as a rendering template for a folder.
    
    `Template not found` appears in red text for category and folder slots that don’t have valid rendering templates.
    
    A slot configuration that is marked as `default` for a category slot (or a folder slot) applies only to the category (or folder) for which it was defined.
    
    The grids used for global slots and slot search prevent you from deselecting any of the grid columns. Grid column headers only support sorting.
2. On the Content Slots page, click the **Unreferenced Contents Slots** link to delete content slots that are no longer used.
    
    You can't create a slot configuration for an unreferenced content slot. See [Removing Unreferenced Content Slots.](https://help.salesforce.com/s/articleView?id=cc.b2c_removing_unreferenced_content_slots.htm&release=264.0.0&type=5 "Remove unreferenced content slots that no longer exist from within Business Manager.")
3. Click the **Unreferenced Slot Configurations** link to view the slot configurations that are no longer valid because their context categories or folders no longer exist, or their related slots were removed.
    1. Select one or more unreferenced slot configurations.
    2. Click **Delete Selected**.
4. To search for a slot, enter a Slot ID, Slot Description, Category ID, Category Name, Folder ID, or Folder Name in the Search field. By default, all items are checked and searchable.
    
    Search is case-insensitive and supports wildcards (\*). Use special characters when searching for slot id and description.
5. Click the **Advanced** button to filter your search by the following:
    - Scheduled date and time
    - Customer Groups
    - Active/Inactive
6. Click the **slot name** link to view the list of slot configurations defined for that slot.
7. Click the preview icon to see the slot in the storefront.
    
    See [Previewing Global, Category, and Folder Slots in Storefront.](https://help.salesforce.com/s/articleView?id=cc.b2c_previewing_global_and_category_slots_in_storefront.htm&release=264.0.0&type=5 "Preview global, category, and folder slots in your storefront to make sure they appear just the way you want.")
8. On the Slot Configurations page, click the slot configuration name link to view details about that slot configuration.
    
    Specify up to 20 products per content slot.
9. To schedule a slot configuration, click the **Add Schedule** button in the Schedule/Qualifiers/Compatibility section and select a schedule type.
    
    Time conditions are always subject to time zone and daylight saving time considerations
    
    To add a campaign or A/B test, navigate to the respective page and assign it there.
10. To rank the slot, click in the Rank column.
    
    The relative rank for a slot configuration indicates which slot appears when multiple slot configurations are scheduled. If multiple slot configurations are of equal rank, then the last edited one is used. The lower the rank, the higher the priority, for example, a slot configuration with a rank of 10 takes priority over one with a rank of 30.
11. To create a new slot configuration, click **New** at the bottom of the Slot Configurations section (in the top pane).
    
    See [Configuring Slots for Product Recommendations](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_slots_for_predictive_recommendations.htm&release=264.0.0&type=5 "Create a slot configuration that points a content slot at a B2C Commerce Einstein recommender, so product recommendations appear in your storefront.") if you’re configuring a slot for product recommendations.
    
    1. In the `Slot Configuration` section (in the middle pane), enter the general information.
    2. Define the slot configuration.
    3. Schedule the slot configuration.
    4. Assign customer groups and rank.
    5. Click **Apply** to accept your changes.
12. To copy a slot configuration, on the Content Slots page, click a Global slot ID link or expand a category or folder tree and click a category or folder slot ID link.
    1. On the slot Configurations page, use the search controls to find the content slot you want to copy.
    2. On the Slot Configurations page, click a slot configuration.
        
        Only copy one slot configuration at a time.
    3. Click **Copy**.
    4. On the window that opens, expand the trees and select one or more content slots.
    5. Click **Select Current Slot** and the current slot appears as selected in the tree.
        
        Use this to copy a slot configuration within the same content slot.
    6. Click **Apply**.
        
        B2C Commerce creates one or more new slot configurations, now located in the target content slots. They’re named `copied-from-slotconfigname-copied-to-contentslotname`. For example, if you copy the `404-banner` slot configuration to the `home-main` and `home-test` content slots, the new slot configurations are called `404-banner-home-main` and `404-banner-home-test`, located within the respective content slot.