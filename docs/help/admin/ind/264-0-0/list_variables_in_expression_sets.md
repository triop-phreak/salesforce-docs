---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d60a691e5fa38f571ceedd73a041e1c65dd6deb8157649b0b5b6972713fc6f9
title: List Variables in Expression Sets and Subexpressions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/list_variables_in_expression_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.list_variables_in_expression_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22ac4f5f81dd4f5ee25763880ee511bdd5963591a8815ac81584d71be5b272ea
description: With the integration of Context Service with Business Rules Engine, you can use attribute tags from context definitions as list variables in expression sets and subexpressions. An expression set or subexpression is context-aware if it is related to a context definition. When you create an expression set, select a context definition that’s available in your Salesforce org to associate the definition with the expression set. When you open a version of the expression set in Expression Set Builder, you see the context’s tags as list variables in the Resources list in the builder.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# List Variables in Expression Sets and Subexpressions

With the integration of Context Service with Business Rules Engine, you can use attribute tags from context definitions as list variables in expression sets and subexpressions.  An expression set or subexpression is context-aware if it is related to a context definition. When you create an expression set, select a context definition that’s available in your Salesforce org to associate the definition with the expression set. When you open a version of the expression set in Expression Set Builder, you see the context’s tags as list variables in the Resources list in the builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

Context definitions are comprehensive, custom data structures that have nodes and attributes. Nodes are hierarchical objects, and attributes are fields in such objects. Nodes and attributes can be mapped to sObjects and their fields. Each node and attribute can have a tag, which abstracts the underlying data structure and enables expression sets to directly point to the attribute and use its data at run time.

When an expression set that uses list variables runs, the results of the expression set are written back to the context definition that the list variables belong to.

## Considerations for Using List Variables in Expression Sets

- A context definition’s tags can't be used as list variables in an expression set if the context definition is inactive. Only active context definitions appear in the Context Definition field at the time of creating an expression set.
- You can't deactivate a context definition while it's referenced by an expression set.
- Only the nodes and attributes that have tags appear as list variables in Expression Set Builder.
- Attribute tags under the nodes can be used as list variables in expression set version steps.
- Node tags can’t be used as list variables in step elements other than business elements.
- List variables can’t be used in an expression set version that uses object field aliases.

## Considerations for Using Context-aware Subexpressions

- Context-aware expression sets can include both context-aware and plain subexpressions.
- You can't deactivate a context definition while it's referenced by an expression set.
- Context-aware subexpressions must use the same context as their parent expression set.
- Subexpressions in a list group within a context-aware expression set must be context-aware.
- In a list group, filtered values are passed to subexpressions, with filters applying to context tags at the same or lower hierarchical level than the list filter.
- If the subexpression has multiple levels of nesting, only the filter from the immediate parent expression set applies.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_example.png)

Example A Salesforce org has an active context definition that’s named Video.![Image showing context nodes, attributes, and tags.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/list_variable_example.png)

Here, Reel (1) and Metadata (2) are nodes in the context definition. The tag for the Reel node is Video\_Reel, and all attributes in this node have their corresponding tags (3).

You created an expression set named Example that uses the Video context definition.

![New expression set creation window that shows the selected context definition.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/es_with_context_def.png)

You open a version of the Example expression set in Expression Set Builder. The context definition’s tags are listed under Resource Manager and are available to be used as list variables in the expression set version.

![Resource Manager showing context definition tags](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/list_variable_example1.png)

- **[Local List Variables in Expression Sets](https://help.salesforce.com/s/articleView?id=ind.bre_local_list_variables_guidelines.htm&release=264.0.0&type=5)**  
    You can also use local list variables to store the definition’s context tag values in the expression set version. In an expression set, local list variables are hierarchical resources (you can create parent and child hierarchies with them), while variables and constants are flat resources.
- **[Create a Local List Variable in an Expression Set Version](https://help.salesforce.com/s/articleView?id=ind.bre_create_local_list_variables.htm&release=264.0.0&type=5)**  
    Store the definition’s context tag values in the expression set version using local list variables. In an expression set, local list variables are hierarchical resources (you can create parent and child hierarchies with them), while variables and constants are flat resources.
- **[Runtime Behavior of Local List Variables](https://help.salesforce.com/s/articleView?id=ind.bre_runtime_behavior_of_local_list_variables.htm&release=264.0.0&type=5)**  
    The runtime behavior of local list variables deviates from standard context attribute execution when dealing with hierarchical parent-child relationships.
- **[Persist Local List Variable Values to a Context Instance](https://help.salesforce.com/s/articleView?id=ind.bre_persist_local_list_variables_to_context.htm&release=264.0.0&type=5)**  
    Local list variables store temporary values in an expression set version that do not automatically pass back to a context instance. However, you can write these values back to the context instance by creating an explicit assignment to a standard context tag.