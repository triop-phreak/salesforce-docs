---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f63c291f09711b8ee0df9519b9d66f36a268fcc714a12803306c5be82c540d28
title: Stationary Asset Water Footprint Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/calculations/netzero-stationary-asset-water-footprint-item.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-stationary-asset-water-footprint-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75fbc7914fa232a3eac30537efc76f28331b022fa258999498b9c77d9683b6cb
products:
  - Net Zero
---

# Stationary Asset Water Footprint Item

The Stationary Asset Water Footprint Item object represents information about the total volume of water from each water activity, such as withdrawal, consumption, or discharge related to the stationary assets. Each water activity is a child record of the stationary asset water footprint object.

Here are the calculated fields:

-   **Water Activity Percentage (WaterActivityPct)**

    **Input Fields**

    -   Activity Type (ActivityType)
    -   Quantity (Ml) (QuantityInMl)
    -   Total Withdrawal (Ml) (TotalWithdrawalInMl)
    -   Total Discharge (Ml) (TotalDischargeInMl)
    -   Total Consumption (Ml) (TotalConsumptionInMl)
    **Calculations**

    If Activity Type = "Consumption" then Water Activity Percentage = (Quantity (Ml)/Total Consumption (Ml)) × 100

    If Activity Type = "Discharge" then Water Activity Percentage = (Quantity (Ml)/Total Discharge (Ml)) × 100

    If Activity Type = "Withdrawal" then Water Activity Percentage = (Quantity (Ml)/Total Withdrawal (Ml)) × 100


