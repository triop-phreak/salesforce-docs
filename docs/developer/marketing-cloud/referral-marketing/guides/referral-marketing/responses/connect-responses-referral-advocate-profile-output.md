---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aff179a09fb57f0a51b0f327c35b91c63ec411240f22126014abe68d365d86c8
title: Referral Advocate Profile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/responses/connect-responses-referral-advocate-profile-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/connect-responses-referral-advocate-profile-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 692d9a4db9711085caa564e4f5bc70184c1c1e46e8664c75334c28693508a3b2
products:
  - Marketing
---

# Referral Advocate Profile

Represents the output for Referral Advocate Profile API.

## JSON Example


```nolang
{
    "enrolledPromotionsList" : [
        {
            
            "programId": "0lx1234567ABC",
            "programName": "RP1",
            "memberId" : "0qw12121212121ASD",
            "membershipNumber" : "mem1",
            "promotionName" : "Summer bonanza",
            "promotionCode" : "SMRBNZ",
            "promotionDescription" : "This is a summer promo",
            "promotionId" : "0op84848484848ASD",
            "promotionStartDate" : "2024-01-03T00:00:00",
            "promotionEndDate" : "2025-01-04T00:00:00",
            "promotionPageUrl" : "https://www.nike.com",
            "promotionImageUrl" : "https://www.nike.com/098wqwqwq-898q9ww",
            "isMemberPromotionEnrollementActive" : true,
            "memberReferralCode" : "GTRFDSX09",
            "memberReferralUrl" : "https://www.nike.com/GTRFDSX09-SMRBNZ",
            "memberPromotionSummary" : {
                "referralCount" : 6,
                "referralsOnStageFourCount" : 2,
                "referralsOnStageFiveCount", 1,
                "vouchersIssuedCount" : 3
            }
        }
    ],
    "eligiblePromotionsList" : [
        {
            
            "programId": "0lx1234567ABC",
            "programName": "RP1",
            "memberId" : "0qw12121212121ASD",
            "membershipNumber" : "mem1",
            "promotionName" : "Winter bonanza",
            "promotionCode" : "WNTRBNZ",
            "promotionDescription" : "This is a winter promo",
            "promotionId" : "0op8484848467ASF",
            "promotionStartDate" : "2024-01-03T00:00:00",
            "promotionEndDate" : "2025-01-04T00:00:00",
            "promotionPageUrl" : "https://www.adidas.com",
            "promotionImageUrl" : "https://www.adidas.com/098wqwqwq-898q9ww",
            "isMemberPromotionEnrollementActive" : false
        }
    ],
    "programSummary" : {
       "referralCount" : 14,
        "referralsOnStageFourCount" : 6,
        "referralsOnStageFiveCount", 3,
        "vouchersIssuedCount" : 8
    },
    "referralSummaryList" : [
        {
           "referredPartyName":"Michael Clare",
           "referralId":"0lx567687878GVBH",
           "promotionId":"0opujh343jdbcGVF",
           "promotionName":"Summer Bonanza",
           "referralLastModifiedDate":"2024-06-17T00:00:00",
           "promotionStageName":"Advocate Refers Friend",
           "contactId" : "0c300000000000001A",
           "referralCreationDate" : "2024-06-12T00:00:00"
        }
    ]
}


```

## Properties

### `eligiblePromotionList`

**Type:** [Referral Promotion[]](connect-responses-referral-promotion-output.md)

**Description:** The list of promotions that the advocate is eligible for.

**Filter Group and Version:** Small, 62.0

**Available Version:** 62.0

### `enrolledPromotionList`

**Type:** [Referral Promotion []](connect-responses-referral-promotion-output.md)

**Description:** The list of promotions that the advocate is enrolled in.

**Filter Group and Version:** Small, 62.0

**Available Version:** 62.0

### `programSummary`

**Type:** [Referral Statistics []](connect-responses-referral-statistics-output.md)

**Description:** referral statistics in thw whole program for advocate

**Filter Group and Version:** Small, 62.0

**Available Version:** 62.0

### `referralSummaryList`

**Type:** [Referral Info []](connect-responses-referral-info-output.md)

**Description:** The list of referrals that the advocate has submitted.

**Filter Group and Version:** Small, 62.0

**Available Version:** 62.0

