---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 648440897344671e7f423bc3009fcfe098b018b12be07ee74ce6b47b5d47d3a7
title: Expense Analysis
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/mobile-sdk-api-expenseanalysis.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-api-expenseanalysis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4cda70e6d614bd6d94e1d384619513d5fa0bc2ee801287b499db59c764c73189
products:
  - Loyalty Management
---

# Expense Analysis

Stores the product and information from a receipt submitted for review by a member. To get the receipt information, access the LoyaltyProgramMember object reference.

## Resource



```java
services/apexrest/expense-analysis
```

## Rest Method Type

POST

## Signature



```java
curl --location --request POST 'https://yourInstance.salesforce.com/services/apexrest/expense-analysis/?filename=8925687d-7489-7ecb-5307-19d4d33bc650.jpeg&membershipnumber=124345696' \
--header 'Authorization: Bearer 00DB000000FX0aR!ARQAQCyXQGgMcxjFvjs1hnPCDJEZyPavtzxM26XvjDU.gr56iTgkGp_EQCZ0yyi1QZzILDqO1my3KpJqhKAOc56o4jqx6CxU' \
--header 'Cookie: BrowserId=MZ4W4WebEe6bX0_gtfh0Tw; CookieConsentPolicy=0:1; LSKey-c$CookieConsentPolicy=0:1'

```

## Request Parameters

| Parameter          | Type   | Description                                      | Required or Optional |
| ------------------ | ------ | ------------------------------------------------ | -------------------- |
| `filename`         | String | The file that contains the image of the receipt. | Required             |
| `membershipnumber` | String | The unique identifier of the member.             | Required             |

## Sample Output



```java
{
  "storeName" : "alpine nutrition",
  "storeAddress" : "625 Market Street,\n6th floor,\nSan Francisco,\nCA, 94105",
  "receiptSFDCId" : "a0PHp00000tstqeMAA",
  "receiptNumber" : "#0529-0002",
  "receiptDate" : "2020-01-10",
  "memberShipNumber" : "124345696",
  "lineItem" : [ {
    "quantity" : "5",
    "productName" : "Alpine-Bran Cereal",
    "price" : "$7.99",
    "lineItemPrice" : "$39.95",
    "isEligible" : false
  }, {
    "quantity" : "2",
    "productName" : "Alpine-Oat Cereal",
    "price" : "$7.99",
    "lineItemPrice" : "$15.98",
    "isEligible" : false
  } ],
  "confidenceStatus" : "Partial"
}
```

## Output Parameters

| Parameter          | Type      | Description                                                                                                                                                                                             |
| ------------------ | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `confidenceStatus` | String    | The receipt analysis status based on the confidence value defined in the app. Possible values are `Success`, `Failure`, or `Partial`.                                                                   |
| `isEligible`       | Boolean   | Indicates whether the item is eligible for accrual of loyalty points ( `(true)` ) or not ( `(false)` ). This value is displayed only if the admin has opted to display ineligible items in the receipt. |
| `lineItem`         | String    | The details of the receipt line item.                                                                                                                                                                   |
| `lineItemPrice`    | String    | The total price of the receipt line item.                                                                                                                                                               |
| `memberShipNumber` | String    | The unique identifier of the member.                                                                                                                                                                    |
| `price`            | Currency  | The unit price of the receipt line item.                                                                                                                                                                |
| `productName`      | String    | The name of the product purchased.                                                                                                                                                                      |
| `quantity`         | Integer   | The quantity of the product purchased.                                                                                                                                                                  |
| `receiptDate`      | dateTime  | The date when the receipt is generated.                                                                                                                                                                 |
| `receiptNumber`    | String    | The receipt number.                                                                                                                                                                                     |
| `receiptSFDCId`    | Reference | The unique ID of the receipt.                                                                                                                                                                           |
| `storeAddress`     | String    | The store address.                                                                                                                                                                                      |
| `storeName`        | String    | The store name.                                                                                                                                                                                         |

**See Also**

- [_Salesforce Help_: Set Up Amazon Web Services](https://help.salesforce.com/s/articleView?id=sf.loyalty_receipt_setaws.htm)
- [_Salesforce Help_: Set Up Salesforce Org With Loyalty Management Receipt Scanner Kit Unlocked Package](https://help.salesforce.com/s/articleView?id=sf.loyalty_receipt_setup_unlocked_package.htm)
