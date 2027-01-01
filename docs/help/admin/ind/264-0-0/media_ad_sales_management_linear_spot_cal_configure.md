---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4cfaf6ae5f1d84931069d6766efd41ccdf402723c3a758dd2ce2de93befab08d
title: Configure Spot Calendar for Linear Media Planning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_linear_spot_cal_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_linear_spot_cal_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f03f7fc0577ea465da24ad652f420b879142c82c8fd2ea7a5280a69b71f3ea70
description: Configure the spot calendar by updating the Ad Availability View Configuration object. This configuration defines the layout and behavior of the spot calendar.
products:
  - Media
release: "264"
---
# Configure Spot Calendar for Linear Media Planning

Configure the spot calendar by updating the Ad Availability View Configuration object. This configuration defines the layout and behavior of the spot calendar.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Advanced</td></tr></tbody></table>

Create the configuration record for the spot calendar with these details:

 
| Setting | Value |
| --- | --- |
| Name | Spot Calendar Grid Configuration |
| Configuration Type | Screen |
| Configuration Key | spot-calendar-grid-template |
| Is Active | true |

Configure the grid columns for the spot calendar as shown in this sample snippet for Local TV and Radio:

```json
{
  "gridColumns": {
    "Local TV": [
      {
        "label": "Product",
        "fieldDeveloperName": "QuoteLineItem.Product2.Name",
        "fieldDeveloperType": "String",
        "gridColumnType": "String",
        "pinned": "left",
        "isVisible": true
      },
      {
        "label": "Station",
        "fieldDeveloperName": "AdSpaceSpecificationMediaChannel",
        "fieldDeveloperType": "Text",
        "gridColumnType": "String",
        "pinned": "left",
        "isVisible": true
      },
      {
        "label": "DayPart",
        "fieldDeveloperName": "CustomerDayPart",
        "fieldDeveloperType": "Picklist",
        "gridColumnType": "String",
        "pinned": "left",
        "isVisible": true
      },
      {
        "label": "Spots",
        "fieldDeveloperName": "TotAdQuotLineUnitSpltQty",
        "fieldDeveloperType": "Double",
        "gridColumnType": "Double",
        "pinned": "left",
        "isVisible": true
      },
      {
        "insertSpotCalendar": true,
        "editable": true
      },
      {
        "label": "Total",
        "fieldDeveloperName": "TotAdQuotLineUnitSpltPrc",
        "fieldDeveloperType": "Currency",
        "gridColumnType": "String",
        "pinned": "right",
        "isVisible": true
      }
    ],
    "Radio": [
      {
        "label": "Product",
        "fieldDeveloperName": "QuoteLineItem.Product2.Name",
        "fieldDeveloperType": "String",
        "gridColumnType": "String",
        "pinned": "left",
        "isVisible": true
      },
      {
        "label": "Station",
        "fieldDeveloperName": "AdSpaceSpecificationMediaChannel",
        "fieldDeveloperType": "Text",
        "gridColumnType": "String",
        "pinned": "left",
        "isVisible": true
      },
      {
        "label": "DayPart",
        "fieldDeveloperName": "CustomerDayPart",
        "fieldDeveloperType": "Picklist",
        "gridColumnType": "String",
        "pinned": "left",
        "isVisible": true
      },
      {
        "label": "Spots",
        "fieldDeveloperName": "TotAdQuotLineUnitSpltQty",
        "fieldDeveloperType": "Double",
        "gridColumnType": "Double",
        "pinned": "left",
        "isVisible": true
      },
      {
        "insertSpotCalendar": true,
        "editable": true
      },
      {
        "label": "Total",
        "fieldDeveloperName": "TotAdQuotLineUnitSpltPrc",
        "fieldDeveloperType": "Currency",
        "gridColumnType": "String",
        "pinned": "right",
        "isVisible": true
      }
    ]
  }
}
```