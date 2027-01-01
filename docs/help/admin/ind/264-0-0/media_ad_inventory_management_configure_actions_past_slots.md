---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80c142d2b674371e266c7edcd2a48db5dc197dd6a2f87d5363f1c154bc4696ea
title: Configure Available Actions on Past Inventory Slots
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_inventory_management_configure_actions_past_slots.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_inventory_management_configure_actions_past_slots.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 473544f4366f9ff51e74cb766fbc6d2d93dc49dc5b17392a2d30fe3760e3c701
description: Determine which actions remain available when users review historical inventory in read-only mode on the advertising inventory calendar. Make actions available on past dates by adding the showForPastSlots flag in custom settings.
products:
  - Media
release: "264"
---
# Configure Available Actions on Past Inventory Slots

Determine which actions remain available when users review historical inventory in read-only mode on the advertising inventory calendar. Make actions available on past dates by adding the showForPastSlots flag in custom settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Growth or Media Cloud- Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31802e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31802e63 ">To configure available actions on past inventory slots:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31802e63 ">
              <p>Media Cloud Runtime (For Platform users)</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Media Cloud Base User (For Managed Package users)</p>
            </td>

          </tr>
        </tbody>
      </table>

When users select a past **From** date on the advertising inventory calendar, ended slots open in read-only mode, and their actions are hidden by default. Salesforce considers a slot ended when its end date precedes today in Coordinated Universal Time (UTC). Slots ending today remain active.

Salesforce calculates ended status automatically. You can't make an individual past slot editable or restore its bulk-action checkbox. However, you can control which actions stay visible on ended slots by adding the `showForPastSlots` flag to custom settings. Setting this flag to `true` keeps an action available, which is useful for read-only actions such as **View Details** and **View Demand** while transactional actions like **Pitch** and **Reserve** stay hidden.

The system evaluates the flag independently across two ad availability view configuration records:

- `advertising-inventory-calendar-cell-actions` for the grid cell actions.
- `advertising-inventory-calendar-demand-details` for the Demand Details panel.

Changes take effect immediately on the next calendar load without requiring deployment.

1. Open the ad availability view configuration custom setting record to configure. Locate the active record where ConfigurationKey matches one of these values:
    
    - `advertising-inventory-calendar-cell-actions` for grid cell actions.
    - `advertising-inventory-calendar-demand-details` for Demand Details panel actions.
    
    Make sure that IsActive is selected.
2. In the **Configuration Value** field, edit the JSON configuration.
3. For each action to appear on ended slots, add `"showForPastSlots": true`. Make sure that:
    - You use a boolean value (`true`, not the string `"true"`).
    - The action also contains `"isVisible": true`. The `showForPastSlots` flag applies only to visible actions.
    - You add the flag under the appropriate booking status group (`pitched`, `booked`, or `default`) for the Demand Details panel. Make sure that the status keys are lowercase and retain spaces (for example, `"on hold"`).
4. Save your changes.
5. Reload the advertising inventory calendar to view the updated actions.
6. To configure actions in both locations, repeat these steps for the second configuration record.

When users view past dates on the calendar, opted-in actions appear on past slots, while other actions and bulk-action checkboxes remain hidden.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Example

Example: Grid Cell Action Configuration

In this configuration, **View Details** remains visible on ended slots, while the system hides **Pitch** and **Reserve**:

```
{
          "actions": [
          { "label": "Pitch",        "key": "pitchSlot",       "flowApiName": "pitchFlow",   "isVisible": true },
          { "label": "Reserve",      "key": "reserveSlot",     "flowApiName": "reserveFlow", "isVisible": true },
          { "label": "View Details", "key": "viewSlotDetails", "flowApiName": "",            "isVisible": true, "showForPastSlots": true }
          ]
          }
```

Example: Demand Details Panel Configuration

In this configuration, **View Demand** remains available on ended rows across the default and pitched booking statuses:

```
{
          "default": {
          "actions": [
          { "label": "View Demand", "key": "viewDemand", "flowApiName": "", "isVisible": true, "showForPastSlots": true }
          ]
          },
          "pitched": {
          "actions": [
          { "label": "Reserve Slot", "key": "reserveSlot", "flowApiName": "media_inventory__ReserveInventory", "isVisible": true },
          { "label": "View Demand",  "key": "viewDemand",  "flowApiName": "",                                  "isVisible": true, "showForPastSlots": true }
          ]
          }
          }
```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note The system always hides the bulk-action checkboxes on the ended slots, regardless of the `showForPastSlots` flag.