---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a2c54f2462e13c0e052286b045b6ae32a7e438e7bbe2cde353457232eb4d2e5
title: Set up Asset Interactive Hierarchy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_asset_interactive_hierarchy_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_asset_interactive_hierarchy_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01fb35d99a1d98a6545f5ee06ff01db7ebc49ee9f094803d19e3564394eea9b1
description: Set up Asset Interactive Hierarchy to provide asset hierarchy capabilities and view an extended hierarchy of assets on the console and on the mobile.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set up Asset Interactive Hierarchy

Set up Asset Interactive Hierarchy to provide asset hierarchy capabilities and view an extended hierarchy of assets on the console and on the mobile.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

## Hierarchy Tab Setup 

Set up the Hierarchy tab on the asset record page or drag the component to any section.

1. To configure Asset Interactive Hierarchy on Desktop, from Setup, go to Lightning App Builder (LAB) to edit the Asset record page, or click **Edit Page** on the Asset record page to access LAB.
2. In the Tabs component properties, select the **Asset Hierarchy** component and drag it onto an existing tab or create a custom tab. See [Add Components as Custom Tabs in a Lightning Experience App.](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-custom-tab-lex.html)
3. To configure Asset Interactive Hierarchy on mobile, configure the **Mobile and Lightning** action on the asset layout page.
    1. From Setup, go to Object Manager.
    2. Enter **Asset** in the Quick Find box and select **Asset**.
    3. Go to **Page Layouts** and select the name of the asset page layout.
    4. On the Asset Layout page, select **Mobile and Lightning Actions**.
    5. Drag the **Asset Hierarchy** action to the **Salesforce Mobile and Lightning Experience Actions** section.