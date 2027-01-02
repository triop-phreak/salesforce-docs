---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3b1902c4805ab9d15f2c81a45d102beea9214447cfb94e2e79867cd75023a5b
title: AccountForecastPeriodMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-accountforecastperiodmetric.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-accountforecastperiodmetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cadf1c5c82954a2972e79b4976d384e1e44b78f73a14aa4a96eda152b81f897c
products:
  - Manufacturing
---

# AccountForecastPeriodMetric

Represents records of account metrics which vary by period but are not specific for a product. This object is available in API version 47.0 and later.

## Supported Calls

`describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), update()`

## Fields

### AccountForecastId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: ID of the account forecast record which the period metrics are part of.

### AccountGrowthPercentage

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Expected or projected rate of growth for the account, for that particular forecast period.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which this record was referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which this record was viewed.

### MarketGrowthPercentage

-   **Type**: percent
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Expected or projected rate of growth for the market, for that particular forecast period.

### Name

-   **Type**: string
-   **Properties**: Filter, Group, idLookup, Sort
-   **Description**: Name of the record.

### PeriodId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: ID of the period as derived from the Period entity based on the fiscal year.

