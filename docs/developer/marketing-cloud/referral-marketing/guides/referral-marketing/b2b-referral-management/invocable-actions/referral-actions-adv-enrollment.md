---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87c48f513a114f87e6bfbb7a06f6e8b524f602bd1232aedcaa2997bc8cc53211
title: Advocate Enrollment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/b2b-referral-management/invocable-actions/referral-actions-adv-enrollment.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/referral-actions-adv-enrollment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1575c775499ed59ab6cf8994c01654d2cebddd43d26cb8cb2b3a762cda346cd8
products:
  - Marketing
---

# Advocate Enrollment

Enroll an existing or new customer as an advocate of a referral promotion.

This action is available in API version 64.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/enrollAdvocateB2bReferralProm`

**Formats:** JSON

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

## Inputs

### `programName`

**Type:** String

**Description:** Required. Loyalty program name associated with the promotion.

### `promotionId`

**Type:** String

**Description:** Promotion ID of the promotion. The account is enrolled as an advocate for this promotion.

### `promotionCode`

**Type:** String

**Description:** Promotion code used to enroll accounts as an advocate in this promotion.

### `accountId`

**Type:** String

**Description:** Account ID of the account that is going to be enrolled as an advocate.

### `memberStatus`

**Type:** String

**Description:** Status of the new advocate after enrollment is completed.

### `membershipNumber`

**Type:** String

**Description:** Membership number of the account that is enrolled as a loyalty program member.

### `referralFirstName`

**Type:** String

**Description:** The first name of the referral who signed up to be a customer, or to make a purchase.

### `enrollmentChannel`

**Type:** String

**Description:** Channel used by the advocate to join the referral program.

## Outputs

### `programName`

**Type:** String

**Description:** Required. Loyalty program name associated with the promotion.

### `promotionCode`

**Type:** String

**Description:** Promotion code used to enroll accounts as an advocate in this promotion.

### `memberId`

**Type:** String

**Description:** Promotion code used to enroll accounts as an advocate in this promotion.

### `accountId`

**Type:** String

**Description:** Account ID of the account that is going to be enrolled as an advocate.

### `membershipNumber`

**Type:** String

**Description:** Membership number of the account that is enrolled as a loyalty program member.

### `transactionJournalIds`

**Type:** String

**Description:** The comma separate list of transaction journal IDs created for target member enrollment.

## Example

### Sample Request


```nolang
{
   "inputs":[
      {
         "programName": "demo",
         "promotionId": "0c8xx00000001NVAAY",
         "accountId": "001xx000003Ge63AAC"
 }
 ]
}
```

### Sample Response


```nolang

{
"actionName": "enrollAdvocateB2bReferralProm",
"errors": null,
"invocationId": null,
"isSuccess": true,
"outcome": null,
"outputValues": {
"membershipNumber": "BTMADV1",
"accountId": "001xx000003Ge63AAC",
"programName": "RP01",
"referralCode": "PN4SCF73-RPT01",
"promotionCode": "RPT01",
"transactionJournals": [
"0lVxx00000001SL"
],
"memberId": "0lMxx00000000Mb"
},
"sortOrder": -1,
"version": 1
}
]
```

