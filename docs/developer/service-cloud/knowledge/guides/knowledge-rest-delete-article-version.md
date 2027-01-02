---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0085d7dc2536482b4dea402d73f057cf4c2adf532088c1e55297ab27e486cac9
title: Delete a Primary Version of an Article
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/knowledge/guides/knowledge-rest-delete-article-version.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-knowledge-dev-guide/guide/knowledge-rest-delete-article-version.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 24bd12a85a5b0ac963c44c9880d9bcf6c061ee94bf3f5d2cbae6031383ad2a21
products:
  - Knowledge
---

# Delete a Primary Version of an Article

Deletes the primary version of an article.

## URI

```nolang
/services/data/v25.0/knowledgeManagement/articleVersions/masterVersions/<versionID>
```

## Formats

JSON, XML

## HTTP Method

DELETE

## Authentication

`Authorization: OAuth {accesstoken}`

## Parameters

None

## Input

None required

## Output

HTTP status code 204 is returned when an existing record is deleted.
