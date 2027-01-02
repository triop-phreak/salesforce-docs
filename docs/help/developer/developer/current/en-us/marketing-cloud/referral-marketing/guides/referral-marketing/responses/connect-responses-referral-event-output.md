---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff595f86fa70b64efeaa7177b5aa4f0e315a777ae5b0a8d022c0860189607280
title: Referral Event
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/responses/connect-responses-referral-event-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/connect-responses-referral-event-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35f8dc94965fd08a2a70c6711300dd48395418829ccf078f4f27ce3fb3e9cf71
products:
  - Marketing
---

# Referral Event

Output representation of the request to create a referral event record.

## JSON Example


```nolang
{
   "contactIds":[
      "0031Q00002kCusB"
   ],
   "referralIds":[
      "0wi1Q000000ljna"
   ],
   "referralStage":"Friend Completes First Purchase",
   "transactionJournalIds":[
      "0lV1Q0000019gJg",
      "0lV1Q0000019gJh"
   ],
   "voucherId":"0kD1Q000000keXVUAY",
"voucherList": [
 {
 "effectiveDate": "2024-06-14",
 "expirationDate": "2025-04-14",
 "transactionJournalId": "0lV1Q0000019gJg",
 "voucherCode": "SW504FF7",
 "voucherDefinition": "Voucher2",
 "voucherId": "0kD1Q000000keXVUAY"
 },
 {
 "effectiveDate": "2024-06-14",
 "expirationDate": "2025-04-14",
 "transactionJournalId": "0lV1Q0000019gJh",
 "voucherCode": "IKWX6D5D",
 "voucherDefinition": "Voucher2",
 "voucherId": "0kDxx00000002l0EAA"
 }
 ]
 }
```

## Properties

### `contactIds`

**Type:** String[]

**Description:** IDs of the contact records created or used to identify the referred friends.

**Filter Group and Version:** Small, 59.0

**Available Version:** 59.0

### `referralIds`

**Type:** String[]

**Description:** IDs of the referral records created or used to identify the referrals.

**Filter Group and Version:** Small, 59.0

**Available Version:** 59.0

### `referralStage`

**Type:** String

**Description:** Promotion stage to which the referral belongs.

**Filter Group and Version:** Small, 59.0

**Available Version:** 59.0

### `transactionJournalIds`

**Type:** String[]

**Description:** IDs of the transaction journal records created for the events.

**Filter Group and Version:** Small, 59.0

**Available Version:** 59.0

### `voucherId`

**Type:** String

**Description:** ID of the voucher belonging to the referred friend.

**Filter Group and Version:** Small, 59.0

**Available Version:** 59.0

### `voucherList`

**Type:** String[]

**Description:** The details of the voucher records that is created for the referral event.

**Filter Group and Version:** Small, 62.0

**Available Version:** 62.0

