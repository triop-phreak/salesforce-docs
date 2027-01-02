---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 323050acfe62ee6b5f1d1ca4d54844b2965ead6d768a322c3324c87d71786592
title: Search for Metadata Elements of a Translated Version
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/knowledge/guides/knowledge-rest-retrieve-translated-version-metadata.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-knowledge-dev-guide/guide/knowledge-rest-retrieve-translated-version-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8007010a8fe28781774b5ec7b9f090bde7033ff4d3d10999d308c537aead293
products:
  - Knowledge
---

# Search for Metadata Elements of a Translated Version

Searches for metadata elements of a translated version of an article.

## URI

```nolang
/services/data/v25.0/knowledgeManagement/articleVersions/translations?filterArticleId=value1& filterLanguage=value2&FilterPublishStatus=value3";
```

## Formats

JSON, XML

## HTTP Method

GET

## Authentication

`Authorization: OAuth {accesstoken}`

## Example

This example searches for the German online translation of the article 'kA0x50000000jsh':

```nolang
/services/data/v25.0/knowledgeManagement/articleVersions/translations?filterArticleId=kA0x50000000jsh& filterLanguage=de&filterPublishStatus=online"
```
