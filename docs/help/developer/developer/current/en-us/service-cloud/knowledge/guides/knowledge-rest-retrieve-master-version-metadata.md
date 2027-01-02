---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28d3fcd6b56e258afdeed49f3e922463547c16805b2dd9f377557b3892ce4134
title: Search for Metadata Elements of a Primary Version
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/knowledge/guides/knowledge-rest-retrieve-master-version-metadata.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-knowledge-dev-guide/guide/knowledge-rest-retrieve-master-version-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c9ff609bca3358cb7061de2e6e920955c06f253f33221f06b5d260130e3844d
products:
  - Knowledge
---

# Search for Metadata Elements of a Primary Version

Searches for metadata elements of the online primary version of an article.

## URI

```nolang
/services/data/v25.0/knowledgeManagement/articleVersions/masterVersions?filterArticleId=value1&FilterPublishStatus=value2
```

## Formats

JSON, XML

## HTTP Method

GET

## Authentication

`Authorization: OAuth {accesstoken}`

## Example

This example searches for the online version of the primary article 'kA0x50000000jsh':

```nolang
/services/data/v25.0/knowledgeManagement/articleVersions/masterVersions?filterArticleId=kA0x50000000jsh&filterPublishStatus=online"
```
