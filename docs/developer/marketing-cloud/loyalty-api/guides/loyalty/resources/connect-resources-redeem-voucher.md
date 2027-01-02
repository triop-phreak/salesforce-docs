---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d1496c8455d3ff952e69113e20bd5bb9c0f0d40cdc378725679c93445663731
title: Redeem Voucher
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/resources/connect-resources-redeem-voucher.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-redeem-voucher.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f8e649af858b042c6cd75fcc28eaa76711d7098f127c41e8f297962a8661783
products:
  - Loyalty Management
---

# Redeem Voucher

Redeem a voucher for a loyalty program member. The status of the voucher gets updated to redeemed and the use date gets updated to the current date.

## Resource


```nolang
/services/data/vXX.X/loyalty/programs/${programName}/members/${membershipNumber}/vouchers/${voucherCode}/redeem
```

## Examples


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/vXX.X
/loyalty/programs/DemoProgram/members/M1234/vouchers/VC001/redeem
```


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/vXX.X
/loyalty/programs/DemoProgram/members/M1234/vouchers/VC001/redeem?voucherNumber=00000006
```

## Available Version

51.0

## Requires Chatter

No

## HTTP Methods

POST

## Parameters for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`membershipNumber`|String|The loyalty program membership number.|Required|51.0|
|`programName`|String|The loyalty program name.|Required|51.0|
|`voucherCode`|String|The voucher code to be redeemed.|Required|51.0|
|`voucherNumber`|String|The auto-generated voucher number.|Optional|55.0|

**Note:** The voucher definition associated with the voucher code must be active to redeem the voucher.

**Note:** Use this query parameter if multiple vouchers exist with the same voucher code.

## Request Body for POST

The request body is available in version 53.0 and later.

**JSON Example**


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

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`contactID`|String|ID of the contact associated with the account.|Optional|62.0|
|`currencyIsoCode`|String|Three-letter ISO 4217 currency code of the monetary currency in which the voucher is redeemed.|Optional|55.0|
|`redeemAmount`|Double|The value of the voucher to be redeemed. Specify a value when a member hasn't redeemed the full value of the voucher. This value is only applicable for vouchers issued using Fixed Value voucher definitions. A value isn't required when the member has redeemed the complete value of the voucher in a single transaction.|Optional|53.0|
|action|ReservationAction|The action to change the status of a voucher. Valid values are `Reserve`, `Reinstate`, or `Redeem`. If you don't specify an action, the default behavior changes voucher status from `Issued` to `Redeemed`.|Required when changing the voucher status from `Issued` to `Reserved`, or from `Reserved` to `Issued` or `Redeemed`. Otherwise it is optional.|62.0|
|reservedValue|Currency|Specify the amount reserved for partially redeemable vouchers.|Optional|62.0|
|reservationKey|String|Specify the key used to redeem or reinstate a reserved voucher.|Optional|62.0|

**Note:** If you don’t specify a value to be redeemed for the fixed-value voucher, the voucher status changes to `Redeemed`, and the remaining value becomes zero.

## Response Body for POST

[Redeem Voucher Output](https://developer.salesforce.com/docs/marketing/loyalty-api/responses/connect-responses-redeem-voucher-output.md) (available in version 53.0 and later)

This table lists HTTP response code descriptions that are unique to this resource.

|HTTP Response Code|Error Code|Description|
|------------------|----------|-----------|
|400|`INVALID_API_INPUT`|The voucher is expired. Specify a voucher that hasn’t expired.|
|400|`INVALID_API_INPUT`|The voucher is canceled. Specify a voucher that hasn’t canceled.|
|400|`INVALID_API_INPUT`|Specify a valid voucher code and try again.|
|400|`INVALID_API_INPUT`|Specify a valid loyalty program name and try again.|
|400|`INVALID_API_INPUT`|Specify a valid loyalty program membership number and try again.|
|400|`INVALID_API_INPUT`|The voucher definition is inactive. Specify a voucher that’s associated with an active voucher definition.|
|409|`ALREADY_REDEEMED_VOUCHER`|The voucher is redeemed. Specify a voucher that hasn’t redeemed.|
|500|`MULTIPLE_VOUCHERS`|Duplicate vouchers for this voucher code. Either specify a different voucher code or ask your Salesforce admin for help.|
|500|`UNKOWN_EXCEPTION`|The voucher redemption failed. Try again or ask your Salesforce admin for help.|

**See Also**  


-   [*Connect REST API Developer Guide*: Status Codes and Error Responses](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_error_responses.htm)

