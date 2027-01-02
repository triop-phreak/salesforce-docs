---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fecfc2faa9440e27a8fdb8cbd59b8224b500808a8c1b3cd7e74a6b92ffae3666
title: BroadcastCommunication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-broadcastcommunication.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-broadcastcommunication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d14cebad9109f1da852c63f73fd68ae9392831ce2a6b2a084111866147db5cc
products:
  - Salesforce Platform
---

# BroadcastCommunication

Represents a broadcast communication related to an incident.

## Version

Introduced in API version 56.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`

## Special Access Rules
- To access this object with Service Cloud, enable Incident Management in setup and set up Broadcast Communications.

## Fields

### Body

- **Type:** textarea
- **Properties:** Create, Nillable
- **Description:** - If `BroadcastType` is `Alert`, this field contains the alert message.
- If `BroadcastType` is `Email`, this field contains the email body text.
- If `BroadcastType` is `ExperienceSiteBanner`, this field is empty.
- If `BroadcastType` is `Slack`, this field contains the Slack message.

### BroadcastCommunicationNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Auto-generated number for every BroadcastCommunication record.

### BroadcastType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Medium used to distribute the message.
- **Possible values:**
  - **Alert** — Alert
  - **Email** — Email
  - **ExperienceSiteBanner** — ExperienceSiteBanner
  - **Slack** — Slack

### CustomNotificationTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 58.0
- **Description:** ID of the custom notification template used to frame the Slack message. Only applies if `BroadcastType` is `Slack`.

This field is a relationship field.
- **Relationship name:** CustomNotificationType
- **Relationship type:** relationship
- **Refers to:** [CustomNotificationType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-customnotificationtype.html)

### IsAiGenerated

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 68.0
- **Default value:** false

### RelatedRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the incident associated with the broadcast communication.

This field is a relationship field.
- **Relationship name:** RelatedRecord
- **Relationship type:** polymorphic
- **Refers to:** [ChangeRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-changerequest.html), [Incident](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-incident.html)

### Subject

- **Type:** textarea
- **Properties:** Create, Nillable
- **Description:** - If `BroadcastType` is `Alert`, this field is the alert message in the format “Incident Alert | <Incident subject> | <Incident Number>.”
- If `BroadcastType` is `Email`, this field is the subject of the email sent.
- If `BroadcastType` is `ExperienceSiteBanner`, this field is empty.
- If `BroadcastType` is `Slack`, this field is in the format “Incident Alert | <Incident Subject>."

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [BroadcastCommunicationChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [BroadcastCommunicationFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [BroadcastCommunicationHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [BroadcastCommunicationOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [BroadcastCommunicationShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

