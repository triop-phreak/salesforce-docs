---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aeaccc1069da45e13109eae71fdb766928d350c900cdd6e70bbeb81e355da8f5
title: getContent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-editor-get-content.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-editor-get-content.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1aea8dbc527b0a6e522b33f266d24beab5db991e51bfc08339c4565b32123deb
products:
  - Salesforce Platform
---
# `getContent`

Retrieves the `title`, `urlName`, and `contentBody` of the content item in the content editor in an enhanced CMS workspace based on the content type—image, news, document, or custom content.

## Syntax

```javascript
import { LightningElement, wire } from 'lwc';
import { getContent }  from experience/cmsEditorApi;

export default class Example extends LightningElement {
  @wire(getContent, {})
  content;
}
```

## Returns

- `data`
  - `contentBody`—The JSON representation of the content body, which varies depending on the content type. See [JSON File Format for Content in Salesforce CMS](https://help.salesforce.com/s/articleView?id=xcloud.cms_import_content_json.htm) in Salesforce Help.
  - `title`—The title of the content item.
  - `urlName`—The content slug, which is the last part of the URL address.
- `error`—A validation error for invalid fields.
