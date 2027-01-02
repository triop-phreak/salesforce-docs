---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e971d0d618b577af8e5ba03929d9b6c6299cd5ce2a01c69fc6546a57aca6e082
title: Delete the Translated Value of a Survey Field
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/api-rest/resources/request-survey-translate-delete.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/request-survey-translate-delete.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab9cd639354252ca47ffbdfcde2eebdccd29fc257c3db7dc7579ed97c2ae54a7
products:
  - Feedback Management
---

# Delete the Translated Value of a Survey Field

After a survey field is translated into a particular language, you can delete the translated value of the survey field. This resource is available in REST API version 48.0 and later.

**note:** This URI can only be used for the flow process type `Survey`.

## Syntax

**URI:** `/services/data/vXX.X/localizedvalue/record/developerName/language`

**Formats:** JSON

**HTTP methods:** DELETE

**Request parameters**

|Parameter|Description|
|---------|-----------|
|`developerName`|The developer name of the flow field. For example, `Flow.Flow.MyFlow.1.Choice.Choice_1_Master.InputLabel`|
|`language`|Language of the translated field. Possible values are `da`, `nl_NL`, `fi`, `fr`, or `de`.|

