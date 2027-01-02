---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f987a020528dd23af340a24219819921a7adbfc52d8e9d4287dd6738c54c4c1
title: Test Constants
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-canvas/test/apex-canvas-test-constants.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-canvas-test-constants.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de4e04324c27a797d2085cec4c20e3d66e8dcc0dd5034df178333fa9517e55a2
products:
  - Salesforce Platform
---

# Test Constants

The Test class provides constants that are used as keys when you set mock application and environment context data.

When you call [Canvas.Test.`mockRenderContext(applicationContextTestValues, environmentContextTestValues)`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-canvas-test-mockrendercontext.md), you need to provide maps of key-value pairs to represent your mock application and environment context data. The Test class provides static constant strings that you can use as keys for various parts of the application and environment context.

|Constant|Description|
|--------|-----------|
|`KEY_CANVAS_URL`|Represents the canvas app URL key in the [ApplicationContext](https://developer.salesforce.com/docs/platform/apex-ref/references/applicationcontext/apex-interface-canvas-applicationcontext.md).|
|`KEY_DEVELOPER_NAME`|Represents the canvas app developer or API name key in the [ApplicationContext](https://developer.salesforce.com/docs/platform/apex-ref/references/applicationcontext/apex-interface-canvas-applicationcontext.md).|
|`KEY_DISPLAY_LOCATION`|Represents the canvas app display location key in the [EnvironmentContext](https://developer.salesforce.com/docs/platform/apex-ref/references/environmentcontext/apex-interface-canvas-environmentcontext.md).|
|`KEY_LOCATION_URL`|Represents the canvas app location URL key in the [EnvironmentContext](https://developer.salesforce.com/docs/platform/apex-ref/references/environmentcontext/apex-interface-canvas-environmentcontext.md).|
|`KEY_NAME`|Represents the canvas app name key in the [ApplicationContext](https://developer.salesforce.com/docs/platform/apex-ref/references/applicationcontext/apex-interface-canvas-applicationcontext.md).|
|`KEY_NAMESPACE`|Represents the canvas app namespace key in the [ApplicationContext](https://developer.salesforce.com/docs/platform/apex-ref/references/applicationcontext/apex-interface-canvas-applicationcontext.md).|
|`KEY_SUB_LOCATION`|Represents the canvas app sublocation key in the [EnvironmentContext](https://developer.salesforce.com/docs/platform/apex-ref/references/environmentcontext/apex-interface-canvas-environmentcontext.md).|
|`KEY_VERSION`|Represents the canvas app version key in the [ApplicationContext](https://developer.salesforce.com/docs/platform/apex-ref/references/applicationcontext/apex-interface-canvas-applicationcontext.md).|

