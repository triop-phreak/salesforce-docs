---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9498b8579b5ff7136eb0efd78c83ff8f7ff0a5c69a45441291bdedc2a38eefd9
title: Eligible Promotions List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/responses/connect-responses-eligible-promotions-list.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-eligible-promotions-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b42ccb9eacb48eb02eb6e8cada8cd42fa369f80d661fbed5eeb1f3cf8d2d9c7
products:
  - Marketing
---

# Eligible Promotions List

Output representation of a list of eligible promotions.

## JSON example


```nolang
{
    "promotions": [
        {
            "id": "0c85i0000009c6D",
            "promotionCode": "10OFF",
            "displayName": "10% off on all electronics",
            "priority": 1,
            "currencyCode": "USD",
            "coupon": {
                "couponDetails": {
                    "couponCode": "COUPON-123",
                    "status": "Active",
                    "startDateTime": "2024-01-01",
                    "endDateTime": null
                },
                "message": "SingleActive"
            },
            "isAutomatic" : false,
            "additionalFields": {
                "startDate": "2023-09-10",
                "endDate": "2023-09-20",
                "promotionLocation__c": "HYD"
            },
            "limits": [
                {
                    "type": "PerLineItem",
                    "limit": 1
                }
            ],
            "rules": [
                {
                    "ruleName": "10PercentElectronics",
                    "benefits": [
                        {
                            "type": "Discount",
                            "discountLevel": "Cart",
                            "discountType": "Amount",
                            "discountValue": 10
                        },
                        {
                            "type": "Discount",
                            "discountLevel": "CartLineItem",
                            "lines": [
                                {
                                    "id": "6c139faa-b749-11ed-afa1-0242ac120002",
                                    "quantity": 3
                                },
                                {
                                    "id": "346bded6-b74a-11ed-afa1-0242ac120002",
                                    "quantity": 2
                                }
                            ],
                            "discountType": "Amount",
                            "discountValue": 10
                        },
                        {
                            "type": "Voucher",
                            "voucherDefinition": "ELEC10",
                            "voucherExpiryDate": "2023-12-31"
                        }
                    ]
                },
                {
                    "ruleName": "5PercentAppliances",
                    "benefits": [
                        {
                            "type": "Discount",
                            "discountLevel": "Cart",
                            "discountType": "Percent",
                            "discountValue": 5
                        },
                        {
                            "type": "FreeProduct",
                            "lineItemid": "b749-11ed-afa1",
                            "lines": [
                                {
                                    "id": "6c139faa-b749-11ed-afa1-0242ac120002",
                                    "quantity": 1
                                }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            "id": "0c85i0000009c6D",
            "promotionCode": "20OFF",
            "displayName": "Get 100 points on all clothing",
            "priority": 2,
            "currencyCode": "USD",
            "additionalFields": {
                "startDate": "2023-09-10"
            },
            "rules": [
                {
                    "ruleName": "100PointsClothing",
                    "benefits": [
                        {
                            "type": "Points",
                            "points": "10",
                            "loyaltyProgramCurrencyName": "NQP"
                        },
                        {
                            "type": "Badge",
                            "loyaltyProgramBadgeName": "Ranger"
                        }
                    ]
                }
            ]
        }
    ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`Promotions`|[Promotion Details](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-promotion-details.md)[]|List of promotions that are eligible for a customer's cart. The list also contains the details of the rewards that each promotion offers to the customer.|Small, 60.0|60.0|

