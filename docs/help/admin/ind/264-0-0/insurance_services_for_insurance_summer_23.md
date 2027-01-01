---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2edb8bf906ef70b8b917bea62672f79fb6389c905d4207992aa60bfcc82e2e08
title: Services for Insurance Summer '23
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_services_for_insurance_summer_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_services_for_insurance_summer_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad8d84b5bb2ed00cf7d924a1b475d99a81f7c4b606dffbe30bb89d1e778a21be
description: Explore updates to existing services in Summer '23.
products:
  - Insurance
release: "264"
---
# Services for Insurance Summer '23

Explore updates to existing services in Summer '23.

## Updated Services

[InsPolicyService:createReinstatementPolicy](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice_createreinstatementpolicy.htm&release=264.0.0&type=5 "Use this service to reinstate a canceled policy.")

- New `createTransaction` remote option
- New `includePaymentSchedule` remote option
- New `useIsPaidFlag` remote option
- New `includeRevenueSchedule` remote option
- New `isCreatingPolicyTerms` remote option
- New `createContactForParticipants` remote option

[InsPolicyTermsService:getCurrentStanding](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicytermsservicegetcurrentstanding_638455.htm&release=264.0.0&type=5 "Use this service to get a list of amounts that represent the current standing of the policy terms associated with a policy or a claim.")

- New values for `objectId` remote option: `policyCoverageId`, `policyParticipantId`, `policyAssetId`.
- New value for `viewOption` remote option: `showPolicyLevelTermsOnly`