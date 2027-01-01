---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c897ee99857df174e1c4168ca827363e21977c7c0fa49fc7f52072cc4bfc02db
title: Enable Enhanced Event Handling via Custom Label Override (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_esm_enable_enhanced_event_handling.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_esm_enable_enhanced_event_handling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a90cd323e039b9f7fed54d274a413eb435c7bd115e4d91f5961686ab47883941
description: Enable enhanced event handling for the Enterprise Sales App by using a Custom Label override to support multi-tab operations.
products:
  - Communications
release: "264"
---
# Enable Enhanced Event Handling via Custom Label Override (Managed Package)

Enable enhanced event handling for the Enterprise Sales App by using a Custom Label override to support multi-tab operations.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Standard user permissions that grant the ability to manage custom labels and customize application settings are required. No new or feature-specific user permissions are needed to override a custom label value.

1. From Setup, in the Quick Find box, enter Custom Labels, and select **Custom Labels**.
2. Click the **CMEXUseConsoleAppEnhancedHandling** custom label.
3. In the Local Translations / Overrides section, click **New Local Translations / Overrides**.
    
    If an override already exists for your language, in the Action column, click **Edit**.
4. Select the language**,** if necessary.
5. In Translation Text, enter 1.
    
    The default packaged value is 0.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note The default value of the label can't be edited directly because the label is part of a managed package. Creation of an override is the standard method to change the effective value in your specific org.
6. Save your changes.