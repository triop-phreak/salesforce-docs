---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d267859931c8ecfca49d338ec9ef71c9a8a061f5feafcd953b220503ddc375e8
title: PersnlRcmdrFallback
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-persnlrcmdrfallback.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-persnlrcmdrfallback.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83d38bae64db8de062b03ec656dfe1f02b54af8ec10d84f876560bdc5a7c1e08
products:
  - Salesforce Platform
---
# PersnlRcmdrFallback

## Version

Introduced in API version 66.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`

## Fields

### FallbackRecommenderId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** FallbackRecommender
- **Relationship type:** relationship
- **Refers to:** [PersonalizationRecommender](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-personalizationrecommender.html)

### PersnlRcmdrFallbackDefId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** PersnlRcmdrFallbackDef
- **Relationship type:** relationship
- **Refers to:** PersnlRcmdrFallbackDef

### PersonalizationRecommenderId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** PersonalizationRecommender
- **Relationship type:** masterdetail
- **Refers to:** [PersonalizationRecommender](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-personalizationrecommender.html)

