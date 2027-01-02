---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6a5b37e17b4776c6c61988968d7bb511dad57aab16e84955e035e2b0da713dc
title: VideoClipSpecification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-videoclipspecification.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-videoclipspecification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d7e4ab3834bdb5da3520fa9c2b156e6952b2e225b9c8c91bdd286ee1b4cc5de3
products:
  - Salesforce Platform
---
# VideoClipSpecification

Represents a configuration that defines how video clips are generated and delivered to external platform (for example, Slack) enabling automatic sharing of key moments from video calls.

## Version

Introduced in API version 68.0.

## Supported Calls

`delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`

## Special Access Rules
- This object is available only when Momentum and Smart clips are enabled for the org.

## Fields

### DeliveryConfiguration

- **Type:** textarea
- **Description:** Required. JSON array that specifies where and how clips are delivered after extraction. Each object defines a delivery target, including the platform (such as Slack or a Salesforce Flow), the destination channel or endpoint, and any platform-specific routing details.

### DisplayConfiguration

- **Type:** textarea
- **Properties:** Nillable
- **Description:** JSON array defining display preferences for delivered posts, such as whether to include call context, transcript quote, video clip, or opportunity link.

### InsightTypeId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Required. The engagement insight type that triggers clip extraction from a video call recording.
- **Relationship name:** InsightType
- **Relationship type:** relationship
- **Refers to:** EngagementInsightType

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort, Update
- **Description:** Required. The unique display name of the Video Clip Specification record. It identifies the configuration rule used to determine when and how video call recording clips are automatically extracted.

### ObjectApiName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The API name of the Salesforce object to which the filter condition applies. Specifies the object type whose records are evaluated to determine whether a video call recording clip must be extracted.

### ObjectFilterCriteria

- **Type:** textarea
- **Properties:** Nillable
- **Description:** JSON array defining filter conditions that determines which video calls qualify for clip extraction under VideoClipSpecification, evaluated against the specified object's records.

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Required. Indicates whether VideoClipSpecification is active or not.

Possible values are:

- Active

- Inactive

- Error

### StatusReason

- **Type:** textarea
- **Properties:** Nillable
- **Description:** Provides additional context for the current status. Populated with error details on failure or with the platform response on successful delivery. This field is null in all other states.

