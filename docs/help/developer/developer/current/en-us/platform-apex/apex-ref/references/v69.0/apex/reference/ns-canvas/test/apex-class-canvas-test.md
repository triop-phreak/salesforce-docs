---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 048907d5fb4a35cb15bb02a951fd36b91fde280905ebbae8522a5e536a9b1f59
title: Test Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-canvas/test/apex-class-canvas-test.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-canvas-test.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ec29020b7b88d3f968e807425505bc76f9dd148e7cd1de53bfecfcc392618de
products:
  - Salesforce Platform
---

# Test Class

Contains methods for automated testing of your Canvas classes.

## Namespace

[Canvas](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-canvas.md)

## Usage

Use this class to test your implementation of [Canvas.CanvasLifecycleHandler](https://developer.salesforce.com/docs/platform/apex-ref/references/canvaslifecyclehandler/apex-interface-canvas-canvaslifecyclehandler.md) with mock test data. You can create a test Canvas.RenderContext with mock application and environment context data and use this data to verify that your CanvasLifecycleHandler is being invoked correctly.

-   **[Test Constants](https://developer.salesforce.com/docs/platform/apex-ref/ns-canvas/test/apex-canvas-test-constants.md)**  


    The Test class provides constants that are used as keys when you set mock application and environment context data.

-   **[Test Methods](https://developer.salesforce.com/docs/platform/apex-ref/ns-canvas/test/apex-canvas-test-methods.md)**  


    The Test class provides methods for creating test contexts and invoking your CanvasLifecycleHandler with mock data.


**See Also**  


-   [*Canvas Developer Guide*: Testing Your CanvasLifecycleHandler Implementation](https://developer.salesforce.com/docs/atlas.en-us.platform_connect.meta/platform_connect/canvas_testing_your_canvaslifecyclehandler.htm)

