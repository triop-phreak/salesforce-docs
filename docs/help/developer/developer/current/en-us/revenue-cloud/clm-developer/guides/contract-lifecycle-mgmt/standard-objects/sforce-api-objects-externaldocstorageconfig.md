---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 302ccfd7f25f9c3c8f72b48bb5240c8e3d6820375cf53c426bc2989faf571a67
title: ExternalDocStorageConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/standard-objects/sforce-api-objects-externaldocstorageconfig.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/sforce-api-objects-externaldocstorageconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3764b9dbda1e4e2bbddf3428f4a2ed4922a6b3e2f32f5eca9d63ae91ac7fc98
products:
  - Salesforce Contracts
---

# ExternalDocStorageConfig

Represents a collection of fields to configure the external document storage for an object. It includes details such as location, path, and named credentials. For example, OneDrive is defined as an External Document Storage and is associated with the Salesforce Contract object.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### DocumentPath

**Type:** textarea

**Properties:** Create, Update

**Description:** Specifies the path from the root in the external storage where documents are stored.

### ExternalDocStorageIdentifier

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Specifies the ID of the external document storage.

### NamedCredentialId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The Named Credential associated with the External Document Storage Configuration. A named credential can be specified as an endpoint to simplify the setup of authenticated callouts.

This field is a relationship field.

**Relationship Name:** NamedCredential

**Relationship Type:** Lookup

**Refers To:** NamedCredential

### RecordTypeId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The Record Type associated with the Reference Object.

This field is a relationship field.

**Relationship Name:** RecordType

**Relationship Type:** Lookup

**Refers To:** RecordType

### StorageDriveType

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Specifies the external document storage drive. For example, Microsoft OneDrive.

Possible values are `MicrosoftOneDrive`—Microsoft OneDrive

The default value is `MicrosoftOneDrive`.

### TargetObject

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Specifies the object associated with the external document storage. For example, Document Template, Contract, All.

Possible values are `All`, `Contract`, or `DocumentTemplate`—Document Template

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[ExternalDocStorageConfigChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm):** Change events are available for the object.

**[ExternalDocStorageConfigFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm):** Feed tracking is available for the object.

**[ExternalDocStorageConfigHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm):** History is available for tracked fields of the object.

**[ExternalDocStorageConfigOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm):** Sharing rules are available for the object.

**[ExternalDocStorageConfigShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm):** Sharing is available for the object.

