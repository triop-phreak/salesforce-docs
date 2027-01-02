---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3f69c76dc957020ac835cfc96bf7c8e9098e44f73f8e8604ff965c4522266d7
title: ZIP Support
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/integration/apex-zip.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-zip.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a78f5422213547c1bda4858a8b3569c2f25b4b6ab08a7a4a626f04cb3cac47f
products:
  - Salesforce Platform
---

# ZIP Support

Take advantage of a native Apex Zip library to create and extract ZIP archive files by using the class methods in the `Compression` namespace.

You can compress multiple attachments or documents into an Apex blob that contains the ZIP archive. You can also specify the data to be extracted from the zip archive, without uncompressing the entire ZIP archive. To optimize compression, you can specify a compression method and compression level.

This example code extracts a JSON translation file from a callout response containing a ZIP archive by getting and extracting the specified entry from the ZIP archive.



```apex
HttpRequest request = new HttpRequest();
request.setEndpoint('callout:My_Named_Credential/translationService');
request.setMethod('POST');
// Set request payload to translate...

HttpResponse response = new Http().send(request);
Blob translationZip = response.getBodyAsBlob();

ZipReader reader = new ZipReader(translationZip);
ZipEntry frTranslation = reader.getEntry('translations/fr.json');
Blob frTranslationData = reader.extractEntry(frTranslation);

```

**See Also**

- [_Apex Reference Guide_: Compression NameSpace](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_Compression.htm)
