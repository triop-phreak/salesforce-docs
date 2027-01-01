---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2405c16ea1b24d23e1a9cd39c79fdb2ccc2ef5074ac1043fcaa3909d13ca3b0
title: Add Multiple Slots to a Media Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_inventory_management_calendar_add_slots_in_bulk.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_inventory_management_calendar_add_slots_in_bulk.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b97ce3b3e854866f5e17927f57e4be216e17b077d42a9dd13015e6733437e5b
description: Media planners can save time by selecting multiple slots in the Advertising Inventory Calendar and adding their line items in one operation.
products:
  - Media
release: "264"
---
# Add Multiple Slots to a Media Plan

Media planners can save time by selecting multiple slots in the Advertising Inventory Calendar and adding their line items in one operation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Growth or Media Cloud- Advanced</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_important.png)

Important Make sure that the Add Inventory Slots to Media Plan setting is turned on in your org.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110702e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110702e62 ">To add multiple slots to a media plan:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110702e62 ">
              <p style="margin-bottom:0;">Media Cloud PSL</p>
            </td>

          </tr>
        </tbody>
      </table>

1. On the inventory calendar, select the slots that you want to add to the media plan, and click **Add To Media Plan**.
2. In the Add To Media Plan window, select the media plan and click **Next**.
3. Add the relevant unit of measure, such as impressions, clicks, or fixed slots, and specify the offer price for each slot.
4. Click **Done**.

To control how selected inventory slots appear as media plan line items, use the unified, split, and custom views. The unified view combines slots into a single line item, and the split view creates separate line items for more granular management. The system doesn't unify the slots across calendar rows. In the custom view, you can use both representations and select the appropriate view for each slot. In the daily calendar view, only the unified view is available.