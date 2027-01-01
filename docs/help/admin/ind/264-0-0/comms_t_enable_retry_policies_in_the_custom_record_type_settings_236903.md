---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5dd2efc866a8391783f2ee43bbb7a24ef3eb8389ae1d1804b55addff0fe7ebba
title: Enable Retry Policies in the Custom Record Type Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_enable_retry_policies_in_the_custom_record_type_settings_236903.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_enable_retry_policies_in_the_custom_record_type_settings_236903.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bcac8393f917b284c0d00297430bf68f4937c9aba0ae83490f8808f1401d005a
description: You can create rules that control how Order Management retries failed connections to fulfillment systems. Before those rules take effect, you must enable the policies in the Custom Record Type settings.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Enable Retry Policies in the Custom Record Type Settings

You can create rules that control how Order Management retries failed connections to fulfillment systems. Before those rules take effect, you must enable the policies in the Custom Record Type settings.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

These steps are not necessary if you're running the Spring '22 release (236) or later. You can safely skip these steps and move on to the What's Next section that follows the steps.

1. Click the Setup icon, then click Setup.
    
    ![An image of the Setup button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-setup_btn_setup_sel.png)
2. In the **Quick Find** box, type profiles, then click **Profiles**.
    
    ![Search results for Profiles](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om__userprofiles.png)
3. In the **Profiles** page, scroll down and click System Administrator. The System Administrator page appears (it sometimes takes a few seconds to load).
    
    ![The Profiles page, highlighting the System Administrator link.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_edit_sys_admin.png)
4. Scroll down to **Record Type Settings**, then **Custom Record Type Settings**, then in **Integration Retry Policies**, click **Edit**.
    
    ![The Integration Retry Policies section of the Record Type Setting section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_int_retry_profile_edit.png)
5. In the **Available Record Types** pane (on the left), select all the retry policies, then click the **Add** arrow to move them to the **Selected Record Types** pane (on the right).
    
    ![The Selected Record Types window, showing all the retry policies being moved from Available to Selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om__mv_retry_policy.png)
6. Click Save.

The retry policies that you added to the **Selected Record Types** pane are enabled and ready to use.

[Configure an Integration Retry Policy](https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_an_integration_retry_policy_236970.htm&release=264.0.0&type=5 "You can create a policy to control how orchestration items retry failed callouts to fulfillment systems. This step shows how to configure a policy that you've already enabled in the custom record type settings.")