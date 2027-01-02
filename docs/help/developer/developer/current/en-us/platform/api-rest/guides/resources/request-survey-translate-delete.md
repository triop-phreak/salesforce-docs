---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e0212633e0b4d981425748df61d36a89b3af70c7d31035cde4b1daca7589012c
title: Delete the Translated Value of a Survey Field
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/request-survey-translate-delete.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/request-survey-translate-delete.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab9cd639354252ca47ffbdfcde2eebdccd29fc257c3db7dc7579ed97c2ae54a7
products:
  - Salesforce Platform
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

