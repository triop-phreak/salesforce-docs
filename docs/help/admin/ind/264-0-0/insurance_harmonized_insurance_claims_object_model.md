---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9317434a2de6f7e274d00cf8ab102c2c68e5f7d16e8d6fe6a1cbc684ca637198
title: Harmonized Insurance Claims Object Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_harmonized_insurance_claims_object_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_harmonized_insurance_claims_object_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb672893bc190554e3411d67895d5936e3984f2dc567d7135d5a05213e5db59d
description: With the Vlocity Insurance Summer '21 release, the Salesforce Claims product now supports both the existing Vlocity object model (custom objects in managed package) and the new Salesforce object model (standard Salesforce objects). The Vlocity model supports the Asset → InsuranceClaim relationship between policies and claims. The Salesforce model supports the InsurancePolicy → Claim relationship between policies and claims.
products:
  - Insurance
release: "264"
---
# Harmonized Insurance Claims Object Model

With the Vlocity Insurance Summer '21 release, the Salesforce Claims product now supports both the existing Vlocity object model (custom objects in managed package) and the new Salesforce object model (standard Salesforce objects). The Vlocity model supports the Asset → InsuranceClaim relationship between policies and claims. The Salesforce model supports the InsurancePolicy → Claim relationship between policies and claims.

The harmonization includes the following:

- New Salesforce standard objects in the data model (See [Vlocity InsuranceClaim\_\_c to FSC Claim Harmonized Object Model Mapping](https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insuranceclaimc_to_fsc_claim_harmonizedobject_model_mapping_600958.htm&release=264.0.0&type=5 "Learn how fields in the Vlocity managed package object model correspond to fields in the Salesforce object model. Use these field mappings when you create scripts that move claims data from one model to the other.")).
- Updating services in the InsClaimService, InsClaimItemService class, InsClaimCoverageService and InsPolicyTermsService.
- Updating Claims LWCs.

**Where:** Claims Management system of record functionality is now supported on Salesforce Standard Objects using the Insurance Policy object as the Policy record. This functionality is available in Summer '21 and later releases.

**Why:** We're working to create one unified data model for Vlocity Insurance built on Salesforce FSC. While you don't have to move to this data model, going forward our new features will be built on it.

**How:** If you haven't implemented Vlocity Insurance yet, you don't have to do anything. You can just start using the harmonized Insurance Claim model when you start your implementation.

If you already use the Asset object model or the Vlocity Insurance FSC extension object model, you have some decisions to make and some work to do to move to the Insurance Claim model.

1. Decide when to migrate.
2. Analyze your existing components, configurations, and code.
3. Plan your data migration.
4. Migrate your data.
5. Make changes to existing components and configurations you identified in step 2.