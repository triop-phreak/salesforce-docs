---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 467ad25496d07ccf73ead61cc9cf1021182748b0186c97fe2947dfc660eb2dd3
title: InsClaimItemService Methods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insclaimitemservice_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 368dff201adff09ef93e5bc7eead205f94e0934a148282ecfd1167265851dd48
description: Manage claim line items, calculate coverages, process and cancel payments, and gather information about parties on a claim with the help of the claim item service methods. If you use a payment authorization workflow, use a service method to verify a team member's authority to pay or approve a financial amount.
products:
  - Insurance
release: "264"
---
# InsClaimItemService Methods

Manage claim line items, calculate coverages, process and cancel payments, and gather information about parties on a claim with the help of the claim item service methods. If you use a payment authorization workflow, use a service method to verify a team member's authority to pay or approve a financial amount.

- **[InsClaimItemService:add](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__add.htm&release=264.0.0&type=5)**  
    Use this service to add a claim line item to a specified claim item object.
- **[InsClaimItemService:calculateCoverages](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__calculatecoverages.htm&release=264.0.0&type=5)**  
    Use this service to calculate the coverage amount and adjusted amount for a claim line item. These amounts are used as payment amount when the claims adjuster pays the claim line item.
- **[InsClaimItemService:cancelPayments](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__cancelpayments.htm&release=264.0.0&type=5)**  
    Use this service to cancel claim loss and expense payments.
- **[InsClaimItemService:claimCoverageValuation](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice_claimcoveragevaluation.htm&release=264.0.0&type=5)**  
    Use this service to verify that users have the authority to pay or approve amounts in different types of financial activities.
- **[InsClaimItemService:createPayments](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__createpayments.htm&release=264.0.0&type=5)**  
    Use this service to create and save claim payment records based on the line item IDs and the `groupPayments` option.
- **[InsClaimItemService:delete](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__delete.htm&release=264.0.0&type=5)**  
    Use this service to delete a claim line item from a claim object.
- **[InsClaimItemService:getClaimItems](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__getclaimitems.htm&release=264.0.0&type=5)**  
    Use this service to retrieve the list of Claimants and their corresponding open ClaimCoverages with the respective line items (loss or expense).
- **[InsClaimItemService: getClaimLineItemFields](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__getclaimlineitemfields.htm&release=264.0.0&type=5)**  
    Use this service to retrieve the list of fields of a field set (and optionally the field's values). This field set is specific for a particular CoverageSpec.
- **[InsClaimItemService:getCoverages](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__getcoverages.htm&release=264.0.0&type=5)**  
    Use this service to get coverages that apply to a specific claim.
- **[InsClaimItemService:getInsuranceCodes](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__getinsurancecodes.htm&release=264.0.0&type=5)**  
    Use this service to get a list of insurance codes that correspond to the coverages associated with claims.
- **[InsClaimItemService:getInvolvedItems](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__getinvolveditems.htm&release=264.0.0&type=5)**  
    Use this service to get a list of involved items (property) and/or involved people (parties) for a specific claim.
- **[InsClaimItemService:getPartyContacts](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__getpartycontacts.htm&release=264.0.0&type=5)**  
    Use this service to get a list of all the contact information for all involved parties in a specified claim.
- **[InsClaimItemService:getPayees](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__getpayees.htm&release=264.0.0&type=5)**  
    Use this service to return a list of payees for a specified claim.
- **[InsClaimItemService:invokeInitiatePaymentIP](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__invokeinitiatepaymentip.htm&release=264.0.0&type=5)**  
    Use this service to initiate loss or expense payments.
- **[InsClaimItemService:saveInvolvedItem](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__saveinvolveditem.htm&release=264.0.0&type=5)**  
    Use this service to update the total reserve amount of an involved property or involved injury record.
- **[InsClaimItemService:update](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__update.htm&release=264.0.0&type=5)**  
    Use this service to update a claim line item to a specified claim item object.