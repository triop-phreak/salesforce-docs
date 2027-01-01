---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 40c994246ca0d0e0beb0dfec6492cc7c20e9c770de2b3c725feda80863434b3e
title: ConnectApi.MessageBodyInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_msgBody.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_msgBody.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: bcf26dc14d62e1464f5838559d6cbb52b41779ddbe2a85daf3db4ed614cfa87c
description: Add rich messages to feed items and comments.
---
# ConnectApi.MessageBodyInput

Add rich messages to feed items and comments.

| Property | Type | Description | Available Version |
| --- | --- | --- | --- |
| message​Segments | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​MessageSegment​Input](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_messageSegmentInput.htm "Used to add rich message segments to feed items and comments.")\> | List of message segments contained in the body | 28.0 |

#### See Also

- [ConnectApi.FeedItemInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_feedItem.htm "Used to create rich feed items, for example, feed items that include @mentions or files.")
- [ConnectApi.CommentInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_comment.htm "Comment input used to add rich comments, for example, comments that include mentions or file attachments.")
- [ConnectApi.AnnouncementInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_announcement.htm "An announcement.")