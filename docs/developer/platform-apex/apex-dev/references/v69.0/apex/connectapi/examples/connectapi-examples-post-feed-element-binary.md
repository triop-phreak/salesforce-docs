---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c3c78aa3290b8a6d65c585bca9521953ddb73eefc48d87124556a7bf625536e
title: Post a Feed Element with a New File (Binary) Attachment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/connectapi/examples/connectapi-examples-post-feed-element-binary.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-post-feed-element-binary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e2237a8e462445b78a43a72f6bedca9aed9f2ae52fcba8121868a40d84f72bb
products:
  - Salesforce Platform
---

# Post a Feed Element with a New File (Binary) Attachment

Call a method to post a feed element with a new file.

**important:** In version 36.0 and later, you can’t post a feed element with a new file in the same call. Upload files to Salesforce first, and then specify existing files when posting a feed element.

This example calls [`postFeedElement(communityId, feedElement, feedElementFileUpload)`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ChatterFeeds_static_methods.htm#apex_ConnectAPI_ChatterFeeds_postFeedElement_2) to post a feed item with a new file (binary) attachment.



```apex
ConnectApi.FeedItemInput input = new ConnectApi.FeedItemInput();
input.subjectId = 'me';

ConnectApi.ContentCapabilityInput contentInput = new ConnectApi.ContentCapabilityInput();
contentInput.title = 'Title';

ConnectApi.FeedElementCapabilitiesInput capabilities = new ConnectApi.FeedElementCapabilitiesInput();
capabilities.content = contentInput;

input.capabilities = capabilities;

String text = 'These are the contents of the new file.';
Blob myBlob = Blob.valueOf(text);
ConnectApi.BinaryInput binInput = new ConnectApi.BinaryInput(myBlob, 'text/plain', 'fileName');

ConnectApi.ChatterFeeds.postFeedElement(Network.getNetworkId(), input, binInput);
```
