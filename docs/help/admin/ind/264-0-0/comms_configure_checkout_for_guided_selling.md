---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5f8e5ed82b6125ae3b1a7ff28b9f4131d7c1e7e59f5a2d87cbb34dede632ac8
title: Configure Checkout for Guided Selling in Multiplay Subscription Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_checkout_for_guided_selling.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_checkout_for_guided_selling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eea72846e3dc7e40ecb3f2ce8fefbfa404a6e264b772bcfe0f66cba206df7081
description: Follow these steps to configure the cpqSubmitButtonHeader FlexCard to allow users to complete order checkout during the guided selling process.
products:
  - Communications
release: "264"
---
# Configure Checkout for Guided Selling in Multiplay Subscription Management (Managed Package)

Follow these steps to configure the cpqSubmitButtonHeader FlexCard to allow users to complete order checkout during the guided selling process.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

1. From the App Launcher, find and select **OmniStudio FlexCards**.
2. Open the latest version of cpqSubmitButtonHeader.
3. Click **New Version**.
4. Delete the existing **Submit Order** button.
5. For Omnistudio Managed Package Runtime orgs, start from the next step and continue until step 10. For Standard Omnistudio Runtime orgs, perform the instructions in step 11.
6. From the Build tab, drag a Custom LWC element and drop it in the place of the submit order button and configure it as per these screenshots.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note Don’t change the **Element Name** value. In the Attributes section, the value for the attribute osName is **c:sfiGuidedSellingCheckoutMultiLanguage** as it isn’t clear in the image.
    
    ![Custom LWC Properties screenshot 1](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/custome_lwc.png)
    
    ![Custom LWC Properties screenshot 2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/properties_msm_migration_2.png)
7. Select the **Submit Order** grayed-out element.
8. Under Text Properties, change the label to {Label.B2cCmexCheckoutLabel}.
9. Activate the FlexCard.
10. Clear the cache and hard reload if changes aren’t reflected in the CPQ. If the name of the LWC isn’t available in the dropdown, upgrade to the latest CMT package.
11. For Standard Omnistudio Runtime orgs, from the Build tab, drag an **Action** and drop it in the place of the submit order button. Configure these settings:
    1. Label - {Label.B2cCmexCheckoutLabel}
    2. Icon - standard-default
    3. Hide Icon, Display As Button is true
    4. Action Type - Omniscript
    5. Action Type - Omniscript
    6. Enable Tracking - true
    7. Omniscript - sfi/GuidedSellingCheckout/Multi-Language
    8. ContextId - {recordId}
    9. Input Parameters: KEY - omniscript\_\_OrderId | VALUE - {recordId}
    10. ACCESSIBILITY: ARIA-LABEL - {Label.B2cCmexCheckoutLabel}
    11. CONDITIONS: Parent.details.records\[0\].actions is not equal to NULL AND Parent.details.records\[0\].actions is not equal to undefined AND Parent.details.records\[0\].actions.checkout is not equal to NULL AND Parent.details.records\[0\].actions.checkout is not equal to undefined AND Session.buttonEnable is equals to true.