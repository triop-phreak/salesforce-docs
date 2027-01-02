---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a51dfdbca761ac79dd3801c98d54489a778147811670ae7d3af887b3df4b0399
title: getContext
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-editor-get-context.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-editor-get-context.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7ae6af566abde9cba4363ed0d3ddbb37c8309ade2a6d9198b73bcc924437de1
products:
  - Salesforce Platform
---
# `getContext`

Retrieves metadata about the content item in the content editor in an enhanced CMS workspace.

## Syntax

```javascript
import { LightningElement, wire } from 'lwc';
import { getContext }  from experience/cmsEditorApi;

export default class Example extends LightningElement {
  @wire(getContext, {})
  context;
}
```

## Returns

- `data`
  - `variantId`—ID of the content variant.
  - `contentSpaceId`—ID of the workspace that contains the content item.
  - `managedContentId`—ID of the CMS content item.
  - `contentKey`—Unique identifier that tracks a content item through version updates and across environments. Assigned automatically when content is added to a CMS workspace.
  - `schema`—Information layout based on the content type.
- `error`—A validation error for invalid fields.
