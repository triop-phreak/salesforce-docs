---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1486263fb08154ff3ff7e097c32cf0f873a9520e0acf5c58e60121b53adafe9a
title: Configure Quick Navigation Button Visibility on Enterprise Quotes (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_esm_configure_quick_nav_button_visibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_esm_configure_quick_nav_button_visibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86fe55702fafc31b38663a4b4673f5fe4943c1e80cf16263304ac5e0dd3a6535
description: Control the visibility of the standard navigation buttons (Quote, Account, Opportunity) displayed in the header of the Enterprise Quote page.
products:
  - Communications
release: "264"
---
# Configure Quick Navigation Button Visibility on Enterprise Quotes (Managed Package)

Control the visibility of the standard navigation buttons (Quote, Account, Opportunity) displayed in the header of the Enterprise Quote page.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Standard user permissions that grant the ability to access the Enterprise Sales App and manage quotes are required.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note This configuration is managed within the JSON settings of the active Vlocity Card used for the Enterprise Quote page layout. Typically, this is a clone of the standard **b2bSampleAppCard**. Always modify a cloned card, not the standard component provided by Salesforce.

To configure the visibility of navigation buttons:

1. Open your active, cloned Vlocity Card (for example, your clone of **b2bSampleAppCard**) in the Vlocity Card editor.
2. Within the card's configuration settings (often in the card's JSON structure), locate the `quoteNavigationButtonOptions` JSON property.
    
    If this property doesn't exist, add it.
3. Modify the `visible` value within the `quoteNavigationButtonOptions` JSON block for each button (**Quote**, **Account**, **Opportunity**) you want to configure.
    
    Ensure this JSON block is correctly placed within the overall card JSON structure.
    
    - Set the value to `true` to display the button.
    - Set the value to `false` to hide the button.
    
    Example JSON to hide the Opportunity button:
    
    ```json
    "quoteNavigationButtonOptions": {
          "Quote": { "visible": true },
          "Account": { "visible": true },
          "Opportunity": { "visible": false }
          }
    ```
4. Save your changes to your Vlocity Card configuration.
5. Deploy the card if necessary, and then click **Activate** to make this version the active one for your Enterprise Quote layout.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note If you encounter issues displaying the updated card, clear older compiled versions by deleting related `cf...` Lightning Components before activating the desired version. To do this, go to **Setup**. In the Quick Find box, enter Lightning Components, and then select **Lightning Components**.

The configuration determines which navigation buttons are visible to users viewing Enterprise Quotes.