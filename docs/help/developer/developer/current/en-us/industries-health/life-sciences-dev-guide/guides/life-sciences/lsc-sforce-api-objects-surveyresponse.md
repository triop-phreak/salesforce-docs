---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 358268bf21f8bfdc9c4d3748420f466ce25a8f9b7003bbbf56567d43f0da5059
title: SurveyResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/lsc-sforce-api-objects-surveyresponse.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-sforce-api-objects-surveyresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6626b08225eaec2260b7fe2856722b17384520dce0dcf9e80ef6afcc37492cc9
products:
  - Life Sciences
---

# SurveyResponse

Standard and custom fields extend the standard Survey Response object to represent information about a participant’s response to a survey. This object is available in API version 65.0 and later.

## Supported Calls

`delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`

## Fields

### SurveyResponseOfflineId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The survey response offline record associated with the survey response.

  This field is a relationship field.

- **Relationship Name**: SurveyResponseOffline
- **Refers To**: SurveyResponseOffline


**See Also**

- [_Object Reference for the Salesforce Platform_: SurveyResponse](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_surveyresponse.htm)
