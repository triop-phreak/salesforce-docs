---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aac57bb12a17d127d1a06f26f1062432604282c1b8695d8dbb7795439f1845ee
title: Services for Insurance Summer '21
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_services_for_insurance_summer__21.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_services_for_insurance_summer__21.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14023ea691d1c7f8d07865e9640785c3bfd4fa6da59bd3921be6d04a97f91c82
description: We've added new services and updated existing services for this release.
products:
  - Insurance
release: "264"
---
# Services for Insurance Summer '21

We've added new services and updated existing services for this release.

## New Services

We've added the following new services in this release:

**InsClaimItemService**

- [InsClaimItemService:createPayments](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__createpayments.htm&release=264.0.0&type=5 "Use this service to create and save claim payment records based on the line item IDs and the groupPayments option.")
- [InsClaimItemService:invokeInitiatePaymentIP](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__invokeinitiatepaymentip.htm&release=264.0.0&type=5 "Use this service to initiate loss or expense payments.")

**InsCommissionService**

- [InsCommissionService:adjust](https://help.salesforce.com/s/articleView?id=ind.insurance_inscommissionservice__adjust.htm&release=264.0.0&type=5 "Use this service to adjust a Producer Commission amount.")
- [InsCommissionService:calculate](https://help.salesforce.com/s/articleView?id=ind.insurance_inscommissionservice__calculate.htm&release=264.0.0&type=5 "Use this service to calculate the commission for a producer.")

**InsQuoteService**

- [InsQuoteService:getAccountQuotes](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__getaccountquotes.htm&release=264.0.0&type=5 "Use this service to retrieve quote records associated with an accountId.")

## Updated Services

We've updated the following services in this release:

**InsClaimService**

- [InsClaimService: createUpdateClaim](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimservicecreateupdateclaim_630113.htm&release=264.0.0&type=5 "Use this service to create or update a claim.")

**InsClaimItemService**

- [InsClaimItemService:add](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__add.htm&release=264.0.0&type=5 "Use this service to add a claim line item to a specified claim item object.")
- [InsClaimItemService:calculateCoverages](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__calculatecoverages.htm&release=264.0.0&type=5 "Use this service to calculate the coverage amount and adjusted amount for a claim line item. These amounts are used as payment amount when the claims adjuster pays the claim line item.")
- [InsClaimItemService:update](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__update.htm&release=264.0.0&type=5 "Use this service to update a claim line item to a specified claim item object.")

**InsPolicyService**

- [InsPolicyService:createPolicyTerms](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createpolicyterms.htm&release=264.0.0&type=5 "Create policy terms in the AssetTerm__c or InsurancePolicyTerm__c (for Salesforce FSC) object for all the power attributes at the Policy and PolicyCoverage level. A power attribute is an attribute that has an attribute class, attribute scope, applicable item, and applicable actions.")
- [InsPolicyService:createPolicyVersion](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createpolicyversion.htm&release=264.0.0&type=5 "Use this service to create a new version of an existing policy, while maintaining the existing policy record as-is.")
- [InsPolicyService:createTransaction](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createtransaction.htm&release=264.0.0&type=5 "Use this service to create a transaction on a target policy.")
- [InsPolicyService:createUpdatePolicy](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createupdatepolicy.htm&release=264.0.0&type=5 "Use this service to create a new insurance policy or to update an existing policy with new information.")

**InsPolicyTermsService**

- [InsPolicyTermsService: getCurrentStanding](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicytermsservicegetcurrentstanding_638455.htm&release=264.0.0&type=5 "Use this service to get a list of amounts that represent the current standing of the policy terms associated with a policy or a claim.")
- [InsPolicyTermsService: process](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicytermsservice__process.htm&release=264.0.0&type=5 "This service retrieves policy terms and calls the policy term's corresponding Attribute Class to process details. For the custom classes, the default method name for the attribute class is - process<Attribute>.")

**InsurancePolicyTransactionService**

- [InsurancePolicyTransactionService:reverseTransaction](https://help.salesforce.com/s/articleView?id=ind.insurance_insurancepolicytransactionservice_reversetransaction.htm&release=264.0.0&type=5 "Use this service to reverse an insurance policy transaction.")

**InsQuoteService**

- [InsQuoteService:createUpdateQuote](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__createupdatequote.htm&release=264.0.0&type=5 "Use this service to create a quote for new business, update an existing quote with new information, or create an endorsement quote. For updates, the quoteId of the quote to be updated must be included in the remote options.")
- [InsQuoteService:getQuoteDetail](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__getquotedetail.htm&release=264.0.0&type=5 "Use this service to get all of the quote details as JSON.")
- [InsQuoteService:invokeProductRules](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__invokeproductrules.htm&release=264.0.0&type=5 "Use this service in quote flows to invoke underwriting rules you've added to a product.")
- [InsQuoteService:invokeRules](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__invokerules.htm&release=264.0.0&type=5 "Use this service to Invoke state transition rules associated with a target state transition on a target quote.")