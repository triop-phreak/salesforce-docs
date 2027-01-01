---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2cd6c533a846f4c152ba67483c5ca848800929cb36ea68fb481b44f47ed9c670
title: Set Up Claim Workflow Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_set_up_clm_wrkflw_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_set_up_clm_wrkflw_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fcd023286b829b63bd35f2639b86a298ddb8f713e0f6c1202207ed8e96435fbb
description: Before creating claim workflow rules, set up stage management, configure rule library, and add the Claim Workflow Rules component to the Product details page.
products:
  - Insurance
release: "264"
---
# Set Up Claim Workflow Rules

Before creating claim workflow rules, set up stage management, configure rule library, and add the Claim Workflow Rules component to the Product details page.

- **[Set Up Stage Management](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_set_up_stg_mngmt.htm&release=264.0.0&type=5)**  
    Define how a claim progresses through the different stages in your claim process. Create a stage definition for the Claim object and configure stage transitions for each stage.
- **[Configure Rule Library](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_cnfg_rule_libry.htm&release=264.0.0&type=5)**  
    Rule creation requires a rule library. This library stores and runs the rules in the engine.
- **[Add the Claim Workflow Rules Component to the Product Details Page](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_add_wrflw_cmpont.htm&release=264.0.0&type=5)**  
    Use Lightning App Builder to add the Claim Workflow Lightning web component to the root product details page.
- **[Create Rule Evaluation Actions](https://help.salesforce.com/s/articleView?id=ind.insurance_claim_crt_rule_evltn_actions.htm&release=264.0.0&type=5)**  
    Define actions for rule evaluation outcomes by using auto-launched flows to automate tasks such as sending emails when a rule evaluates to true or false.