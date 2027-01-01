---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d0b7aa77cdb4c2bd53946f6ed8984641b83cbdccbf9a000349ac7a9fffd6acc
title: Inventory Slot Data Points and Customizations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_inventory_management_learn_data_points.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_inventory_management_learn_data_points.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec63448ad42908d5361cc855f892973146b04e247143ad6be6a0623e79d77ca5
description: The system uses specific data points to optimize pitches and reservations. The data points helps to meticulously assess campaign needs during proposal negotiations, and ensures that inventory can be tailored to meet a client's specific needs. You can also customize inventory slots by mapping them to ad space capacity fields, and add labels per your requirements. This customization allows you to tailor the inventory system to track and manage different types of ad space allocation, such as booked, reserved, and pitched slots.
products:
  - Media
release: "264"
---
# Inventory Slot Data Points and Customizations

The system uses specific data points to optimize pitches and reservations. The data points helps to meticulously assess campaign needs during proposal negotiations, and ensures that inventory can be tailored to meet a client's specific needs. You can also customize inventory slots by mapping them to ad space capacity fields, and add labels per your requirements. This customization allows you to tailor the inventory system to track and manage different types of ad space allocation, such as booked, reserved, and pitched slots.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Growth or Media Cloud- Advanced</td></tr></tbody></table>

When pitching one or many inventory slots, users can use details such as the pitched period and offer price. These details help to optimize the pitch record and ensure that campaign needs are meticulously assessed during proposal negotiations. This feature makes the proposal process more efficient and client-focused. For reservations, users can define the reserved quantity and offered pricing to meet a client's specific needs. The system temporarily removes these reserved slots from available inventory to avoid double-booking. Reservations can be extended, converted to bookings, or released based on the progress of the sales process. Users also receive notifications when a reservation is nearing expiration to ensure timely action.

The level of customization provides greater control and ensures that inventory data is accurate and up-to-date across all media types, including digital, print, and in-store. You can have up to four status labels in a slot.

Here's a sample snippet of the customization of the slot, where the booked, reserved, and pitched labels are mapped to the ad space capacity fields:

```json
 "adSpaceCapacityFields": [
      {
        "label": "Booked",
        "objectDeveloperName": "AdSpaceCapacity",
        "fieldDeveloperName": "BookedCount",
        "isVisible": true
      },
      {
        "label": "Reserved",
        "objectDeveloperName": "AdSpaceCapacity",
        "fieldDeveloperName": "ReservedCount",
        "isVisible": true
      },
      {
        "label": "Pitched",
        "objectDeveloperName": "AdSpaceCapacity",
        "fieldDeveloperName": "PitchedCount",
        "isVisible": true
      }
    ]
```