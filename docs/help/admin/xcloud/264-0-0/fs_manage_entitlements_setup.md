---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c865f374bb0a6511d7edae23862e97ee04464e60f72bf934f801a8075660968
title: Set up the Asset Coverage View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/fs_manage_entitlements_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.fs_manage_entitlements_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a22ca5f652e581098c44e9cbe1559dc1dc7e0e674f3fc6b4277369a8a4cf9ba8
description: To provide agents with quick access to customer entitlements, set up the Asset Coverage View.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set up the Asset Coverage View

To provide agents with quick access to customer entitlements, set up the Asset Coverage View.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

To set up the Asset Coverage View, first, make sure that you have the FieldServiceEntitlementsView add-on license.

Next, set up and activate the Asset Coverage View LWC.

- From Setup, go to Lightning App Builder (LAB) to edit the Asset record page, or click Edit Page on the Asset record page to access LAB. In the Tabs component properties, select the Coverages tab or create a custom tab. See [Add Components as Custom Tabs in a Lightning Experience App](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-custom-tab-lex.html).
- In Lightning App Builder, drag the **Warranties View** and **Contracts View** actions to the page layout, click **Save**, and then click **Activate**.
- In Object Manager, open the Work Order page layout, drag the **Choose Coverage** (desktop) and **Select Coverage** (mobile) components, and then **Save**. Repeat for the Case page layout.