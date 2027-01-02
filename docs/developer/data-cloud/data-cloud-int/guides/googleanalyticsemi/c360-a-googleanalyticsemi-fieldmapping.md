---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 95af8de22cdd0321ab99fcb6586a4a297ac97575dfc12f0723c4a631cb4ba259
title: Google Analytics Field Mapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/googleanalyticsemi/c360-a-googleanalyticsemi-fieldmapping.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-googleanalyticsemi-fieldmapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 303ba2d73f009ee5608715a7104bcf93fd09a5286ac758109956ccadeffd0307
products:
  - Data 360
---
# Google Analytics Field Mapping

## Page Data

**note:** Unmapped fields can be manually assigned by selecting Custom in the Mapping section. [Learn more](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_pipelines_api_connectors.htm&type=5)

| API Source Field Name         | Displayed Field Name      | Type     |
| ----------------------------- | ------------------------- | -------- |
| date                          | Date Time                 | DateTime |
| sessionCampaignName           | Campaign Name             | Text     |
| hostName                      | Website Page Host Name    | Text     |
| landingPagePlusQueryString    | Website Page Path         | Text     |
| Host Name + Path              | Webpage Id                | Text     |
| streamId                      | Web Analytics Site Key    | Text     |
| streamName                    | Web Analytics Site        | Text     |
| sessionCampaignName           | Campaign Id               | Text     |
| sessionMedium                 | Web Analytics Site Medium | Text     |
| sessionSource                 | Web Analytics Site Source | Text     |
| sessionSource + sessionMedium | Website Source Id         | Text     |
| screenPageViews               | Page Views                | Number   |
| page_exists                   | Website Page Exits        | Number   |

---

## Events Data

**note:** Unmapped fields can be manually assigned by selecting Custom in the Mapping section. [Learn more](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_pipelines_api_connectors.htm&type=5)

| API Source Field Name            | Displayed Field Name     | Type     |
| -------------------------------- | ------------------------ | -------- |
| event_date                       | Date Time                | DateTime |
| first_user/session campaign_name | Campaign Name            | Text     |
| eventName                        | Web Analytics Event Name | Text     |
| eventName                        | _Not Mapped_             | Text     |
| streamId                         | WebSite Id               | Text     |
| streamName                       | WebSite Name             | Text     |
| first_user/session campaign_name | Campaign Id              | Text     |
| sessionMedium                    | Website Source Medium    | Text     |
| sessionSource                    | WebSite Source Name      | Text     |
| sessionSource + sessionMedium    | Website Source Id        | Text     |
| eventValue                       | Website Event Value      | Number   |
| eventCount                       | Website Total Events     | Number   |

---

## View Data

**note:** Unmapped fields can be manually assigned by selecting Custom in the Mapping section. [Learn more](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_pipelines_api_connectors.htm&type=5)

| API Source Field Name         | Displayed Field Name        | Type     |
| ----------------------------- | --------------------------- | -------- |
| date                          | Date Time                   | DateTime |
| sessionCampaignName           | Campaign Name               | Text     |
| streamId                      | Web Analytics Site Key      | Text     |
| streamName                    | Web Analytics Site          | Text     |
| sessionCampaignName           | Campaign Id                 | Text     |
| sessionMedium                 | Web Analytics Site Medium   | Text     |
| sessionSource                 | Web Analytics Site Source   | Text     |
| sessionSource + sessionMedium | Website Source Id           | Text     |
| bounceRate                    | Website Visitor Bounces     | Number   |
| userEngagementDuration        | Website Time On Site Total  | Number   |
| purchaseRevenue               | Website Transaction Revenue | Number   |
| transactions                  | Website Transactions        | Number   |
| totalUsers                    | Website Visitors            | Number   |
| sessions                      | Website Visits              | Number   |
