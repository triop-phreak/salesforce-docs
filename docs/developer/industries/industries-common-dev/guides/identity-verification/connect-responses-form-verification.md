---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ca8d9f9d1a56828a3437cd1bbcc0a10c828f615bde3a76d8f6de26e82c18da0
title: Form Verification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/identity-verification/connect-responses-form-verification.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-form-verification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05162154de30071879b7fd0d190852ef5cd7cd3937a13a1177c46151e213aee5
products:
  - Industry Solutions
---

# Form Verification

Output representation of form verification responses.

## JSON Example



```nolang
{
  "developerName": "SampleAccountSearch",
  "selectedRecordId": "001xx000003DGV3AAO",
  "isVerified": false,
  "formVerificationFieldList": {
    "formVerificationFields": [
    {
      "developerName": "SampleAccountName",
      "isVerified": true
    },
    {
      "developerName": "SampleAccountNumber",
      "isVerified": true
    },
    {
      "developerName": "SamplePhone",
      "value": "4158764524",
      "isVerified": false
    },
    {
      "developerName": "SamplePostalCode",
      "isVerified": true
    }
    ]
  },
  “displayRecordDetails”: {
	“displayRecordId”: “001axxxxxxx”,
	“displayRecordName”: “SomeReferenceRecord”
  },
 "status": {
    "code":201,
    "message": "Identity Verification is processed successfully."
  }
}

```

## Properties

| Property Name               | Type                                                                                                                                | Description                                                                                                                      | Filter Group and Version | Available Version |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `developerName`             | String                                                                                                                              | Developer name of identity verification process detail.                                                                          | Small, 58.0              | 58.0              |
| `displayRecordDetails`      | [Identity Verf Form Display Record](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-form-verification-display-record-details-outpu.md)                            | Name of the field that contains information about the record that's shown to the user after identity verification is successful. | Small, 58.0              | 58.0              |
| `formVerificationFieldList` | [Identity Verf Form Field List Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-form-verification-field-list.md)                                           | Required and optional verification fields, values, and results.                                                                  | Small, 58.0              | 58.0              |
| `isVerified`                | Boolean                                                                                                                             | Indicates whether the identity of the customer or representative is verified (`true`) or not (`false`).                          | Small, 58.0              | 58.0              |
| `retryCount`                | Integer                                                                                                                             | For internal use only.                                                                                                           | Small, 58.0              | 58.0              |
| `selectedRecordId`          | String                                                                                                                              | Record ID of the selected customer or representative.                                                                            | Small, 58.0              | 58.0              |
| `status`                    | [Error Response](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_error_response.htm) | Status of the form verification API request.                                                                                     | Small, 58.0              | 58.0              |
