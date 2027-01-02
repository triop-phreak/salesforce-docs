---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c93a58b0ae2fbc676beda67d7cda979de28a09495bc146624d000421b93d933e
title: User Interface Considerations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/introducing/canvas-app-ui-considerations.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-ui-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b2461889c00fbebff6b88cb5b077aa591bc3a266934c5f7588f8f4d7d29bead0
products:
  - Salesforce Platform
---

# User Interface Considerations

## Canvas Size

The frame size for canvas apps varies depending on the location where the app appears. When using the SDK, these values are returned in the [Dimensions](https://developer.salesforce.com/docs/platform/canvas-framework/reference/dimensions-object.md) object.

**note:** If you plan to use your canvas app in the Salesforce mobile app, take into account mobile device screen sizes. For more information, see [Canvas in the Salesforce Mobile App.](https://developer.salesforce.com/docs/platform/canvas-framework/using/chatter/canvas-apps-in-salesforce1.md)

|Location|Description|
|--------|-----------|
|Chatter tab|The default dimensions are 800 pixels (wide) by 900 pixels (high). The maximum dimensions are 1,000 pixels (wide) by 2,000 pixels (high).|
|Chatter feed|The default dimensions are 420 pixels (wide) by 100 pixels (high). The maximum dimensions are 420 pixels (wide) by 400 pixels (high).|
|Open CTI|The default and maximum dimensions are determined by the way you set up the custom console component.|
|Publisher|The way you set up the canvas publisher action determines the default height. The default width is 522 pixels. The maximum dimensions are 522 pixels (wide) by 500 pixels (high).|
|Salesforce Console|The default and maximum dimensions are determined by the way you set up the custom console component.|
|Visualforce page|The default dimensions are 800 pixels (wide) by 900 pixels (high). A developer can change these dimensions by modifying the attributes on the [apex:canvasApp Component](https://developer.salesforce.com/docs/platform/canvas-framework/using/canvas-app-vf-component-ref.md).|

## Logo Image

The logo image associated with a canvas app is displayed when someone installs your canvas app or during OAuth authentication when the user is prompted to allow the app to run. We recommend that you use an image of size 256 pixels (high) by 256 pixels (wide).

## Icon Image

The icon image associated with a canvas app is displayed in these locations.

-   To the left of the link to your canvas app on the Chatter tab, in the Chatter apps list
-   To the left of the link to your canvas app in the Canvas App Previewer
-   In the Salesforce navigation menu

We recommend that you use an image of size 60 pixels (wide) by 60 pixels (high) so that the icon appears correctly in both mobile and the Salesforce site. If you have no plans to display your icon in the Salesforce mobile app, you can use a smaller icon size of 16 pixels (wide) by 16 pixels (high).

## Thumbnail Image

The thumbnail image associated with a canvas app feed item is displayed when someone accesses your canvas app in the feed. If specified, this image appears next to the feed item title and description.

We recommend that you use an image of size 120 pixels (wide) by 120 pixels (high) or smaller.

**See Also**  


-   [Introducing Canvas](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-framework-intro.md)
-   [Resizing a Canvas App](https://developer.salesforce.com/docs/platform/canvas-framework/using/resizing/canvas-app-resizing.md)
-   [Canvas App Process](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-process-overview.md)

