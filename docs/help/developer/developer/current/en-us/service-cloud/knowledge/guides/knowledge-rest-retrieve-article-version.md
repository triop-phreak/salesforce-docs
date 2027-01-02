---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc1ddaeb6579aa9d8f65f5827162bb0c61833e8512595e1e740ba96daf01e0a6
title: Retrieve a Version of an Article
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/knowledge/guides/knowledge-rest-retrieve-article-version.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-knowledge-dev-guide/guide/knowledge-rest-retrieve-article-version.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d759952a7d59a7bf7026bbb870ad4d6e28ad227366251fd2c84a3a8c5bb340d
products:
  - Knowledge
---

# Retrieve a Version of an Article

Retrieves the version ID of an article.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## URI

```nolang
/services/data/v25.0/knowledgeManagement/articleVersions/masterVersions/<articleVersionId>
```

## Formats

JSON, XML

## HTTP Method

GET

## Authentication

`Authorization: OAuth {accesstoken}`

## Parameters

None

## Input

None required
