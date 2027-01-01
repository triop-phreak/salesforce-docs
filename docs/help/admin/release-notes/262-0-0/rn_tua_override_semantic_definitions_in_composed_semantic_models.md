---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93baaebc699353a405a99d4be697696e7170a93dfdd2a29259bed92b21c1403b
title: Override Semantic Definitions in Extended Semantic Models
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_tua_override_semantic_definitions_in_composed_semantic_models.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_override_semantic_definitions_in_composed_semantic_models.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92cc27893828b10e1a99e6e41d463a3be86c5218cf4417e02e0907e1ef6c7c6d
description: When you extend a semantic model, it inherits all definitions from the base model, including data objects, fields, relationships, and calculated fields. Now you can add more functionality to your extended model by overriding the base model semantic definitions. Any property that is overridden is disconnected from the base model. All other properties are connected and therefore continue to receive automatic updates from the base model.
products:
  - Cross Cloud
release: "262"
---
# Override Semantic Definitions in Extended Semantic Models

When you extend a semantic model, it inherits all definitions from the base model, including data objects, fields, relationships, and calculated fields. Now you can add more functionality to your extended model by overriding the base model semantic definitions. Any property that is overridden is disconnected from the base model. All other properties are connected and therefore continue to receive automatic updates from the base model.

**Where:** This change applies to Data Cloud in Unlimited and Enterprise editions where Tableau Semantics is enabled.

**When:** This update is available starting in May 2026.

**Who:** This feature is available to users with the Tableau Next Standard license or Data Cloud users without a Tableau Next License. To configure or modify models, users must have edit permissions for the Semantic Model builder.

**Why:** Use extended models when multiple teams need customized views of the same data. Each team can work from a single governed base model while independently adding semantic definitions or overrides to the existing base model definitions. Changes made to the base model automatically propagate to all extended models, except to definitions where you've applied an override. This architecture scales your semantic layer across your company while maintaining consistency and control.

This feature enables users to tailor semantic definitions from the base model to their specific business needs. This reinforces the base model as the single source of truth, while allowing the extended model to be adapted to a specific use case. When the override is no longer needed, revert it and restore the connection to the base model.

This feature supports overrides for:

- **Data object field properties** — override the label, description, or visibility of a field in a data object (data model object, data lake object, calculated insights, or logical view).
- **Data object properties** — override the label or description of a semantic data object.
- **Calculated field properties** — override the label, description, or visibility of a calculated field.

In addition to the overrides, you can also add standard or custom fields to aan extended model which enable you to have specific properties available only in the extended model.

**How to add an override**: To add an override, open your extended model in the Semantic Model builder and select the field or object you want to modify. In the properties pane, enter a new value for the name or description, and then save your changes. To restore an overridden property and resume automatic updates from the base model, click **Revert** on the overridden property.

**How to add a standard or custom field**: To add a standard or custom field to an extended model, use the **Select Data Objects for Semantic Model**, or click **Manage Fields** from the left pane for a specific data object. Next, select the fields you want to add and confirm. You can only delete the fields you add. You can't revert them.

#### See Also

- [_Salesforce Help_: Override Semantic Definitions in a Composed Semantic Model](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_override_semantic_definitions_in_a_composed_semantic_model.htm&language=en_US)