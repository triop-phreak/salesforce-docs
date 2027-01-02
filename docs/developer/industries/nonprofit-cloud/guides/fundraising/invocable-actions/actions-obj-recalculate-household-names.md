---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d244198855deff5eb162a4e68b2ca63d09730be11712fe8ac045dbfa1c17ac9e
title: Recalculate Household Names Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/invocable-actions/actions-obj-recalculate-household-names.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/actions-obj-recalculate-household-names.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5d32935b4cf08b003fc109d380111a4832dc2ba573042db3059bb7b2e3b958d
products:
  - Nonprofit
---

# Recalculate Household Names Action

Recalculates the names of household accounts based on changes to the household members.

This action is available in API version 68.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/recalculateHouseholdNames`

**Formats:** JSON

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

| Input | Type | Description |
| --- | --- | --- |
| `householdOrMemberIds` | ID | Required. A collection of household account or contact IDs to update household names for. |
| `membersDeleted` | Boolean | Indicates whether the specified contact IDs belong to members being deleted. If true, those IDs are excluded from the household name recalculation. The default value is false. |

## Outputs

| Output | Type | Description |
| --- | --- | --- |
| `householdNamingResults` | Apex-defined collection | A collection of `runtime_industries_household_automation_impl.HouseholdNamingApexOutput` results, including success or failure status, calculated naming fields, household members, and error messages. |

Each item in `householdNamingResults` contains these values.

| Value | Type | Description |
| --- | --- | --- |
| `householdAccountId` | String | The ID of the household account whose names were recalculated. |
| `isSuccess` | Boolean | Indicates whether naming succeeded for the household. |
| `names` | Apex-defined collection | A collection of generated names. Each item contains `destinationField`, the Account field to update, and `generatedName`, the calculated value. |
| `errors` | String collection | Error messages for the household. |
| `memberIds` | String collection | The contact IDs of the household members. |

## Example

Here's a request for the Recalculate Household Names action.



```nolang
{
  "inputs": [
    {
      "householdOrMemberIds": [
        "001py9PeZMdiIdNA0U"
      ],
      "membersDeleted": false
    }
  ]
}
```

Here's a response for the Recalculate Household Names action.



```nolang
[
  {
    "actionName": "recalculateHouseholdNames",
    "errors": null,
    "isSuccess": true,
    "outputValues": {
      "householdNamingResults": [
        {
          "householdAccountId": "001py9PeZMdiIdNA0U",
          "isSuccess": true,
          "names": [
            {
              "destinationField": "Name",
              "generatedName": "Example Household"
            }
          ],
          "errors": [],
          "memberIds": [
            "003dYaAkgEqWrgtQSC",
            "003yx8WpAmWr4yyAKB"
          ]
        }
      ]
    },
    "version": 1
  }
]
```
