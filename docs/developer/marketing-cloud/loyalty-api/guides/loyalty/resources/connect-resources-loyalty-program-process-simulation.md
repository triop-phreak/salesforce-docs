---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01e28d4c1e5cdc2e24bd18f8dfdb6763198eb3a2b7955bc908da042946f0b1ae
title: Transaction Journals Simulation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/resources/connect-resources-loyalty-program-process-simulation.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-loyalty-program-process-simulation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a5cff8fd7b850b062ae4b127cb03b67d2bc4c95fc4e63d3986da15543814710
products:
  - Loyalty Management
---

# Transaction Journals Simulation

Runs a simulation to determine how transaction journals are processed against their corresponding loyalty program processes. When transaction journals meet the criteria and conditions for a program process, actions that are set up in the process are triggered for the transaction journals.

## Special Access Rules

To use this resource, your org must have either B2C - Loyalty, B2C - Loyalty Plus, Loyalty Management - Growth, or Loyalty Management - Advanced license enabled, and you must be assigned the Loyalty Management permission set.

## Resource


```nolang
/connect/realtime/loyalty/programs/${programName}
```

## Resource Example


```nolang
https://YOUR_INSTANCE.SALESFORCE.COM/services/data/vXX.X
/connect/realtime/loyalty/programs/StarAir_Program
```

## Available Version

55.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

**Root XML Tag**

`<loyaltyEngineInput>`

**JSON Example**

