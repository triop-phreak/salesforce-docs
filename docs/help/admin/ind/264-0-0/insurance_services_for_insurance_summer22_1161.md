---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40b9729b8e6b214a0c1ce9b527d32479ce629468c8117f72c675349ca2fff087
title: Services for Insurance Summer '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_services_for_insurance_summer22_1161.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_services_for_insurance_summer22_1161.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b615a177bf437dd68fb1f40079881fca58a1de46e9716d92f60ca9085a1fb34
description: Explore new services and updates to existing services for this release.
products:
  - Insurance
release: "264"
---
# Services for Insurance Summer '22

Explore new services and updates to existing services for this release.

## New Services

We've added the following new services in this release:

- [InsPolicyService:createRenewalPolicy](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createrenewalpolicy.htm&release=264.0.0&type=5 "Use this service to create a renewal policy from an existing policy.")
- [InsPolicyService:createRenewalQuote](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createrenewalquote.htm&release=264.0.0&type=5 "Use this service to create a renewal quote for an existing policy.")
- [InsPolicyService:prepareToRenewPolicy](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__preparetorenewpolicy.htm&release=264.0.0&type=5 "Use this service to calculate the amount required for renewing an existing policy. This service returns renewal premium, taxes, and fees, or the renewal policy JSON without creating a policy.")
- [InsPolicyService:renewPoliciesInBatch](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__renewpoliciesinbatch.htm&release=264.0.0&type=5 "Use this service to control the number of Apex jobs to initiate, and the number of batches to run per Apex job, for a large number of policy renewals.")

## Updated Services

We've updated the following services in this release:

- [InsClaimService: createUpdateClaim](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimservicecreateupdateclaim_630113.htm&release=264.0.0&type=5 "Use this service to create or update a claim.")
- [InsPolicyService:modifyPaymentSchedule](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__modifypaymentschedule.htm&release=264.0.0&type=5 "Use this service to modify an existing payment schedule based on a new Premium Frequency.")
- [InsQuoteService:createUpdateQuote](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__createupdatequote.htm&release=264.0.0&type=5 "Use this service to create a quote for new business, update an existing quote with new information, or create an endorsement quote. For updates, the quoteId of the quote to be updated must be included in the remote options.")
- [InsQuoteService:getQuoteDetail](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__getquotedetail.htm&release=264.0.0&type=5 "Use this service to get all of the quote details as JSON.")