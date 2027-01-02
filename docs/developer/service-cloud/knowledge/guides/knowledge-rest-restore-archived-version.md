---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 869f812f7455a7a9df68fb899f55e075eb356a578ea66bc2b9fd61cb9e1f8e6b
title: Restore an Archived Version of an Article
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/knowledge/guides/knowledge-rest-restore-archived-version.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-knowledge-dev-guide/guide/knowledge-rest-restore-archived-version.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09a09bfb91efbc34100ada8b2e092044730daa480ceb0be02e0fd62d960e4dfe
products:
  - Knowledge
---

# Restore an Archived Version of an Article

Restores an archived version of the article. If versionNumber isn’t specified, restores the latest version of the archived article.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## URI

```nolang
/services/data/v25.0/knowledgeManagement/articleVersions/masterVersions/
```

## Formats

JSON, XML

## HTTP Method

POST

## Authentication

`Authorization: OAuth {accesstoken}`

## Parameters

| Parameter     | Description                                                                                                     |
| ------------- | --------------------------------------------------------------------------------------------------------------- |
| articleId     | The ID of the article.                                                                                          |
| versionNumber | Version of the article. If this field is not specified, the latest version of the archived article is restored. |

## Input

```nolang
{
"articleId":"<articleID>",
"versionNumber": <number>
}
```
