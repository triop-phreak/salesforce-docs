---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e385acd9cce6d95add481925c8aad0fcd822da4a442ef807f96b081d2f76011b
title: Add Optional Coverage Relationship Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_add_optional_coverage_relationship_rules_607925.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_add_optional_coverage_relationship_rules_607925.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af605f08404a225c10c435cd7827da6eb12609391092a8b980e45cc42ed74dcd
description: Use optional coverage relationship rules for optional coverages that are either dependent on other optional coverages, or mutually exclusive of other optional coverages.
products:
  - Insurance
release: "264"
---
# Add Optional Coverage Relationship Rules

Use optional coverage relationship rules for optional coverages that are either dependent on other optional coverages, or mutually exclusive of other optional coverages.

For example, if your optional CyberSecurity coverage requires that optional Electronics coverage also be selected, the relationship looks like this:

![Optional Coverage Relationship with one coverage that requires another](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/o/optionalcoveragerelationships.jpg)

The following services used in OmniScripts and Integration Procedures run optional coverage relationship rules.

- [InsProductService:getRatedProducts](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__getratedproducts.htm&release=264.0.0&type=5 "Use this service to get an array of one or more products, priced using rating procedures attached to those products. This service also includes extra features such as tax and fee calculations, filtering, and performance optimization.")
    
    Set `evalOptionalCoverageRelationship` to `true`.
- [InsProductService:repriceProduct](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__repriceproduct.htm&release=264.0.0&type=5 "Use this service to price one product using the rating procedure attached to that product. This service is usually called when a user selects a product and customizes its coverage.")
    
    Set `evalOptionalCoverageRelationship` to `true`.
- [InsProductService: runRules](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__runrules.htm&release=264.0.0&type=5 "Use this service to run rules on a product without repricing that product.")
    
    Set `evalOptionalCoverageRelationship` = `true`.

1. At the top of the Coverages tab, click **Relationships**.
2. Click **Add Relationship**.
3. In the left field, choose the coverage that has a dependent relationship.
4. In the middle field, choose the relationship.
5. In the right field, choose the related coverage.