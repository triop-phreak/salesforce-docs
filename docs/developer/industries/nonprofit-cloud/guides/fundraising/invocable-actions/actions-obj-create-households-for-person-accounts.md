---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a190497e16daa57f40578126e43380951180f754b84952eacf469c43186ace1
title: Create Households for Person Accounts Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/invocable-actions/actions-obj-create-households-for-person-accounts.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/actions-obj-create-households-for-person-accounts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ceb38191221ce0941303be4abfbcf1ec1bbbbd4e62d588b55b596be6e7df48f
products:
  - Nonprofit
---

# Create Households for Person Accounts Action

Creates household accounts and related records for specified person accounts.

This action is available in API version 68.0 and later.

For each person account ID, the action creates an account contact relation, a party relationship group of type Household, and a household account. If the person account already has a primary household, the action returns the existing record IDs instead of creating new records.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/createHouseholdsForPersonAcct`

**Formats:** JSON

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

| Input | Type | Description |
| --- | --- | --- |
| `personAccountIds` | ID | Required. A collection of person account IDs for which to create households and related records. |

## Outputs

| Output | Type | Description |
| --- | --- | --- |
| `householdResults` | Apex-defined collection | A collection of `runtime_industries_household_automation_impl.HouseholdCreationApexOutput` results for the specified person accounts. Each result identifies the person account and its household records and indicates whether creation succeeded. |

Each item in `householdResults` contains these values.

| Value | Type | Description |
| --- | --- | --- |
| `personAccountId` | String | The ID of the person account associated with the result. |
| `householdAccountId` | String | The ID of the existing or newly created household account. |
| `partyRelationshipGroupId` | String | The ID of the existing or newly created party relationship group. |
| `accountContactRelationId` | String | The ID of the existing or newly created account contact relation. |
| `newlyCreated` | Boolean | Indicates whether the household records were newly created by this action. |
| `isSuccess` | Boolean | Indicates whether household creation or lookup succeeded for the person account. |
| `errorCode` | String | The error code if household creation or lookup fails. |
| `errorMessage` | String | The error message if household creation or lookup fails. |

## Example

Here's a request for the Create Households for Person Accounts action.



```nolang
{
  "inputs": [
    {
      "personAccountIds": [
        "001qTSbGiQOQjbgQVD",
        "001zVfdgClxY6qaQIC"
      ]
    }
  ]
}
```

Here's a response for the Create Households for Person Accounts action.



```nolang
[
  {
    "actionName": "createHouseholdsForPersonAcct",
    "errors": null,
    "isSuccess": true,
    "outputValues": {
      "householdResults": [
        {
          "personAccountId": "001qTSbGiQOQjbgQVD",
          "householdAccountId": "001rMki3Ui9c5MvQII",
          "partyRelationshipGroupId": "0wKDtyaNt1P8uMYMEZ",
          "accountContactRelationId": "07kCgVg8dDS2LloIRF",
          "newlyCreated": true,
          "isSuccess": true,
          "errorCode": null,
          "errorMessage": null
        },
        {
          "personAccountId": "001zVfdgClxY6qaQIC",
          "householdAccountId": "001ferYpccgwSKUAC2",
          "partyRelationshipGroupId": "0wKhtQPwAnfQwHBEL0",
          "accountContactRelationId": "07knvQ3Fxo5U3MjAFK",
          "newlyCreated": false,
          "isSuccess": true,
          "errorCode": null,
          "errorMessage": null
        }
      ]
    },
    "version": 1
  }
]
```
