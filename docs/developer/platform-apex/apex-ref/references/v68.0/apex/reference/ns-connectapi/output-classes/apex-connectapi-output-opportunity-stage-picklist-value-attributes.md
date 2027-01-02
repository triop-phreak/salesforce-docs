---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9894988d9dec32d1c46b197e9840121068c548cd4e9bd4dbe0462700b7aa6e0
title: ConnectApi.OpportunityStagePicklistValueAttributes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-opportunity-stage-picklist-value-attributes.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-opportunity-stage-picklist-value-attributes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 287391f854d16a0e2286e1baad0618893ddf0c78638441d1f118c231427dd616
products:
  - Salesforce Platform
---

# ConnectApi.OpportunityStagePicklistValueAttributes

Opportunity stage picklist value attributes.

Subclass of [ConnectApi.AbstractPicklistValueAttributes](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-picklist-value-attributes.md)

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`closed`|Boolean|Specifies whether the opportunity has a stage of closed (`true`) or not (`false`). Multiple opportunity stage values can represent a closed opportunity.|66.0|
|`forecastCategoryName`|String|Default percentage estimate of the confidence in closing an opportunity for this opportunity stage value. Value is `null` if forecasting isn’t enabled for the org.|66.0|
|`deafultProbability`|Double|Default forecast category value for this opportunity stage value. Value is `null` if forecasting isn’t enabled for the org.|66.0|
|`won`|Boolean|Specifies whether the opportunity has a stage of won (`true`) or not (`false`). Multiple opportunity stage values can represent a won opportunity.|66.0|

For more information, see the [OpportunityStage object documentation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_opportunitystage.htm).

