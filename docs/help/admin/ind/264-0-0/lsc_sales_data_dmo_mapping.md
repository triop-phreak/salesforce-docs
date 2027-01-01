---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d41b4628a95969ad144a65e933227ce8512f7021151f645e7224b4928086826a
title: Sales Data DMO Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sales_data_dmo_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sales_data_dmo_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c585063f95e1a2b4e53528ff9053dbe7945cdef29ca4d81424f3c23e52d8927
description: Map each source record to the drug prescription or drug distribution data model object (DMO). Both the Sales Data component and the Territory Sales Data component read these fields. The chart doesn't load unless the mapped fields match the component properties.
products:
  - Life Sciences
release: "264"
---
# Sales Data DMO Fields

Map each source record to the drug prescription or drug distribution data model object (DMO). Both the Sales Data component and the Territory Sales Data component read these fields. The chart doesn't load unless the mapped fields match the component properties.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## DMO Names

  
| Data | object | Default data space API name |
| --- | --- | --- |
| Drug prescription | LifeSciDrugPscpDataView | ssot\_\_LifeScienceDrugPrescriptionData\_\_dlm |
| Drug distribution | LifeSciDrugDstrDataView | ssot\_\_LifeScienceDrugDistributionData\_\_dlm |

In a custom data space, the DMO name uses that data space prefix. The field names don't use the prefix. Enter the data space API name in the component properties. The default is `default`.

## Required Mapping

Map Account, Product, and Territory. For brick alignment, also map Brick. Market is optional and drives the Market dropdown.

 
| DMO field | What it stores |
| --- | --- |
| AccountId\_\_c | Account |
| ProductId\_\_c | Product |
| TerritoryId\_\_c | Territory |
| BrickName\_\_c | Brick or geographic code |
| MarketId\_\_c | Market |
| BrandId\_\_c | Life Sciences marketable product |
| ChannelType\_\_c | Channel, such as direct or distributor |
| PeriodType\_\_c | Period type, such as month or week |
| Id\_\_c | External unique identifier |

## Measures and Periods

Store one source record for an account, product, and territory. Don't create a column for each month in your database and don't create one row per month.

- Measure01Period01Number\_\_c through Measure08Period26Number\_\_c store the value of each measure for each period. Measure 1 is required. Measures 2 through 8 are optional.
- Period01LabelText\_\_c through Period26LabelText\_\_c store the label for each period, such as Jan 2024 or Feb 2024. These labels appear on the chart. The chart doesn't show Period1 or Period2.
- You select which measures appear in the component properties. Users then choose among those measures on the chart. They don't choose a period. The chart shows the periods that have labels and values.

## Filters

Filter01Text\_\_c through Filter08Text\_\_c are text values, not numbers. All eight are optional. You choose which filters to show in the component properties. Users can change those filters on the chart. The dropdown shows the text stored in the filter field, so store the label that you want users to see.

## Alignment

Account to Territory uses the account's territory assignment. Brick to Territory uses a Territory Geo Assignment Rule with Geo Code Type set to Brick to Territory. The chart uses that rule's ID to filter the DMO.

## When the Chart Doesn't Load

If the component says that it failed to load the default product selection, check the mapping before you change the component. Confirm Measure01Period01Number\_\_c, the period labels, ProductId\_\_c, and the data space API name. The component's measures and filters must use fields that contain data.