**note:** Some of the API request fields contain field names that are interchangeable. For information on the list of interchangeable field names, see [Loyalty Management Connect API Interchangeable Request Fields](https://developer.salesforce.com/docs/marketing/loyalty-api/loyalty-connect-interchangeable-request-fields.md).

Here's a sample request to pass loyalty engine runtime details.

**note:** To enforce promotion limits, include the appliedPromotions array inside each transaction journal entry in the request. Promotion limits are not evaluated if this array is absent. Use the [Eligible Promotions List (POST)](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/connect_resources_eligible_promotions.htm) resource to retrieve the list of promotions that haven't reached their limit, and pass the result as appliedPromotions. For coupon-based promotions with usage limits, also set shouldCheckCouponUsageLimit to true at the top level of the request.


```nolang
{
  "shouldCheckCouponUsageLimit": true,
  "transactionJournals": [
    {
      "ActivityDate": "2022-01-04T12:45:19Z",
      "JournalDate": "2022-01-04T00:45:19Z",
      "Brand": "",
      "Establishment": "Apple",
      "ExternalTransactionNumber": "P1-981950",
      "JournalTypeId": "0lET10000004CQp",
      "LoyaltyProgramId": "0lpT10000004CdN",
      "MemberId": "0lMT10000004CfA",
      "TransactionAmount": "117",
      "TransactionLocation": "HitechCity",
      "VoucherCode": "",
      "Origin": "asdf",
      "Distance": "5",
      "Destination": "Hyderabad",
      "FlightNumber": "SF-Ran-001",
      "Status": "Pending"
    }
  ],
  "runSetting": {
    "isSimulation": true
  }
}
```

**note:** Provide `contactId` to retrieve rewards related to a Person Account.

Using the transaction journal ID:


```nolang
{
  "transactionJournals": [
    {
      "Id": "0lVxx00000000cj"
    }
  ],
  "runSetting": {
    "isSimulation": true
  }
}
```

Sample payload to retrieve rewards assigned to accounts.


```nolang
{
    "transactionJournals": [
      {
        "ActivityDate": "2024-11-27T12:45:19Z",
        "JournalTypeId": "0lERM00000001Bb2AI",
        "LoyaltyProgramId": "0lpRM00000002YTYAY",
        "ReferredPartyId": "001xx000003H3NnAAK",
        "Status": "Pending",
        "ProductId": "01txx0000006i44AAA",
        "ProductCategoryId": "0ZGxx0000000001GAA",
        "Quantity": "1",
        "TransactionAmount": "42",
        "appliedPromotions": [
          {
            "promotionId": "0c8xx00000000mPAAQ",
            "rewards": [
              {
                "rewardType": "Discount",
                "discountAmount": 5
              },
              {
                "rewardType": "Discount",
                "discountAmount": 10
              },
              {
                "rewardType": "Voucher",
                "voucherDefinitionName": "Voucher2",
                "voucherExpirationDate": "2025-08-07",
                "voucherEffectiveDate": "2024-08-08",
              },
              {
                "rewardType": "Game",
                "gameDefinitionName": "TestPostFacto",
              },
            ]
          }
        ] 
      }
    ]
  }
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`shouldCheckCouponUsageLimit`|Boolean|Indicates whether the coupon usage limit check is enabled.|Required|62.0|
|`transactionJournals`|[Loyalty Engine Input Map](https://developer.salesforce.com/docs/marketing/loyalty-api/requests/connect-requests-loyalty-engine-input-map.md)|Represents the transaction journals records to process.|Required|54.0|
|`runSetting`|[Loyalty Engine Run Settings Input](https://developer.salesforce.com/docs/marketing/loyalty-api/requests/connect-requests-loyalty-engine-run-settings.md)|Loyalty runtime setting to run the simulation on the transaction journals.|Required for simulation, otherwise optional|55.0|

## Response Body for POST

[Loyalty Engine Realtime Output](https://developer.salesforce.com/docs/marketing/loyalty-api/responses/connect-responses-loyalty-engine-realtime-output.md)

## JSON Example


```nolang
{
  "message": null,
  "processResult": null,
  "programName": "StarAir_Program",
  "simulationResults": {
    "transactionJournals": [
      {
        "executionSummary": {
          "pointsSummary": [
            {
              "changeInEscrowPointsBalance": 0,
              "changeInPointsBalance": 250,
              "loyaltyProgramCurrencyName": "VroomKing",
              "loyaltyProgramCurrencyType": "NonQualifying"
            },
            {
              "changeInEscrowPointsBalance": 20,
              "changeInPointsBalance": 0,
              "loyaltyProgramCurrencyName": "EcoMiles",
              "loyaltyProgramCurrencyType": "Qualifying"
            }
          ],
          "vouchersIssuedCount": 0
        },
        "processId": "9MXxx0000004Khg",
        "processName": "Redemption Process",
        "processRules": [
          {
            "actionResultSummary": [
              {
                "actionType": "CreditPoints",
                "changeInEscrowPointsBalance": 20,
                "changeInPointsBalance": 0,
                "escrowPointsCreditDate": "2022-03-05T00:00:00.000Z",
                "loyaltyProgramCurrencyName": "EcoMiles",
                "promotionId": "",
                "stepName": "Credit Brownie Points"
              },
              {
                "actionType": "CreditPoints",
                "changeInEscrowPointsBalance": 0,
                "changeInPointsBalance": 250,
                "loyaltyProgramCurrencyName": "VroomKing",
                "promotionId": "",
                "stepName": "Credit Base Points For Transaction"
              }
            ],
            "executionStatus": "Success",
            "executionSummary": {
              "pointsSummary": [
                {
                  "changeInEscrowPointsBalance": 0,
                  "changeInPointsBalance": 250,
                  "loyaltyProgramCurrencyName": "VroomKing",
                  "loyaltyProgramCurrencyType": "NonQualifying"
                },
                {
                  "changeInEscrowPointsBalance": 20,
                  "changeInPointsBalance": 0,
                  "loyaltyProgramCurrencyName": "EcoMiles",
                  "loyaltyProgramCurrencyType": "Qualifying"
                }
              ],
              "vouchersIssuedCount": 0
            },
            "processRuleName": "Rule 1",
            "ruleSteps": [
              {
                "childSteps": [
                  {
                    "actionParameters": [
                      {
                        "name": "Notes",
                        "operator": "Equals",
                        "value": {
                          "expression": "Credit Brownie Points",
                          "expressionValue": {
                            "dataType": "Text",
                            "value": "Credit Brownie Points"
                          },
                          "parameterValues": {}
                        }
                      },
                      {
                        "name": "ProgramCurrencyName",
                        "operator": "Equals",
                        "value": {
                          "expression": "EcoMiles",
                          "expressionValue": {
                            "dataType": "Text",
                            "value": "EcoMiles"
                          },
                          "parameterValues": {}
                        }
                      },
                      {
                        "name": "PointsToCredit",
                        "operator": "Equals",
                        "value": {
                          "expression": "20",
                          "expressionValue": {
                            "dataType": "Number",
                            "value": 20
                          },
                          "parameterValues": {}
                        }
                      }
                    ],
                    "actionType": "CreditPoints",
                    "sequenceNumber": 1,
                    "status": "Success",
                    "stepName": "Credit Brownie Points",
                    "stepType": "Action"
                  }
                ],
                "filterCondition": "1",
                "filterCriteria": [
                  {
                    "filterCriteriaResult": true,
                    "operator": "Equals",
                    "sequence": 1,
                    "sourceFieldName": {
                      "expression": "{!TransactionJournal.Product.Name}",
                      "parameterValues": {
                        "TransactionJournal.Product.Name": {
                          "dataType": "Text",
                          "value": "Brownie"
                        }
                      }
                    },
                    "value": {
                      "expression": "Brownie",
                      "expressionValue": {
                        "dataType": "Text",
                        "value": "Brownie"
                      },
                      "parameterValues": {}
                    },
                    "valueType": "FixedValue"
                  }
                ],
                "isConditionMet": true,
                "sequenceNumber": 1,
                "status": "Success",
                "stepName": "Check Member Tier",
                "stepType": "Condition"
              },
              {
                "actionParameters": [
                  {
                    "name": "ProgramCurrencyName",
                    "operator": "Equals",
                    "value": {
                      "expression": "VroomKing",
                      "expressionValue": {
                        "dataType": "Text",
                        "value": "VroomKing"
                      },
                      "parameterValues": {}
                    }
                  },
                  {
                    "name": "PointsToCredit",
                    "operator": "Equals",
                    "value": {
                      "expression": "{!DoublePoints}",
                      "expressionValue": {
                        "dataType": "Number",
                        "value": 250
                      },
                      "parameterValues": {
                        "TransactionJournal.TransactionAmount": {
                          "dataType": "Number",
                          "value": 125
                        }
                      },
                      "resolvedExpression": "({!TransactionJournal.TransactionAmount} * 2)"
                    }
                  },
                  {
                    "name": "Notes",
                    "operator": "Equals",
                    "value": {
                      "expression": "Base Points For Transaction",
                      "expressionValue": {
                        "dataType": "Text",
                        "value": "Base Points For Transaction"
                      },
                      "parameterValues": {}
                    }
                  }
                ],
                "actionType": "CreditPoints",
                "sequenceNumber": 2,
                "status": "Success",
                "stepName": "Credit Base Points For Transaction",
                "stepType": "Action"
              }
            ]
          },
          {
            "actionResultSummary": [],
            "errorMessage": "This rule didn’t process the transaction journal because the activity date of the transaction journal isn’t between the start date and the end date of the Holiday Season Promotion promotion.",
            "executionStatus": "Failed",
            "executionSummary": {
              "pointsSummary": [],
              "vouchersIssuedCount": 0
            },
            "processRuleName": "Rule 2",
            "promotionName": "Holiday Season Promotion",
            "ruleSteps": [
              {
                "actionParameters": [
                  {
                    "name": "VoucherExpirationDate",
                    "operator": "Equals",
                    "value": {
                      "expression": "DATEVALUE(&quot;2023-01-31 00:00:00&quot;)",
                      "expressionValue": {
                        "dataType": "Date",
                        "value": "DATEVALUE(&quot;2023-01-31 00:00:00&quot;)"
                      },
                      "parameterValues": {}
                    }
                  },
                  {
                    "name": "VoucherDiscountPercentage",
                    "operator": "Equals",
                    "value": {
                      "expression": "10",
                      "expressionValue": {
                        "dataType": "Number",
                        "value": "10"
                      },
                      "parameterValues": {}
                    }
                  },
                  {
                    "name": "VoucherCode",
                    "operator": "Equals",
                    "value": {
                      "expression": "&quot;QWDBHYWIGFOIHW&quot;",
                      "expressionValue": {
                        "dataType": "Text",
                        "value": "&quot;QWDBHYWIGFOIHW&quot;"
                      },
                      "parameterValues": {}
                    }
                  },
                  {
                    "name": "VoucherEffectiveDate",
                    "operator": "Equals",
                    "value": {
                      "expression": "DATEVALUE(&quot;2022-12-24 00:00:00&quot;)",
                      "expressionValue": {
                        "dataType": "Date",
                        "value": "DATEVALUE(&quot;2022-12-24 00:00:00&quot;)"
                      },
                      "parameterValues": {}
                    }
                  },
                  {
                    "name": "Notes",
                    "operator": "Equals",
                    "value": {
                      "expression": "Holiday Season Voucher",
                      "expressionValue": {
                        "dataType": "Text",
                        "value": "Holiday Season Voucher"
                      },
                      "parameterValues": {}
                    }
                  },
                  {
                    "name": "VoucherDefinitionName",
                    "operator": "Equals",
                    "value": {
                      "expression": "TimeBasedVoucherDef",
                      "expressionValue": {
                        "dataType": "Text",
                        "value": "TimeBasedVoucherDef"
                      },
                      "parameterValues": {}
                    }
                  }
                ],
                "actionType": "IssueVoucher",
                "errorMessage": "",
                "sequenceNumber": 1,
                "status": "CriteriaNotMet",
                "stepName": "Issue Holiday Season Voucher",
                "stepType": "Action"
              }
            ]
          }
        ]
      }
    ]
  },
  "status": true
}
```

