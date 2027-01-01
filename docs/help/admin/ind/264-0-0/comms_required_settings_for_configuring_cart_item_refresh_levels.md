---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11a332fb5660f10d0eaaca734bd387b7c2deb372d61356b2bad44d176647da22
title: Required Settings for Configuring Cart Item Refresh Levels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_required_settings_for_configuring_cart_item_refresh_levels.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_required_settings_for_configuring_cart_item_refresh_levels.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60417ced53af73ee0f5705a63038f8726e75d55fe2a3eee5a64faefe3a1a613e
description: The following CPQ configuration settings control the level-based approach to cart item refreshing.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Required Settings for Configuring Cart Item Refresh Levels

The following CPQ configuration settings control the level-based approach to cart item refreshing.

- [LevelBasedPageSizeCPQ](https://help.salesforce.com/s/articleView?id=ind.comms_t_cpq_configuration_settings_reference_148927.htm&release=264.0.0&type=5 "​Salesforce Industries Communications, Media, and Energy includes these custom settings that control many configure, price, quote (CPQ) features and behaviors.") specifies the number of items that are returned on one page.

To use the level-based approach to refresh the cart, ensure that:

- Each custom field has a corresponding custom setting → Field Setting.
- The CacheEnabled setting is set to true.
- The DeltaPrice and DeltaValidate custom settings are added to your org.
- The DefaultHierarchy custom setting is greater than zero.
- You have specified any required parameters in the getCartsItems API. See [Get Cart Items](https://help.salesforce.com/s/articleView?id=ind.comms_get_cart_items.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

You can also write a custom implementation of the LevelBasedInterface interface to control the behavior of level-based cart refreshing. When your custom LevelBasedInterface explicitly sets LevelBasedApproachOn to true. This custom code overrides the general CPQ Configuration, where LevelBasedApproach is set to false. As a result, the getCartsItems API logic prioritizes the custom interface, limiting the response to only root and first-level child items.

For instructions on creating custom fields, see [Configure the Review Cart Using Custom Settings](https://help.salesforce.com/s/articleView?id=ind.comms_configure_the_review_cart_using_custom_settings.htm&language=en_US).

To configure the level-based approach to cart item refreshing:

1. On the Vlocity CMT Administration tab, click **CPQ Configuration Setup**.
2. In the LevelBasedApproach row, click the **Action** icon ![Action icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cmtadmin_actionicon.jpg).
3. In the Value column, enter True.
4. In the LevelBasedPagination row, click the **Action** icon.
5. In the Value column, enter True.
6. In the LevelBasedPageSize row, click the **Action** icon.
7. In the Value column, enter an integer. The default value is 10.
8. Click **Save**. Now you need to ensure that each Custom Field in your org has a companion Field Setting.
9. Go to Salesforce Setup → Develop → Custom Settings.
10. Next to Field Settings, click **Manage**. The Field Settings page opens. If the field setting you want to add is already listed, namely a field corresponding to the Custom Field of interest, you are finished with this procedure. If the relevant field setting is not listed, you need to add it. In this case, go to the next step.
11. Click **New** and then add the required information.
12. Ensure that **Inclusion** is selected.
13. Click **Save**.
14. For each field setting you need to add, repeat steps 10 to 13.
    
    You are finished configuring the level-based approach to cart item refreshing.