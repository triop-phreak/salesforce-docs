---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: caaf3658f4aaf0632bca604698126b339c6491c5a15dc8e5511c501961fe0a42
title: Create an Underwriting Rule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_an_underwriting_rule_607603.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_an_underwriting_rule_607603.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4a7e99b500fee5df7f5d4ee3f0d10fbfc7fa25ae259bf8a1990808611f56001
description: Use underwriting rules to automate quoting, policy, and claims management business processes.For quotes and policies, apply underwriting rules to specific types of insured items or parties, and trigger unique messaging and actions based on whether each rule passes or fails.
products:
  - Insurance
release: "264"
---
# Create an Underwriting Rule

Use underwriting rules to automate quoting, policy, and claims management business processes.For quotes and policies, apply underwriting rules to specific types of insured items or parties, and trigger unique messaging and actions based on whether each rule passes or fails.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note For quotes and insurance policies, set up underwriting rules at the root product level and use Rule Scope to apply a rule to a particular type of insured item or insured party. With Rule Scope defined at the root product level, there’s no need to add underwriting rules to child specs.

1. From the root product spec page, click the **Rules** tab.
2. In the Underwriting section, click **Add Underwriting Rule**.
3. Enter a unique **Name** for the underwriting rule.
4. Enter the **Applicable Type** of object the rule runs for: Asset, Contract, or Quote, or for Insurance Industries Extension, InsuranceClaim\_\_c, ClaimCoverage\_\_c, or InsurancePolicy.
5. Enter a **Transition Name** that specifies the object’s transition from one state to another if the rule evaluates to true.
    
    For example, a quote can move from Approved > Issued. The transitions available come from the your object's state model.
6. To run the rule for a particular type of insured item or insured party in a quote or insurance policy, enter **Rule Scope**.
    
    The rule scopes available come from the insured items added to the root product.
    
    For example, if a root product includes Auto and Driver as insured items, an underwriting rule for that product can have a rule scope of either Auto or Driver. If you add a rule that evaluates the monetary value of an automobile, define its Rule Scope as Auto so that it runs just for automobiles, not for drivers.
    
    Rule scope is available as of Winter '23. To see Rule Scope on a product spec page, you must install product model cards (**VlocityInsProductModelCards**). These cards are included in the Insurance Cards DataPacks installed by the [Vlocity Installation Assistant](https://help.salesforce.com/s/articleView?id=ind.insurance_complete_vlocity_installation_assistant_steps.htm&release=264.0.0&type=5 "To complete the installation and the configuration of Insurance do all the tasks marked New Installation Only and all the tasks not specially marked."), or you can install and activate them manually in [Vlocity Cards](https://help.salesforce.com/s/articleview?id=xcloud.os_installing_and_activating_vlocity_templates_and_cards.htm&type=5).
7. To invoke a Vlocity Action based on whether the rule passes or fails, select a **True Action**, a **False Action**, or both. The actions available depend on the selected Transition Name.
8. To trigger a message based on whether the rule passes or fails, enter a **Success Message**, a **Failure Message**, or both.
9. Enter an Expression that evaluates characteristics of the applicable type of object.
    
    Whether the expression evaluates to true or false, the appropriate Action is triggered, and the defined Message is displayed.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)
    
    Important Make sure the expression uses eligible fields within rule scope. No validation is performed on the expression, so if it references fields that are out of scope, it won’t work as expected.
10. To enter a description of the rule, click the bubble icon and enter text in the pop-up. Your notes save automatically.
    
    ![Underwriting Rule Comment pop-up](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/product_rulenote.png)
    
    Your notes save automatically.
11. To start applying the rule to the applicable object, select the Active checkbox.
    
    ![Underwriting rule field values](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/underwriting_rule_addrule_800.png)