---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2650544942da827fd7a591c4e94afd682d53d7e2b6b3981aadc45a30e779fb39
title: excludeContextTypes()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-canvas/canvaslifecyclehandler/apex-canvas-canvaslifecyclehandler-excludecontexttypes.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-canvas-canvaslifecyclehandler-excludecontexttypes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b30dd0fa3c3bc255459467e65fbf809cfa94595e9dbf2877a8ba3165fa6d802
products:
  - Salesforce Platform
---

# excludeContextTypes()

Lets the implementation exclude parts of the CanvasRequest context, if the application does not need it.

## Signature

`public Set<Canvas.ContextTypeEnum> excludeContextTypes()`



## Return Value

Type: SET\<[Canvas.ContextTypeEnum](https://developer.salesforce.com/docs/platform/apex-ref/references/contexttypeenum/apex-enum-canvas-contexttypeenum.md)>

This method must return `null` or a set of zero or more ContextTypeEnum values. Returning `null` enables all attributes by default. ContextTypeEnum values that can be set are:

-   Canvas.ContextTypeEnum.ORGANIZATION
-   Canvas.ContextTypeEnum.RECORD_DETAIL
-   Canvas.ContextTypeEnum.USER

See [ContextTypeEnum](https://developer.salesforce.com/docs/platform/apex-ref/references/contexttypeenum/apex-enum-canvas-contexttypeenum.md) for more details on these values.

## Usage

Implement this method to specify which attributes to disable in the context of the canvas app. A disabled attribute will set the associated canvas context information to null.

Disabling attributes can help improve performance by reducing the size of the signed request and canvas context. Also, disabled attributes do not need to be retrieved by Salesforce, which further improves performance.

See the *[Canvas Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.platform_connect.meta/platform_connect/)* for more information on context information in the Context object that’s provided in the CanvasRequest.

## Example

This example implementation specifies that the organization information will be disabled in the canvas context.


```apex
public Set<Canvas.ContextTypeEnum> excludeContextTypes() {
    Set<Canvas.ContextTypeEnum> excluded = new Set<Canvas.ContextTypeEnum>();
    excluded.add(Canvas.ContextTypeEnum.ORGANIZATION);
    return excluded;
}

```

**See Also**  


-   [*Canvas Developer Guide*: Filtering CanvasRequest Context Data](https://developer.salesforce.com/docs/atlas.en-us.platform_connect.meta/platform_connect/canvas_filtering_context_data.htm)

