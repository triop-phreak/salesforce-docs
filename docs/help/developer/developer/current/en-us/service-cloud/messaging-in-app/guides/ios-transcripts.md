---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad5a4e4083df1e1c4f1f79ae4cb460d6d4f0b9571550ee1f6341a3cd82f0066e
title: Transcripts for iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-in-app/guides/ios-transcripts.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-in-app/guide/ios-transcripts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06a1680b2af764634a12b78faa5db599934b771fb9b6ef5de4432d83c36a8cf7
products:
  - Digital Engagement
---
# Transcripts for iOS

Using the retrieve transcript API, you can access the transcript and decide how to display that information to your users. This API downloads a transcript of the conversation represented in the [`conversationClient`](https://salesforce-async-messaging.github.io/messaging-in-app-ios/documentation/smiclientcore/conversationclient/).

See the [Allow End Users to Download a Transcript of a Messaging Session](https://help.salesforce.com/s/articleView?id=service.miaw_download_transcript.htm&type=5) page to learn how to turn the save transcript feature on or off for your org.

**important:** This feature requires version 1.5.0 or later of the Enhanced In-App Chat SDK.


This article applies to the following implementations:

| UI SDK | Core SDK |
| :----: | :------: |
|        |    ✅    |


The API returns a PDF document per call. The host app is responsible for what to do with this file. For example, you can save it to your files or share it.

To retrieve the transcript, use the `retrieveTranscript()` method on the [`conversationClient`](https://salesforce-async-messaging.github.io/messaging-in-app-ios/documentation/smiclientcore/conversationclient) object.

```
let core = CoreFactory.create(withConfig: config)
let client = core.conversationClient(with: config)
client.retrieveTranscript { document, error in
  if error != nil {
     // TO DO: Handle error
     return
  }

  // TO DO: Handle document
  // The API returns a document as an object of type PDFDocument.
}
```
