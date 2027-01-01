---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3145d7e595a241eb0db7e6fd5159a3d5b75b027ddf71d0598a1d2b8e7fc64a31
title: Advertising Inventory Calendar Setup with Ad Availability View Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_inventory_management_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_inventory_management_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eab122cf74384892f4250972b616e7123a69578f36e0c1e81e35d0b8d33889e6
description: Account executives, inventory managers, and campaign planners use the advertising inventory calendar to manage inventory slots for various products, and admins can configure the calendar to meet their specific requirements.
products:
  - Media
release: "264"
---
# Advertising Inventory Calendar Setup with Ad Availability View Configuration

Account executives, inventory managers, and campaign planners use the advertising inventory calendar to manage inventory slots for various products, and admins can configure the calendar to meet their specific requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Growth or Media Cloud- Advanced</td></tr></tbody></table>

Admins can customize the advertising inventory calendar by updating the Ad Availability View Configuration object. This allows them to set the default view, tailor the calendar for different advertising products, define custom actions on slot cells, manage slot statuses and flows, and adjust the color scheme.

## Inventory Calendar Style with Digital as Default Type

Configuration Record: Advertising Inventory Calendar Template

Configuration Key: advertising-inventory-calendar-template

Configuration Value Snippet:

```json
{
  "defaultCalendarType": "digital",
  "digital": {
    "label" : "Digital",
    "productGroupTypeValue": "Digital",
    "productGroupType": "productFamily",
    "durationType": "Daily",
    "unitType": "Impressions",
    "adSpaceDimensions": [
      {
        "key": "product",
        "label": "Product",
        "objectDeveloperName": "AdSpace",
        "fieldDeveloperName": "Product.Name",
        "isVisible": true
      },
      {
        "key": "channel",
        "label": "Media Channel",
        "objectDeveloperName": "AdSpace",
        "fieldDeveloperName": "MediaChannel.Name",
        "isVisible": true
      },
      {
        "key": "adspace",
        "label": "Ad Space",
        "objectDeveloperName": "AdSpace",
        "fieldDeveloperName": "AdSpaceSpecification.Name",
        "isVisible": true
      },
      {
        "key": "creatives",
        "label": "Creative",
        "objectDeveloperName": "AdSpace",
        "fieldDeveloperName": "AdCreativeSizeType.Name",
        "isVisible": true
      }
    ],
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
  }
}
```

## Inventory Calendar for In-Store

Configuration Record: Advertising Inventory Calendar Template

Configuration Key: advertising-inventory-calendar-template

Configuration Value Snippet:

```json

  "inStore": {
    "label" : "In-Store",
    "productGroupTypeValue": "In-Store",
    "productGroupType": "productFamily",
    "durationType": "Weekly",
    "unitType": "Fixed Slots",
    "adSpaceDimensions": [
      {
        "key": "product",
        "label": "Product",
        "objectDeveloperName": "AdSpace",
        "fieldDeveloperName": "Product.Name",
        "isVisible": true
      },
      {
        "key": "adspace",
        "label": "Ad Space",
        "objectDeveloperName": "AdSpace",
        "fieldDeveloperName": "AdSpaceSpecification.Name",
        "isVisible": true
      },
      {
        "key": "store",
        "label": "Store",
        "objectDeveloperName": "AdSpace",
        "fieldDeveloperName": "Location.Location",
        "isVisible": true
      },
      {
        "key": "category",
        "label": "Category",
        "objectDeveloperName": "AdSpace",
        "fieldDeveloperName": "Location.Type",
        "isVisible": true
      }
    ],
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
  }
```

## Custom Actions on Calendar Cells

Configuration Record: Advertising Inventory Calendar Cell Quick Actions

Configuration Key: advertising-inventory-calendar-cell-actions

Configuration Value Snippet:

```json
{
  "actions": [
    {
      "label": "Pitch Slot",
      "key": "pitchSlot",
      "flowApiName": "media_inventory__PitchInventorySlot",
      "isVisible": true,
      "isBulkAction": true
    },
    {
      "label": "Reserve Slot",
      "key": "reserveSlot",
      "flowApiName": "media_inventory__ReserveInventorySlots",
      "isVisible": true,
      "isBulkAction": true
    },
    {
      "label": "View Details",
      "key": "viewSlotDetails",
      "isVisible": true
    },
    {
      "label": "Custom Action 1",
      "key": "customAction1",
      "flowApiName": "custom_flow_name_1",
      "isVisible": true
    },
    {
      "label": "Custom Action 2",
      "key": "customAction2",
      "flowApiName": "custom_flow_name_2",
      "isVisible": true
    }
  ]
}
```

