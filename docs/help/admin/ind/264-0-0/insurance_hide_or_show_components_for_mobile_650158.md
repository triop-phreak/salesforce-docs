---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2ab45ef7c5ffbb7bbe0c75da12ed42a94c726568f995954b88a8fd44dee9f1d
title: Hide or Show Components for Mobile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_hide_or_show_components_for_mobile_650158.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_hide_or_show_components_for_mobile_650158.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23df7b5d876a99e5ffa8bf275ee7ab1359f83b273629a5d352a99179f7e3f158
description: Some components are designed specifically for mobile devices. To ensure a seamless experience for your desktop and mobile users, choose to hide or show components depending on the type of device they are using.
products:
  - Insurance
release: "264"
---
# Hide or Show Components for Mobile

Some components are designed specifically for mobile devices. To ensure a seamless experience for your desktop and mobile users, choose to hide or show components depending on the type of device they are using.

The highlighted area in this flow shows where you are in the process of setting up your site:

![Illustrates the Experience site workflow with the fourth step highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/f/f4.png)

You also might not want your policyholders to have all of the same functionality that they have on a desktop on their mobile device.

The templates are configured with both desktop and mobile components. The mobile components hide automatically when viewed on a desktop device, but desktop components need to be configured to hide on mobile.

1. In the Experience Builder, click the **View Mode** ![View Mode](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/view_mode.png) menu.
2. Select **Mobile**.
3. Click **OK** on the Welcome to You Mobile Workspace window.
    
    ![Illustrates the Welcome to You Mobile Workspace window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/w-z/welcome_to_mobile.png)
4. Open the **Page Structure**.
    
    ![Illustrates the Page Structure button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/s-t/structure.png)
5. Select a component designed for desktop, then click **Hide On Mobile**.
    
    ![Illustrates the Page Structure UI for Mobile.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/h/hide.png)
    
    This hides the component.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_tip.png)
    
    Tip Look for duplicate component names in the Page Structure while viewing in mobile. This is an easy way to see which components have different versions for desktop and mobile.
6. The page updates. The ![Visible](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/visible.png) icon changes to ![Hidden](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/h/hidden.png) in the Page Structure.
    
    ![Illustrates the Page Structure details.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/page_straucture2.png)
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_tip.png)
    
    Tip You can click ![Hidden](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/h/hidden.png) to show a component if it is hidden.
7. Repeat this process for all components that have a mobile and desktop version.

[Save Your Experience Site Template](https://help.salesforce.com/s/articleView?id=ind.insurance_save_your_experience_site_template_650229.htm&release=264.0.0&type=5 "Save a template so that you can customize the Experience site for your users. This step is necessary so that you can uninstall the unmanaged package.")