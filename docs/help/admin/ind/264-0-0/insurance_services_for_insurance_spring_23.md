---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce506ae2bbc0779cf72abb89b4ffc0fc7276cbdada43f77b048b5840d83b8f6c
title: Services for Insurance Spring '23
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_services_for_insurance_spring_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_services_for_insurance_spring_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4ce27a3548568feab036c7cae3b1607dc46c2ec0656c87694a5de3faa2d1c2b
description: Explore new services and updates to existing services in Spring '23.
products:
  - Insurance
release: "264"
---
# Services for Insurance Spring '23

Explore new services and updates to existing services in Spring '23.

## New Services

[InsClaimItemService:claimCoverageValuation](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice_claimcoveragevaluation.htm&release=264.0.0&type=5 "Use this service to verify that users have the authority to pay or approve amounts in different types of financial activities.")

- Verifies that users have the authority to pay or approve amounts in different types of financial activities. Also verifies the maximum payment and approval amount that a user can configure for someone else.

[InsPolicyService:cancelPoliciesInBulk](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice_cancelpoliciesinbulk.htm&release=264.0.0&type=5 "Use this service to cancel policy records (InsurancePolicy) in bulk. The service uses InsPolicyService:cancelPolicy service and Vlocity batch Framework to process the cancellation of multiple policies asynchronously.")

- Deletes insurance policy records in bulk using InsPolicyService: cancelPolicy service.

## Updated Services

[InsEnrollmentServiceStd:enrollMembers](https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestd__enrollmembers.htm&release=264.0.0&type=5 "Use this service to enroll census members into their selected plans.")

- New `saveMemberPremium` remote option

[InsPolicyService:cancelPolicy](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__cancelpolicy.htm&release=264.0.0&type=5 "Use this service to cancel an existing insurance policy.")

- New `additionalFees` remote option

[InsPolicyService:createPaymentSchedule](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createpaymentschedule.htm&release=264.0.0&type=5 "The InsPolicyService:createPaymentSchedule service creates a payment schedule (and optionally an initial payment transaction) for the target policy. This applies to Insurance Policy object only. The Policy (Asset) object is not supported.")

- New `coolingOffPeriod` remote option

[InsPolicyService:createUpdatePolicy](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createupdatepolicy.htm&release=264.0.0&type=5 "Use this service to create a new insurance policy or to update an existing policy with new information.")

- New `coolingOffPeriod` remote option