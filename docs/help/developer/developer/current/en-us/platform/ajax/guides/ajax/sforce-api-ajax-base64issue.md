---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97481657a720f3c79106ced6c0d48b766230d4da00e274ab116dae3e291d9068
title: Working with Base64 Binary Encoded Strings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/ajax/guides/ajax/sforce-api-ajax-base64issue.md
canonical_url: https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-base64issue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2eda34ced864c7341c9837722834052b3c52b2574405f586e05af7c02e95c201
products:
  - Salesforce Platform
---

# Working with Base64 Binary Encoded Strings

When working with Base64 encoded binary documents, access the document directly using the Id, rather than decoding Base64 in JavaScript.

Base64 encoding and decoding is very slow in JavaScript. Also, encoding and decoding does not work correctly for binary or multibyte strings. We do not recommend that you manipulate Base64 binary encoded strings with the AJAX Toolkit. However, if you want to read a document with Base64 binary encoding, you can use the API to query for the Id of the document and then download it directly from the server.

The following example demonstrates how to query for the document Id and then download it from the server.

```html
<html>
<head>
<script type="text/javascript" src="//ajax.googleapis.com/ajax/libs/dojo/1.10.4/dojo/dojo.js"></script>
<script src="/soap/ajax/68.0/connection.js"></script>

<script>
function setup() {
  var document_ta = document.getElementById("document-ta");

  sforce.connection.query("select name, id from document limit 1",
    {onSuccess : querySuccess,
     onFailure : function(error, doc_ta) {
        doc_ta.value = "Oops something went wrong: " + error;
     },
     source: document_ta});
}

function querySuccess(result, doc_ta) {
  var records = result.getArray("records");

  if (records.length == 1) {
    dojo.io.bind({
      url: "/servlet/servlet.FileDownload?file=" + records[0].Id,
      load: loadDocument});
  } else {
    doc_ta.value = "no records found";
  }
}

function loadDocument(type, data, event) {
  var document_ta = document.getElementById("document-ta");
  document_ta.value = data;
}

</script>
</head>

<body onload="setup()">
<textarea id="document-ta" cols="80" rows="20">
</textarea>
</body>
</html>

```

**note:** This example uses the JavaScript toolkit Dojo, which you’ll need to upload as a static resource, reference from a CDN, or otherwise provide. For more information, see [http://dojotoolkit.org/](http://dojotoolkit.org/).

