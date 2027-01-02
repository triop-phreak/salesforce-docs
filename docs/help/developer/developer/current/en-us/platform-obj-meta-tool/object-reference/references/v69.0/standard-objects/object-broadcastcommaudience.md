---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87feaada27d636a0a0f35a2b9f8cf71d13b8c3edfc50be2e86ce46039461062b
title: BroadcastCommAudience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-broadcastcommaudience.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-broadcastcommaudience.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 895c1b690d230c17e3d780a4bacfd67df362ebe643d46b6bef01f4a130503b8f
products:
  - Salesforce Platform
---

# BroadcastCommAudience

Represents the audience that the broadcast communication is sent to.

## Version

Introduced in API version 56.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- To access this object with Service Cloud, enable Incident Management in Setup and set up Broadcast Communications.

## Fields

### AudienceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the broadcast communication audience.

- If `BroadcastType` is `Alert`, this value is the ID of the Group record where the message is sent to.
- If `BroadcastType` is `Email`, this value is the ID of the ListEmail record where the email is sent to.
- If `BroadcastType` is `ExperienceSiteBanner`, this value is the ID of the Network record where the banner is displayed at.
- If `BroadcastType` is `Slack`, this value is the ID of the CollaborationRoom record where the message is sent to.

This field is a polymorphic relationship field.
- **Relationship name:** Audience
- **Relationship type:** polymorphic
- **Refers to:** [CollaborationRoom](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-collaborationroom.html), [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [ListEmail](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-listemail.html), [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### BroadcastCommAudienceNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Auto-generated number for the BroadcastCommAudience record.

### BroadcastCommunicationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the broadcast communication record.

This field is a relationship field.
- **Relationship name:** BroadcastCommunication
- **Relationship type:** relationship
- **Refers to:** [BroadcastCommunication](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-broadcastcommunication.html)

### BroadcastFailureReason

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 59.0
- **Description:** The reason the broadcast communication failed to send.

### BroadcastType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Medium used to distribute the message.
- **Possible values:**
  - **Alert** — Alert
  - **Email** — Email
  - **ExperienceSiteBanner** — ExperienceSiteBanner
  - **Slack** — Slack

### MessageTimeStamp

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 59.0
- **Description:** If `BroacastType` is `Slack`, this value is the timestamp when the broadcast Slack message was sent.

### SiteBannerText

- **Type:** textarea
- **Properties:** Create, Nillable
- **Description:** If `BroadcastType` is `ExperienceSiteBanner`, this field contains the banner text displayed on the associated site.

### SiteBannerVisibility

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** If `BroadcastType` is `ExperienceSiteBanner`, this field contains information about who can view the banner.
- **Possible values:**
  - **AuthenticatedUsers** — AuthenticatedUsers
  - **GuestUsers** — GuestUsers

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The status of the broadcast communication.
- **Possible values:**
  - **Active** — Active — The site banner is visible on the site. Only applies if `BroadcastType` is `ExperienceSiteBanner`.
  - **Deleted** — Deleted — The message is successfully deleted and isn’t visible anymore. Only applies if `BroadcastType` is `Slack`.
  - **DeleteFailed** — DeleteFailed — The message failed to delete but is still visible. Only applies if `BroadcastType` is `Slack`.
  - **Failed** — Failed — The message failed to send. Applies to any `BroadcastType`.
  - **Inactive** — Inactive — The site banner isn’t visible on the site. Only applies if `BroadcastType` is `ExperienceSiteBanner`.
  - **Sent** — Sent — The message is sent successfully. Only applies if the `BroadcastType` is `Email` or `Slack`.
  - **Updated** — Updated — The message is successfully edited. Only applies if the `BroadcastType` is `Slack`.
  - **UpdateFailed** — UpdateFailed — The message failed to edit and the update isn’t visible. Only applies if the `BroadcastType` is `Slack`.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [BroadcastCommAudienceChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [BroadcastCommAudienceFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [BroadcastCommAudienceHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [BroadcastCommAudienceOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [BroadcastCommAudienceShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

