---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90874fda20cae78f2e2769b174a20541e7a54f657055cd34797f16182c5cd4a2
title: Create Records Using sObject Basic Information
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-sobject-basic-info-post.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-basic-info-post.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 696b6834ecfd23bc910005b62497798e580cf60d11b9989632a57a4f13e8d61f
products:
  - Salesforce Platform
---

# Create Records Using sObject Basic Information

Creates a new record for a specified object based on field values in the request body.

You must specify values for required fields in the request body. Specifying values for other fields is optional.

To set a field to `null` in an XML request body, use the `fieldsToNull` element. See [Set fields to null](https://developer.salesforce.com/docs/platform/api-rest/do-me/dome-update-fields.md#set-fields-to-null).

## Syntax

**URI:** `/services/data/vXX.X/sobjects/sObject/`

**Formats:** JSON, XML

**HTTP Method:** POST

**Authentication:** `Authorization: Bearer token`

**Parameters**

| Parameter      | Description                                                                                                                                                       |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Content-Type` | An optional header, specifying the format for the request and response. Possible choices are `Content-Type: application/json` or `Content-Type: application/xml`. |
| `sObject`      | The name of the object. For example, `Account`. A required path parameter.                                                                                        |

## Example

- For an example of creating a new record using POST, see [Create a Record](https://developer.salesforce.com/docs/platform/api-rest/do-me/dome-sobject-create.md).
- For an example of create a new record along with providing blob data for the record, see [Insert or Update Blob Data](https://developer.salesforce.com/docs/platform/api-rest/do-me/dome-sobject-insert-update-blob.md).

**See Also**

- [Object Reference for the Salesforce Platform](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/)
