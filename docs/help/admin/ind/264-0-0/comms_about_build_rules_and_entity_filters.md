---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a520635808781c76ac886c8fc264a7c34bdc76b1214470091bad7557c860fd2d
title: About Build Rules and Entity Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_about_build_rules_and_entity_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_about_build_rules_and_entity_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48e40898deed9a70a4ee69be574b63ef4775ec2133bcd42b016c4a5e2e6d1b9b
description: Before building a Rule, you must create all of the associated Entity Filters, Rule Filters, and Rule Actions. Also, you must create all of the Rule Action procedures.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# About Build Rules and Entity Filters

Before building a Rule, you must create all of the associated Entity Filters, Rule Filters, and Rule Actions. Also, you must create all of the Rule Action procedures.

Rules can include four different objects:

- Rule
- Rule Filter
- Rule Action
- Rule Variable (optional)

For more information, see [Rule Objects](https://help.salesforce.com/s/articleView?id=ind.comms_rule_objects.htm&release=264.0.0&type=5 "A Rule object is a header object with three related objects: Rule Filter, Rule Action, and Rule Variable.").

When you define a Rule, you provide a descriptive short name and a long description. You specify the filter type to apply to the object. You also set the status as active or inactive and set the effective dates. You can define Rule using natural language, so people can read and understand what the rule is meant to do.

Before you build a rule, plan ahead:

- What triggers the rule?
- What does the rule do?
- When does the rule apply?
- On which objects do the rules run?

After you have created the prerequisite elements, use Vlocity Rule Builder to group the elements in a Rule.

## Accessing the Vlocity Rule Builder

Using the Rule Builder, you define what the Rule must do, associate Entity Filters with the Rule, and define the Rule Actions.

**Vlocity Rule Builder**

![The Vlocity Rule Builder shows a rule for adding an iPhone case to an iPhone purchase.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/go_to_vlocity_rule_builder.png)

There are several ways to go to Vlocity Rule Builder.

1. To go to the Vlocity Rule Builder from a recently created Rule:
    
    - Click the **Vlocity Rules** tab.
    - In the Recent Vlocity Rules list, click the Rule Name.
    - In the Vlocity Rule Detail section, click **Edit**.
2. To go to the Vlocity Rule Builder from an existing Rule:
    
    - Click the **Vlocity Rules** tab.
    - Click **Go**.
    - Click the Rule Name.
    - In the Vlocity Rule Detail section, click **Edit**.
3. To go to the Vlocity Rule Builder to create a new Rule:
    
    - Click the **Vlocity Rules** tab.
    - Click **New Vlocity Rule**.

## Deactivate a Rule

You can deactivate rules. You want to deactivate rules when migrating CLM to another org, for example.

To deactivate a rule:

1. Go to the Vlocity Rules tab.
2. View all rules.
3. Next to the rule to deactivate, click **Edit**.
4. Click **Edit Mode**.
    
    ![The inactive setting in the Vlocity Rule Builder.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/deactivate_a_rule.jpg)
5. From the **And Is** picklist, select Inactive.
6. Click **Save**.