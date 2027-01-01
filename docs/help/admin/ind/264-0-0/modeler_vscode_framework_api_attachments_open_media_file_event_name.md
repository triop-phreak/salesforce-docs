---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44bb33332531356cd565d66b679f313d56568d8136636d60076b5ffa10e81aac
title: getOpenMediaFileEventName(fileExtension)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_framework_api_attachments_open_media_file_event_name.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_framework_api_attachments_open_media_file_event_name.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5171f744aa7369bde3e8890893f677832b1e3111324b6a2f02bc1f1d41556111
description: Gets the event name to be used for opening the media file.
products:
  - Consumer Goods
release: "264"
---
# getOpenMediaFileEventName(fileExtension)

Gets the event name to be used for opening the media file.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

fileExtension: Extension of the media file to be opened.

## Returns

The event name to be used for opening the media file.

## Example

```
Attachment.getOpenMediaFileEventName("jpg")
"FWOpenMediaFile"
Attachment.getOpenMediaFileEventName("png")
"FWOpenMediaFile"
Attachment.getOpenMediaFileEventName("doc")
"FWOpenMediaFile"
Attachment.getOpenMediaFileEventName("mov")
"FWOpenMediaFile"
Attachment.getOpenMediaFileEventName("mp9")
"FWOpenMediaFileExternally"
```