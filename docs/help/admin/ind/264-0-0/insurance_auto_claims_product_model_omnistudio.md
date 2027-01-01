---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d64032486f85c82bfbd32ad31d1db22e8e1e827e9ff6bfbefe23e1eceee49e2
title: Auto Claims Product Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_auto_claims_product_model_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_auto_claims_product_model_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1ac0cf7408d5f7022a2f5c0146a1c5516bc6856acac05d9f9766178e1839bbe
description: The auto claim business processes uses the Auto Claim product model when creating, updating, and adjudicating claims.
products:
  - Insurance
release: "264"
---
# Auto Claims Product Model

The auto claim business processes uses the Auto Claim product model when creating, updating, and adjudicating claims.

The auto claims business processes use the Auto Claim claim product model to structure the data in a claim.

![The Auto Claim Product structure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-e895f7f2-68c4-640e-da4e-0d98f84ca3bb-en.png)

The Auto Claims product also includes Claim Workflow Rules that are important to the processing of claims.

Let's dig in!

- **[Involved Property Spec: Claim Involved Vehicle](https://help.salesforce.com/s/articleView?id=ind.insurance_involved_property_spec__claim_involved_vehicle_omnistudio.htm&release=264.0.0&type=5)**  
    The involved property spec attached to the claim product is:
- **[Claimant Spec](https://help.salesforce.com/s/articleView?id=ind.insurance_claimant_spec_omnistudio.htm&release=264.0.0&type=5)**  
    This spec describes people involved in the claim who suffered a loss and are seeking coverage for that loss.
- **[Claim Participant Spec](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_participant_spec_omnistudio.htm&release=264.0.0&type=5)**  
    This spec is used by claims to describe people involved in the claim who are participants in the claim, but not claimants who suffered a loss.
- **[Coverages in Auto Claims Products](https://help.salesforce.com/s/articleView?id=ind.insurance_coverages_in_auto_claims_products_omnistudio.htm&release=264.0.0&type=5)**  
    Coverage specs define the coverages that can be handled by this claim product. On the Product page, the Product Record Type at the top left of the page = Coverage Spec.
- **[Attributes for Auto Claims Products](https://help.salesforce.com/s/articleView?id=ind.insurance_attributes_for_auto_claims_products_with_omnistudio.htm&release=264.0.0&type=5)**  
    All the attributes used in the Auto claim product and the claim item spec, claim injury spec, and coverage specs are defined in the Vlocity Attribute Designer. Attributes are arranged into Attribute Categories.
- **[Claim Workflow Rules](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_workflow_rules_omnistudio.htm&release=264.0.0&type=5)**  
    In this Application Suite, Claim workflow rules (which are created in the Underwriting Rules section of the Rules tab on the root product spec) automate some of the tasks for creating a claim record at runtime. These rules tell the system to open claim coverages and open claim line items on those claim coverages.