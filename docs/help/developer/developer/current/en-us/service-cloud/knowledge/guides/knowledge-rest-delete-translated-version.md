---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8add1989e215d79a72930b99f5530255bc0a533e1ba7e42088056761d9a739ca
title: Delete a Translated Version of an Article
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/knowledge/guides/knowledge-rest-delete-translated-version.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-knowledge-dev-guide/guide/knowledge-rest-delete-translated-version.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44c009b3d15730bd4fb8a5a5208548bfb13d1fcd7a6199f96e8391ac5b9c8fed
products:
  - Knowledge
---

# Delete a Translated Version of an Article

Deletes a translated version of an article.

## URI

```nolang
/services/data/v25.0/knowledgeManagement/articleVersions/translations/<versionID>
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

None needed

## Output

HTTP status code 204 is returned when an existing record is deleted.
