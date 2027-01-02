---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0fc6c074e36c63077dca5f03ab2cf661335c2274eae12c40f19c9c513dfc158b
title: List of Asset Attributes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/asset-attribute-list.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/asset-attribute-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2f22f4c772e59107faaecedd6764780bf43fd790e910df71fe97e09ff17e2b2
products:
  - Marketing Cloud Engagement
---
# List of Asset Attributes

This table lists possible attributes used when creating or manipulating an asset. Each asset will likely need no more than a few of these attributes.

| Key                      | Type    | Required for | Read-only | Searchable |
| ------------------------ | ------- | ------------ | --------- | ---------- |
| id                       | number  |              | ✔         | ✔          |
| customerKey              | string  |              |           | ✔          |
| objectID                 | string  |              | ✔         | ✔          |
| name                     | string  |              |           | ✔          |
| description              | string  |              |           | ✔          |
| owner                    | object  |              | ✔         | ✔          |
| createdDate              | string  |              | ✔         | ✔          |
| createdBy                | object  |              | ✔         | ✔          |
| modifiedDate             | string  |              | ✔         | ✔          |
| modifiedBy               | object  |              | ✔         | ✔          |
| enterpriseID             | number  |              | ✔         | ✔          |
| memberID                 | number  |              | ✔         | ✔          |
| activeDate               | string  |              |           | ✔          |
| expirationDate           | string  |              |           | ✔          |
| contentType              | string  |              |           | ✔          |
| assetType                | object  |              |           | ✔          |
| category                 | object  |              |           | ✔          |
| content                  | string  |              |           | ✔          |
| design                   | string  |              |           | ✔          |
| superContent             | string  |              |           | ✔          |
| file                     | object  |              |           | ✔          |
| views                    | object  |              |           | ✔          |
| generateFrom             | string  |              |           | ✔          |
| slots                    | object  |              |           | ✔          |
| blocks                   | object  |              |           | ✔          |
| minBlocks                | number  |              |           | ✔          |
| maxBlocks                | number  |              |           | ✔          |
| allowedBlocks            | array   |              |           | ✔          |
| template                 | object  |              |           | ✔          |
| meta                     | object  |              |           |            |
| customFields             | object  |              |           | ✔          |
| data                     | object  |              |           | ✔          |
| channels                 | object  |              |           | ✔          |
| version                  | number  |              | ✔         | ✔          |
| locked                   | boolean |              |           | ✔          |
| status                   | string  |              |           | ✔          |
| tags                     | array   |              |           | ✔          |
| businessUnitAvailability | object  |              |           | ✔          |
