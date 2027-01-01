---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82d0fd573d82c63648779fdf46f37dd479b30bf07961cbbc18d3afb424b64192
title: Turn On Header Adjustments for Quotes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_turn_on_header_adjustments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_turn_on_header_adjustments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b4cb59124f0463fa4fc3a107b96f506d9641a1d311f1f68acfc8305d8b9ab7a
description: Field reps can apply discounts or total overrides across an entire quote and automatically distribute the amounts across line items.
products:
  - Life Sciences
release: "264"
---
# Turn On Header Adjustments for Quotes

Field reps can apply discounts or total overrides across an entire quote and automatically distribute the amounts across line items.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important Before you turn on header adjustments, make sure you've added Discount Distribution Service (DDS) as the final element in the associated pricing procedure. The header discount type, value, and distribution logic for the DDS must resolve to a real value through a mapped Quote field, a List Group and Assignment, or a constant. An unresolved input doesn't cause an error; the discount just isn't distributed.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d183581e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d183581e69 ">To turn on header adjustments for quotes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d183581e69 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, find and select **Revenue Settings**.
2. Turn on **Header Adjustments**.
3. Save your changes.