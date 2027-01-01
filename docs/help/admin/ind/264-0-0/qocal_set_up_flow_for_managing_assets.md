---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6180ff38840dc5c588e3ac5bbcbbfb21e2f65a4dd6826c5ae6f8ea9b96b5e2cd
title: Set Up Asset Lifecycle Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_set_up_flow_for_managing_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_flow_for_managing_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d56ee3aea6d5bfbfe14a62dcea79375daa0a74207e2ec974e6f2315318a0fe9e
description: To streamline asset management through their lifecycle and optimize revenue, select a default flow for your assets from the Revenue Settings page. Adding an amend, renew, and cancel flow saves time and money by automating the transition of products through different lifecycle stages.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Asset Lifecycle Flows

To streamline asset management through their lifecycle and optimize revenue, select a default flow for your assets from the Revenue Settings page. Adding an amend, renew, and cancel flow saves time and money by automating the transition of products through different lifecycle stages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71095e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71095e69 ">To update the Revenue Settings in <span>Revenue Cloud</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71095e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Create a custom flow by using the default flow as a guide or starting point. The default output type is Quote, but you can change it to Order.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important The flow times out after 10 seconds. Users interacting with the user interface can’t create an Amendment, Renewal, or Cancellation quote with 1,000 line items. Users create the initial quote with fewer line items and then update it to include up to 1,000 items by using APIs or the **Add Assets** button in the Quote Viewer.

1. From Setup, in the Quick Find box, search for and select **Revenue Settings**.
2. In the Quote, Order, and Configuration Settings section, find **Set Up Flow for Managing Assets**.
3. Enter the name of the Amend, Renew, and Cancel Salesforce Flow for the system to use when users select the **Amend**, **Renew**, or **Cancel** buttons in the Managed Assets Viewer.
4. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

![Revenue Settings page showing Set Up Flow for Managing Assets configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qocal_setup_flow_for_arc_new.png)