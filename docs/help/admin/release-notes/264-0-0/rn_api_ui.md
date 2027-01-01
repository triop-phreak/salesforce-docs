---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc1bb7b9e71429fd3ad3c9062dfe8ceb85197106482deda26c7407f5180386c9
title: User Interface API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_api_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_api_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f676e4f12feac72ee6d5c54858b885a42af222b15974f510371c88515589acb7
description: Build Salesforce UI for native mobile apps and custom web apps.
products:
  - Cross Cloud
release: "264"
---
# User Interface API

Build Salesforce UI for native mobile apps and custom web apps.

- **[Changed User Interface API Response Bodies](https://help.salesforce.com/s/articleView?id=release-notes.rn_api_ui.htm&release=264.0.0&type=5)**  
    These response bodies have changes.
- **[Supported Objects](https://help.salesforce.com/s/articleView?id=release-notes.rn_api_ui.htm&release=264.0.0&type=5)**  
    All new standard objects are auto-enabled for use with User Interface API.

#### See Also

- [_User Interface API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_get_started.htm)

## Changed User Interface API Response Bodies

These response bodies have changes.

### Actions

Platform Action

These properties aren’t available in this response body.

- `pageDeveloperName`
- `targetParentField`
- `targetRecordTypeId`

These properties were previously documented as available in API version 67.0.

## Supported Objects

All new standard objects are auto-enabled for use with User Interface API.

To view new objects that are auto-enabled for User Interface API, see [New and Changed Objects](https://help.salesforce.com/s/articleView?id=release-notes.rn_api_objects.htm&release=264.0.0&type=5 "Access more data through these new and changed standard objects.").

These standard objects aren’t new to your org but are new for User Interface API.

- Dashboard
- LoyaltyAggrPointExprtLedger
- VideoCallParticipant
- VideoRecording

These standard objects are already supported in User Interface API, and they’re newly supported for list views and most recently used list views.

- ReceivedDocument

#### See Also

- [_User Interface API Developer Guide_: Supported Objects](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_get_started_supported_objects.htm)