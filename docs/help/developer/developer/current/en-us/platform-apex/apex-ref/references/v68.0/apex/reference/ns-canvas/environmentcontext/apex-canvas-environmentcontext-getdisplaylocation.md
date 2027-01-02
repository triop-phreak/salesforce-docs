---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e0cb5d81117eb131fb44ee23286717e0e2316f3e6d5f3259db4105ce66c91bdb
title: getDisplayLocation()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-canvas/environmentcontext/apex-canvas-environmentcontext-getdisplaylocation.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-canvas-environmentcontext-getdisplaylocation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8dfce568fa93c0cd80f623c7f3d2266e728c8c218d22ac2d1f3ca2c8bfe7d9f6
products:
  - Salesforce Platform
---

# getDisplayLocation()

Retrieves the display location where the canvas app is being called from. For example, a value of Visualforce page.

## Signature

`public String getDisplayLocation()`



## Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md)

The return value can be one of the following strings:

-   Chatter—The canvas app was called from the Chatter tab.
-   ChatterFeed—The canvas app was called from a Chatter canvas feed item.
-   MobileNav—The canvas app was called from the navigation menu.
-   OpenCTI—The canvas app was called from an Open CTI component.
-   PageLayout—The canvas app was called from an element within a page layout. If the displayLocation is PageLayout, one of the subLocation values might be returned.
-   Publisher—The canvas app was called from a canvas custom quick action.
-   ServiceDesk—The canvas app was called from a Salesforce Console component.
-   Visualforce—The canvas app was called from a Visualforce page.
-   None—The canvas app was called from the Canvas App Previewer.

## Usage

Use this method to obtain the display location for the canvas app.

