---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3c5e6621542fbf1ae69d4ffa42debe294158d86f753fb9e5480f9f61fe337f9
title: "Step 3: Create the Static Resources"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/code-examples/code-sample-interactive-vfp-create-static-resources.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/code-sample-interactive-vfp-create-static-resources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b04e993f150b33ca4efc66b8f270dc6d8e7118c1e4fa45f6002c225f73fd31d8
products:
  - Salesforce Platform
---

# Step 3: Create the Static Resources

1.  Download this static resource .zip file: [streaming_api_interactive_visualforce_demo-v40.zip](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/streaming_api_interactive_visualforce_demo-v40.zip)

2.  Extract the following files from the .zip fle:

    |File Name|Description|
    |---------|-----------|
    |cometd.zip|Files for CometD version 3.1.0 and the Dojo toolkit used by demo.js. When you define a .zip archive file as a static resource, Visualforce can access the files in that archive. The .zip file becomes a virtual file system.|
    |demo.css|The CSS code that formats the Visualforce page.|
    |demo.js|The code used by the page to subscribe to the channel, receive and display the notifications, and unsubscribe from the channel.|
    |json2.js|The JavaScript library that contains the `stringify` and `parse` methods.|
    |StreamingApiDemo|The Visualforce page that displays the Streaming API notifications.|

3.  From Setup, enter `Static Resources` in the `Quick Find` box, then select **Static Resources** to add the extracted files with the following names:

    |File Name|Static Resource Name|
    |---------|--------------------|
    |cometd.zip|cometd_zip|
    |demo.css|demo_css|
    |demo.js|demo_js|
    |json2.js|json2_js|


