---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7b08889a4c77ca37087d6bf309cf65eb60334258281399aefe8d22560eadae6
title: SMS Engagement Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_sms_engagement_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_sms_engagement_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 365e10aeae383d0fefb2b607494347df5e7e92a22c462bc3384723b1eab60018
description: Here are some examples of common SMS engagement use cases.
products:
  - Data 360
release: "264"
---
# SMS Engagement Filters

Here are some examples of common SMS engagement use cases.

## SMS Engagement over a Period of Time

This filter looks for individuals who had at least two SMS engagements between May 1, 2020 and June 1, 2020.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- SMS Engagement | Count | At Least | 2
- Engagement Date Time | Is Between | 2020-05-01 AND 2020-06-01

![SMS Engagement ove ra Period of Time Filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/SMSEngagementoveraPeriodofTime.png)

## Delivered SMS Messages

This filter looks for individuals who had an SMS delivered to their phone.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- SMS Engagement | Count | At Least | 1
- Engagement Channel Action | Is Equal To | Delivered

![Delivered SMS Messages Filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/DeliveredSMSMessages.png)

## Keyword Text and Opt Ins

This filter finds individuals who opted in to the keyword text FreeGift in the next 30 days.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- SMS Engagement | Count | At Least | 1
- Engagement Channel Action | Is Equal To | Opt In
- AND
- Engagement Date Time | Next Number Of Days | 30
- AND
- Keyword Text | Is Equal To | FreeGift

![Keyword Text and Opt Ins Filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/KeywordTextandOptIns.png)

## Keyword Engagement in the Last 30 Days

This filter finds individuals who have engaged with the keyword EasterHunt! at least three times in the last 30 days.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- SMS Engagement | Count | At Least | 3
- Keyword Test | Is Equal To | EasterHunt!
- AND
- Engagement Date Time | Last Number of Days | 30

![Keyword Engagement in the Last 30 Days Filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/KeywordEngagementintheLast30Days.png)

## Keyword Engagement by Location

This filter finds individuals who have engaged with the keyword TreasureTruck!, have a postal code text of 734, and the city name of San Francisco or New York.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- SMS Engagement | Count | At Least | 1
- Keyword Text | Is Equal To | TreasureTruck!
    
    AND
- Contact Point Phone | Count | At Least | 1
- Postal Code Text | Begins With | 734
- AND
- City Name | Is In | San Francisco, New York

![Keyword Engagement by Location Filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/KeywordEngagementbyLocation.png)

#### See Also

- [_Salesforce Help_: Data Model Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm&release=264.0.0&type=5 "Create, view, and manage data model objects (DMOs). DMOs are fundamental to Data 360. Familiarize yourself with the definitions, concepts, and resources related to DMOs before creating or working with them.")