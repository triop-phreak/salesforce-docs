---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65078b1a4bea72e4eea262156d8324f6a17f595f9700d4f8309a1ca5e076411d
title: API Tooling System Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-general-ref/tooling-system-fields.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-general/tooling-system-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08f3752afd12c2d2486a59bea18d5abb5274523663e79bc1ae433acac89273ef
products:
  - Salesforce Platform
---

# API Tooling System Fields

Some fields are system-generated. They are on most Tooling API objects, and are read-only.

These fields are automatically updated during API operations. For example, the `Id` field is automatically generated when a record is created, and the `LastModifiedDate` is automatically updated during any operation on an object.

## Id

- **Type:** ID
- **Description:** Globally unique string that identifies a record. `Id` fields have Defaulted on create and Filter access.

## IsDeleted

- **Type:** boolean
- **Description:** Indicates whether the record has been moved to the Recycle Bin (`true`) or not (`false`). Because this field does not appear in all objects, it is listed in the field table for each object.

## CreatedBy

- **Type:** User
- **Description:** The user who created the record. `CreatedBy` fields have Defaulted on create, Filter, Group, and Sort access.

## CreatedById

- **Type:** reference
- **Description:** ID of the User who created this record. `CreatedById` fields have Defaulted on create, Filter, Group, and Sort access.

## CreatedDate

- **Type:** dateTime
- **Description:** Date and time when this record was created. `CreatedDate` fields have Defaulted on create, Filter, and Sort access.

## LastModifiedBy

- **Type:** User
- **Description:** The user who last modified this record. `LastModifiedBy` fields have Defaulted on create, Filter, Group, and Sort access.

## LastModifiedById

- **Type:** reference
- **Description:** ID of the User who last updated this record. `LastModifiedById` fields have Defaulted on create, Filter, Group, and Sort access.

## LastModifiedDate

- **Type:** dateTime
- **Description:** Date and time when a user last modified this record. `LastModifiedDate` fields have Defaulted on create, Filter, and Sort access.

## SystemModstamp

- **Type:** dateTime
- **Description:** Date and time when this record was last modified by a user or by an automated process (such as a trigger). `SystemModstamp` fields have Defaulted on create and Filter access.

To verify which fields are available for an object, check the Tooling API WSDL.
