---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91459fa41030cbbc4b1d277751668b8b806a8c2e34722f7724961f9eb8601279
title: Add Optional Coverage Validation Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_add_optional_coverage_validation_rules_607850.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_add_optional_coverage_validation_rules_607850.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ca5768216aef2d914a66485f836069cd9a9cebf4ac3dd29c84ee3df9a15d660
description: To validate whether an optional coverage can be selected in a quote or policy, create optional coverage validation rules. These rules can display custom error messages that tell your users how to fix a problem that keeps them from adding an optional coverage. For example, a rule can ensure that a certain optional coverage isn't selected if a different optional coverage is already selected.
products:
  - Insurance
release: "264"
---
# Add Optional Coverage Validation Rules

To validate whether an optional coverage can be selected in a quote or policy, create optional coverage validation rules. These rules can display custom error messages that tell your users how to fix a problem that keeps them from adding an optional coverage. For example, a rule can ensure that a certain optional coverage isn't selected if a different optional coverage is already selected.

The following services used in OmniScripts and Integration Procedures run optional coverage validation rules.

- [InsProductService:getRatedProducts](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__getratedproducts.htm&release=264.0.0&type=5 "Use this service to get an array of one or more products, priced using rating procedures attached to those products. This service also includes extra features such as tax and fee calculations, filtering, and performance optimization.")
    
    Set `validateCoverageSelection` to `true` to run optional coverage validation rules.
- [InsProductService:repriceProduct](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__repriceproduct.htm&release=264.0.0&type=5 "Use this service to price one product using the rating procedure attached to that product. This service is usually called when a user selects a product and customizes its coverage.")
    
    Set `validateCoverageSelection` to `true` to run optional coverage validation rules.
- [InsProductService: runRules](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__runrules.htm&release=264.0.0&type=5 "Use this service to run rules on a product without repricing that product.")
    
    Set `validateCoverageSelection` = `true` to run optional coverage validation rules.

1. Go to the Coverages tab on the policy Product page.
2. On the coverage marked Optional, click the Rules icon.
3. Enter the following:
    
    - Expression
        
        The conditions under which Vlocity triggers this rule.
        
        You can use root product, coverage, and insured item attribute values in optional coverage validation rules.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
        
        Note
        
        If you use `isSelected` in the expressions for validation rules, the rules are evaluated by the following services:
        
        - [InsProductService:getRatedProducts](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__getratedproducts.htm&release=264.0.0&type=5 "Use this service to get an array of one or more products, priced using rating procedures attached to those products. This service also includes extra features such as tax and fee calculations, filtering, and performance optimization.")
        - [InsProductService:repriceProduct](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__repriceproduct.htm&release=264.0.0&type=5 "Use this service to price one product using the rating procedure attached to that product. This service is usually called when a user selects a product and customizes its coverage.")
        - [InsProductService: runRules](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__runrules.htm&release=264.0.0&type=5 "Use this service to run rules on a product without repricing that product.")
    - Severity
        
        How serious this issue is.
        
        Use an Error if you want to stop OmniScript users from proceeding with tasks for optional coverage validation rules. When a user triggers an Error message, they see the message text and are blocked from continuing with the task until they go back and fix the error.
        
        For example, if you set a rule that triggers an Error if a user enters a Policy Deductible > $5000, a user who enters $6000 must go back and enter $5000 or less in the Policy Deductible field before they can move forward.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
        
        Note
        
        All Severity settings display messages in the same color and position.
    - Message
        
        A well-formed message that tells your users what the problem is and how to fix it (for an error) or what's going on (for information only).
    
    Here's an example of the syntax:
    
    ![Coverage validation rule error message](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/o/optionalcoveragevalidationrule.jpg)
4. Update OmniScripts that use the validation rules and run tests.
    1. In an OmniScript, for any remote action or selectable item that uses the [InsPolicyService: repriceProduct](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductservice__repriceproduct.htm&release=264.0.0&type=5 "Use this service to price one product using the rating procedure attached to that product. This service is usually called when a user selects a product and customizes its coverage.") service and needs these rules to trigger, set the remote option `validateCoverageSelection` to `true`.
    2. Go through the preview of the OmniScript.
    3. Select optional coverages that have validation rules defined.
    4. Verify that the message you set appears when you meet conditions of the validation rules.