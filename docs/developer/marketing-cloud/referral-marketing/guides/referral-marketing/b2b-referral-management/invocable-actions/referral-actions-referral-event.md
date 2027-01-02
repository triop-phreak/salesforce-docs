---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0733688f547c2815f459a889f1aa71768501ed95574575281a2833f0818c117c
title: Referral Event
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/b2b-referral-management/invocable-actions/referral-actions-referral-event.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/referral-actions-referral-event.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48d8132ec269cd1ebaf37190bb38f441ae748857f2153ffeea380d6e893369ae
products:
  - Marketing
---

# Referral Event

Create referral event records when an advocate refers a friend, or when referred friends sign up or make a purchase.

This action is available in API version 64.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/processB2bReferralEvent`

**Formats:** JSON

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

## Inputs

### `eventType`

**Type:** String

**Description:** Required. The type of event that the referral completed. Possible values are:

-   `Refer`
-   `Enrollment`
-   `Purchase`

### `referralCode`

**Type:** String

**Description:** Required. The referral code used by a referral to sign up as a customer, or to make a purchase. The referral code is a combination of the advocate’s referral code and the promotion code separated by a hyphen.

### `activityDateTime`

**Type:** DateTime

**Description:** The date and time when the referral event took place.

### `accountId`

**Type:** String

**Description:** ID of the account who is being referred.

### `leadId`

**Type:** String

**Description:** ID of the lead record that is used to identify referred members.

### `opportunity`

**Type:** String

**Description:** Opportunity record associated with the referral.

### `productId`

**Type:** String

**Description:** The ID of the product that the referral purchased.

### `purchaseAmount`

**Type:** String

**Description:** The amount the referral spent to purchase one or more units of a product.

### `purchaseQuantity`

**Type:** String

**Description:** The number of units that the referral purchased of a product.

## Outputs

### `accountId`

**Type:** String

**Description:** ID of the account that is associated as a referral program member.

### `referralId`

**Type:** String

**Description:** The ID of the referral record of the person who was referred, or whose referral event is processed.

### `leadId`

**Type:** String

**Description:** ID of the lead record that is used to identify referred members.

### `referralStage`

**Type:** String

**Description:** The current stage of the referral promotion for a referral. Possible values are:

-   `Promotion Launched`
-   `Advocate Joins Promotion`
-   `Advocate Refers Friend`
-   `Friend Signs Up`
-   `Friend Completes First Purchase`

### `transactionJournalIds`

**Type:** String

**Description:** The comma separate list of transaction journal IDs created to process the referral event.

### `voucherList`

**Type:** String

**Description:** The details of the voucher records created for the referral event.

### `customRewardList`

**Type:** String

**Description:** The details of the custom reward records created for the referral event.

## Example

### Sample Request


```nolang
{
   "inputs":[
      {
         "accountId": "001xx000003Ge9HAAS",
  "activityDateTime": "2025-02-13T00:00:00",
  "referralCode": "FR886GFJ-NONMCB2B",
  "eventType": "Refer",
  "purchaseAmount": 40000,
  "purchaseQuantity": 34
 }
 ]
}
```

### Sample Response


```nolang

    {
        "actionName": "processB2bReferralEvent",
        "errors": null,
        "invocationId": null,
        "isSuccess": true,
        "outcome": null,
        "outputValues": {
            "accountId": "001xx000003Ge9HAAS",
            "opportunityId": "006xx000001a3e8",
            "voucherList": [
                {
                    "effectiveDate": "2025-06-26T00:00:00.000Z",
                    "expirationDate": "2026-06-30T00:00:00.000Z",
                    "transactionJournalId": "0lVxx00000003Fd",
                    "voucherCode": "Z41TNEH9",
                    "voucherDefinition": "vdef",
                    "voucherId": "0kDxx00000000xhEAA"
                },
                {
                    "effectiveDate": "2025-06-26T00:00:00.000Z",
                    "expirationDate": "2026-06-30T00:00:00.000Z",
                    "transactionJournalId": "0lVxx00000003Fe",
                    "voucherCode": "YTARIRO3",
                    "voucherDefinition": "vdef",
                    "voucherId": "0kDxx00000000xiEAA"
                }
            ],
            "transactionJournalIds": [
                "0lVxx00000003Fd",
                "0lVxx00000003Fe"
            ],
            "referralStage": "Referral Closure/Converts",
            "referralId": "0wixx00000000b7",
            "extendedRewardList": [],
            "leadId": "00Qxx000002TSFi"
        },
        "sortOrder": -1,
        "version": 1
    }
]
```

