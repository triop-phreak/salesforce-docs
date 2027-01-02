---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 388861095aa93090e9aea95bc32a757fc5c4a8620c6c24c9b9d1ad03538b99b3
title: BackgroundOperationResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-backgroundoperationresult.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-backgroundoperationresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c0386fb814215e7e3de30ac27aa0cfe3588553ba36d17edc4dc7731ab54d0ac
products:
  - Salesforce Platform
---

# BackgroundOperationResult

Stores error messages generated when or importing data into big objects using Bulk API.

Each instance of `BackgroundOperationResult` represents one error. The `Message` field stores the text of the error message. The `ParentID` field stores the:

- Batch ID for the data import, in case of Bulk API

Bulk API validates data at the time of import, and generates an error message for the first occurrence of invalid data in any row of the data file. The validation performed depends on the type of data being imported.

- **Text**—The length of the input string must be less than or equal to the length of the corresponding text field in the target object.
- **Number**—The input data must be a number, whose scale and precision are compatible with the corresponding number field in the target object.
- **ID—**The input data must be a valid 15- or 18-character ID.
- **DateTime**—The input data must be a valid dateTime value, in the approved format.
- **Lookup**—The lookup value must be a valid 15- or 18-character ID.

## Version

Introduced in API version 37.0.

This is a big object, available in API version 37.0 and later.

## Supported Calls

`describeSObjects()`, `query()`

## Fields

### Data

- **Type:** string
- **Properties:** Group, Nillable
- **Description:** The data that generated the error message. The total length is limited to 2,000 characters, and each column can occupy a maximum of 50 characters. Any data exceeding those limits is truncated.

### Message

- **Type:** string
- **Properties:** Group, Nillable
- **Description:** The text of the error message.

### MessageType

- **Type:** picklist
- **Properties:** Group, Nillable, Restricted picklist
- **Description:** The type of error message. The possible values are: ERROR, WARNING, or INFO.

### ParentId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The batch ID in Bulk API.

## Usage

You can check for errors by querying the `BackgroundOperationResult` object. For example, this query returns details of all errors in a data file imported using Bulk API, whose batch ID is `751xx000000006OAAQ`.

```
SELECT CreatedbyId, CreatedDate, Id, Message, MessageType, ParentId FROM BackgroundOperationResult WHERE ParentId = “751xx000000006OAAQ”
```

**note:** You can only view errors resulting from Bulk API requests that you initiated, unless you have the global permission to view all data.

