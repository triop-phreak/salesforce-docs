---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da5cf743f83f653cc984b03ada6f0f8342ac00abf2636aba4d41277349994958
title: Correct the XOMSupplementalOrderLifeCycle interface implementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_correct_the_xomsupplementalorderlifecycle_interface_implementation_242957.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_correct_the_xomsupplementalorderlifecycle_interface_implementation_242957.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc702d522412da3c66590b94f05c375e15dae4edde46a327360c0e96a589139f
description: The XOMSupplementalOrderLifeCycle interface implementation must be adapted for use with OM Standard.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Correct the XOMSupplementalOrderLifeCycle interface implementation

The XOMSupplementalOrderLifeCycle interface implementation must be adapted for use with OM Standard.

1. Click the **All Interface Implementations** tab to go back to the list of interface implementations.
    
    ![The All Interface Implementation tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_interface_all_implem.png)
2. Type xomsupp in the search field, then press the Return key on your keyboard.
3. In the Interface Name column, click **XOMSupplementalOrderLifeCycle**.
    
    ![The Interface Implementations list, with XOMSupplementalOrderLifeCycle highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_xom_supp_list.png)
4. Make sure that the Active Implementation Class field shows: `XOMSupplementalOrderLifeCycleImpl`
    
    If the field shows anything else, then click the pencil icon next to the field, and replace the text with the following text: `XOMSupplementalOrderLifeCycleImpl`
    
    ![The XOMSupplementalOrderLifeCycle screen, with the active implementation class highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_xom_supp_details.png)
5. Click the **Related** tab.
6. Do one of the following things, depending on what you see:
    
    - If **XOMSupplementalOrderLifeCycleImpl** has a check in both the Active and Default columns, and no other item has a check in either column, then this setting is correct. Skip down to [Configure the environment for Order Management Standard](https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_the_environment_for_order_management_standard_243019.htm&release=264.0.0&type=5 "Access the job that configures the environment for Order Management Standard in Vlocity XOM Administration.") .
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
        
        Note
        
        There are two settings there, and they're very similar. The one that must be active and default ends with **Impl**. Hover over an item to see its entire name.
        
        ![The Interface Implementation screen with XOMSupplementalOrderLifeCycleImpl highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_xom_supp_related.png)
    - If an item other than **XOMSupplementalOrderLifeCycleImpl** has a check in the Active or Default columns, click the down arrow to the right of the incorrect item, and click **Edit**. Then move on to step 7.
        
        ![The Interface Implementation screen, with the down arrow highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_xom_supp_edit.png)
7. On the Edit page for the item that must not be active or default, clear the **Active** and **Default** options, then click **Save** and move on to [Configure the environment for Order Management Standard](https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_the_environment_for_order_management_standard_243019.htm&release=264.0.0&type=5 "Access the job that configures the environment for Order Management Standard in Vlocity XOM Administration.").
    
    ![The edit screen, showing that the Active and Default fields are clear.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_implement_clear_fields.png)