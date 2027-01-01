---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6526813816b6b1732116980ec79cba1efdbf6d819586812d51822f187369c2f
title: Create and Enable Context Rules for Products on Quote Members in Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_and_enable_context_rules_for_products_on_quote_members_in_enterprise_sales_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_and_enable_context_rules_for_products_on_quote_members_in_enterprise_sales_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bac91d732fcd6fb1edca19c5909a28dac87ff1aa1f8e038cac2c261ba5d81d2a
description: Enterprise Sales Management allows you to create and enable context rules for products on quote members. Context rules in Enterprise Sales Management contain one or more conditions that determine the products that are available to a customer.
products:
  - Communications
release: "264"
---
# Create and Enable Context Rules for Products on Quote Members in Enterprise Sales Management (Managed Package)

Enterprise Sales Management allows you to create and enable context rules for products on quote members. Context rules in Enterprise Sales Management contain one or more conditions that determine the products that are available to a customer.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

Rule conditions have context dimensions (possible values to use in a rule condition), context scopes (objects with the fields to compare), and context mappings (comparison of the dimension and scope).

Configuring context rules for products on quote members helps sales account managers and sales representatives to add products to only eligible quote members in an enterprise quote. If they create an enterprise quote that includes several members, not all members might meet the requirements for certain products. Context rules allow sales account managers and sales representatives to quote only products that customers are eligible for. For more information, see [Context Rules](https://help.salesforce.com/s/articleView?id=ind.comms_context_rules.htm&type=5&language=en_US).

Consider a scenario where a sales account manager configures an enterprise quote that contains multiple quote members. The sales account manager adds a product Business Internet Premium to all quote members. This product requires that the broadband connection type of quote members is Fiber. In this case, if a context rule isn’t enabled, then the application allows the sales account manager to configure the quote with all members regardless of their broadband connection type.

On the contrary, suppose a context rule is set on the `broadband connection type` Quote Member field. The rule is such that a quote with the product Business Internet Premium can only be configured with quote members that have the broadband connection type Fiber. This rule ensures that sales account managers select only eligible members while configuring a quote. If they add ineligible members, the application shows a message that states the reason for ineligibility. For instance, in this case, where there are ineligible members, **Fix now** disassociates all members with a broadband connection type other than Fiber from the quote.

As an admin, you can create and enable context rules:

1. Decide the Quote Member object fields that you want to base your context rules on.
    
    For example, to base eligibility on the customer's city, you can use the `vlocity_cmt__City__c` field in the context rule.
2. Create Quote object fields that can map to the Quote Member object fields.
    
    For example, a `City` field that can map to the `vlocity_cmt__City__c` field of the Quote Member object.
3. Configure the **b2bSampleAppCard** Vlocity card.
    
    For information about Vloctity cards, see [Vlocity Cards Framework](https://help.salesforce.com/s/articleView?id=xcloud.os_vlocity_cards_framework.htm&type=5&language=en_US).
    
    1. In the App Launcher, search for and select **Vlocity Cards**.
        
        The Layouts & Cards page appears.
    2. Find and select **b2bSampleAppCard**.
    3. Under Layout Session Variables, add the variable **b2bEligibilityContextValue** to set the context for the rule with a value that suits your business use case.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
        
        Note The **b2bEligibilityContextValue** session variable doesn't support lookup relationship fields.
        
        You can add both custom and default fields to set the value of the variable. For default fields, use the namespace. The `b2bEligibilityContextValue` session variable doesn't support lookup relationship fields.
        
        For example, you can set the value as `{"vlocity_cmt__City__c":"City", "State__c" : "State"}`.
4. Set the context dimension (possible values for a rule) and the context scope (an object with the fields to compare) for the `vlocity_cmt__CartContextValue__c` field.
    
    For more information, see [Context Dimensions](https://help.salesforce.com/s/articleView?id=ind.comms_context_dimensions.htm&type=5&language=en_US) and [Context Scopes](https://help.salesforce.com/s/articleView?id=ind.comms_context_scopes.htm&type=5&language=en_US).
5. Create a context mapping that compares the value of a dimension variable with the value stored with an sObject.
    
    For more information about creating context mappings, see [Creating Context Mappings](https://help.salesforce.com/s/articleView?id=ind.comms_creating_context_mappings.htm&type=5&language=en_US).
6. Configure a context rule for the required product.
    
    Since you’re assigning this rule to a product, ensure that the rule name includes the product name. For more information, see [Context Rules](https://help.salesforce.com/s/articleView?id=ind.comms_context_rules.htm&type=5&language=en_US).
7. Create a rule condition to compare the dimension value with the mapping value.
    
    If you use a function for a complex comparison, use the condition to set the function's output to a value.
    
    For information about setting rule conditions, see [Setting Context Rule Conditions](https://help.salesforce.com/s/articleView?id=ind.comms_setting_context_rule_conditions.htm&language=en_US).
    
    For information about creating functions for complex comparisons, see [Creating Functions](https://help.salesforce.com/s/articleView?id=ind.energy_creating_functions.htm&type=5&language=en_US).
8. Create a rule set to define the rule type.
    
    For information about rule sets, see [Rule Sets](https://help.salesforce.com/s/articleView?id=ind.energy_rule_sets.htm&type=5&language=en_US).
    
    - Set Rule Type to Qualification and Rule Purpose to Eligibility.
9. Add the rule you created to the rule set.
10. Associate the rule set with the required product.
    
    ![Associate the rule with a product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/associate_rule_set_with_product.png)
11. Review the **ProductCode** and **Expression** in the default `ProductEligibilityMatrix` calculation matrix.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note This matrix is called directly by the `ESMCustomMatrixEligibilityImpl.cls` class. If you're using a Spring '24 or later org, then the name of the class in the FUNCTION expression has the `vlocity_cmt.` namespace.
    
    ![Product eligibility calculation matrix.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/eligibility_containsany.png)