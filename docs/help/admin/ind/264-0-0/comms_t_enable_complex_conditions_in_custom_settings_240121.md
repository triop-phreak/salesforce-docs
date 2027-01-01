---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a539d02a921486e7233327f19b895e0ac7cc64e3b9da50aad50bbb0889f6c428
title: Enable Complex Conditions in Custom Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_enable_complex_conditions_in_custom_settings_240121.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_enable_complex_conditions_in_custom_settings_240121.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c742c4aee7b8a933ced0baedf428a5ed327bb44ae54d8f283222104ba9cb6e83
description: From Spring '21 and later, complex conditions are enabled by default, so you don't need to create the custom setting described in this topic. For earlier releases than Spring '21, you must create the custom setting.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Enable Complex Conditions in Custom Settings

From Spring '21 and later, complex conditions are enabled by default, so you don't need to create the custom setting described in this topic. For earlier releases than Spring '21, you must create the custom setting.

Before you can create complex conditions in Order Management, you first must create and enable a new setting: `Feature.EnableComplexConditions`. You can create complex conditions for orchestration scenarios, orchestration items, push events, and decomposition relationships.

To enable complex conditions in Custom Settings, follow these steps:

1. In Lightning Experience, click the gear icon, then select **Setup** from the menu.
2. In the Quick Find box, type Custom Settings, then click **Custom Settings**.
3. Find **XOMSetup**, and click the **Manage** link next to it. If you don't see XOMSetup, then click the **X** from among the letters at the top of the screen to filter out most of the options.
    
    ![The Custom Settings screen, with arrows pointing to the X navigation aid and the XOMSetup list item.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/ompl_xom_setup.png)
4. Click the **New** button near the top of the XOMSetup page.
    
    ![The XOMSetup page, with the New button highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_new_xomsetup_btn.png)
5. Enter the following information in the fields:
    
    - In the **Name** and **Key** fields, type or paste `Feature.EnableComplexConditions`
    - In the **Value** field, type or paste `true`
6. Click **Save**.

The complex conditions custom setting is created and enabled. You can now create conditions for orchestration scenarios, orchestration items (see [Orchestration Item Conditions](https://help.salesforce.com/s/articleView?id=ind.comms_t_orchestration_item_conditions_231876.htm&release=264.0.0&type=5 "As part of an orchestration item definition, you can specify conditions that control whether the item should execute if the condition is met, or skipped if the condition is not met.")), push events, and decomposition relationships.