---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b230a7eebbd07df01391ee798e19a99d960814acdbc90d8cbfba2ed70bcd4abe
title: getMemberBenefits(memberId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/methods/apex-connectapi-loyaltyconnect-getmemberbenefits-1.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-connectapi-loyaltyconnect-getmemberbenefits-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b6fe0f5c38173a3741cc51f2ff39941170729bb41799771586249d6d2e87952
products:
  - Loyalty Management
---

# `getMemberBenefits(memberId)`

Get benefits for a loyalty program member.

## API Version

51.0

## Requires Chatter

No

## Signature

`public static ConnectApi.MemberBenefitsOutput getMemberBenefits(String memberId)`



## Parameters

**_memberId_**

Type: String

ID of the loyalty program member.

## Return Value

Type: [`ConnectApi.MemberBenefitsOutput`](https://developer.salesforce.com/docs/marketing/loyalty-api/output-classes/apex-connectapi-output-member-benefits-output.md)

