---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2de4eb4ef3fb4753d8c029269b597042606dc3c1dca218dc1c1e932289df7fea
title: Rules for Auto Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_rules_for_auto_products_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_rules_for_auto_products_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13f73eb3a6faadc51cacf101bcfca55234ddb3f63f404b4cec228a83e786a894
description: The Multi Auto product includes a number of rules.
products:
  - Insurance
release: "264"
---
# Rules for Auto Products

The Multi Auto product includes a number of rules.

- **[Eligibility Rules](https://help.salesforce.com/s/articleView?id=ind.insurance_eligibility_rules_omnistudio.htm&release=264.0.0&type=5)**  
    The Multi Auto product model does not include any Eligibility Rules. If you want to create eligibility rules for your auto product models, see [Create Product Eligibility Rules](https://help.salesforce.com/s/articleView?id=ind.insurance_create_product_eligibility_rules_607661.htm&release=264.0.0&type=5 "Insurance uses eligibility rules to help determine what insurance products and optional coverages a customer is eligible for. You can use eligibility rules in the quote process to screen out insurance products and optional coverages that a potential customer doesn't qualify for. For example, you can create an eligibility rule for a Medicare supplement insurance product that screens out anyone under the age of 65.")
- **[Workflow (Underwriting) Rules for the Multi Auto Product Model](https://help.salesforce.com/s/articleView?id=ind.insurance_workflow_underwriting_rules_omnistudio.htm&release=264.0.0&type=5)**  
    Multi Auto includes several workflow (underwriting) rules. These get run towards the end of the quoting process by the InsQuoteService:invokeProductRules service. This service is called by an integration procedure in the Auto quote OmniScript and by the Lightning Web Component in the Quote UI.
- **[Optional Coverage Rules for Auto Products](https://help.salesforce.com/s/articleView?id=ind.insurance_optional_coverage_rules_for_auto_products_omnistudio.htm&release=264.0.0&type=5)**  
    The Multi Auto product does not include any optional coverage rules.
- **[Attribute Rules for Auto Products](https://help.salesforce.com/s/articleView?id=ind.insurance_attribute_rules_for_auto_products_with_omnistudio.htm&release=264.0.0&type=5)**  
    The Multi Auto product includes the following attribute rules: