---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e15ce880b4a608601fb62928ac7eaa6c94128171f362406a93ea4dff5aa9492
title: Hide Transcripts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-in-app/guides/ios-hide-transcripts.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-in-app/guide/ios-hide-transcripts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b13930923d9636079f11f737c98f8b7f02740ae4640e08d04b6b0a4fff114835
products:
  - Digital Engagement
---
# Hide Transcripts

Use the UIConfiguration object to hide the transcript button from the conversations menu.

This article applies to the following implementations:

| UI SDK | Core SDK |
| :----: | :------: |
|   ✅   |          |

**important:** This feature requires version 1.7.0 or later of the Enhanced In-App Chat SDK.


```
​​/**
 * Create a UIConfiguration object and set the transcriptConfiguration
 * value to false to hide it.
 */
let configuration = UIConfiguration(serviceAPI: <String>, organizationId: <String>, developerName: <name>, conversationId: <UUID>)
configuration.transcriptConfiguration = TranscriptConfiguration(allowTranscriptDownload: false)
```
