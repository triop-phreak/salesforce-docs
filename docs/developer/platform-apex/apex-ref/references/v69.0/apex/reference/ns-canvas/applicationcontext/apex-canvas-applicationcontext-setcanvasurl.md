---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8252fde6f44a848200584528988238f96c62adae7ec655ffe0384adbeadac10
title: setCanvasUrlPath(newPath)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-canvas/applicationcontext/apex-canvas-applicationcontext-setcanvasurl.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-canvas-applicationcontext-setcanvasurl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71e98b700888c84fbcbfc3399302d5aee9dfc2a5248c06476925aaa6e5528e74
products:
  - Salesforce Platform
---

# setCanvasUrlPath(newPath)

Overrides the URL of the canvas app for the current request.

## Signature

`public void setCanvasUrlPath(String newPath)`



## Parameters

-   **_newPath_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The URL (not including domain) that you need to use to override the canvas app URL.


## Return Value

Type: Void

## Usage

Use this method to override the URL path and query string of the canvas app. Do not provide a fully qualified URL, because the provided URL string will be appended to the original canvas URL domain.

For example, if the current canvas app URL is `https://myserver.com:6000/myAppPath` and you call `setCanvasUrlPath('/alternatePath/args?arg1=1&arg2=2')`, the adjusted canvas app URL will be `https://myserver.com:6000/alternatePath/args?arg1=1&arg2=2`.

If the provided path results in a malformed URL, or a URL that exceeds 2,048 characters, a System.CanvasException will be thrown.

This method overrides the canvas app URL for the current request and does not permanently change the canvas app URL as configured in the UI for the Salesforce canvas app settings.

