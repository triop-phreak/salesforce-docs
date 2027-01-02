---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1dfcd15ea49860126790f44e86a19469fbab9a8c7a6e1b0976123bbe18faffac
title: Receipt Status Updation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/mobile-sdk-api-receiptstatusupdation.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/mobile-sdk-api-receiptstatusupdation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a5afd76a180f8c1e150c953f949200298b614d7a76b0c43ac32287690ca25da
products:
  - Loyalty Management
---

# Receipt Status Updation

Update the status of the receipt, reward points, and create a transaction journal for each line item in the receipt.

## Resource



```java
services/apexrest/receipt-status-updation
```

## HTTP methods

PUT

## Signature



```java
curl --location --request PUT 'https://yourInstance.salesforce.com/services/apexrest/receipt-status-updation/' \
--header 'Content-Type: text/plain' \
--header 'Authorization: Bearer 00DB000000FX0aR!ARQAQCyXQGgMcxjFvjs1hnPCDJEZyPavtzxM26XvjDU.gr56iTgkGp_EQCZ0yyi1QZzILDqO1my3KpJqhKAOc56o4jqx6CxU' \
--header 'Cookie: BrowserId=MZ4W4WebEe6bX0_gtfh0Tw; CookieConsentPolicy=0:1; LSKey-c$CookieConsentPolicy=0:1' \
--data '{
 "receiptId":"a0N1Q00000d0Rv4UAE",
 "status":"In Progress",
 "comments":""
}'

```

## Input Parameters

| Parameter   | Type   | Description                                          | Required or Optional |
| ----------- | ------ | ---------------------------------------------------- | -------------------- |
| `comments`  | String | The comments related to the receipt status change.   | Required             |
| `receiptId` | String | The ID of the receipt whose status is to be updated. | Required             |
| `status`    | String |                                                      | Required             |

The status that’s assigned to the receipt after the update. Valid status values are:

- `Approved`
- `Cancelled`
- `Draft`
- `In Progress`
- `Manual Review`
- `Pending`
- `Processed`
- `Rejected`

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

## Output Parameter

| Parameter          | Type      | Description                                                                                                                                                                                             |
| ------------------ | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `confidenceStatus` | String    | The receipt analysis status based on the confidence value defined in the app. Possible values are: `Success`, `Failure`, or `Partial`.                                                                  |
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
