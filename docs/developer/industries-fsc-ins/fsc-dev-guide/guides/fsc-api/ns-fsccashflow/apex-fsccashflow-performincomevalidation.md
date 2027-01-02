---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 95d07c6aef5ab8d4663a906642b52d0fbbaedf2ecca22da2cb4594defd169fbf
title: PerformIncomeValidation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-fsccashflow/apex-fsccashflow-performincomevalidation.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fsccashflow-performincomevalidation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb0513bea80fa3b82e762f361ad8f80241a2c6154443d395c420072ee87e8b4a
products:
  - Financial Services
---

# `PerformIncomeValidation`

Performs validations on Party Income records. Ensure that the start date is not earlier than the end date.

## Signature

`call(String action, Map<String, Object> args`

## Return Value

Returns a list of picklist labels for Party Income type.

## Examples

Input and output JSON example of the actions are as follows.

Input format:


```json
[
    {
        "IncomeFrequency": "Weekly",
        "IncomeFrequencyLabelObject": {
            "value": "Weekly",
            "label": "Weekly"
        },
        "MemberOptionsList": [
            {
                "value": "001OG00000xx6gAYAQ",
                "label": "Okee PA"
            },
            {
                "value": "id2",
                "label": "Name2"
            }
        ],
        "IsHousehold": true,
        "IncomeAmount": 100,
        "IncomeStatusOptions": [
            {
                "value": "Active",
                "label": "Active"
            },
            {
                "value": "Inactive",
                "label": "Inactive"
            }
        ],
        "PartyId": "001OG00000xx6gAYAQ",
        "IncomeStatus": "Active",
        "Party": {
            "Name": "Okee PA",
            "Id": "001OG00000xx6gAYAQ"
        },
        "IncomeTypeOptions": [
            {
                "value": "Salary",
                "label": "Salary"
            },
            {
                "value": "Commission",
                "label": "Commission"
            },
            {
                "value": "Fees",
                "label": "Fees"
            },
            {
                "value": "Rent",
                "label": "Rent"
            }
        ],
        "StartDate": "2024-02-02T00:00:00.000Z",
        "Name": "PI-0000000009",
        "FrequencyOptions": [
            {
                "value": "Weekly",
                "label": "Weekly"
            },
            {
                "value": "Monthly",
                "label": "Monthly"
            },
            {
                "value": "Yearly",
                "label": "Yearly"
            }
        ],
        "UsageType": "CashFlow",
        "IncomeId": "2m3OG000000009xxAQ",
        "IsPersonAccount": false,
        "IncomeTypeLabelObject": {
            "value": "Salary",
            "label": "Salary"
        }
    }
]

```

Output format:


```json
[
    {
        "dateErrorMessage": null,
        "IncomeFrequency": "Weekly",
        "IncomeFrequencyLabelObject": {
            "value": "Weekly",
            "label": "Weekly"
        },
        "MemberOptionsList": [
            {
                "value": "001OG000003f6gAYAQ",
                "label": "Okee PA"
            },
            {
                "value": "id2",
                "label": "Name2"
            }
        ],
        "requiredFieldErrorMessage": "Required fields:Type",
        "IsHousehold": true,
        "IncomeAmount": 100,
        "PartyId": "001OG000003f6gAYAQ",
        "IncomeStatusOptions": [
            {
                "value": "Active",
                "label": "Active"
            },
            {
                "value": "Inactive",
                "label": "Inactive"
            }
        ],
        "Party": {
            "Name": "Okee PA",
            "Id": "001OG000003f6gAYAQ"
        },
        "IncomeStatus": "Active",
        "hasUpsertError": false,
        "IncomeTypeOptions": [
            {
                "value": "Salary",
                "label": "Salary"
            },
            {
                "value": "Commission",
                "label": "Commission"
            },
            {
                "value": "Fees",
                "label": "Fees"
            },
            {
                "value": "Rent",
                "label": "Rent"
            }
        ],
        "StartDate": "2024-02-02T00:00:00.000Z",
        "Name": "PI-0000000009",
        "FrequencyOptions": [
            {
                "value": "Weekly",
                "label": "Weekly"
            },
            {
                "value": "Monthly",
                "label": "Monthly"
            },
            {
                "value": "Yearly",
                "label": "Yearly"
            }
        ],
        "UsageType": "CashFlow",
        "IncomeId": "2m3OG000000009IYAQ",
        "IsPersonAccount": false,
        "IncomeTypeLabelObject": {
            "value": "Salary",
            "label": "Salary"
        }
    }
]

```

