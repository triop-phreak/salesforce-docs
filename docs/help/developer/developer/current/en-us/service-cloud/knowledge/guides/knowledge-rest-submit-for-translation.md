---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 26f83542c32d7edfc272efda2127ae970c7bd8f314ce64764ae89dd0f0509ba0
title: Submit an Article for Translation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/knowledge/guides/knowledge-rest-submit-for-translation.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-knowledge-dev-guide/guide/knowledge-rest-submit-for-translation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f35b58a23bcb2269639b9a8a343cd0504a4a04c9118fa5b56991da6c13e37bd4
products:
  - Knowledge
---

# Submit an Article for Translation

Submits an article for translation for multiple languages and blocks translations for inactive languages.

## URI

```nolang
/knowledgeManagement/articleVersions/translations
```

## Available Since Release

25.0

Some parameters are supported in API versions 43.0 and higher.

## Formats

JSON, XML

## HTTP Method

POST

## Authentication

`Authorization: OAuth {accesstoken}`

## Parameters

| Parameter               | Description                                                                                                                                                                                                                                                                                                                                                                                                  | Available |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------- |
| `articleID`             | String. Required. The ID of the article.                                                                                                                                                                                                                                                                                                                                                                     | 25.0      |
| `assignments`           | JSON Array. An array of assignment details. Each assignment is a list with these properties:<ul><li>`language`: Required. A [language code](https://help.salesforce.com/articleView?id=faq_getstart_what_languages_does.htm&type=0).</li><li>`assigneeId`: A user Id or queue Id.</li><li>`dueDate`: The date that the task is due.</li></ul> If you use this parameter, don't use the `language` parameter. | 43.0      |
| `language`              | String. A [language code](https://help.salesforce.com/articleView?id=faq_getstart_what_languages_does.htm&type=0). If you use this parameter, don't use the `assignments` parameter.                                                                                                                                                                                                                         | 25.0-42.0 |
| `sendEmailNotification` | Boolean. Specifies whether to send an email to the assignee (`true`) or not (false).                                                                                                                                                                                                                                                                                                                         | 43.0      |

## Example Request Body

```nolang
{
   "articleId":"kA0xx00000000BO",
   "assignments":[
      {
         "language":"sq",
         "assigneeId":"005xx000001T7MF",
         "dueDate":""
      },
      {
         "language":"zh_CN",
         "assigneeId":"005xx000001T7MF",
         "dueDate":""
      }
   ],
   "sendEmailNotification":true
}
```
