---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9041d1715e4dd55f58158420321aa2cbbea0b4de592e3e7b9b74a7559d236ee7
title: Kakao Ads Field Mapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/kakaoadsmi/c360-a-kakaoadsmi-fieldmapping.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-kakaoadsmi-fieldmapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f42cb314d63d68a72bded0b0c4e41de27708b6b8008f6dead6599b61d48d7bc5
products:
  - Data 360
---
# Kakao Ads Field Mapping


## Media Delivery


**note:** Unmapped fields can be manually assigned by selecting Custom in the Mapping section. [Learn more](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_pipelines_api_connectors.htm&type=5)


| API Source Field Name           | Displayed Field Name                          | Type     |
| ------------------------------- | --------------------------------------------- | -------- |
| date                            | Date                                          | DateTime |
| adAccountId                     | Advertiser Id                                 | Text     |
| adAccountName                   | Advertiser Name                               | Text     |
| id                              | Campaign Id                                   | Text     |
| name                            | Name                                          | Text     |
| campaignTypeGoal                | Campaign Type                                 | Text     |
| objective                       | Campaign Method                               | Text     |
| statusDescription               | Campaign Status                               | Text     |
| CampaignType                    | Campaign Group                                | Text     |
| dailyBudgetAmount               | Budgeted Cost Amount                          | Number   |
| CurrencyCode                    | Currency                                      | Text     |
| id                              | Media Buy Id                                  | Text     |
| name                            | Name                                          | Text     |
| adGroupStatus                   | Media Buy Status                              | Text     |
| AdGroupType                     | Media Buy Type                                | Text     |
| id                              | Targeting Id                                  | Text     |
| name                            | Description                                   | Text     |
| type                            | Targeted Segment Type                         | Text     |
| ages                            | Age                                           | Text     |
| genders                         | Gender                                        | Text     |
| locations                       | Location                                      | Text     |
| PLACEMENT                       | Ad Strategy Id, Name                          | Text     |
| DEVICE_TYPE                     | Device Type Configuration Id, Device Category | Text     |
| AGE_BAND_GENDER                 | Age, Gender                                   | Text     |
| LOCATION                        | Country                                       | Text     |
| creative_id                     | Ad Id                                         | Text     |
| name                            | Name                                          | Text     |
| type                            | Ad Creative Type                              | Text     |
| title                           | Ad Creative Title Name                        | Text     |
| description                     | Ad Creative Text                              | Text     |
| CREATIVE_FORMAT                 | Ad Format                                     | Text     |
| url                             | Ad Creative Image                             | Text     |
| thumbnail, previewImage         | _Unmapped_                                    | Text     |
| fileName                        | Ad Creative Image Name                        | Text     |
| mobileLandingUrl + pcLandingUrl | Ad Creative Click Url                         | Text     |
| imp                             | Impressions                                   | Number   |
| click                           | Clicks                                        | Number   |
| cost                            | Spend                                         | Number   |
| video_play_3s                   | Video Views 3S                                | Number   |
| reach                           | Reach                                         | Number   |
| msg_send                        | Sends                                         | Number   |
| msg_open                        | Opens                                         | Number   |
| msg_click                       | Action Clicks In Mail                         | Number   |
| video_play                      | Video Plays                                   | Number   |
| video_unmute                    | Video Unmutes                                 | Number   |
| video_play_5s                   | _Unmapped_                                    | Number   |
| video_play_10s                  | Video Views 10S                               | Number   |
| video_play_15s                  | Video Views 15S                               | Number   |
| video_play_30s                  | _Unmapped_                                    | Number   |
| video_play_60s                  | _Unmapped_                                    | Number   |
| video_play_25p                  | Video Completions 25                          | Number   |
| video_play_50p                  | Video Completions 50                          | Number   |
| video_play_75p                  | Video Completions 75                          | Number   |
| video_play_100p                 | Video Fully Played                            | Number   |


## Media Conversions


**note:** Unmapped fields can be manually assigned by selecting Custom in the Mapping section. [Learn more](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_pipelines_api_connectors.htm&type=5)


| API Source Field Name           | Displayed Field Name   | Type     |
| ------------------------------- | ---------------------- | -------- |
| date                            | Conversion Date        | DateTime |
| adAccountId                     | Advertiser Id          | Text     |
| adAccountName                   | Advertiser Name        | Text     |
| id                              | Campaign Id            | Text     |
| name                            | Name                   | Text     |
| campaignTypeGoal                | Campaign Type          | Text     |
| objective                       | Campaign Method        | Text     |
| statusDescription               | Campaign Status        | Text     |
| dailyBudgetAmount               | Budgeted Cost Amount   | Number   |
| creative_id                     | Ad Id                  | Text     |
| name                            | Name                   | Text     |
| type                            | Ad Creative Type       | Text     |
| title                           | Ad Creative Title Name | Text     |
| description                     | Ad Creative Text       | Text     |
| CREATIVE_FORMAT                 | Ad Format              | Text     |
| url                             | Ad Creative Image      | Text     |
| fileName                        | Ad Creative Image Name | Text     |
| mobileLandingUrl + pcLandingUrl | Ad Creative Click Url  | Text     |
| conversions                     | Conversions            | Number   |
| cost                            | Spend                  | Number   |
| imp                             | Impressions            | Number   |
| click                           | Clicks                 | Number   |
| reach                           | Reach                  | Number   |
