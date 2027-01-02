---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb5526b9151fa4a2a5d43c0cd08faa2947878267af7bbbce84c838920bd36796
title: UserEsignVendorIdentifier
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/standard-objects/sforce-api-objects-useresignvendoridentifier.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-useresignvendoridentifier.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb63aa9b813dc1300f84e34ebe108b9f02af5ccc2776c7c4c707fcd35c0504f5
products:
  - Salesforce Contracts
---

# UserEsignVendorIdentifier

Used for integrating eSignature users. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ExternalUserIdentifier

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The user identifier used by the eSignature provider.

### UserId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The Salesforce user identifier.

This is a relationship field.

**Relationship Name:** User

**Relationship Type:** Lookup

**Refers To:** User

### Vendor

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The eSignature provider.

Possible values are `DocuSign`

The default value is 'DocuSign’.

### VendorType

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Indicates the type of vendor.

Possible values are `Internal` or `eSignature`

The default value is 'eSignature'.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[UserEsignVendorIdentifierChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm):** Change events are available for the object.

**[UserEsignVendorIdentifierFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm):** Feed tracking is available for the object.

**[UserEsignVendorIdentifierHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm):** History is available for tracked fields of the object.

**[UserEsignVendorIdentifierOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm):** Sharing rules are available for the object.

**[UserEsignVendorIdentifierShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm):** Sharing is available for the object.

