---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea88533b458def49357d2c279dca886d31ac66df004a357be5ef7788ff7235d4
title: Add the Fulfillment Diagram Component to your Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/order_mgmt_add_the_fulfilment_diagram_component_to_your_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.order_mgmt_add_the_fulfilment_diagram_component_to_your_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5c8b4f2c30118bcc6ae8d29d0cbecb52e29de9cf6d527827ff7c4d722dba12b
description: After you've made the fulfillment designer tabs visible, you can then add the fulfillment designer component to your record page. After completing this step, the fulfillment designer is ready in your org.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Add the Fulfillment Diagram Component to your Record Page

After you've made the fulfillment designer tabs visible, you can then add the fulfillment designer component to your record page. After completing this step, the fulfillment designer is ready in your org.

This process involves creating a fulfillment diagram and then editing that page to add the component. If you haven't made the fulfillment designer tabs visible yet, see [Make the Fulfillment Designer Tabs Visible](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_make_the_fulfillment_designer_tabs_visible.htm&release=264.0.0&type=5 "Make the fulfillment designer tabs visible for your user profile before adding the fulfillment diagram component to your record page.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note This topic is for administrators setting up the fulfillment designer for the first time in their org.

1. In Lightning Experience, click the App Launcher:
    
    ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/iom-app_launcher_icn.png)
2. Begin to type XOM Administration until **Vlocity XOM Administration** appears in the list, and then click **Vlocity XOM Administration**.
3. In the **XOM Administration** page, in the Activate Fulfillment Diagram Graph Template section, click **Activate**.
    
    ![The XOM Administration page, in the Activate Fulfillment Diagram Graph Template section, the Activate button is highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-activate_btn_fulfill_diaggrph_temp.png)
4. In the window that opens, click **OK**. The Fulfillment Diagram Graph Template is now activated.
5. In Lightning Experience, click the App Launcher:
    
    ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/iom-app_launcher_icn.png)
6. In the search field, start typing Fulfilment Designer, and then select **Fulfilment Designer** from the list below.
    
    ![In the App section of the search results, The Fulfilment Designer app is highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_fulfilment_designer_search_app.png)
7. In the Fulfilment Diagrams page, click **New**.
8. In the Fulfilment Diagram page, click **Setup**, and then select **Edit Page**.
    
    ![The Settings button is highlighted, and the Edit Page menu option is highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_edit_page_inmenu.png)
9. In the Lightning App Builder, in the right pane, in the **Template** field, make sure the **Header and One Region** template is selected. If not, click **Change** and follow the prompts to select it.
    
    ![the Template field shows the Header and One Region option.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-header_one_region_template.png)
10. In the Components pane to the left, click and drag **ARC Relationship Graph** to the page section and place it where you want it on the page.
    
    ![The Components pane shows the ARC Relationship Graph option is highlighted. The Page section shows the ARC Relationship Graph option being placed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-arc_relgraph_component_drag.png)
    
    Once you place it, it will say you have an invalid component, but don't worry, we'll fix that in the next step.
11. In the right pane, in the **Graph Name** field, click once and then select **Fulfilment Diagram Graph**.
    
    ![In the Graph Name field, the Fulfilment Diagram Graph option is highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-graphname_field_fd.png)
    
    The page section updates with the component you added.
12. Click **Save**, and then click **Activation** and follow the prompts to save the page for your org.
13. Click the **Back** button to exit the Lightning App Builder.

The fulfillment designer is now set up for your org.