---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08b5d728fa2e9c85410c4391316fc9bffe835f1b1f89aca55157c91fe7c70bbb
title: Claims Harmonization Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claims_harmonization_overview_600908.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claims_harmonization_overview_600908.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3cc8c531b6b7447ed52cd955f462694c2ec25ab5765e2d0dde33e8c7413f4f2e
description: Claims harmonization involves moving claims data from custom objects in the Vlocity managed package object model to standard objects in the Salesforce object model. The Vlocity model supports the Asset → InsuranceClaim relationship between policies and claims. The Salesforce model supports the InsurancePolicy → Claim relationship between policies and claims. Services and LWCs are updated to work with claims data in the Salesforce data model.
products:
  - Insurance
release: "264"
---
# Claims Harmonization Overview

Claims harmonization involves moving claims data from custom objects in the Vlocity managed package object model to standard objects in the Salesforce object model. The Vlocity model supports the Asset → InsuranceClaim relationship between policies and claims. The Salesforce model supports the InsurancePolicy → Claim relationship between policies and claims. Services and LWCs are updated to work with claims data in the Salesforce data model.

In an org harmonized for claims:

- There are no references to the Vlocity Party model. ClaimParticipant replaces InsuranceClaimPartyRelationship and directly uses ContactId, AccountId, and InsurancePolicyParticipantId instead of using PartyId.
- The `InsuranceClaimInvolvedInjury__c` and `InsuranceClaimInvolvedProperty__c` custom objects are consolidated into the `ClaimItem` object. The `ClaimItem.Category` field designates the Claim Item as Involved Injury or Damaged Property.
- The `ClaimLineItem__c` object is split into these three objects to allow for specificity in object design:
    
    - `ClaimCoveragePaymentDetail`
    - `ClaimCoveragePaymentAdjustment`
    - `ClaimCoverageReserveDetail`
- The `vlocity_ins__InsClaimReserveTransaction__c` is replaced with `ClaimCoverageReserveAdjustment`.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important

Underlying services support both Vlocity and Salesforce object models. But in the context of claims, the term "Item" in service and LWC names means "Financial Item" for both models, not "damaged/involved Item."

For details on Claims harmonized objects and the field mappings for each object, see [Vlocity InsuranceClaim\_\_c to FSC Claim Harmonized Object Model Mapping](https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insuranceclaimc_to_fsc_claim_harmonizedobject_model_mapping_600958.htm&release=264.0.0&type=5 "Learn how fields in the Vlocity managed package object model correspond to fields in the Salesforce object model. Use these field mappings when you create scripts that move claims data from one model to the other.").

This diagram shows a high-level view of Claims objects in the Salesforce data model.

**Insurance Claim Data Model in a Harmonized Org**

![Updated Insurance Claim Data Model diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/h/harmonizedinsuranceclaim_dmdiagram.png)