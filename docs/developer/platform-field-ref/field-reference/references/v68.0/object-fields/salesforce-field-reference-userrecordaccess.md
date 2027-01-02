---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ad7e34acda4ad7286533e73b6c3e602cae0e49b22dfc173b46a3be982acbd5f
title: UserRecordAccess
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-userrecordaccess.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-userrecordaccess.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f7495f563643813733dcb99a6d3208a775407522a31e4d225b86d2a00a80685
products:
  - Salesforce Platform
---

# UserRecordAccess

Represents a user’s access to a set of records. This object is read only and is available in API version 24.0 and later. This object doesn’t consider whether a user’s access is blocked by a restriction rule.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [UserRecordAccess](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_userrecordaccess.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`HasAllAccess`|Has All Access|boolean| | | | |
|`HasDeleteAccess`|Has Delete Access|boolean| | | | |
|`HasEditAccess`|Has Edit Access|boolean| | | | |
|`HasReadAccess`|Has Read Access|boolean| | | | |
|`HasTransferAccess`|Has Transfer Access|boolean| | | | |
|`Id`|User Record Access ID|id| |18| | |
|`MaxAccessLevel`|Maximum Access Level|picklist| |40| | |
|`RecordId`|Record ID|picklist| |40| | |
|`UserId`|User ID|reference| |18| | |

