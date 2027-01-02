---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc0736d876db3c77b826d41eaa8b0f969afaf4a819fe330bd5677f3e357e54a9
title: Referral Advocate Profile Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/requests/connect-requests-referral-advocate-profile-input.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/connect-requests-referral-advocate-profile-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e775726dc650c368db133118e78476d42281975be2be0f8396e22bb8f824384
products:
  - Marketing
---

# Referral Advocate Profile Input

Input representation for the Referral Advocate Profile API.

## JSON Examples


```nolang
{
   "contactId" : "0lm121212121ASD",
   "programName" : "0op121217777",
   "shouldGetReferralSummary" : "true",
   "shouldGetReferrals" : "true"
}
```


```nolang
{
   "memberId" : "0qw121212121AQD",
   "promotionId" : "0gh123238467AJH"
}
```


```nolang
{
   "membershipNumber" : "mem1",
   "programName" : "RP1"
}
```


```nolang
{
   "membershipNumber" : "mem1",
   "programId" : "0opqwqwqwq1212AFG",
   "promotionCode" "SMRBNZ"
}
```


```nolang
{
   "contactDetails" : {
            "email" : "aman.bindal@sf.com",
            "lastName" : "Bindal"
    },
   "promotionCode" : "SMRBNZ",
   "programName" : "0op121217777"
}
```

## Properties

### `contactDetails`

**Type:** [Contact Details []](connect-requests-referral-advocate-contact-input.md)

**Description:** The details of that are required to uniquely identify an advocate's Contact record.

**Required or Optional:** Small, 62.0

**Available Version:** 62.0

### `contactId`

**Type:** String

**Description:** The ID of the advocate's Contact record.

**Required or Optional:** Small, 62.0

**Available Version:** 62.0

### `memberId`

**Type:** String

**Description:** The ID of the advocate's Loyalty Program Member record.

**Required or Optional:** Small, 62.0

**Available Version:** 62.0

### `membershipNumber`

**Type:** String

**Description:** The unique referral program membership number of the advocate.

**Required or Optional:** Small, 62.0

**Available Version:** 62.0

### `programId`

**Type:** String

**Description:** The ID of the referral program that the advocate is a part of.

**Required or Optional:** Small, 62.0

**Available Version:** 62.0

### `programName`

**Type:** String

**Description:** The name of the referral program that the advocate is a part of.

**Required or Optional:** Small, 62.0

**Available Version:** 62.0

### `promotionCode`

**Type:** String

**Description:** The code of the promotion for which you want to view the advocate's referral details.

**Required or Optional:** Small, 62.0

**Available Version:** 62.0

### `promotionId`

**Type:** String

**Description:** The ID of the promotion for which you want to view the advocate's referral details.

**Required or Optional:** Small, 62.0

**Available Version:** 62.0

### `shouldGetReferralSummary`

**Type:** Boolean

**Description:** Indicates whether the response should contain the details of the advocates in progress and successful referrals.

**Required or Optional:** Small, 62.0

**Available Version:** 62.0

### `shouldGetReferrals`

**Type:** Boolean

**Description:** True, when you want detailed referral information of all your referrals from promotion if promotion ID is mentioned or program if promotion ID is not mentioned.

**Required or Optional:** Small, 62.0

**Available Version:** 62.0

