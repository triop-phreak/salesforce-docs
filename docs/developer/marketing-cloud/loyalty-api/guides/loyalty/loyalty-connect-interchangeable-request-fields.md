---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1dba96636ae2f8a012b1c90ae3d27980158fd62b7a9cc785edca58b88a811601
title: Loyalty Management Connect API Interchangeable Request Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/loyalty-connect-interchangeable-request-fields.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-connect-interchangeable-request-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab99640c5f220372d302fd1ac0be246b08447314e06c10fdeb08e602de9d0778
products:
  - Loyalty Management
---

# Loyalty Management Connect API Interchangeable Request Fields

The Loyalty Management Business API supports interchangeable fields in JSON requests. For some of the request fields, you can use either an ID, number, or name. For example, if you don’t want to store and use Salesforce IDs when accessing Loyalty Management-related data from an external system, simply use names and numbers instead.

Here’s a list of Loyalty Management object fields that are interchangeable with alternative field names.

|Field Name|Alternative Field Name|
|----------|----------------------|
|`MemberId`|`MembershipNumber`|
|`VoucherId`|`VoucherCode` or `VoucherNumber`. Ensure that the voucher code is unique among all active vouchers.|
|`LoyaltyProgramId`|`LoyaltyProgramName`|
|`JournalTypeId`|`JournalTypeName`|
|`JournalSubTypeId`|`JournalSubTypeName`|
|`PromotionId`|`PromotionName`. Ensure that the promotion name is unique among all active promotions.|
|`ProductId`|`ProductCode` or `ProductName`. Ensure that the product name or code is unique among all active products.|
|`ProductCategoryId`|`ProductCategoryName`. Ensure that the product name or code is unique among all active products.|
|`PartnerId`|`PartnerName`|

## JSON example with IDs


```nolang
{
   "MemberId":"0lMT10000004CfA",
   "JournalTypeId":"0lET10000004CQp",
   "JournalSubTypeId":"0pQS10000005CQm",
   "VoucherId":"0kdxx000000000B245",
   "ProductId":"0lVxx00000000cj",
   "ProductCategoryId":"0c8RM0000004DnXYAU",
   "PromotionId":"0c8xx00000000BJEAY",
   "LoyaltyProgramId":"0lpT10000004CdN"
}
```

## JSON example with names and numbers


```nolang
{
   "MembershipNumber":"Member123",
   "JournalType":"Accrual",
   "JournalSubType":"Social",
   "VoucherCode":"15OFF",
   "ProductName":"Nike",
   "ProductCategoryName":"Apparel",
   "PromotionName":"Flat20",
   "LoyaltyProgramName":"NTO"
}
```

