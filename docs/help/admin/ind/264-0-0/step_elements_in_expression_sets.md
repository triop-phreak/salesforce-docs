---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e798988d6228d46ba9ccd70ff7f9f7f3e9496932024e450a6cbc1a441c0c6879
title: Step Elements to Build Your Expression Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/step_elements_in_expression_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.step_elements_in_expression_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e4c93dcdf4b5bfd3af6b86d8fd79c7afca11add864ccb884b3a71fbdfffdd7e
description: Step elements are the building blocks of an expression set. A new expression set version is always blank. Each element forms a step in an expression set. Use the elements in the Expression Set Builder to form logical steps in the expression set. Steps in an expression set run sequentially. Depending on the type of the step element, a step can perform calculations, lookups, or condition evaluations that determine how the next step in the expression set is processed.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Step Elements to Build Your Expression Sets

Step elements are the building blocks of an expression set. A new expression set version is always blank. Each element forms a step in an expression set. Use the elements in the Expression Set Builder to form logical steps in the expression set. Steps in an expression set run sequentially. Depending on the type of the step element, a step can perform calculations, lookups, or condition evaluations that determine how the next step in the expression set is processed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

To start building your expression set version, open the version in the Expression Set Builder canvas, click ![Add icon in expression set builder canvas.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/add_element_icon.png), and then select an element.

![add elements in the expression set builder canvas](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/canvas_elements.png)

- **[Calculation](https://help.salesforce.com/s/articleView?id=ind.bre_calculation_element.htm&release=264.0.0&type=5)**  
    A calculation step element performs functions and mathematical operations on expression set resources—constants, variables, field aliases, and list variables.
- **[Conditional Group and Condition](https://help.salesforce.com/s/articleView?id=ind.bre_condition_and_conditional_group_elements.htm&release=264.0.0&type=5)**  
    A conditional group step element runs a group of steps if the expression in the condition element in the group evaluates to true. A conditional group can have these step elements: condition, calculation, lookup table, and subexpression. A condition step element is always the first element in the group. A condition step runs the step that follows if the condition expression evaluates to true. A condition step can only be used as part of a conditional group element, and not as a standalone step element.
- **[Branch](https://help.salesforce.com/s/articleView?id=ind.bre_branch_element.htm&release=264.0.0&type=5)**  
    A branch step element can have multiple conditional paths that an expression set version can take based on the priority that you assign to each path. A branch can have up to six paths, including the default path. Paths have priorities in a descending order from left to right. The left-most path has the highest priority. In a non-default path, the first step is the entry condition for the path. This condition determines whether to enter the path. If the branch step doesn't meet the entry conditions for the paths, it takes the default path—the path with no entry condition.
- **[List Branch](https://help.salesforce.com/s/articleView?id=ind.bre_list_branch_element.htm&release=264.0.0&type=5)**  
    In an expression set version that's associated with a context definition, a list branch step element lets you build if-then-else rule conditions directly on list data from the context.
- **[Lookup Table](https://help.salesforce.com/s/articleView?id=ind.bre_lookup_table_element.htm&release=264.0.0&type=5)**  
    A lookup table step element matches your input values with the input rows in a decision matrix or a decision table. The table then returns the matching row’s output to the expression set version that the table is used in.
- **[Subexpression](https://help.salesforce.com/s/articleView?id=ind.bre_subexpression_element.htm&release=264.0.0&type=5)**  
    When you add a subexpression step element to an expression set version, you can select another expression set that you want to use within the version. The subexpression then returns the result of the expression set to the version that the subexpression is used in. You can use resources from a subexpression, including any input and output variables from lookup tables in the subexpression in other steps in the expression set version. You can use only expression sets with at least one active version as subexpressions in an expression set version.
- **[List Group and List Filter](https://help.salesforce.com/s/articleView?id=ind.bre_list_filters_and_list_groups_elements.htm&release=264.0.0&type=5)**  
    A list group step element filters items in a list based on the filter conditions, and then performs further operations on the filtered list. A list group can have these elements: list filter, calculation, lookup table, and business element. A list filter is always the first step in a list group, and defines how items in list variables are filtered. A list group can have only one list filter, but multiple calculation, lookup table, or business elements.
- **[Aggregate and Aggregate Group](https://help.salesforce.com/s/articleView?id=ind.bre_aggregate_and_aggregate_group.htm&release=264.0.0&type=5)**  
    An Aggregate step performs a SUM, AVG, MAX, or MIN function on multiple runs of the preceding steps in an expression set version. Aggregate Groups run the previous steps in the version one time for each set of input values, and then aggregate the results of the steps based on the aggregation logic. Aggregate Groups can have these step elements: Aggregate and Calculation. You can also use Business Elements in an Aggregate Group, if the elements are shipped with your Industries cloud and available in your Salesforce org. Aggregate is always the first step element in an Aggregate Group. Aggregate steps can only be part of Aggregate Groups and can’t be used as standalone elements in an expression set version.
- **[Business Element](https://help.salesforce.com/s/articleView?id=ind.bre_business_element.htm&release=264.0.0&type=5)**  
    Business elements perform the action that’s defined in the element. Each business element can have a specific purpose based on your cloud’s use cases. If a business element is available in your Salesforce org and is specific to the usage type of your expression set, then you can use it as a step in your expression set version.