---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f27bcb971158807422b89e27c4b26663be5463812d03b65cbabb01dd05a5db6
title: Get Member Ratings and Contributions Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/invocable-actions/actions-obj-get-member-ratings-and-contributions.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/actions-obj-get-member-ratings-and-contributions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6eb06a4ad28a58cdaa17b0f98f1439c399deec05b0343fcc2e51749c7361aa9c
products:
  - Insurance
---

# Get Member Ratings and Contributions Action

Get standard and prorated insurance rates for the specified group census members and their selected plan coverages, including contributions.

This action retrieves member-specific coverage selections, validates them against the root plan hierarchy, and invokes the rating service to calculate premiums and contributions. The action returns pricing results with rates at member, plan, and coverage levels, along with hierarchical error information. The action is currently used in enrollment flows.

This action is available in API version 65.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/getMbrsRatingAndContributions`

Where `XX.X` is the latest API version.

**Formats**: JSON

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`groupCensusMembers`|sobject|Required. Collection of group census member records for whom rates must be calculated. This action retrieves the member IDs from these records. The maximum list size is 2000.|
|`contractGroupPlanId`|string|Required. ID of the root contract group plan for which the rates and contributions must be calculated. This ID represents the primary plan under which coverages are organized. The action validates that selected coverages that belong to this plan hierarchy.|
|`effectiveDate`|date|Effective date for rating calculations in `yyyy-MM-dd` format. If specified, the rating service uses this date to lookup the active pricing procedure and perform proration calculations. If not specified, contract start date is used as default.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`memberRatingOutputRep`|Apex-defined|An Apex `ind_ins_grpben__MembersPlansRatingOutput` record that contains pricing results for the requested members, plans, and coverages. The Apex class includes standard rates, prorated rates, contributions, and hierarchical error information at the request, member, plan, and coverage levels.|

## Example

Sample Request


```nolang
{
  "inputs": [
    {
      "groupCensusMembers": [
        {
          "Id": "0r6SG0000008OFjYAM",
          "Name": "John Doe",
          "FirstName": "John",
          "LastName": "Doe",
          "Email": "john.doe@example.com",
          "BirthDate": "1985-03-15"
        },
        {
          "Id": "0r6SG0000008OFjYAN",
          "Name": "Jane Smith",
          "FirstName": "Jane",
          "LastName": "Smith",
          "Email": "jane.smith@example.com",
          "BirthDate": "1990-07-22"
        }
      ],
      "contractGroupPlanId": "0rgSG0000000ef1YAA",
      "effectiveDate": "2025-10-15"
    }
  ]
}
```

Sample Response


```nolang
[
  {
    "actionName": "getMbrsRatingAndContributions",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "memberRatingOutputRep": {
        "pricingResults": [
          {
            "plans": [
              {
                "rates": [
                  {
                    "value": 60,
                    "key": "NetUnitPrice"
                  }
                ],
                "proratedRates": [
                  {
                    "value": 60,
                    "key": "NetUnitPrice"
                  }
                ],
                "planId": "0rgSG0000000eezYAA",
                "errors": [],
                "coverages": [
                  {
                    "rates": [
                      {
                        "value": 20,
                        "key": "NetUnitPrice"
                      }
                    ],
                    "proratedRates": [
                      {
                        "value": 20,
                        "key": "NetUnitPrice"
                      }
                    ],
                    "errors": [],
                    "coverageId": "0rgSG0000000ef1YAA",
                    "contributions": {
                      "groupClassContributionId": "0rFSG0000000Beb2AE",
                      "errors": [],
                      "employerPremiumAmount": 2,
                      "employeePremiumAmount": 18
                    }
                  }
                ],
                "contributions": {
                  "groupClassContributionId": null,
                  "errors": [],
                  "employerPremiumAmount": 2,
                  "employeePremiumAmount": 58
                }
              }
            ],
            "memberId": "0r6SG0000008R33YAE",
            "errors": []
          }
        ],
        "errors": []
      }
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

