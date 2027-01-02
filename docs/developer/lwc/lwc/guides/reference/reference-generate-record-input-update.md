---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e72846e75915bd35c6fdc839faf5d1ae6b57b4262e15e8a4f2b13f4922c3f12b
title: generateRecordInputForUpdate(record, objectInfo)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/reference-generate-record-input-update.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-generate-record-input-update.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8912e51f232b4bfc0d98af50d9672d40136e1e943aff904a4b476581600d48b4
products:
  - Salesforce Platform
---
# `generateRecordInputForUpdate(record, objectInfo)`

Generates a representation of a record (Record Input) that can be used to update a record using `updateRecord(recordInput)`. Passing in `ObjectInfo` filters the Record Input to only fields that are updateable.

## Syntax

```javascript
import { generateRecordInputForUpdate } from 'lightning/uiRecordApi';
generateRecordInputForUpdate(record: Record, objectInfo?: ObjectInfo): RecordInput
```

## Parameters

| Parameter Name | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                      | Required?                               |
| -------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| `record`       | Object | A [Record](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_record.htm#ui_api_responses_record) object that contains source data. To get data to build the Record object, use the [getRecord](https://developer.salesforce.com/docs/platform/lwc/guide/wire-adapters/reference-wire-adapters-record.md) wire adapters.                                                                                                                                 | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `objectInfo`   | Object | The [ObjectInfo](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_responses_object_info.htm#ui_api_responses_object_info) corresponding to the `apiName` on the record. To get the object info, use the [getObjectInfo](https://developer.salesforce.com/docs/platform/lwc/guide/wire-adapters/reference-wire-adapters-object-info.md) wire adapter. If provided, only fields with the property `updateable=true` (excluding `Id`) are included in the response. |                                         |

## Returns

A [Record Input](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_requests_record_input.htm) object with its data populated from the given record. Returns all fields whose values are not nested records.

## Usage

Return the Record Input object on a record.

```javascript
import { LightningElement, api, wire } from "lwc";
import { getRecord, generateRecordInputForUpdate } from "lightning/uiRecordApi";
import { getObjectInfo } from "lightning/uiObjectInfoApi";

export default class WireGenerateRecordInput extends LightningElement {
  @api recordId;
  @api objectApiName;

  @wire(getRecord, {
    recordId: "$recordId",
    layoutTypes: "Full",
    modes: "Edit",
  })
  wiredRecord;

  get recordInputForUpdate() {
    if (!this.wiredRecord.data || !this.objectInfo.data) {
      return undefined;
    }

    const recordInput = generateRecordInputForUpdate(this.wiredRecord.data, this.objectInfo.data);
    return recordInput;
  }

  get errors() {
    return this.wiredRecord.error;
  }
}
```

The object returned by `generateRecordInputForUpdate` for a contact record looks like this. The fields returned depend on what your admin has included in the object's layout.

```javascript
{
  "fields":{
    "AccountId":"0011a0000000000AAA",
    "AssistantName":null,
    "AssistantPhone":null,
    "Birthdate":"1941-09-26",
    "Department":"Finance",
    "Description":null,
    "Email":"ajames@example.com",
    "Fax":"+1 415 1234567",
    "FirstName":"Ashley",
    "HomePhone":null,
    "LastName":"James",
    "LeadSource":"Public Relations",
    "MailingCity":"San Francisco",
    "MailingCountry":"USA",
    // More fields here
    "Id":"0031a0000000000AAA"
  }
}
```

We recommend using `getRecord` with `layoutTypes` (instead of `fields`) only if the resulting data will be used with the actual layout.

If you need specific fields, use `fields` or `optionalFields` rather than assume that those fields are present in the layout.

## Example

See the [ldsGenerateRecordInputForCreate](https://github.com/trailheadapps/lwc-recipes/tree/main/force-app/main/default/lwc/ldsGenerateRecordInputForCreate) example in the lwc-recipes repository.
