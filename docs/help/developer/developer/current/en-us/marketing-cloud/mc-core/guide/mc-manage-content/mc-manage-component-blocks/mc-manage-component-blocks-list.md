---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bab92dcae1e23e136f414b8babfdc6e8ff8a339fe7d11b131807f2615e501ae4
title: List Component Blocks
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/guide/mc-manage-content/mc-manage-component-blocks/mc-manage-component-blocks-list.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-component-blocks-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c898d717c5767b4d76a414dfc5d4f04b66305ab3e5f2bfde016b3750ae715f0d
products:
  - Marketing Cloud Next
---
# List Component Blocks

List component blocks display ordered and unordered lists. For an overview of block structure and all available block types, see [Component Blocks for Marketing Cloud Next](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-component-blocks.md).

## lightning/list

Container for list content. Uses a nested structure: `lightning/list` contains a `lightning/listElement`, which contains one or more `lightning/listItem` blocks, each of which contains a `lightning/paragraph`.

```json
{
  "type": "block",
  "definition": "lightning/list",
  "attributes": {
    "content": {
      "type": "block",
      "definition": "lightning/listElement",
      "attributes": {
        "listStyle": "unordered"
      },
      "children": [
        {
          "type": "block",
          "definition": "lightning/listItem",
          "children": [
            {
              "type": "block",
              "definition": "lightning/paragraph",
              "attributes": {
                "text": "Early notifications for exciting in-store events."
              }
            }
          ]
        }
      ]
    }
  }
}
```

## See Also

- [Content Component Blocks](https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-manage-component-blocks-content.md)
