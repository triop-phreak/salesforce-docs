---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6403c39c43e98468c17ef9125fd8a0fae737bf1965748cc6538bc3f693cc214b
title: Pinterest Ads Field Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/pinterestadsemi/c360-a-pintrestadsmi-connector-field-mapping.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-pintrestadsmi-connector-field-mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5ec5cbdbc87b9adc0ef889bddef34194cee7d986ef7237cf5b7338729c4cd36
products:
  - Data 360
---
# Pinterest Ads Field Mappings

## Media Delivery

> **Note:** Unmapped fields aren’t currently supported. Check the Release Notes for updates.

| API Source Field Name                       | Displayed Field          | Type     |
| ------------------------------------------- | ------------------------ | -------- |
| AD_GROUP_ID                                 | Media Buy Id             | Text     |
| AD_GROUP_NAME                               | Media Buy Name           | Text     |
| AdGroupEntityStatus                         | Media Buy Status         | Text     |
| APPTYPE                                     | Targeted Segment Device  | Text     |
| Name                                        | Campaign Advertiser      | Text     |
| AdAccountId                                 | Campaign Advertiser ID   | Text     |
| CAMPAIGN_ID                                 | Campaign Id              | Text     |
| CAMPAIGN_NAME                               | Campaign Name            | Text     |
| CAMPAIGN_STATUS                             | Campaign Status          | Text     |
| Currency                                    | Currency                 | Currency |
| Date                                        | Date Time                | DateTime |
| GENDER                                      | Targeted Segmen Gender   | Text     |
| INTEREST                                    | _Not Mapped_             | Text     |
| LOCATION                                    | Targeted Segmen Location | Text     |
| MEDIA_BUY_TARGETING_TYPE                    | Targeted Segmen Type     | Text     |
| PIN_PROMOTION_ID                            | Ad Id                    | Text     |
| PIN_PROMOTION_NAME                          | Ad Name                  | Text     |
| PIN_PROMOTION_STATUS                        | Ad Creative Status       | Text     |
| CreativeType                                | Ad Format                | Text     |
| budget_in_micro_currency_Daily              | Media Buy Daily Budget   | Number   |
| budget_in_micro_currency_lifetime           | Media Buy Budget         | Number   |
| objective_type                              | Campaign Method          | Text     |
| daily_spend_cap                             | _Not Mapped_             | Text     |
| destination_url                             | Ad Creative Click Url    | Text     |
| end_time                                    | Media Buy End Date       | Date     |
| media.media_type.image.List.400x300         | Ad Creative Image        | Text     |
| lifetime_spend_cap                          | Campaign Budget          | Number   |
| optimization_goal_metadata.conversion_event | Media buy Type           | Te\_     |

## Media Conversion

> **Note:** Unmapped fields aren’t currently supported. Check the Release Notes for updates.

| API Source Field Name                       | Displayed Field             | Type     |
| ------------------------------------------- | --------------------------- | -------- |
| AD_GROUP_ID                                 | Media Buy Id                | Text     |
| AD_GROUP_NAME                               | Media Buy Name              | Text     |
| AdGroupEntityStatus                         | Media Buy Status            | Text     |
| APPTYPE                                     | Targeted Segment Device     | Text     |
| Name                                        | Advertiser Name             | Text     |
| AdAccountId                                 | Advertiser ID               | Text     |
| CAMPAIGN_ID                                 | Campaign Id                 | Text     |
| CAMPAIGN_NAME                               | Campaign Name               | Text     |
| CAMPAIGN_STATUS                             | Campaign Status             | Text     |
| Currency                                    | Currency                    | Currency |
| Date                                        | Date Time                   | DateTime |
| GENDER                                      | Targeted Segmen Gender      | Text     |
| INTEREST                                    | Not Mapped                  | Text     |
| LOCATION                                    | Targeted Segmen Location    | Text     |
| MEDIA_BUY_TARGETING_TYPE                    | Targeted Segmen Type        | Text     |
| PIN_PROMOTION_ID                            | Ad Id                       | Text     |
| PIN_PROMOTION_NAME                          | Ad Name                     | Text     |
| PIN_PROMOTION_STATUS                        | Ad Creative Status          | Text     |
| CreativeType                                | Ad Format                   | Text     |
| budget_in_micro_currency_Daily              | Media Buy Daily Budget      | Number   |
| budget_in_micro_currency_lifetime           | Media Buy Budget            | Number   |
| objective_type                              | Campaign Method             | Text     |
| daily_spend_cap                             | _Not Mapped_                | Text     |
| destination_url                             | Ad Creative Click Url       | Text     |
| end_time                                    | Media Buy End Date          | Date     |
| media.media_type.image.List.400x300         | Ad Creative Image           | Text     |
| lifetime_spend_cap                          | Campaign Budget             | Number   |
| optimization_goal_metadata.conversion_event | Media buy Type              | Text     |
| pin_id                                      | Primary Ad Creative Id      | Text     |
| start_time                                  | Media Buy Start Date        | Date     |
| StartTime                                   | Campaign Start Date         | DateTime |
| EndTime                                     | Campaign End Date           | DateTime |
| TagName                                     | Conversion Tag Name         | Text     |
| Category                                    | Conversion Tag Category     | Text     |
| ConversionPostClickConversions              | Post Click Conversions      | Number   |
| ConversionPostClickRevenue                  | Post Click Revenue          | Number   |
| ConversionPostImpressionConversions         | Post Impression Conversions | Number   |
| ConversionPostImpressionRevenue             | Post Impression Revenue     | Number   |
| ConversionRevenue                           | Revenue                     | Number   |
| ConversionTotalConversions                  | Conversions                 | Number   |
| ConversionTotalEngagementConversions        | _Not Mapped _               | Number   |
| Engagement order value (Checkout)           | _Not Mapped _               |
