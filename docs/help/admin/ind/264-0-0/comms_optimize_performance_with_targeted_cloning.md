---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f4a9272113250835d5f06e3b21ac800fa9135944c55383b1593ede51c6906f8
title: Optimized Performance with Targeted Cloning (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_optimize_performance_with_targeted_cloning.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_optimize_performance_with_targeted_cloning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bbb4f3a8d87de38b506089b8dd55fb9677b028807730f063925f6c1db87450cb
description: To maximize performance, clone only the specific object nodes that you want to modify. This approach creates an object where only the specified node is modifiable, and the other nodes of the object remain in their original read-only state.
products:
  - Communications
release: "264"
---
# Optimized Performance with Targeted Cloning (Managed Package)

To maximize performance, clone only the specific object nodes that you want to modify. This approach creates an object where only the specified node is modifiable, and the other nodes of the object remain in their original read-only state.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Developer**, and **Unlimited** Editions |

## Cloning Specific Nodes

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

This process makes sure that you make modifiable copies of only the specific nodes that you want to modify.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_example.png)

Example

This example uses the `map()` iterator to create modifiable copies of only the necessary attribute nodes.

```
let newModifiableNode = childLineItem.originalNonModifiableAttributeNode?.map(originalNonModifiableAttribute => {
    let attr = enhancedDeepClone(originalNonModifiableAttribute); // This copy is modifiable
    attr.binded = childLineItem.action === 'Add' && this.bindedAttributes[childLineItem.PricebookEntry.Product2.ProductCode] !== undefined && this.bindedAttributes[childLineItem.PricebookEntry.Product2.ProductCode].includes(attr.code);
    return attr;
    });
```

Reinsert the new modifiable node into the original object after cloning.

```
childLineItem = {...childLineItem, originalNonModifiableAttributeNode: newModifiableNode};
```