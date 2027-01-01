---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2998302a133bd590fc28f3e4a264516904f28cf0673dea5dfd10a40f68f35716
title: Add and Enable the OMStdBundleActivationBackCompatibility Custom Setting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_add_and_enable_the_omstdbundleactivationbackcompatibility_customsetting_126717.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_add_and_enable_the_omstdbundleactivationbackcompatibility_customsetting_126717.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26f76be6b561767fb910671c53549055e31f4ee001f8d3a3a57de07d55399557
description: Before upgrading to Order Management 109.0.3 or later, you must add and enable a custom setting that allows for backward compatibility with older versions. You only need to do this once. The next time you upgrade, you won't have to do this step.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Add and Enable the OMStdBundleActivationBackCompatibility Custom Setting

Before upgrading to Order Management 109.0.3 or later, you must add and enable a custom setting that allows for backward compatibility with older versions. You only need to do this once. The next time you upgrade, you won't have to do this step.

To add and enable the `OMStdBundleActivationBackCompatibility` custom setting, follow these steps:

1. Click the **Setup** button at the top right of your org. If you're already in Setup, then you can skip this step.
    
    ![An image of the Setup button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-setup_btn_setup_sel.png)
2. In the Quick Find box, type Custom Settings, then click **Custom Settings**.
3. Find **XOMSetup**, and click the **Manage** link next to it. If you don't see XOMSetup, then click the **X** from among the letters at the top of the screen to filter out most of the options.
    
    ![The Custom Settings screen, with arrows pointing to the X navigation aid and the XOMSetup list item.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/ompl_xom_setup.png)
4. Click the **New** button at the top of the list.
    
    ![The XOMSetup page, with the New button highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_new_xomsetup_btn.png)
5. Enter the following information in the fields:
    
    - In both the **Name** and **Key** fields, type or paste `OMStdBundleActivationBackCompatibility`
    - In the **Value** field, type or paste `true`
6. Click **Save**.

You've added and enabled the custom setting.