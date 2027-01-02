---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aaeca11b5f6028efce7d1979865802996ce6e14c19be712f5972177b3c51d317
title: replaceBlock
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-replace-block.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-replace-block.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd9742e3f556046dd6c1dd1bee7712fdba2641f0ce4be07d477ab8154e00f4f6
products:
  - Salesforce Platform
---
# `replaceBlock`

Replaces the selected component on the canvas of a marketing content item. Updates persist when the user saves their changes in the content builder. Use this function when building a CMS extension for Marketing Cloud Next that interacts with components on the canvas.

## Syntax

```javascript
import { LightningElement, wire } from "lwc";
import { replaceBlock } from "experience/blockBuilderApi";

class Example extends LightningElement {
  blockText;
  block;

  @wire(getCurrentSelectedBlock, {})
  onCurrentSelectedBlock({ data }) {
    if (data) {
      // extract the text attribute
      this.blockText = data.attributes.text;

      // convert the block JSON to a JS object
      this.block = JSON.parse(JSON.stringify(data));
    }
  }

  // manipulate the text, or other block attributes

  updateBlock() {
    const id = this.block.id;
    this.block.attributes.text = this.blockText;

    // replaceBlock requires the block and the nodeId in an object
    replaceBlock(this.block, {
      nodeId: id,
    }).then((response) => {
      // while the call returns a promise with a payload,
      // it is not an indication of the success of the
      // replace operation, since it is asynchronous
    });
  }
}
```

## Parameters

| Parameter Name  | Type   | Description                                                                                                                  | Required?                                  |
| --------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `selectedBlock` | Object | The new component that replaces the selected component on the canvas.                                                        | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `nodeId`        | String | The ID of the selected component (or node) to be replaced. This field must be included in an object as the second parameter. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- A Promise object that resolves when the `replaceBlock` action has been initiated. The replacement operation is asynchronous in the content builder.
- `error`—A validation error indicating that the `nodeId` was invalid or not provided, or that the block is invalid.
