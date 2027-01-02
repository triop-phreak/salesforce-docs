---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1cf56938cd68f06aac3a227442195ead19d3babc81c271831b4d915c531ca1a
title: Automatically Resizing a Canvas App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/using/resizing/canvas-app-autogrow-code-example.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-autogrow-code-example.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2bd8c988875ea0e1ea7334337ee9710afd0139eaae9590a3ec2a3921da51d3f4
products:
  - Salesforce Platform
---

# Automatically Resizing a Canvas App

The following code examples show how to call the `autogrow` method to resize a canvas app. Use this method when your content will change size, but you’re not sure when.

**note:** In Mozilla® Firefox® and Microsoft® Internet Explorer®, the `autogrow` method might not resize the frame if the content size is reduced. In this case, you can use the `resize` method to specify the exact size that you want to change the frame to.


```java

// Turn on auto grow with default settings.
Sfdc.canvas(function() {
    sr = JSON.parse('<%=signedRequestJson%>');
    Sfdc.canvas.client.autogrow(sr.client);
});

// Turn on auto grow with polling interval of 100ms (milliseconds).
Sfdc.canvas(function() {
    sr = JSON.parse('<%=signedRequestJson%>');
    Sfdc.canvas.client.autogrow(sr.client, true, 100);
});

// Turn off auto grow.
Sfdc.canvas(function() {
    sr = JSON.parse('<%=signedRequestJson%>');
    Sfdc.canvas.client.autogrow(sr.client, false);
});
```

**See Also**  


-   [Resizing a Canvas App](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-resizing.md)
-   [Explicitly Resizing a Canvas App](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-resize-code-example.md)

