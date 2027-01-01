---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8dc9642d89bfa62b05248f715d8a23d868b1868fd5eb22800f30db38433f1bc6
title: SendJobImpression
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_sendjobimpression.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_sendjobimpression.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6bae20b541cdf6aee0e45412bc41a9eaa74d17ef1284979a713d0103f601723f
description: The SendJobImpression file represents all impression tracking information from sends with activity logged against them for the timeframe of the extract. This list reflects only jobs that already processed. Sends scheduled for the future do not appear in this list.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# SendJobImpression

The SendJobImpression file represents all impression tracking information from sends with activity logged against them for the timeframe of the extract. This list reflects only jobs that already processed. Sends scheduled for the future do not appear in this list.

## Output Types

- CSV
- TAB

## Columns

SendJobImpression     
| Name | Description | Possible Values | Data Type | Character Length |
| --- | --- | --- | --- | --- |
| ClientID | The system account identifier associated with attribute set | \-2^63 (-9,223,372,036,854,775,808) to 2^63-1 (9,223,372,036,854,775,807) | Numeric | Maximum length - big integer |
| SendID or JobID | Identifier associated to an email send |  | Numeric | Maximum length - big integer |
| ImpressionRegionID | ID of impression region associated with the send event |  | Numeric | Maximum length - big integer |
| FixedContent | Defines whether content is fixed or now | 0 or 1 | Boolean | 1 |
| ImpressionRegionName | Name of impression region associated with the send event |  | String | 60 |
| EventDate | Date sent event occurred |  | Datetime |  |