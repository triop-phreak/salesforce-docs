---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 291bcd27e3b4d02263625395d6a7fe140f1b212dd889cc42c87d1db3b797dc41
title: updateViewStat(articleOrVersionId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/service-knowledge/reference-knowledge-update-view-stat.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-knowledge-update-view-stat.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71647cfab546e1f0e4efd8f471aa9b49d8cadb5aa344ddb8554055eb41061245
products:
  - Salesforce Platform
---
# `updateViewStat(articleOrVersionId)`

Increases the article view count of a [KnowledgeArticle](https://developer.salesforce.com/docs/atlas.en-us.knowledge_dev.meta/knowledge_dev/sforce_api_objects_knowledgearticle.htm) or [KnowledgeArticleVersion](https://developer.salesforce.com/docs/atlas.en-us.knowledge_dev.meta/knowledge_dev/sforce_api_objects_knowledgearticleversion.htm) record.

## Syntax

```javascript
import { updateViewStat } from "lightning/serviceKnowledgeApi";
updateViewStat({ articleOrVersionId: string });
```

## Knowledge API Resource

```html
/connect/knowledge/article/view-stat
```

`updateViewStat` uses this [Knowledge Article View Stat Resource](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_knowledge_article_view_stats.htm).

## Parameters

| Parameter Name       | Type   | Description                                                       | Required?                                  |
| -------------------- | ------ | ----------------------------------------------------------------- | ------------------------------------------ |
| `articleOrVersionId` | String | The ID of the KnowledgeArticle or KnowledgeArticleVersion record. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- `data`— An empty object
- `error`—[FetchResponse](https://developer.salesforce.com/docs/platform/data/data-error.md)

## Usage

This example shows how you can provide the record context to the `articleOrVersionId` parameter using `@api recordId`.

```javascript
import { LightningElement, api } from "lwc";
import { updateViewStat } from "lightning/serviceKnowledgeApi";

export default class Example extends LightningElement {
  @api recordId;

  increaseArticleViewCount() {
    updateViewStat({ articleOrVersionId: this.recordId })
      .then((response) => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Success",
            message: "Article View Count is successfully increased",
            variant: "success",
          }),
        );
      })
      .catch((error) => {
        this.dispatchEvent(
          new ShowToastEvent({
            title: "Error updating view count of article",
            message: error.body.message,
            variant: "error",
          }),
        );
      });
  }
}
```

This button calls the `updateViewStat()` method.

```
<template>
   <lightning-button
       variant="brand-outline"
       label="Increase Article View Count"
       onclick={increaseArticleViewCount}
       class="slds-m-left_x-small">
   </lightning-button>
 </template>
```
