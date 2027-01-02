---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 434423a3d30ecf80a00f910eb25119ef12242b1283f50e2d58f620c09f22c934
title: Update Missing Referral Information Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/actions-obj-update-missing-referral-information.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-update-missing-referral-information.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc306d89ba4d32d0e400b716ea612fa6c1b8905a0ec25b193b3bdc7e4b140608
products:
  - Health
---

# Update Missing Referral Information Action

Saves missing information collected from a patient or provider for a referral to its linked record, such as a member plan. Use this invocable action in an Agentforce topic after the missing field values are collected.

This action is available in API version 69.0 and later.

You must have Health Cloud enabled to use this action. The action runs as the current user, so sharing and field-level security apply.

The action finds the one member plan linked to the referral through a clinical service request detail, then writes the non-blank values for the fields it allows. It writes the values it's given and doesn't check whether a field already has a value. For a patient caller, it saves only if the referral belongs to the verified patient. If no member plan is linked, or more than one is linked, nothing is saved.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/updateMissingReferralInfo`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`csrId`|String|Required.<br/>The ID of the clinical service request with the linked record to update.|
|`missingInfoJson`|String|Required.<br/>The JSON payload of missing field values to write, containing the target object API name and a list of field API names and values. Keep `objectApiName` and each `fieldApiName` unchanged, and omit fields that weren't supplied. See [Fields the Action Can Save](#fields-the-action-can-save) and [Value Formats](#value-formats).|
|`patientAccountId`|String|Optional.<br/>For a patient caller, the ID of the verified patient's account. When specified, the clinical service request must belong to this patient or no records are updated. Leave blank for a provider caller.|

`missingInfoJson` uses this shape.


```nolang
{
    "objectApiName": "MemberPlan",
    "missingFields": [
        {
            "fieldApiName": "GroupNumber",
            "fieldValue": "GRP-1234"
        }
    ]
}
```

## Fields the Action Can Save

Only Member Plan is supported. Other objects in `missingInfoJson` aren't supported, and other fields are skipped.

|Field|Field|Field|
|-----|-----|-----|
|`MemberNumber`|`MemberId`|`SubscriberId`|
|`GroupNumber`|`PayerId`|`PlanId`|
|`IssuerNumber`|`ExternalIdentifier`|`RelationshipToSubscriber`|
|`EffectiveFrom`|`EffectiveTo`||

## Value Formats

`MemberId`, `SubscriberId`, and `PayerId` take account IDs. `PlanId` takes a purchaser plan ID. `RelationshipToSubscriber` takes a picklist API value. `EffectiveFrom` and `EffectiveTo` take a date in `YYYY-MM-DD` format. Blank values are skipped.

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`isSuccess`|Boolean|Indicates whether the record was updated (`true`) or not (`false`).|
|`recordId`|String|The ID of the record that was updated.|
|`objectApiName`|String|The API name of the object whose record was updated.|
|`fieldsUpdated`|Integer|The number of fields written to the record.|
|`statusMessage`|String|A summary of the update result. A successful update returns `Updated {0} fields on {1} {2}.` {0} is the number of fields. {1} is the object API name. {2} is the record ID.|

## Example

**POST**

This sample request is for the Update Missing Referral Information action when a provider's office supplies two missing member plan values. Leave `patientAccountId` blank for a provider caller.


```nolang
{
    "inputs": [
        {
            "csrId": "0jyxx0000000001AAA",
            "patientAccountId": "",
            "missingInfoJson": "{\"objectApiName\":\"MemberPlan\",\"missingFields\":[{\"fieldApiName\":\"GroupNumber\",\"fieldValue\":\"GRP-1234\"},{\"fieldApiName\":\"IssuerNumber\",\"fieldValue\":\"80840\"}]}"
        }
    ]
}
```

This sample response is for a successful call.


```nolang
[
    {
        "actionName": "updateMissingReferralInfo",
        "errors": null,
        "isSuccess": true,
        "outputValues": {
            "isSuccess": true,
            "recordId": "0Sqxx0000000001AAA",
            "objectApiName": "MemberPlan",
            "fieldsUpdated": 2,
            "statusMessage": "Updated 2 fields on MemberPlan 0Sqxx0000000001AAA."
        }
    }
]
```

For a patient caller, set `patientAccountId` to the verified patient's account ID. If the referral belongs to someone else, the action saves nothing and returns the error for a referral that isn't linked to the verified patient.

## Error Messages

These messages are returned to Flow fault paths, API callers, and the agent. Placeholder values such as `{0}` are replaced at runtime.

|Scenario|Code|Message|
|--------|----|-------|
|`csrId` or `missingInfoJson` is blank. {0} is the parameter API name.|`REQUIRED_FIELD_MISSING`|{0} is required.|
|`missingInfoJson` isn't valid JSON. {0} is the parser error text.|`INVALID_ARGUMENT_TYPE`|missingInfoJson isn't valid JSON: {0}|
|`missingInfoJson` doesn't include `objectApiName`.|`REQUIRED_FIELD_MISSING`|objectApiName is required in missingInfoJson.|
|The JSON names an object the action doesn't support. {0} is the object API name.|`INVALID_ARGUMENT_TYPE`|The {0} object isn't supported by updateMissingReferralInfo.|
|The user can't access the object. {0} is the object API name.|`INSUFFICIENT_ACCESS_OR_READONLY`|Looks like you don't have access to {0}. Your Salesforce admin can help with that.|
|The referral doesn't belong to the verified patient, doesn't exist, or the user can't see it. {0} is `csrId`.|`INSUFFICIENT_ACCESS_OR_READONLY`|Clinical service request {0} isn't linked to the verified patient.|
|No record of that object is linked to the referral. {0} is the object API name. {1} is `csrId`.|`INVALID_ARGUMENT_TYPE`|No {0} record is linked to clinical service request {1}.|
|More than one record of that object is linked to the referral. {0} is the object API name. {1} is `csrId`.|`INVALID_ARGUMENT_TYPE`|Multiple {0} records are linked to clinical service request {1}. We can't determine which record to update.|
|Every value is blank, or every field is one the action doesn't allow. {0} is the object API name.|`REQUIRED_FIELD_MISSING`|No writable field values were provided for {0}.|
|A value isn't valid for the field's data type. {0} is the value. {1} is the field API name. {2} is the object API name. {3} is the data type.|`INVALID_ARGUMENT_TYPE`|Value '{0}' for field '{1}' on {2} isn't a valid {3}.|
|The platform rejects the save, for example because of a validation rule, field-level security, or sharing. {0} is the object API name. {1} is the record ID. {2} is the platform error text.|Platform error code, or `UNKNOWN_EXCEPTION`|Couldn't update {0} {1}: {2}|
|The save returns no result. {0} is the object API name. {1} is the record ID.|`UNKNOWN_EXCEPTION`|Updating {0} {1} returned no result.|
|An internal call that reads or saves the record fails.|`UNKNOWN_EXCEPTION`|Couldn't update the record linked to the clinical service request.|
|The action can't open a database connection.|`UNKNOWN_EXCEPTION`|A database error occurred while updating the record. Try again later.|
