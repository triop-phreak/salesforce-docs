---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7ffc957dacc2d1b9ba684c311fe4b7d45aa55e3f2f68551d12cfb895a2857d1
title: getCurrentSelectedBlock
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-get-current-selected-block.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-get-current-selected-block.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a343bad90ba3846ef7bbe556f05dd4709159ce6d566b03e78f404cb082ca1835
products:
  - Salesforce Platform
---
# `getCurrentSelectedBlock`

Retrieves the JSON structure of a selected component on the canvas of a marketing content item. Use this wire adapter when building a CMS extension for Marketing Cloud Next that interacts with components on the canvas.

## Syntax

```javascript
import { LightningElement, wire, api } from "lwc";
import { getCurrentSelectedBlock } from "experience/blockBuilderApi";

export default class Example extends LightningElement {
  @api paragraphText;

  @wire(getCurrentSelectedBlock, {})
  onCurrentSelectedBlock({ data }) {
    if (data) {
      const selectedBlockInUEMFormat = data;

      // check the type of the block
      const blockDefinition = selectedBlockInUEMFormat.definition;

      // handle a paragraph block
      if (blockDefinition === "lightning/paragraph") {
        const paragraphBlock = selectedBlockInUEMFormat;

        // extract the text attribute from the paragraph block
        this.paragraphText = paragraphBlock.attributes.text;
      }

      // do other things with the block...
    } else {
      // no block is currently selected
      this.paragraphText = "";
    }
  }
}
```

## Returns

- `data`—the JSON structure of the selected component. Undefined if the user hasn't selected a component.
