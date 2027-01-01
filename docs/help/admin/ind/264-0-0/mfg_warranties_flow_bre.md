---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee6e5012d971e085e740adbd374cd24b3155fdef5e09a2e2ac4e66cf9249fa1c
title: Automated Adjudication of Warranty Claims
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warranties_flow_bre.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_flow_bre.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e808075899012cfe943eda3a2e5e38c6a7ed433b8538f6f8b55d736bac608e7
description: Build an end-to-end warranty claim adjudication process to make warranty claim adjudicators more productive, to reduce claim processing time, and to prevent errors. Set up an automated claim adjudication process by using Flow Builder, Business Rule Engine, and Context Service.
products:
  - Manufacturing
release: "264"
---
# Automated Adjudication of Warranty Claims

Build an end-to-end warranty claim adjudication process to make warranty claim adjudicators more productive, to reduce claim processing time, and to prevent errors. Set up an automated claim adjudication process by using Flow Builder, Business Rule Engine, and Context Service.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- **[Workflow of Warranty Claim Adjudication Process](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_adjudication_process_worflow.htm&release=264.0.0&type=5)**  
    To set up a warranty claim adjudication process with scalable and comprehensive rules, use Flow Builder, Business Rules Engine, and Context Service. Learn how these capabilities work together, the key steps in a typical adjudication process, and the decisions to be made before building the process.
- **[Create an Expression Set for Your Warranty Claim Adjudication Process](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_expression_set.htm&release=264.0.0&type=5)**  
    Define the rules to process the warranty claims in an expression set. Use expression sets in combination with lookup tables to perform complex lookups and calculations.
- **[Create a Flow for Your Warranty Claim Adjudication Process](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_flow.htm&release=264.0.0&type=5)**  
    Create a record-triggered flow to retrieve warranty claim details by using Context Service, invoke an expression set to adjudicate warranty claims, and perform actions based on the adjudication of the claim.
- **[Context Definition for Warranty Claim Adjudication Processes](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_context_definition.htm&release=264.0.0&type=5)**  
    Warranty Lifecycle Management has a predefined context definition called Claim Details that enables the efficient retrieval and consumption of warranty claims data in various applications. The Claim Details context definition consists of a data structure for claims data, mappings to data sources, and context tags to enable consuming applications to use claims data.
- **[Claim Validation Element in Expression Sets](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_business_element.htm&release=264.0.0&type=5)**  
    Add the Claim Validation business element to an expression set to validate a warranty claim against the business rules in the expression set. The business element uses the ID of a claim record to process the claim and specifies if the claim is approved. If the claim isn’t approved, the business element specifies the products that aren’t covered under a warranty. Use the element with other meaningful elements in the expression set to build a comprehensive warranty claim adjudication process.

#### See Also

- [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)
- [Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.business_rules_engine.htm&type=5&language=en_US)
- [Trailhead: Explore Business Rules Engine](https://trailhead.salesforce.com/content/learn/trails/explore-business-rules-engine)