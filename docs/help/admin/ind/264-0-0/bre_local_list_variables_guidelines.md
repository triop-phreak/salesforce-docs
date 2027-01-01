---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82d1bcc2f482df6b03035d77023f53878843a945b3f8f5888daa3b4942cca4e7
title: Local List Variables in Expression Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/bre_local_list_variables_guidelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.bre_local_list_variables_guidelines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4baf4b91f4d9e45f05fc96cee9ad1a9473bc33c9b67e96fc4d6b70aec732eb8
description: You can also use local list variables to store the definition’s context tag values in the expression set version. In an expression set, local list variables are hierarchical resources (you can create parent and child hierarchies with them), while variables and constants are flat resources.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Local List Variables in Expression Sets

You can also use local list variables to store the definition’s context tag values in the expression set version. In an expression set, local list variables are hierarchical resources (you can create parent and child hierarchies with them), while variables and constants are flat resources.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

Local list variables store variable or constant values from context definition tags. You can create local nodes and attributes to an existing hierarchy or create a custom local hierarchy based on your specific use case in the expression set. Use the following guidelines while creating and using local list variables:

- For a local list node variable, the parent node can be a context definition node or another local list node variable.
- For a local list attribute variable, the parent node must be a local list node variable. You must create a local list node variable before you create a local list attribute variable.
- Once a local list variable is saved, it cannot be edited. You can only delete a local list variable.
- Local list variable names must be unique.
- Local list variables must be used in the Right-Hand Side (RHS) of an expression step before they can be used on the Left-Hand Side (LHS).
- Local list variables cannot accept input from JSON, cannot be hydrated directly in a context instance, and cannot return values to the output JSON even if marked "Include in Output".
- Local list variables inherit decimal precision settings from the left panel settings of the expression set; they do not support individual decimal scales.
- Local list variables are supported only in steps where context tags are allowed, such as Calculation steps. They are not supported in Condition steps.
- You can use a local list variable only within the expression set version, and they can’t be accessed by subexpression sets or any external processes. The values stored by a local list variable are not passed back to the context instance. You can't use local list variables as an output of the expression set.
- During simulation, values passed for local list variables are ignored; only default or null values from resource initialization are used.