---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8aa699a7687e2efabc6c926e35951577f62fcf405f35b80711c93fef5092c6ce
title: ContextTypeEnum Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-canvas/contexttypeenum/apex-enum-canvas-contexttypeenum.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-canvas-contexttypeenum.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ffc439d86c1e0c88e02f2afe0e65a46b533a1ef4f5745f87fa9a2fee894b0bf4
products:
  - Salesforce Platform
---

# ContextTypeEnum Enum

Describes context data that can be excluded from canvas app context data. You specify which context types to exclude in the `excludeContextTypes()` method in your `CanvasLifecycleHandler` implementation.

## Namespace

[Canvas](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-canvas.md)

## Enum Values

|Value|Description|
|-----|-----------|
|`ORGANIZATION`|Exclude context information about the organization in which the canvas app is running.|
|`RECORD_DETAIL`|Exclude context information about the object record on which the canvas app appears.|
|`USER`|Exclude context information about the current user.|

