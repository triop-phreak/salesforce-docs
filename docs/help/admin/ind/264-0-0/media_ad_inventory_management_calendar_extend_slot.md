---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 464c7ca21ad92245093f79721348de565bfa0182087cca5c7768863b5add830d
title: Extend a Slot Reservation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_inventory_management_calendar_extend_slot.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_inventory_management_calendar_extend_slot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b488ae9067017a64029c9c4a91f2039c8656b5d026503f02796ff116c79d1de8
description: Extend the slot allocation on the advertising inventory calendar by updating the end date and ensuring the new reservation period aligns with the campaign's needs. This provides additional time for the campaign to reach its target audience and maximize its impact.
products:
  - Media
release: "264"
---
# Extend a Slot Reservation

Extend the slot allocation on the advertising inventory calendar by updating the end date and ensuring the new reservation period aligns with the campaign's needs. This provides additional time for the campaign to reach its target audience and maximize its impact.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Growth or Media Cloud- Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34503e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34503e62 ">To extend a slot reservation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34503e62 ">
              <p style="margin-bottom:0;">Media Cloud PSL</p>
            </td>

          </tr>
        </tbody>
      </table>

1. On the inventory calendar, click the dropdown in the slot, and select **View Details**.
2. In the Slot Details section, click the dropdown next to an account with a booking status of On Hold, and select **Extend Reservation**.
3. Select the date until which to extend the slot reservation.
    
    If automatic release is configured, the slot is automatically released after the reservation end date. Otherwise, the slot is moved to On Hold status.