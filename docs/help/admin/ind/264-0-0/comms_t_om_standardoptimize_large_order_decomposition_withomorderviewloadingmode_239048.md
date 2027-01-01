---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fae394b7f6e86436f6570730ff747f9b84dd05ab5a8a17d6562a5cd0fbfa6eee
title: "OM Standard: Optimize Large Order Decomposition with OMOrderViewLoadingMode"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_om_standardoptimize_large_order_decomposition_withomorderviewloadingmode_239048.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_om_standardoptimize_large_order_decomposition_withomorderviewloadingmode_239048.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 311428a7bf54bfd413757ae14ec5a1fa33a7ef72df21fde56d675c19fb038a85
description: The view decomposition page can sometimes fail to load for large orders, because the page tries to load all the data at once. You can set a custom setting to load the view one root order at a time, which minimizes those failures.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# OM Standard: Optimize Large Order Decomposition with OMOrderViewLoadingMode

The view decomposition page can sometimes fail to load for large orders, because the page tries to load all the data at once. You can set a custom setting to load the view one root order at a time, which minimizes those failures.

Set the **OMOrderViewLoadingMode** custom setting to **ByRootOrderItem** to have the view decomposition page load by root order item, rather than all at once.

1. In the Lightning environment, click the Settings gear icon, then click Setup.
    
    ![An image of the Setup button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-setup_btn_setup_sel.png)
2. In the **Quick Find** field, type Custom Settings, then click **Custom Settings**.
3. In the **Custom Settings** page, find **XOMSetup** and click the **Manage** link next to it. If you don't see XOMSetup, then click the **X** from among the letters at the top of the screen to filter out most of the options.
    
    ![The Custom Settings screen, with arrows pointing to the X navigation aid and the XOMSetup list item.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/ompl_xom_setup.png)
4. Next to **OMOrderViewLoadingMode** click **Edit**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note
    
    If the custom setting isn't there, you can add it. See
    
    ![The Custom Setting window, with OMOrderViewLoadingMode highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_orderviewloading.png)
5. In the **XOM Setup Edit** window, in the **Value** field, type ByRootOrderItem, then click **Save**.
    
    ![The XOMSetup Edit screen, editing OMOrderViewLoadingMode, with the Value field highlighted and the string ByRootOrderItem in the field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_orderviewloading_edit.png)

The View Decomposition page is set to load one root order item at a time, rather than loading the whole page at once.