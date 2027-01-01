---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 17fd0fd71acca071504ad91e558316d65d36874ea421f25c810314bfdbde2a32
title: ConnectApi.FeedEntityIsEditable
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_feed_entity_is_editable.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_entity_is_editable.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80554d76ff6a1c3fee5f7926d9b7fc163f1b25fbe055b34c450deda36d2518b1
description: Indicates if the context user can edit a feed element or comment.
---
# ConnectApi.FeedEntityIsEditable

Indicates if the context user can edit a feed element or comment.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| areAttachments​EditableByMe | Boolean | true if the context user can add and remove attachments on the feed element or comment, false otherwise. | 36.0 |
| feedEntityUrl | String | URL of the feed element or comment. | 34.0 |
| isEditableByMe | Boolean | true if the context user can edit the feed element or comment, false otherwise. | 34.0 |