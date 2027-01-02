---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3602991865c05ee925fc518719d6917048a845845d4306ebd43a68b3017095c1
title: Referral Advocate Profile (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/resources/connect-resources-referral-advocate-profile.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/connect-resources-referral-advocate-profile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97819813f7917926fec828a265ac3c8d5bfd877e89cca31a83d8302423d9bf4e
products:
  - Marketing
---

# Referral Advocate Profile (POST)

View the profile of a referral program advocate.

## Resource


```nolang
/referral-programs/advocate-profile
```

## Available Version

62.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example


```nolang
{
   "contactId" : "0lm121212121ASD",
   "programName" : "0op121217777",
   "shouldGetReferralSummary" : "true",
   "shouldGetReferrals" : "true"
}
```

### JSON Example


```nolang
{
   "memberId" : "0qw121212121AQD",
   "promotionId" : "0gh123238467AJH"
}
```

### JSON Example


```nolang
{
   "membershipNumber" : "mem1",
   "programName" : "RP1"
}
```

### JSON Example


```nolang
{
   "membershipNumber" : "mem1",
   "programId" : "0opqwqwqwq1212AFG",
   "promotionCode" "SMRBNZ"
}
```

### JSON Example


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

## Request Body Properties

### `contactDetails`

The details of that are required to uniquely identify an advocate's Contact record.

Type: [Contact Details []](../requests/connect-requests-referral-advocate-contact-input.md). Small, 62.0. Available in version 62.0.

### `contactId`

The ID of the advocate's Contact record.

Type: String. Small, 62.0. Available in version 62.0.

### `memberId`

The ID of the advocate's Loyalty Program Member record.

Type: String. Small, 62.0. Available in version 62.0.

### `membershipNumber`

The unique referral program membership number of the advocate.

Type: String. Small, 62.0. Available in version 62.0.

### `programId`

The ID of the referral program that the advocate is a part of.

Type: String. Small, 62.0. Available in version 62.0.

### `programName`

The name of the referral program that the advocate is a part of.

Type: String. Small, 62.0. Available in version 62.0.

### `promotionCode`

The code of the promotion for which you want to view the advocate's referral details.

Type: String. Small, 62.0. Available in version 62.0.

### `promotionId`

The ID of the promotion for which you want to view the advocate's referral details.

Type: String. Small, 62.0. Available in version 62.0.

### `shouldGetReferralSummary`

Indicates whether the response should contain the details of the advocates in progress and successful referrals.

Type: Boolean. Small, 62.0. Available in version 62.0.

### `shouldGetReferrals`

True, when you want detailed referral information of all your referrals from promotion if promotion ID is mentioned or program if promotion ID is not mentioned.

Type: Boolean. Small, 62.0. Available in version 62.0.

## Response Body for POST

[Referral Advocate Profile](https://developer.salesforce.com/docs/marketing/referral-marketing/responses/connect-responses-referral-advocate-profile-output.md)

