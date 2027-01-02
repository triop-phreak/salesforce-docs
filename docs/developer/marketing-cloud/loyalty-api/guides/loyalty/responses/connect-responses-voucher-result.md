---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e805f7fd1f9126944b9047db9bfee3185a8c87a80c9487627c0367c349f1b101
title: Voucher Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-voucher-result.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-voucher-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: baa23357d16c4467800831423dcc801bf732aafdcab412e16a52c256df9f1de7
products:
  - Loyalty Management
---

# Voucher Result

Output representation of the voucher result.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`vouchersIssued`|[Voucher Output](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-voucher-output.md)[]|List of the vouchers that are issued to the associated loyalty program member.|Small, 54.0|54.0|

**Note:** This output is provided when the process contains an Issue Voucher action.

