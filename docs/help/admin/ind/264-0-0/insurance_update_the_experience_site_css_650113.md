---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5422f118a3de90255b04defb1d567bf4416e51a229a76e335b97f289895f49dc
title: Update the Experience Site CSS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_update_the_experience_site_css_650113.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_update_the_experience_site_css_650113.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2b79e64f89f0c43c6d4f5519320386d813a01a4cd8f07bc401d5a734ea58c13
description: Update the Experience site CSS to ensure that buttons and links display correctly.
products:
  - Insurance
release: "264"
---
# Update the Experience Site CSS

Update the Experience site CSS to ensure that buttons and links display correctly.

The highlighted area in this flow shows where you are in the process of setting up your Experience site:

![Illustrates the Experience site workflow with the third step highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/f/f3.png)

1. On the Experience Builder page, click the **Theme** button on the left side of the screen.
2. Select **</> Edit CSS** from the dropdown menu.
    
    ![Illustrates the Edit CSS option.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/portal_theme.png)
3. Click **Use Overrides** in the **Override CSS?** window.
    
    ![Illustrates the Override CSS confirmation window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/o/override_css.png)
4. Paste this custom CSS into the **Edit CSS** window:
    
    ```
    .via-nds .nds-communities-policy-card .nds-communities-billing .nds-button_brand .nds-action_text {
    	 color: white;
    }
    .via-nds .nds-communities-policy-card .nds-communities-policy-table .nds-text-title_caps{
    	font-size: .75rem;
        color: #706E6B;
    }
    .via-nds .nds-communities-policy-card .nds-communities-policy-table .nds-text-title_caps:hover{
        text-decoration: none;
        cursor:default
    }
    ```
5. Click **Save**.
    
    ![Illustrates the Edit CSS screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/e/edit_css_window.png)

[Hide or Show Components for Mobile](https://help.salesforce.com/s/articleView?id=ind.insurance_hide_or_show_components_for_mobile_650158.htm&release=264.0.0&type=5 "Some components are designed specifically for mobile devices. To ensure a seamless experience for your desktop and mobile users, choose to hide or show components depending on the type of device they are using.")