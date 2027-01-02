---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49ce7cbd67a94b6fcfb4636ab59678388e3f214ea375676260fdd61dcf5bdb3b
title: AsyncOpSyndicationFeedFile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/retired-objects/object-asyncopsyndicationfeedfile.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/retired-objects/object-asyncopsyndicationfeedfile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 084ce8755e3d8007d5cc68a6edad0bd78ac81bc6298de6f8859d00c8630399e3
products:
  - Salesforce Platform
---

# AsyncOpSyndicationFeedFile

Represents the sync status of file-related information shared with external channels such as Facebook and Instagram. This object is available in API version 64.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules

This object is available only if the B2B Commerce or D2C Commerce license is enabled.

## Fields

### AsyncOpSyndicationFeedFileNumber

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: ID assigned to each syndication feed file record, and used for tracking and reference purposes.

### AsyncOperationTrackerId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: ID assigned to the Async Operation Tracker record, which monitors and manages the lifecycle of the syndication process.

  This field is a relationship field.

- **Relationship Name**: AsyncOperationTracker
- **Refers To**: [AsyncOperationTracker](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asyncoperationtracker.md)

### FeedContentBody

- **Type**: base64
- **Properties**: Nillable
- **Description**: The content of the feed file that is syndicated to the external platform.

### FeedContentContentType

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Specifies the format of the feed file to ensure proper processing. For example, CSV, JSON, or XML files.

### FeedContentLength

- **Type**: int
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The size of the feed file in bytes, which is used for validation and processing requirements.

### FeedContentName

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The name of the feed file, which includes identifiers like timestamp or sequence number.

### FeedScope

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: Defines the scope or category of the feed. For example, if the feed applies to main, country-specific, or language-specific catalog segments.
- **Possible values**:

  - `CountryFeed`
  - `LanguageFeed`
  - `MainFeed`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: For internal use only.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: For internal use only.

### PlatformConnections

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: The external channel or destination for syndication.
- **Possible values**:

  - `Meta`

### SyncMode

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: Specifies the type of sync being performed.
- **Possible values**:

  - `FullSync`

## Associated Objects

This object has these associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AsyncOpSyndicationFeedFileChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)
- [AsyncOpSyndicationFeedFileFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)
- [AsyncOpSyndicationFeedFileHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)
- [AsyncOpSyndicationFeedFileOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)
- [AsyncOpSyndicationFeedFileShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)
