---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5648173673005e9cb563581842ca214d0fd3752f7b17d6cda8fd8d1f073f25db
title: Flows for Advertising Inventory Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_inventory_management_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_inventory_management_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a038adfc9985c32be70f109aecfc5e5175ad08234abe8bfcff6c1ae46bd20eea
description: Advertising Inventory Management includes preconfigured flows for pitching, reserving, releasing inventory slots, and adding slots to existing media plans. These flows automate the creation and updating of inventory records. Admins must activate these flows and can customize or extend them to meet the company's specific business needs.
products:
  - Media
release: "264"
---
# Flows for Advertising Inventory Management

Advertising Inventory Management includes preconfigured flows for pitching, reserving, releasing inventory slots, and adding slots to existing media plans. These flows automate the creation and updating of inventory records. Admins must activate these flows and can customize or extend them to meet the company's specific business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Growth or Media Cloud- Advanced</td></tr></tbody></table>

| Flow Template | Purpose |
| --- | --- |
| Advertising Inventory: Pitch Inventory Slot | The screen flow is automatically run when an inventory slot is pitched for a specific product. It collects the pitched details for an advertising inventory slot and updates the relevant ad space capacity and ad space capacity allocation records. |
| Advertising Inventory: Reserve Inventory Slots | The screen flow is automatically run when an inventory slot is reserved for a specific product. It collects the reservation details for one or more advertising inventory slots and updates the relevant ad space capacity and ad space capacity allocation records. |
| Advertising Inventory: Check Eligibility for Ad Space Capacity Allocation | The auto-launched flow is automatically run when an inventory slot is reserved. It checks a set of rules to validate whether a slot can be either allocated for reservation or pitching, or added as a placement in a media plan. |
| Advertising Inventory: Release Inventory Slots | The screen flow is automatically run when an inventory slot is released for a specific product. It releases inventory slots and adjusts capacity count in the related ad space capacity records. |
| Advertising Inventory: Add Slots to Media Plan | The screen flow is automatically run when a slot is added to a media plan. It collects the media plan details for inventory slots, adds the slots to the media plan, and updates the relevant ad space capacity and ad space capacity allocation records. |
| Media  Inventory: Extend Slot Reservation Date | The screen flow is automatically run when the reservation end date for a slot is extended on the advertising inventory calendar. |