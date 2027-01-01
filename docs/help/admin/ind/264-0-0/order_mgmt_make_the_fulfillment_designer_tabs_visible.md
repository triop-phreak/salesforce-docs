---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b62c69912b56b2466659002199f533a7405f3879c20f701d15b3c1662a02ef7
title: Make the Fulfillment Designer Tabs Visible
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/order_mgmt_make_the_fulfillment_designer_tabs_visible.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.order_mgmt_make_the_fulfillment_designer_tabs_visible.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f4fb167314e638225ff72704f6be6b376500a6a3c14fb7e1b93c10247208046
description: Make the fulfillment designer tabs visible for your user profile before adding the fulfillment diagram component to your record page.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Make the Fulfillment Designer Tabs Visible

Make the fulfillment designer tabs visible for your user profile before adding the fulfillment diagram component to your record page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note This topic is for administrators setting up the fulfillment designer for the first time in their org.

1. Log in to your org as a user that has the System Administrator user profile.
2. Click the **Setup** button, and then select **Setup**.
    
    ![the Settings button is highlighted, and the Setup menu option is highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-setup_btn_setup_sel.png)
3. In the search box, start typing Profiles, and then select **Profiles**.
    
    ![The Profile option is highlighted in the search box.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-profiles_in_searchbox.png)
4. In the Profiles list, next to the user profile that you want the fulfillment designer to be available to, click **Edit**.
    
    ![Next to the System Administrator user profile, the Edit button is highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-edit_btn_sysadmin_profile.png)
5. In the Custom App Settings section, next to **Fulfilment Designer**, select the **Visible** check box.
    
    ![In the Custom App Settings section, the Visible check box is selected next to the Fulfilment Designer app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-fulfilment_desg_app_chkbx.png)
6. In the Custom Tabs settings section, select the **Default On** visibility option for the following tabs:
    
    - Fulfilment Diagrams
    - Orchestration Plan Definitions
    - Orchestration Item Definitions
    - Orchestration Dependency Definitions
    
    ![The Fulfilment Diagrams tab option shows the Default On setting.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-defaulton_chkbxs_fulfdesng.png)
    
    The image above shows an example of the **Default On** visibility option for the Fulfilment Diagrams tab.
7. Click **Save**. Repeat steps 4 to 7 for each user profile that you want the fulfillment designer to be available to.

The fulfillment designer tabs are now visible to you (you can open them as you normally would any other tab, but you can do that later on). The next step is to add the fulfillment diagram component to your record page to allow users in the org to access the fulfillment designer.