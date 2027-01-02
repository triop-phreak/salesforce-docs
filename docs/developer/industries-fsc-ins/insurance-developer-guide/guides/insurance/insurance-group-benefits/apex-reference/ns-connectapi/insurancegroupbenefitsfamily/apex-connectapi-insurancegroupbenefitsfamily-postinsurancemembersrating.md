---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2fa605f6f82a393bc16388057eb8dddd8267a04b072a4acb25df481f0baf65e3
title: postInsuranceMembersRating(insuranceMemberRatingInputParam, memberId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-postinsurancemembersrating.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancegroupbenefitsfamily-postinsurancemembersrating.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5bddb4bfa675972c0658b3a7940e4c2aa93aded24f08f2abb3325ccf844bdeca
products:
  - Insurance
---

# postInsuranceMembersRating(insuranceMemberRatingInputParam, memberId)

Calculate pricing for individual members of a group census, with the support for plan and individual coverages within the plan.

## API Version

65.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsuranceMemberRatingRepresentation postInsuranceMembersRating(ConnectApi.InsuranceMemberRatingInputRepresentation insuranceMemberRatingInputParam, String memberId)`

## Parameters

**_insuranceMemberRatingInputParam_**

- Type: [`ConnectApi.InsuranceMemberRatingInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-insurance-member-rating.md)
- Input representation for rating the members.

**_memberId_**

- Type: String
- ID of the group census member.

## Return Value

Type: [`ConnectApi.InsuranceMemberRatingRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-insurance-member-rating.md)

## Example

Here's an example of how to invoke the Insurance Member Rating API from Apex code.



```apex
// Individual Member Rating via Connect API (simple version)

// 1) Build the input
ConnectApi.InsuranceMemberRatingInputRepresentation input =
    new ConnectApi.InsuranceMemberRatingInputRepresentation();

// Optional: Effective date (ISO-8601)
input.effectiveDate = '2025-11-26T15:26:00.000';

// Members to rate (one or more)
ConnectApi.InsuranceMemberRatingDetailsInputRepresentation memberDetails =
    new ConnectApi.InsuranceMemberRatingDetailsInputRepresentation();
memberDetails.memberId = '0r6SG0000008n8XYAQ'; // member to rate

// Plan(s) to rate for this member
ConnectApi.InsuranceMemberRatingPlansInputRepresentation plan =
    new ConnectApi.InsuranceMemberRatingPlansInputRepresentation();
plan.planId = '0rgSG0000000fgIYAQ';
plan.planCoverageIds = new List<String>{
    '0rgSG0000000fgJYAQ'
};

// Assign plans to the member and add to input
memberDetails.plans = new List<ConnectApi.InsuranceMemberRatingPlansInputRepresentation>{ plan };
input.members = new List<ConnectApi.InsuranceMemberRatingDetailsInputRepresentation>{ memberDetails };

// 2) Execute the POST API with the primary Group Census Member Id (family anchor)
String primaryMemberId = '0r6SG0000008n8OYAQ';

try {
    ConnectApi.InsuranceMemberRatingRepresentation result =
        ConnectApi.InsuranceGroupBenefitsFamily.postInsuranceMembersRating(
            input,
            primaryMemberId
        );

    System.debug('Member Rating ID: ' + result.id);
    System.debug('Pricing Results: ' + JSON.serializePretty(result.pricingResults));
    System.debug('Errors: ' + JSON.serializePretty(result.errors));
} catch (Exception e) {
    System.debug('Member Rating error: ' + e.getMessage());
}

```
