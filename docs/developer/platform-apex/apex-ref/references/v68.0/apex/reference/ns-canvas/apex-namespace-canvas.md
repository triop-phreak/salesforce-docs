---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59026523503c79657935c5ced29d662552872e52a4dcf714a2da9d5cc3832e53
title: Canvas Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-canvas/apex-namespace-canvas.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-namespace-canvas.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c217adb3bb5b0f04904819ed0fc2016205dd26fb7979362d81b99b6e8518c015
products:
  - Salesforce Platform
---

# Canvas Namespace

The `Canvas` namespace provides an interface and classes for canvas apps in Salesforce.

The following are the interfaces and classes in the `Canvas` namespace.

-   **[ApplicationContext Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-canvas/applicationcontext/apex-interface-canvas-applicationcontext.md)**  


    Use this interface to retrieve application context information, such as the application version or URL.

-   **[CanvasLifecycleHandler Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-canvas/canvaslifecyclehandler/apex-interface-canvas-canvaslifecyclehandler.md)**  


    Implement this interface to control context information and add custom behavior during the application render phase.

-   **[ContextTypeEnum Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-canvas/contexttypeenum/apex-enum-canvas-contexttypeenum.md)**  


    Describes context data that can be excluded from canvas app context data. You specify which context types to exclude in the `excludeContextTypes()` method in your `CanvasLifecycleHandler` implementation.

-   **[EnvironmentContext Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-canvas/environmentcontext/apex-interface-canvas-environmentcontext.md)**  


    Use this interface to retrieve environment context information, such as the app display location or the configuration parameters.

-   **[RenderContext Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-canvas/rendercontext/apex-interface-canvas-rendercontext.md)**  


    A wrapper interface that is used to retrieve application and environment context information.

-   **[Test Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-canvas/test/apex-class-canvas-test.md)**  


    Contains methods for automated testing of your Canvas classes.

-   **[Canvas Exceptions](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-canvas/apex-exceptions-canvas.md)**  


    The `Canvas` namespace contains exception classes.


**See Also**  


-   [Canvas Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.platform_connect.meta/platform_connect/canvas_framework_intro.htm)

