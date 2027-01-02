---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93a086f0606471eb3355231215b7c843dbc933a332e674f63fe70e3305257930
title: Survey Description Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/requests/surveys-requests-survey-description-input-unauth-apis.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys-requests-survey-description-input-unauth-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9a61d8dab4d1f9dee27e940c53f64ec2ebb3ef9b9c052c13256c7c2fb93b3f4
products:
  - Feedback Management
---

# Survey Description Input

Input representation of the details of the survey recipient and their engagement context, the language, related records, and invitation settings of the survey.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`invitation​Settings`|[Survey Invitation Settings Input](https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/surveys-requests-survey-invitation-settings-input-unauth-apis.md)|Invitation settings of the survey.|Required|v1|
|`languageCode`|String|Code of the language to get the survey page or question details. Ensure the survey is shared to the participant in this specified language.|Optional|v1|
|`survey​Developer​Name`|String|Name of the survey.|Required|v1|
|`recipient​Engagement​Context`|Map\<String, String>|Engagement context settings for a recipient of the survey.|Optional|v1|
|`related​RecordIds`|String[]|IDs of the records that are related to the survey.|Optional|v1|
|`static​MergeFields`|Map\<String, String>|Map of static merge field values.|Optional|v1|

