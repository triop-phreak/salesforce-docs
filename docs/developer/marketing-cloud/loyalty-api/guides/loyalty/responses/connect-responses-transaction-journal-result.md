---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99005aae8057ca37020b0beda7b6530d51154ab85055e1bbafe6cdd53cab11f0
title: Transaction Journal Process Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-transaction-journal-result.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-transaction-journal-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b8e861f3422499454cf6142ae71331071c5e1c6130916207807f8a29e0a450c
products:
  - Loyalty Management
---

# Transaction Journal Process Result

Output representation of the Transaction Journal result.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`badgesAssigned`|[Badge Output](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-badge-output.md)[]|List of badges that are assigned to the member.|Small, 60.0|60.0|
|`changeInMemberPoints`|[Member Points Balance Change](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-member-points-balance-change.md)[]|Details of points that are credited to or debited from the member's points balance and escrow points balance for all the currencies associated with the member.|Small, 54.0|54.0|
|`gamesAssigned`|[Game Assignment Output](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-game-assignment-output.md)[]|List of games that are assigned to the member.|Small, 60.0|60.0|
|`id`|String|Details of the Transaction Journal records that are created.|Small, 54.0|54.0|
|`voucherResult`|[Voucher Result](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-voucher-result.md)|List of vouchers that are issued or redeemed.|Small, 54.0|54.0|

