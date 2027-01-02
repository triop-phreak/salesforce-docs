---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6375417af7402dc935a9ee5c28422061663059e8b9e3643c242c6ddc7e026c1
title: OpportunityHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-opportunityhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-opportunityhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f359921826424e510b148e27e3433a4ba453e26ecef2c5d9912a42e606d67bc7
products:
  - Salesforce Platform
---

# OpportunityHistory

Represents the stage history of an opportunity.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OpportunityHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_opportunityhistory.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Amount`|Amount|currency| | |18|2|
|`CloseDate`|Close Date|date| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`ExpectedRevenue`|Expected Revenue|currency| | |18|2|
|`ForecastCategory`|To Forecast Category|picklist| |40| | |
|`Id`|Opportunity History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`OpportunityId`|Opportunity ID|reference| |18| | |
|`PrevAmount`|Previous Amount|currency| | |18|2|
|`PrevCloseDate`|Previous Close Date|date| | | | |
|`Probability`|Probability|percent| | |3|0|
|`StageName`|Stage Name|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

