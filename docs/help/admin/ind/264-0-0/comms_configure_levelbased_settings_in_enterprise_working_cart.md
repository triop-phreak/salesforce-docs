---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6e1ede7a635ec493df4b704bed22d9c4cd1d78b3b39a4473b96bacc637715ce
title: Configure Level-Based Settings in Enterprise Working Cart (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_levelbased_settings_in_enterprise_working_cart.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_levelbased_settings_in_enterprise_working_cart.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85029ea0c8b17394e75f4ba115396561e32ba60e08c191bad2d6a41a1adaeace
description: Enable grouping levels to show items more efficiently in the configuration cart. Rather than fetching and displaying all bundle items at once, only the root item and the first level of child items are displayed. You can click an item group to expand and display its child line items.
products:
  - Communications
release: "264"
---
# Configure Level-Based Settings in Enterprise Working Cart (Managed Package)

Enable grouping levels to show items more efficiently in the configuration cart. Rather than fetching and displaying all bundle items at once, only the root item and the first level of child items are displayed. You can click an item group to expand and display its child line items.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note If you use both Industries CPQ and ESM, enable this configuration only in ESM and disable it in CPQ.

1. If you’re using Classic Journey, follow these steps:
    1. From the App Launcher, find and select **Vlocity Cards**.
    2. On the OmniStudio Layouts & Cards page, open b2bSampleAppCard.
    3. In the Layout pane, make sure that the levelBasedApproach variable value is set to true.
2. If you’re using Guided Journey, follow these steps:
    1. From the App Launcher, find and select **Integration Procedures**.
    2. Make sure that the ESMGuidedGetConfigData Integration Procedure is active.