## Action for Each Slot Status

Configuration Record: Inventory Calendar Demand Details

Configuration Key: advertising-inventory-calendar-demand-details

Configuration Value Snippet:

```json
{
  "default": {
    "fields": [
      {
        "entityName": "AdSpaceCapacityAllocation",
        "fieldApiName": "Quantity",
        "label": "Quantity",
        "isVisible": true
      },
      {
        "entityName": "AdSpaceCapacityAllocation",
        "fieldApiName": "OfferPrice",
        "label": "Offer Price",
        "isVisible": true
      },
      {
        "entityName": "AdSpaceCapacityAllocation",
        "fieldApiName": "StartDate",
        "label": "Start Date",
        "isVisible": true
      },
      {
        "entityName": "AdSpaceCapacityAllocation",
        "fieldApiName": "EndDate",
        "label": "End Date",
        "isVisible": true
      },
      {
        "entityName": "AdSpaceCapacityAllocation",
        "fieldApiName": "AdQuote.Name",
        "isVisible": false
      },
      {
        "entityName": "AdSpaceCapacityAllocation",
        "fieldApiName": "Opportunity.Name",
        "label": "Opportunity",
        "isVisible": true
      },
      {
        "entityName": "AdSpaceCapacityAllocation",
        "fieldApiName": "AdSpaceCapacity.AdSpace.Product.Name",
        "label": "Ad Product",
        "isVisible": true
      },
      {
        "entityName": "AdSpaceCapacityAllocation",
        "fieldApiName": "AdSpaceCapacity.AdSpace.MediaChannel.Name",
        "label": "Media Channel",
        "isVisible": true
      }
    ],
    "actions": []
  },
  "pitched": {
    "actions": [
      {
        "label": "Reserve Slot",
        "key": "reserveSlot",
        "flowApiName": "media_inventory__ReserveInventorySlots",
        "isVisible": true
      },
      {
        "label": "Add to Media Plan",
        "key": "addToMediaPlan",
        "flowApiName": "media_inventory__AddSlotsToMediaPlan",
        "isVisible": true
      }
    ]
  },
  "on hold": {
    "actions": [
      {
        "label": "Release Allocation",
        "key": "releaseAllocation",
        "flowApiName": "media_inventory__ReleaseInventorySlots",
        "isVisible": true
      },
      {
        "label": "Extend Reservation",
        "key": "extendReservation",
        "flowApiName": "media_inventory__ExtendSlotRsvDate",
        "isVisible": true
      },
      {
        "label": "Add to Media Plan",
        "key": "addToMediaPlan",
        "flowApiName": "media_inventory__AddSlotsToMediaPlan",
        "isVisible": true
      }
    ]
  }
}
```

## Color Scheme for the Calendar

Configuration Record: Availability Status

Configuration Key: Status Colors

Configuration Value Snippet:

```json
[
{
"id": "1GHYC",
"label": "Available",
"startRange": "0",
"endRange": "30",
"color": "#2E844A",
"recordType": "Default",
"active": true,
"key": "Available"
},
{
"id": "HTD62",
"label": "Partially Available",
"startRange": "31",
"endRange": "70",
"color": "#FE9339",
"recordType": "Default",
"active": true,
"key": "Partially Available"
},
{
"id": "QW293",
"label": "Booked",
"startRange": 71,
"endRange": 100,
"color": "#BA0517",
"recordType": "Default",
"active": true,
"key": "Booked"
},
{
"id": "4RTUW",
"label": "Overbooked (Disabled for selection)",
"startRange": 101,
"endRange": 150,
"color": "#34ebd2",
"recordType": "Default",
"active": true,
"key": "Overbooked"
}
]
```

## Automatic Update of Inventory Reservation Status to Booked

Configuration Record: General Configuration

Configuration Key: advertising-inventory-calendar-auto-update-reservation-status

Configuration Value: Turn On / Turn Off

## Text Visibility in Calendar Cells

Specify whether to show the total and remaining values as text inside each inventory calendar cell. Set `"hideAvailabilityRow": true` to hide the text and rely completely on visual indicators to convey status.

Configuration record: Advertising Inventory Calendar Template

Configuration key: advertising-inventory-calendar-template

Configuration value sample snippet:

```
{
  "defaultCalendarType": "digital",
  "digital": {
    "hideAvailabilityRow": true,
    "label" : "Digital",
    "productGroupTypeValue": "Digital",
    "productGroupType": "productFamily",
    "durationType": "Daily",
    "unitType": "Impressions",
    "adSpaceDimensions": [...],
    "adSpaceCapacityFields": [...]
  }
}
```