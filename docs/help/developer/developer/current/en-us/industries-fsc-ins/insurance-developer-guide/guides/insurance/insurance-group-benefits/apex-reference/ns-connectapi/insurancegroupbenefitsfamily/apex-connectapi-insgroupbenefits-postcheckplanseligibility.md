---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3779325da2836de36344d856a1bc311030d7f64aef21216418976d9fbf20b31
title: postInsuranceCheckPlansEligibility(plansEligibilityInputParam, memberId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insgroupbenefits-postcheckplanseligibility.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insgroupbenefits-postcheckplanseligibility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 166aae886d8fc112cd16f00d228eeb4529ef16960f23f6a65396856c3e53593c
products:
  - Insurance
---

# postInsuranceCheckPlansEligibility(plansEligibilityInputParam, memberId)

Check the eligibility of a group census member for a given set of plans and create a new eligibility context.

## API Version

65.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsurancePlansEligibilityOutputRepresentation postInsuranceCheckPlansEligibility(ConnectApi.InsurancePlansEligibilityPostInputRepresentation plansEligibilityInputParam, String memberId)`

## Parameters

**_plansEligibilityInputParam_**

- Type: [ `ConnectApi.InsurancePlansEligibilityPostInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-insurance-plans-eligibility-post.md)
- Input representation that contains the list of plans to check.

**_memberId_**

- Type: String
- ID of the group census member whose eligibility must be checked.

## Return Value

Type: [ `ConnectApi.InsurancePlansEligibilityOutputRepresentation` ](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-insurance-plans-eligibility.md)

## Example



```apex
// Plans Eligibility (POST) via Connect API

// 1) Build the input with plans
ConnectApi.InsurancePlansEligibilityPostInputRepresentation input =
    new ConnectApi.InsurancePlansEligibilityPostInputRepresentation();

// Each plan requires a Contract Group Plan Id
ConnectApi.InsuranceGroupPlanInputRepresentation plan1 =
    new ConnectApi.InsuranceGroupPlanInputRepresentation();
plan1.planId = '0rgIU0000002WZIYA2';

// Optionally add coverages under the plan if applicable
// plan1.coverages = new List<ConnectApi.InsuranceGroupPlanInputRepresentation>{ /* coverage items */ };

// Provide one or more plans
input.plans = new List<ConnectApi.InsuranceGroupPlanInputRepresentation>{ plan1 };

// 2) Execute the POST with the Group Census Member Id
String memberId = '0r6SG0000008n3CYAQ';

try {
    ConnectApi.InsurancePlansEligibilityOutputRepresentation result =
        ConnectApi.InsuranceGroupBenefitsFamily.postInsuranceCheckPlansEligibility(
            input,
            memberId
        );

    System.debug('Eligibility (POST) result: ' + JSON.serializePretty(result));
} catch (Exception e) {
    System.debug('Eligibility (POST) error: ' + e.getMessage());
}
```
