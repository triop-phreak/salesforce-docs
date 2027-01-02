---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c69475bb43c44a7954a035cc58b4759d0eb0eb591ad2ffb17a351d827445147
title: Redeem Voucher Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/requests/connect-requests-redeem-voucher-input.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-requests-redeem-voucher-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69cc4a91daf000c33112cb9aee4a9e0b12e7080b25d5b92e2218e638ee154289
products:
  - Loyalty Management
---

# Redeem Voucher Input

Input representation for voucher redemption.

## JSON example


```nolang
{ 
  "contactID": "003xx000004WjzAAAS",
  "action": "Reserve", 
  "reservationKey": "key1", 
  "reservedValue": 50.57, 
  "redeemAmount": 50.57, 
  "currencyIsoCode": "Yen" 
}
```

JSON example to redeem vouchers using `contactId` or `accountID`.


```nolang
{
  "redemptionAmount": "12",
  "contactId": "003xx000004WkhEAAS",
  "accountId":"001xx000003H3NnAAK",
  "memberId": "0lMxx00000002HxEAI"
}
```

**note:** Provide `contactId` to redeem the voucher. If `accountID` is provided, then the associated `contactId` is fetched and the voucher is redeemed

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`contactID`|String|ID of the contact associated with the account.|Optional|62.0|
|`currencyIsoCode`|String|Three-letter ISO 4217 currency code of the monetary currency in which the voucher is redeemed.|Optional|55.0|
|`redeemAmount`|Double|The value of the voucher to be redeemed. Specify a value when a member hasn't redeemed the full value of the voucher. This value is only applicable for vouchers issued using Fixed Value voucher definitions. A value isn't required when the member has redeemed the complete value of the voucher in a single transaction.|Optional|53.0|
|action|ReservationAction|The action to change the status of a voucher. Valid values are `Reserve`, `Reinstate`, or `Redeem`. If you don't specify an action, the default behavior changes voucher status from `Issued` to `Redeemed`.|Required when changing the voucher status from `Issued` to `Reserved`, or from `Reserved` to `Issued` or `Redeemed`. Otherwise it is optional.|62.0|
|reservedValue|Currency|Specify the amount reserved for partially redeemable vouchers.|Optional|62.0|
|reservationKey|String|Specify the key used to redeem or reinstate a reserved voucher.|Optional|62.0|

**Note:** If you don’t specify a value to be redeemed for the fixed-value voucher, the voucher status changes to `Redeemed`, and the remaining value becomes zero.

