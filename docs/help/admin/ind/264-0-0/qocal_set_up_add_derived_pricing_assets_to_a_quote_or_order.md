---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1cabc7d4563ad3ad92ae599503a865b975a1bdab9e152f0dc7adf75b4d71671c
title: Set Up Derived Pricing Assets to a Quote or Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_set_up_add_derived_pricing_assets_to_a_quote_or_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_add_derived_pricing_assets_to_a_quote_or_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e75f5c140b65467572119b8ab3692d21f06c292afdaf69a64235970c6e17e4e6
description: Streamline the quoting process by automatically adding derived product assets when your users add contributing products to a transaction.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Derived Pricing Assets to a Quote or Order

Streamline the quoting process by automatically adding derived product assets when your users add contributing products to a transaction.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d129844e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d129844e69 ">To update revenue settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d129844e69 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage <span>Revenue Cloud</span></p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, find and select **Revenue Settings**.
2. In the Quote, Order, and Configuration Settings section, turn on Add Derived Pricing Assets to a Quote or Order.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Future-dated amendments or renewals include contributing products but only add derived-pricing products explicitly included in the current request.