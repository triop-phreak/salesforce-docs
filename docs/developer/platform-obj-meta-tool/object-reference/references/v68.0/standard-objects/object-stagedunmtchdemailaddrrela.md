---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86bbee23d85026d97b955fc3ba049c9ff506986035aecea87851ec6ed24b571c
title: StagedUnmtchdEmailAddrRela
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-stagedunmtchdemailaddrrela.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-stagedunmtchdemailaddrrela.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 978700439542e046f177c39a1991c4cf1cb99662fcdeb16173672364a841d136
products:
  - Salesforce Platform
---
# StagedUnmtchdEmailAddrRela

Represents data about the message or event activity associated with an email address that Einstein Activity Capture can’t match with an existing user, contact, or lead record. Related to StagedUnmtchdEmailAddr, which represents data about the unmatched email address.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 65.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is available with Einstein Activity Capture when Sync Email as Salesforce Activity is turned on. If you turn on Einstein Activity Capture in Summer ’25 or later, Sync Email as Salesforce Activity is enabled by default.

## Fields

### RelatedActivityId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The unique ID of the related activity record, such as an email message or calendar event.

This field is a polymorphic relationship field.
- **Relationship name:** RelatedActivity
- **Relationship type:** polymorphic
- **Refers to:** [StagedEmail](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-stagedemail.html), [EmailMessage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailmessage.html), [Event](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-event.html)

### SourceActivity

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The activity type.
- **Possible values:**
  - **Event** — Event
  - **StagedEmail** — StagedEmail
  - **EmailAddress** — EmailAddress

### StagedUnmatchedEmailAddressId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The unique ID of the related unmatched email address record.

This field is a relationship field.
- **Relationship name:** StagedUnmatchedEmailAddress
- **Relationship type:** masterdetail
- **Refers to:** [StagedUnmtchdEmailAddr](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-stagedunmtchdemailaddr.html)

