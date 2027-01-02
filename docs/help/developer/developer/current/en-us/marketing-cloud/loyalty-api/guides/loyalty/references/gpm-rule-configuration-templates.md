---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73444e19ca7beb582576b3dc8d7c4313c09d10a524dcf0f1ca7762cb195a57b3
title: Promotion Rule Configuration Templates
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/references/gpm-rule-configuration-templates.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/gpm-rule-configuration-templates.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3cc9f30c35a67a35c53ec311ea51153de295293dc8e417af3ac4ce26e79f1cf
products:
  - Loyalty Management
---

# Promotion Rule Configuration Templates

Use promotion rule configuration templates to define event and reward structures for each rule. This reference explains each supported template and includes JSON examples for each variant.

## Supported Promotion Templates Reference

|Template Name|Category|Event Configuration|Supported Reward Types|
|-------------|--------|-------------------|----------------------|
|[SimpleCartRewards](#simplecartrewards)|Spend-based|`spendRange` (`minimum`, `maximum`)|`ProvideDiscount`, `IssueVoucher`, `AssignBadge`, `CreditFixedPoints`|
|[SimpleLineLevelRewards](#simplelinelevelrewards)|Spend-based|`spendRange` (`minimum`, `maximum`)|`ProvideDiscount` (`discountLevel: LineItem`)|
|[SimpleUnitPriceRewards](#simpleunitpricerewards)|Spend-based|`spendRange` (`minimum`, `maximum`)|`ProvideDiscount` (with `discountedItems`)|
|[SimpleComboRewards](#simplecomborewards)|Spend-based|`spendRange` (`minimum`, `maximum`)|`ProvideDiscountedCombo`|
|[BuyXToGetRewards](#buyxtogetrewards)|Purchase-based|`allOf -> anyOf` (`purchaseType`, `applicablePurchaseList`, `purchaseCriteria`)|`ProvideDiscount`, `IssueVoucher`|
|[BuyXToGetDiscountOnY](#buyxtogetdiscountony)|Purchase-based|`allOf -> anyOf` (`purchaseType`, `applicablePurchaseList`, `purchaseCriteria`)|`ProvideDiscount` (with `discountedItems`), `GiveFreeProduct`|
|[BuyXToGetUnitPriceDiscount](#buyxtogetunitpricediscount)|Purchase-based|`allOf -> anyOf` (`purchaseType`, `applicablePurchaseList`, `purchaseCriteria`)|`ProvideDiscount` (PriceOverride), `GiveFreeProduct`|
|[BuyXToGetY](#buyxtogety)|Purchase-based|`allOf -> anyOf` (`purchaseType`, `applicablePurchaseList`, `purchaseCriteria`)|`ProvideDiscountedCombo`, `IssueVoucher`, `CreditFixedPoints`, `CreditMultiplierPoints`, `AssignBadge`, `AssignGame`|
|[CustomPromotion](#custompromotion)|Custom|`criteriaList` (`conditionList` with `contextTagName`, `operator`, `valueList`) + `aggregationConfiguration`|`ProvideDiscount` (with `subType`)|
|[GetRewardsBasedOnSellingModel](#getrewardsbasedonsellingmodel)|Selling Model|`allOf -> anyOf` (with `sellingModelType`)|`ProvideDiscount`|
|[AccrualPromotion](#accrualpromotion)|Loyalty|`spendRange` (`minimum`) or `criterionType`-based|`CreditFixedPoints`, `CreditMultiplierPoints`, Vouchers, Badges|

## SimpleCartRewards

Use the SimpleCartRewards template to provide cart-level rewards such as discounts, vouchers, badges, or loyalty points when the customer cart total falls within a configured spend range.

-   Category: Spend-based
-   Event Configuration: `spendRange` with `minimum` (required) and `maximum` (optional)
-   Supported Reward Types: `ProvideDiscount`, `IssueVoucher`, `AssignBadge`, `CreditFixedPoints`

**JSON example**

Percentage discount on cart spend range


```nolang
{
  "rules": [
    {
      "templateName": "SimpleCartRewards",
      "ruleName": "SampleRule",
      "priority": 1,
      "eventConfiguration": [
        {
          "spendRange": {
            "minimum": 50,
            "maximum": 1000
          }
        }
      ],
      "rewardConfiguration": [
        {
          "type": "ProvideDiscount",
          "rewardDetails": {
            "discountValue": 10,
            "discountType": "PercentageOff"
          },
          "targetAudience": {
            "audienceType": "AllMembers"
          }
        }
      ]
    }
  ]
}
```

**JSON example**

Voucher reward with journal type targeted at loyalty members


```nolang
{
  "rules": [
    {
      "templateName": "SimpleCartRewards",
      "journalType": "Customer Purchase",
      "priority": 1,
      "ruleName": "Rule1",
      "eventConfiguration": [
        {
          "spendRange": {
            "minimum": 10
          }
        }
      ],
      "rewardConfiguration": [
        {
          "isPrimaryReward": true,
          "type": "ProvideDiscount",
          "rewardDetails": {
            "discountValue": 5,
            "discountType": "PercentageOff"
          },
          "targetAudience": {
            "audienceType": "AllMembers"
          }
        },
        {
          "type": "IssueVoucher",
          "rewardDetails": {
            "voucherDefinition": {
              "name": "TestVDef1"
            }
          },
          "targetAudience": {
            "audienceType": "AllMembers"
          }
        }
      ]
    }
  ]
}
```

## SimpleLineLevelRewards

Use the SimpleLineLevelRewards template to provide line-item discounts on specific products when the customer cart total falls within a configured spend range.

-   Category: Spend-based
-   Event Configuration: `spendRange` with `minimum` (required) and `maximum` (optional)
-   Supported Reward Types: `ProvideDiscount` (with `discountLevel: "LineItem"`)

**JSON example**

Line-item discount on specific products


```nolang
{
  "rules": [
    {
      "templateName": "SimpleLineLevelRewards",
      "ruleName": "testRule",
      "priority": 1,
      "eventConfiguration": [
        {
          "spendRange": {
            "minimum": 200,
            "maximum": 500
          }
        }
      ],
      "rewardConfiguration": [
        {
          "type": "ProvideDiscount",
          "rewardDetails": {
            "discountValue": 100,
            "discountType": "PercentageOff",
            "discountLevel": "LineItem",
            "discountedItems": [
              {
                "discountedItemType": "Product",
                "discountedItemList": [
                  {
                    "name": "insertProductName"
                  }
                ]
              }
            ]
          },
          "targetAudience": {
            "audienceType": "AllMembers"
          }
        }
      ]
    }
  ]
}
```

## SimpleUnitPriceRewards

Use the SimpleUnitPriceRewards template to provide unit-price or amount-off discounts on specific products when the customer cart total falls within a configured spend range.

-   Category: Spend-based
-   Event Configuration: `spendRange` with `minimum` (required) and `maximum` (optional)
-   Supported Reward Types: `ProvideDiscount` (with `discountedItems`)

**JSON example**

Amount-off discount on specific products


```nolang
{
  "rules": [
    {
      "templateName": "SimpleUnitPriceRewards",
      "ruleName": "testRule",
      "priority": 1,
      "eventConfiguration": [
        {
          "spendRange": {
            "minimum": 200,
            "maximum": 500
          }
        }
      ],
      "rewardConfiguration": [
        {
          "type": "ProvideDiscount",
          "rewardDetails": {
            "discountValue": 100,
            "discountType": "AmountOff",
            "discountedItems": [
              {
                "discountedItemType": "Product",
                "discountedItemList": [
                  {
                    "name": "insertProductName"
                  }
                ]
              }
            ]
          },
          "targetAudience": {
            "audienceType": "AllMembers"
          }
        }
      ]
    }
  ]
}
```

## SimpleComboRewards

Use the SimpleComboRewards template to provide discounted combo or bundle offers on qualifying products when the customer cart total falls within a configured spend range.

-   Category: Spend-based
-   Event Configuration: `spendRange` with `minimum` (required) and `maximum` (optional)
-   Supported Reward Types: `ProvideDiscountedCombo`

**JSON example**

Discounted combo offer on products


```nolang
{
  "rules": [
    {
      "templateName": "SimpleComboRewards",
      "ruleName": "Abcd",
      "priority": 1,
      "eventConfiguration": [
        {
          "spendRange": {
            "minimum": 200,
            "maximum": 500
          }
        }
      ],
      "rewardConfiguration": [
        {
          "type": "ProvideDiscountedCombo",
          "rewardDetails": {
            "discountValue": 10,
            "discountedItems": [
              {
                "discountedItemType": "Product",
                "discountedItemList": [
                  {
                    "name": "insertProductName"
                  }
                ],
                "discountDetails": {
                  "type": "Quantity",
                  "value": 10
                }
              }
            ]
          },
          "targetAudience": {
            "audienceType": "AllMembers"
          }
        }
      ]
    }
  ]
}
```

**JSON example**

Discounted combo targeted at loyalty tier members


```nolang
{
  "rules": [
    {
      "templateName": "SimpleComboRewards",
      "ruleName": "Abcd",
      "priority": 1,
      "eventConfiguration": [
        {
          "spendRange": {
            "minimum": 200,
            "maximum": 500
          }
        }
      ],
      "rewardConfiguration": [
        {
          "type": "ProvideDiscountedCombo",
          "rewardDetails": {
            "discountValue": 10,
            "discountedItems": [
              {
                "discountedItemType": "Product",
                "discountedItemList": [
                  {
                    "name": "insertProductName"
                  }
                ],
                "discountDetails": {
                  "type": "Quantity",
                  "value": 10
                }
              }
            ]
          },
          "targetAudience": {
            "audienceType": "LoyaltyTierMembers",
            "audienceDetails": {
              "tierGroup": {
                "name": "insertTierGroupName"
              },
              "tier": {
                "name": "insertTierName"
              }
            }
          }
        }
      ]
    }
  ]
}
```

## BuyXToGetRewards

Use the BuyXToGetRewards template to provide discounts, vouchers, or other rewards when customers purchase qualifying products or product categories.

-   Category: Purchase-based
-   Event Configuration: `allOf` array containing `anyOf` objects with `purchaseType`, `applicablePurchaseList`, and `purchaseCriteria`. Supports `buyNoPreCondition`, `buyFromAnyProduct`, and `eventExclusionInfo`.
-   Supported Reward Types: `ProvideDiscount`, `IssueVoucher`

**JSON example**

Discount when specific products are purchased


```nolang
{
  "rules": [
    {
      "templateName": "BuyXToGetRewards",
      "ruleName": "Abcd",
      "priority": 1,
      "eventConfiguration": [
        {
          "allOf": [
            {
              "anyOf": {
                "purchaseType": "Product",
                "applicablePurchaseList": [
                  {
                    "name": "insertProductName"
                  }
                ],
                "purchaseCriteria": {
                  "type": "Quantity",
                  "value": 1
                }
              }
            }
          ]
        }
      ],
      "rewardConfiguration": [
        {
          "type": "ProvideDiscount",
          "rewardDetails": {
            "discountValue": 100,
            "discountType": "PercentageOff"
          },
          "targetAudience": {
            "audienceType": "LoyaltyTierMembers",
            "audienceDetails": {
              "tierGroup": {
                "id": "insertTierGroupId"
              },
              "tier": {
                "id": "insertTierId"
              }
            }
          }
        }
      ]
    }
  ]
}
```

**JSON example**

No purchase pre-condition


```nolang
{
  "rules": [
    {
      "templateName": "BuyXToGetRewards",
      "ruleName": "Abcde",
      "priority": 1,
      "eventConfiguration": [
        {
          "buyNoPreCondition": true
        }
      ],
      "rewardConfiguration": [
        {
          "type": "ProvideDiscount",
          "rewardDetails": {
            "discountValue": 10,
            "discountType": "PercentageOff"
          },
          "targetAudience": {
            "audienceType": "AllMembers"
          }
        }
      ]
    }
  ]
}
```

**JSON example**

With product exclusions


```nolang
{
  "rules": [
    {
      "templateName": "BuyXToGetRewards",
      "ruleName": "Rule1",
      "priority": 1,
      "journalType": "Customer Purchase",
      "eventConfiguration": [
        {
          "buyFromAnyProduct": true,
          "allOf": [
            {
              "anyOf": {
                "purchaseType": "Product",
                "purchaseCriteria": {
                  "type": "Quantity",
                  "value": 2
                }
              }
            }
          ],
          "eventExclusionInfo": [
            {
              "exclusionType": "Product",
              "exclusionList": [
                {
                  "name": "insertProductName"
                }
              ]
            }
          ]
        }
      ],
      "rewardConfiguration": [
        {
          "type": "ProvideDiscount",
          "rewardDetails": {
            "discountValue": 10.0,
            "discountType": "PercentageOff"
          },
          "targetAudience": {
            "audienceType": "AllMembers"
          }
        }
      ]
    }
  ]
}
```

## BuyXToGetDiscountOnY

Use the BuyXToGetDiscountOnY template to provide discounts or free-product rewards on target products when customers purchase qualifying products.

-   Category: Purchase-based
-   Event Configuration: `allOf` array containing `anyOf` objects with `purchaseType`, `applicablePurchaseList`, and `purchaseCriteria`
-   Supported Reward Types: `ProvideDiscount` (with `discountedItems`), `GiveFreeProduct`

**JSON example**

Discount on product Y when product X is purchased


```nolang
{
  "rules": [
    {
      "templateName": "BuyXToGetDiscountOnY",
      "ruleName": "Abcd",
      "priority": 1,
      "eventConfiguration": [
        {
          "allOf": [
            {
              "anyOf": {
                "purchaseType": "Product",
                "applicablePurchaseList": [
                  {
                    "name": "insertProductName1"
                  }
                ],
                "purchaseCriteria": {
                  "type": "Quantity",
                  "value": 1
                }
              }
            }
          ]
        }
      ],
      "rewardConfiguration": [
        {
          "type": "ProvideDiscount",
          "rewardDetails": {
            "discountValue": 100,
            "discountType": "PercentageOff",
            "discountLevel": "CombinedLineItemPrice",
            "discountedItems": [
              {
                "discountedItemType": "Product",
                "discountedItemList": [
                  {
                    "name": "insertProductName2"
                  }
                ]
              }
            ]
          },
          "targetAudience": {
            "audienceType": "AllLoyaltyMembers"
          }
        }
      ]
    }
  ]
}
```

**JSON example**

Free product reward


```nolang
{
  "rules": [
    {
      "templateName": "BuyXToGetDiscountOnY",
      "ruleName": "Abcd",
      "priority": 1,
      "eventConfiguration": [
        {
          "allOf": [
            {
              "anyOf": {
                "purchaseType": "Product",
                "applicablePurchaseList": [
                  {
                    "name": "insertProductName1"
                  }
                ],
                "purchaseCriteria": {
                  "type": "Quantity",
                  "value": 1
                }
              }
            }
          ]
        }
      ],
      "rewardConfiguration": [
        {
          "type": "GiveFreeProduct",
          "rewardDetails": {
            "discountedItems": [
              {
                "discountedItemType": "Product",
                "discountedItemList": [
                  {
                    "name": "insertProductName2"
                  }
                ],
                "discountDetails": {
                  "type": "Quantity",
                  "value": 1
                }
              }
            ]
          },
          "targetAudience": {
            "audienceType": "AllMembers"
          }
        }
      ]
    }
  ]
}
```

## BuyXToGetUnitPriceDiscount

Use the BuyXToGetUnitPriceDiscount template to provide unit-price discounts or price overrides on products when customers purchase qualifying products or quantities.

-   Category: Purchase-based
-   Event Configuration: `allOf` array containing `anyOf` objects with `purchaseType`, `applicablePurchaseList`, and `purchaseCriteria`
-   Supported Reward Types: `ProvideDiscount` (PriceOverride), `GiveFreeProduct`

**JSON example**

Price override reward on multiple products


```nolang
{
  "rules": [
    {
      "templateName": "BuyXToGetUnitPriceDiscount",
      "ruleName": "Abcd",
      "priority": 1,
      "eventConfiguration": [
        {
          "allOf": [
            {
              "anyOf": {
                "purchaseType": "Product",
                "applicablePurchaseList": [
                  {
                    "name": "insertProductName1"
                  }
                ],
                "purchaseCriteria": {
                  "type": "Quantity",
                  "value": 1
                }
              }
            },
            {
              "anyOf": {
                "purchaseType": "Product",
                "applicablePurchaseList": [
                  {
                    "name": "insertProductName2"
                  }
                ],
                "purchaseCriteria": {
                  "type": "Quantity",
                  "value": 10
                }
              }
            }
          ]
        }
      ],
      "rewardConfiguration": [
        {
          "type": "ProvideDiscount",
          "rewardDetails": {
            "discountValue": 100,
            "discountType": "PriceOverride",
            "discountedItems": [
              {
                "discountedItemType": "Product",
                "discountedItemList": [
                  {
                    "name": "insertProductName2"
                  }
                ]
              }
            ]
          },
          "targetAudience": {
            "audienceType": "AllMembers"
          }
        }
      ]
    }
  ]
}
```

**JSON example**

"For every X" quantity criteria


```nolang
{
  "rules": [
    {
      "templateName": "BuyXToGetUnitPriceDiscount",
      "ruleName": "ForEveryXGetDiscountOnY",
      "priority": 1,
      "eventConfiguration": [
        {
          "allOf": [
            {
              "anyOf": {
                "purchaseType": "Product",
                "applicablePurchaseList": [
                  {
                    "name": "insertProductName1"
                  }
                ],
                "purchaseCriteria": {
                  "type": "QuantityForEvery",
                  "value": 2
                }
              }
            }
          ]
        }
      ],
      "rewardConfiguration": [
        {
          "type": "ProvideDiscount",
          "rewardDetails": {
            "discountValue": 100,
            "discountType": "PercentageOff",
            "discountedItems": [
              {
                "discountedItemType": "Product",
                "discountedItemList": [
                  {
                    "name": "insertProductName2"
                  }
                ],
                "discountDetails": {
                  "type": "Quantity",
                  "value": 1
                }
              }
            ]
          },
          "targetAudience": {
            "audienceType": "AllMembers"
          }
        }
      ]
    }
  ]
}
```

## BuyXToGetY

Use the BuyXToGetY template to provide combo discounts, vouchers, loyalty rewards, badges, games, or other incentives when customers purchase qualifying products or product categories.

-   Category: Purchase-based
-   Event Configuration: `allOf` array containing `anyOf` objects with `purchaseType`, `applicablePurchaseList`, and `purchaseCriteria`
-   Supported Reward Types: `ProvideDiscountedCombo`, `IssueVoucher`, `CreditFixedPoints`, `CreditMultiplierPoints`, `AssignBadge`, `AssignGame`

**JSON example**

Discounted combo when purchasing specific products


```nolang
{
  "rules": [
    {
      "templateName": "BuyXToGetY",
      "ruleName": "Abcd",
      "priority": 1,
      "eventConfiguration": [
        {
          "allOf": [
            {
              "anyOf": {
                "purchaseType": "Product",
                "applicablePurchaseList": [
                  {
                    "name": "insertProductName"
                  }
                ],
                "purchaseCriteria": {
                  "type": "Quantity",
                  "value": 1
                }
              }
            }
          ]
        }
      ],
      "rewardConfiguration": [
        {
          "type": "ProvideDiscountedCombo",
          "rewardDetails": {
            "discountValue": 10,
            "discountedItems": [
              {
                "discountedItemType": "Product",
                "discountedItemList": [
                  {
                    "name": "insertProductName"
                  }
                ],
                "discountDetails": {
                  "type": "Quantity",
                  "value": 10
                }
              }
            ]
          },
          "targetAudience": {
            "audienceType": "AllMembers"
          }
        }
      ]
    }
  ]
}
```

**JSON example**

Voucher reward for loyalty tier members


```nolang
{
  "rules": [
    {
      "templateName": "BuyXToGetY",
      "ruleName": "Abcd",
      "priority": 1,
      "eventConfiguration": [
        {
          "allOf": [
            {
              "anyOf": {
                "purchaseType": "Product",
                "applicablePurchaseList": [
                  {
                    "name": "insertProductName"
                  }
                ],
                "purchaseCriteria": {
                  "type": "Quantity",
                  "value": 1
                }
              }
            }
          ]
        }
      ],
      "rewardConfiguration": [
        {
          "type": "IssueVoucher",
          "rewardDetails": {
            "voucherDefinition": {
              "name": "insertVoucherName"
            },
            "voucherExpirationDate": "2020-10-10"
          },
          "targetAudience": {
            "audienceType": "LoyaltyTierMembers",
            "audienceDetails": {
              "tierGroup": {
                "id": "insertTierGroupId"
              },
              "tier": {
                "id": "insertTierId"
              }
            }
          }
        }
      ]
    }
  ]
}
```

**JSON example**

Loyalty points (CreditFixedPoints)


```nolang
{
  "rules": [
    {
      "templateName": "BuyXToGetY",
      "ruleName": "Abcd",
      "priority": 1,
      "eventConfiguration": [
        {
          "allOf": [
            {
              "anyOf": {
                "purchaseType": "Product",
                "applicablePurchaseList": [
                  {
                    "name": "insertProductName"
                  }
                ],
                "purchaseCriteria": {
                  "type": "Quantity",
                  "value": 1
                }
              }
            }
          ]
        }
      ],
      "rewardConfiguration": [
        {
          "type": "CreditFixedPoints",
          "rewardDetails": {
            "pointsToCredit": 100,
            "loyaltyProgramCurrency": {
              "name": "insertCurrencyName"
            },
            "pointsExpirationDate": "10-09-2023"
          },
          "targetAudience": {
            "audienceType": "AllLoyaltyMembers"
          }
        }
      ]
    }
  ]
}
```

**JSON example**

Multiplier points


```nolang
{
  "rules": [
    {
      "templateName": "BuyXToGetY",
      "ruleName": "Abcd",
      "priority": 1,
      "eventConfiguration": [
        {
          "allOf": [
            {
              "anyOf": {
                "purchaseType": "Product",
                "applicablePurchaseList": [
                  {
                    "name": "insertProductName"
                  }
                ],
                "purchaseCriteria": {
                  "type": "Quantity",
                  "value": 1
                }
              }
            }
          ]
        }
      ],
      "rewardConfiguration": [
        {
          "type": "CreditMultiplierPoints",
          "rewardDetails": {
            "pointsMultiplier": 5,
            "loyaltyProgramCurrency": {
              "name": "insertCurrencyName"
            },
            "pointsExpirationDate": "10-09-2023",
            "transactionJournalField": "TransactionJournal.TransactionAmount"
          },
          "targetAudience": {
            "audienceType": "AllLoyaltyMembers"
          }
        }
      ]
    }
  ]
}
```

**JSON example**

Badge reward


```nolang
{
  "rules": [
    {
      "templateName": "BuyXToGetY",
      "ruleName": "Abcd",
      "priority": 1,
      "eventConfiguration": [
        {
          "allOf": [
            {
              "anyOf": {
                "purchaseType": "Product",
                "applicablePurchaseList": [
                  {
                    "name": "insertProductName"
                  }
                ],
                "purchaseCriteria": {
                  "type": "Quantity",
                  "value": 1
                }
              }
            }
          ]
        }
      ],
      "rewardConfiguration": [
        {
          "type": "AssignBadge",
          "rewardDetails": {
            "loyaltyProgramBadge": {
              "name": "insertBadgeName"
            },
            "badgeExpirationDate": "2026-10-10"
          },
          "targetAudience": {
            "audienceType": "AllLoyaltyMembers"
          }
        }
      ]
    }
  ]
}
```

**JSON example**

Game reward


```nolang
{
  "rules": [
    {
      "templateName": "BuyXToGetY",
      "ruleName": "Abcd",
      "priority": 1,
      "eventConfiguration": [
        {
          "allOf": [
            {
              "anyOf": {
                "purchaseType": "Product",
                "applicablePurchaseList": [
                  {
                    "name": "insertProductName"
                  }
                ],
                "purchaseCriteria": {
                  "type": "Quantity",
                  "value": 1
                }
              }
            }
          ]
        }
      ],
      "rewardConfiguration": [
        {
          "type": "AssignGame",
          "rewardDetails": {
            "gameType": "SpinTheWheel",
            "gameDefinition": {
              "id": "insertGameDefinitionId"
            }
          },
          "targetAudience": {
            "audienceType": "AllLoyaltyMembers"
          }
        }
      ]
    }
  ]
}
```

## CustomPromotion

Use the CustomPromotion template to define promotions using advanced criteria, custom logic, aggregation rules, and runtime context evaluation.

-   Category: Custom
-   Event Configuration: `criteriaList` with `conditionList` entries specifying `contextTagName`, `operator`, `valueList`, `dataType`, and `sequenceNumber`. Optionally includes `aggregationConfiguration`. Criteria types: `AllConditionsMatch`, `AnyConditionMatches`, and `CustomLogicMatches`.
-   Supported Reward Types: `ProvideDiscount` (with `subType: DiscountOnCart`, `DiscountOnLineItem`, or `DiscountOnUnitPrice`)

**JSON example**

AnyConditionMatches criteria with aggregation and cart discount


```nolang
{
  "rules": [
    {
      "templateName": "CustomPromotion",
      "ruleName": "SampleRule",
      "priority": 1,
      "eventConfiguration": [
        {
          "criteriaList": [
            {
              "type": "AnyConditionMatches",
              "name": "FilterCriteria",
              "conditionList": [
                {
                  "contextTagName": "cartLineProduct",
                  "operator": "Equals",
                  "valueList": ["Pizza"],
                  "dataType": "Text",
                  "sequenceNumber": 1
                },
                {
                  "contextTagName": "cartLineProductCategory",
                  "operator": "Equals",
                  "valueList": ["Food"],
                  "dataType": "Text",
                  "sequenceNumber": 2
                }
              ]
            }
          ],
          "aggregationConfiguration": {
            "aggregateBy": "cartLineProductCatalog",
            "aggregateByDetails": ["Catalog1"],
            "dataType": "Text",
            "aggregateOn": "cartLineItemQuantity",
            "operator": "GreaterThan",
            "value": 1
          }
        }
      ],
      "rewardConfiguration": [
        {
          "type": "ProvideDiscount",
          "subType": "DiscountOnCart",
          "rewardDetails": {
            "discountValue": 10,
            "discountType": "PercentageOff"
          },
          "targetAudience": {
            "audienceType": "AllMembers"
          }
        }
      ]
    }
  ]
}
```

**JSON example**

CustomLogicMatches criteria with cart discount


```nolang
{
  "rules": [
    {
      "templateName": "CustomPromotion",
      "ruleName": "SampleRule",
      "priority": 1,
      "eventConfiguration": [
        {
          "criteriaList": [
            {
              "type": "CustomLogicMatches",
              "customLogic": "1 AND (2 OR 3)",
              "name": "FilterCriteria",
              "conditionList": [
                {
                  "contextTagName": "activityStartDate",
                  "operator": "GreaterThan",
                  "valueList": ["2023-12-01T00:00:00.000Z"],
                  "dataType": "DateTime",
                  "sequenceNumber": 1
                },
                {
                  "contextTagName": "currencyISOCode",
                  "operator": "Equals",
                  "valueList": ["INR"],
                  "dataType": "Text",
                  "sequenceNumber": 2
                },
                {
                  "contextTagName": "transactionAmount",
                  "operator": "GreaterThan",
                  "valueList": ["200"],
                  "dataType": "Currency",
                  "sequenceNumber": 3
                }
              ]
            }
          ]
        }
      ],
      "rewardConfiguration": [
        {
          "type": "ProvideDiscount",
          "subType": "DiscountOnCart",
          "rewardDetails": {
            "discountValue": 10,
            "discountType": "PercentageOff"
          },
          "targetAudience": {
            "audienceType": "AllMembers"
          }
        }
      ]
    }
  ]
}
```

**JSON example**

Line-item reward on specific products


```nolang
{
  "rules": [
    {
      "templateName": "CustomPromotion",
      "ruleName": "SampleRule",
      "priority": 1,
      "eventConfiguration": [
        {
          "criteriaList": [
            {
              "type": "AnyConditionMatches",
              "name": "FilterCriteria",
              "conditionList": [
                {
                  "contextTagName": "cartLineProduct",
                  "operator": "Equals",
                  "valueList": ["Pizza"],
                  "dataType": "Text",
                  "sequenceNumber": 1
                }
              ]
            }
          ],
          "aggregationConfiguration": {
            "aggregateBy": "cartLineProductCatalog",
            "aggregateByDetails": ["Catalog1"],
            "dataType": "Text",
            "aggregateOn": "cartLineItemQuantity",
            "operator": "GreaterThan",
            "value": 1
          }
        }
      ],
      "rewardConfiguration": [
        {
          "type": "ProvideDiscount",
          "subType": "DiscountOnLineItem",
          "rewardDetails": {
            "discountValue": 10,
            "discountType": "PercentageOff",
            "discountedItems": [
              {
                "discountedItemType": "Product",
                "discountedItemList": [
                  {
                    "name": "Pizza"
                  }
                ]
              }
            ],
            "discountLevel": "CombinedLineItemPrice"
          },
          "targetAudience": {
            "audienceType": "AllMembers"
          }
        }
      ]
    }
  ]
}
```

## AccrualPromotion

Use the AccrualPromotion template to provide loyalty points, vouchers, badges, or multiplier rewards based on transaction activity, purchase thresholds, or loyalty criteria.

-   Category: Loyalty
-   Event Configuration: Uses `criterionType`, `minimumPurchaseAmountEnabled`, `minPurchaseAmount`, `minimumQuantityEnabled`, `minPurchaseQuantity`, and `isPromotionForCustomRules`
-   Supported Reward Types: `CreditFixedPoints`, `CreditMultiplierPoints`, Vouchers, Badges

**JSON example**

Fixed points accrual on spend threshold


```nolang
{
  "rules": [
    {
      "templateName": "AccrualPromotion",
      "ruleName": "AccrualRule",
      "priority": 1,
      "journalType": "Accrual",
      "journalSubTypeName": "Member Enrollment",
      "eventConfiguration": [
        {
          "isPromotionForCustomRules": false,
          "minimumPurchaseAmountEnabled": true,
          "minPurchaseAmount": 10,
          "minimumQuantityEnabled": false,
          "minPurchaseQuantity": null,
          "criterionType": "Loyalty"
        }
      ],
      "rewardConfiguration": [
        {
          "rewardType": "FixedPoints",
          "tierBased": false,
          "pointsRewards": [
            {
              "currency": "insertCurrency",
              "points": 25
            }
          ]
        }
      ]
    }
  ]
}
```

**JSON example**

Tier-based rewards with multiple reward types (points, vouchers, badges, multiplier)


```nolang
{
  "rules": [
    {
      "templateName": "AccrualPromotion",
      "journalType": "Accrual",
      "promotionLimit": 1,
      "journalSubTypeName": "Member Enrollment",
      "eventConfiguration": [
        {
          "isPromotionForCustomRules": false,
          "minimumPurchaseAmountEnabled": false,
          "minPurchaseAmount": null,
          "minimumQuantityEnabled": true,
          "minPurchaseQuantity": 25,
          "criterionType": "Loyalty"
        }
      ],
      "rewardConfiguration": [
        {
          "rewardType": "FixedPoints",
          "tierBased": true,
          "pointsRewards": [
            {
              "tierGroup": "insertTierGroup",
              "tier": "insertTier1",
              "currency": "insertCurrency",
              "points": 25
            },
            {
              "tierGroup": "insertTierGroup",
              "tier": "insertTier2",
              "currency": "insertCurrency",
              "points": 50
            }
          ]
        },
        {
          "rewardType": "Vouchers",
          "tierBased": false,
          "voucherRewards": [
            {
              "voucherDefinition": "insertVoucher"
            }
          ]
        },
        {
          "rewardType": "Badges",
          "tierBased": false,
          "badgeRewards": [
            {
              "badgeDefinition": "insertBadge"
            }
          ]
        },
        {
          "rewardType": "MultiplierPoints",
          "tierBased": true,
          "isAdditionalReward": false,
          "pointsRewards": [
            {
              "currency": "insertCurrency",
              "multiplierType": "TransactionAmount",
              "multiplier": 5,
              "tierGroup": "insertTierGroup",
              "tier": "insertTier1"
            }
          ]
        }
      ]
    }
  ]
}
```

## GetRewardsBasedOnSellingModel

Use the GetRewardsBasedOnSellingModel template to provide rewards or discounts based on the selling model associated with purchased products, such as subscription or term-based models.

-   Category: Selling Model
-   Event Configuration: `allOf` array containing `anyOf` objects with `purchaseType`, `applicablePurchaseList`, `purchaseCriteria`, and `sellingModelType` (for example, `TermDefined`)
-   Supported Reward Types: `ProvideDiscount`

**JSON example**

Subscription-based promotion with TermDefined selling model


```nolang
{
  "rules": [
    {
      "templateName": "GetRewardsBasedOnSellingModel",
      "ruleName": "PSMRule",
      "priority": 1,
      "eventConfiguration": [
        {
          "allOf": [
            {
              "anyOf": {
                "purchaseType": "Product",
                "applicablePurchaseList": [
                  {
                    "name": "insertProductName"
                  }
                ],
                "purchaseCriteria": {
                  "type": "Quantity",
                  "value": 1
                },
                "sellingModelType": "TermDefined"
              }
            }
          ]
        }
      ],
      "rewardConfiguration": [
        {
          "type": "ProvideDiscount",
          "rewardDetails": {
            "discountValue": 20,
            "discountType": "PercentageOff"
          },
          "targetAudience": {
            "audienceType": "AllMembers"
          }
        }
      ]
    }
  ]
}
```

