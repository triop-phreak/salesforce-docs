---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70c829510709c357474132420f590ae17da0240e4efe7f3bb4c676ce08550975
title: Correct the OdinAPIHandler interface implementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_correct_the_odinapihandler_interface_implementation_242891.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_correct_the_odinapihandler_interface_implementation_242891.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5416d2e841dc74640cd4a8ac0c8d03958af993e0a7fd81d96214edd7f698f26c
description: The OdinAPIHandler interface implementation must be adapted for use with OM Standard.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Correct the OdinAPIHandler interface implementation

The OdinAPIHandler interface implementation must be adapted for use with OM Standard.

1. From the app launcher, start typing interface, then click **Interface Implementations** when it appears in the results.
    
    ![The app launcher, with Interface Implementations in the search results.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_xom_app_launch.png)
2. Click the **List Views** down arrow, then choose **All**.
    
    ![The Interface Implementation page, with All showing in options.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_xom_view_all.png)
3. Type odin in the search field, then press the Return key on your keyboard.
4. In the Interface Name column, click **OdinAPIHandler**.
    
    ![List of interface implementations, with OdinAPIHandler highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_xom_odin_list.png)
5. Make sure that the Active Implementation Class field shows: `XOMOMStandardOdinAPIHandler`
    
    If the field shows anything else, then click the pencil icon next to the field, and replace the text with the following text: `XOMOMStandardOdinAPIHandler`
    
    ![The Interface Implementation page, showing an active implementation class](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_xom_odin_details.png)
6. Click the **Related** tab.
7. Do one of the following things, depending on what you see:
    
    - If **XOMOMStandardOdinAPIHandler** has a check in both the Active and Default columns, and no other item has a check in either column, then this setting is correct. Skip down to: [Correct the XOMSupplementalOrderLifeCycle interface implementation](https://help.salesforce.com/s/articleView?id=ind.comms_t_correct_the_xomsupplementalorderlifecycle_interface_implementation_242957.htm&release=264.0.0&type=5 "The XOMSupplementalOrderLifeCycle interface implementation must be adapted for use with OM Standard.")
        
        ![The OdinAPIHandler interface implementation screen, showing the proper item as active and the default.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_xom_odin_related.png)
    - If an item other than **XOMOMStandardOdinAPIHandler** has a check in either the Active or Default column, click the down arrow to the right of the incorrect item, and click **Edit**. Then move on to step 8.
        
        ![The Interface Implementation Detail page, with the Edit button and drop-down menu highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_xom_odin_edit_menu.png)
8. On the Edit page for the item that must not be active or default, clear the **Active** and **Default** options, then click **Save** and move on to [Correct the XOMSupplementalOrderLifeCycle interface implementation](https://help.salesforce.com/s/articleView?id=ind.comms_t_correct_the_xomsupplementalorderlifecycle_interface_implementation_242957.htm&release=264.0.0&type=5 "The XOMSupplementalOrderLifeCycle interface implementation must be adapted for use with OM Standard.").
    
    ![The Edit page, with the Active and Default options cleared of checkmarks and highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_xom_odin_edit_page.png)