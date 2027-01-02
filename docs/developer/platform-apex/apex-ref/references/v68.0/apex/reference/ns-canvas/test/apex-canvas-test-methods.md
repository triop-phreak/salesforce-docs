---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 461c2ed39053abb61df80196a416f9cbf66dcb908aa99d052d9835342b8bf256
title: Test Methods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-canvas/test/apex-canvas-test-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-canvas-test-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c372191942ad709f524905a014ac2a600ac8da45863c07bd87df2934f6eb368
products:
  - Salesforce Platform
---

# Test Methods

The Test class provides methods for creating test contexts and invoking your CanvasLifecycleHandler with mock data.

The following are methods for `Test`. All are static methods.

-   **[mockRenderContext(applicationContextTestValues, environmentContextTestValues)](https://developer.salesforce.com/docs/platform/apex-ref/ns-canvas/test/apex-canvas-test-mockrendercontext.md)**  


    Creates and returns a test Canvas.RenderContext based on the provided application and environment context parameters.

-   **[testCanvasLifecycle(lifecycleHandler, mockRenderContext)](https://developer.salesforce.com/docs/platform/apex-ref/ns-canvas/test/apex-canvas-test-testcanvaslifecycle.md)**  


    Calls the Canvas test framework to invoke a CanvasLifecycleHandler with the provided RenderContext.


