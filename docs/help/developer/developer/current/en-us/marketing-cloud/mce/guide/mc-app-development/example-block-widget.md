---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c463d023cff66b188ac3d9ee284cb32f59a7d3107a21a39b7c8e566ab510f72c
title: Custom Block Widget Example
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-app-development/example-block-widget.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/example-block-widget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cbcf4fca2317aac9f76963cc6a22a2afc08f36d68030c32f932e935ed800a4e2
products:
  - Marketing Cloud Engagement
---
# Custom Block Widget Example

This example is a custom Quilljs block in a single HTML page that is served by a node app and hosted on Heroku.

https://quill-block.herokuapp.com/



```js
var BlockSDK = require("blocksdk");
if (window.self === window.top) {
  document.body.innerText =
    "This application is for use in the Marketing Cloud Engagement Content Builder editor only.";
} else {
  var sdk = new BlockSDK();
  sdk.getContent(function (content) {
    var quill = new Quill("#editor-container", {
      theme: "snow",
    });
    quill.root.innerHTML = content;
    function saveText() {
      var html = quill.root.innerHTML;
      sdk.setContent(html);
      sdk.setSuperContent("This is super content: " + html);

      sdk.getData(function (data) {
        var numberOfEdits = data.numberOfEdits || 0;
        sdk.setData({
          numberOfEdits: numberOfEdits + 1,
        });
      });
    }
    quill.on("text-change", saveText);
  });
}
```
