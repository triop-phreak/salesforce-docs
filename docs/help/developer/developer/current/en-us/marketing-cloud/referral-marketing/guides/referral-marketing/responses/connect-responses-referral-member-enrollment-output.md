---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64cc5b4640f5238ace0f06a62881a87be5148cd843b4a4f20c0d76884a07b837
title: Referral Advocate Enrollment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/responses/connect-responses-referral-member-enrollment-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/connect-responses-referral-member-enrollment-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c224485ffc16c333b487e7ce6b5fad9539bf0f5847ac4f1921e47b0c28753fd
products:
  - Marketing
---

# Referral Advocate Enrollment

Output representation of the request to create a referral program advocate.

## JSON Example


```nolang
{
  "contactId": "003RO000003vJeU",
  "memberId": "0lMRO00000000nO",
  "membershipNumber": "DemoJun21",
  "programName": "DemoProgram",
  "promotionReferralCode": "ZB74ANSO-DemoPromo1",
  "transactionJournals": [
    {
      "activityDate": "2023-06-21T13:37:26.000Z",
      "journalSubType": "Member Enrollment",
      "journalType": "Referral",
      "membershipNumber": "DemoJun21",
      "programName": "DemoProgram",
      "status": "Processed",
      "transactionJournalId": "0lVRO00000002wV"
    }
  ]
}
```

## Properties

### `contactId`

**Type:** String

**Description:** ID of the contact that's created for the advocate.

**Filter Group and Version:** Small, 59.0

**Available Version:** 59.0

### `memberId`

**Type:** String

**Description:** ID of the Loyalty Program Member record created for the advocate.

**Filter Group and Version:** Small, 59.0

**Available Version:** 59.0

### `membershipNumber`

**Type:** String

**Description:** Membership number of the advocate.

**Filter Group and Version:** Small, 59.0

**Available Version:** 59.0

### `programName`

**Type:** String

**Description:** Name of the referral program in which the advocate is enrolled.

**Filter Group and Version:** Small, 59.0

**Available Version:** 59.0

### `promotionReferralCode`

**Type:** String

**Description:** Promotion referral code used by the advocate to join the referral program.

The promotion referral code consists of the promotion code with which the referral member enrolls and the referral code that's used to join the referral program. A hyphen separates the promotion code and the referral code. For example, if the referral code is ABC and the promotion code is 123, then the promotion referral code is `ABC-123`.

**Filter Group and Version:** Small, 59.0

**Available Version:** 59.0

### `transactionJournals`

**Type:** [Advocate Enrollment Transaction Journal](https://developer.salesforce.com/docs/marketing/referral-marketing/guide/connect-responses-member-enrollment-transaction-journal-output.md)[]

**Description:** List of transaction journals that are created for the advocate's enrollment.

**Filter Group and Version:** Small, 59.0

**Available Version:** 59.0

