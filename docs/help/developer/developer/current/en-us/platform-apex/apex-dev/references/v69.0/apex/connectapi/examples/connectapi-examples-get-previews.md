---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 246c14b59ce347e16dfc0cf52911f009700ce2fd7ae1d44a92e5b9ea33437c0b
title: Get Previews
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/connectapi/examples/connectapi-examples-get-previews.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-get-previews.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f86d55cc1fd2c82aae5eec7246dc96077522e37a2a8a69f25e2eb883985e2c1a
products:
  - Salesforce Platform
---

# Get Previews

Call a method to get all supported preview formats and their respective URLs.

Call [`getPreviews(repositoryId, repositoryFileId)`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ContentHub_static_methods.htm#apex_ConnectAPI_ContentHub_getPreviews_1) to get all supported preview formats and their respective URLs and number of renditions. For each supported preview format, we show every rendition URL available.



```apex
final String gDriveRepositoryId = '0XCxx00000000ODGAY', gDriveFileId = 'document:1-zcA1BaeoQbo2_yNFiHCcK6QJTPmOke-kHFC4TYg3rk';
final ConnectApi.FilePreviewCollection previewsCollection = ConnectApi.ContentHub.getPreviews(gDriveRepositoryId, gDriveFileId);
for(ConnectApi.FilePreview filePreview : previewsCollection.previews){
   System.debug(String.format('Preview - URL: \'\'{0}\'\', format: \'\'{1}\'\', nbr of renditions for this format: {2}', new String[]{ filePreview.url, filePreview.format.name(),String.valueOf(filePreview.previewUrls.size())}));
   for(ConnectApi.FilePreviewUrl filePreviewUrl : filePreview.previewUrls){
      System.debug('-----> Rendition URL: ' + filePreviewUrl.previewUrl);
      }
}
```
