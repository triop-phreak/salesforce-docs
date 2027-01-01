---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d33e8d8470148f6828380e2b75f69efe48321dc2dd0a9e08b54c78c01c5d156f
title: User Interface API Release Notes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/user-interface/guides/user-interface/get-started/ui-api-get-started-release-notes.md
canonical_url: https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-release-notes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10e803d4940f56186e80b756d7b4ce23527577a5f05b8a450f60bf58e2454875
products:
  - Salesforce Platform
---

# User Interface API Release Notes

Use the release notes to learn about the most recent updates and changes to User Interface API.

## Spring ’27 (v69.0)

These are the new and changed endpoints, request schemas, and response schemas for User Interface API.

### Changed Response Schemas

These response schemas are changed.

#### Actions

##### Platform Action

This response schema has this new property.

- `modalSize`—The modal size for Flow quick actions. Values are `Small`, `Medium`, or `Large`.

#### Apps

##### App

This response schema has this new property.

- `isAlertsPinnedViewEnabled`—If `true`, the Lightning App contains the Alerts pinned view.

### Supported Objects

All new standard objects are auto-enabled for use with User Interface API.

To view new objects that are auto-enabled for User Interface API, see [New and Changed Objects](https://help.salesforce.com/s/articleView?id=release-notes.rn_api_objects.htm&type=5) in the Salesforce Release Notes.

These standard objects aren’t new to your org but are new for User Interface API.

- ContentWorkspaceMember
- ContentWorkspacePermission
- ShiftStatus
- VoiceCallRecording
