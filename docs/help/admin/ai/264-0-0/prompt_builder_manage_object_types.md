---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d91fa32488b574719c70ada3b791f3bbdd58aaa205193b949da8c8eaa13b546f
title: Manage Changes to Object-Based Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/prompt_builder_manage_object_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.prompt_builder_manage_object_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95bfd2c263328cab431294409d2a3e804b4c809a78f57d46f8985e28fc7ec4b1
description: You create object-based custom Lightning types in Prompt Builder to structure prompt template output. When you edit these types, you can’t modify certain field properties to avoid disrupting integrations. Modifications such as renaming fields, changing data types, deleting fields, or making optional fields required can cause integrations and references to fail.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Manage Changes to Object-Based Types

You create object-based custom Lightning types in Prompt Builder to structure prompt template output. When you edit these types, you can’t modify certain field properties to avoid disrupting integrations. Modifications such as renaming fields, changing data types, deleting fields, or making optional fields required can cause integrations and references to fail.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Platform, or Einstein or Agentforce for Sales or Service add-on, or Agentforce Foundations</td></tr></tbody></table>

## Breaking Changes

To protect the integrity of your schema references, you can’t modify existing fields in these ways.

- **Data Type.** You can’t change the data type, for example, from Text to Number, because integrations expect a specific data format.
- **Delete.** You can’t delete an existing field referenced by integrations.
- **Field Name.** You can’t rename an existing field because external references rely on the specific API name.
- **Required.** You can’t make an existing optional field required. Making a field mandatory can break legacy data or integrations that don’t provide a value for that field.

## Safe Changes

You can safely make these updates without disrupting dependencies.

- **Add new fields.** You can add new fields to an existing custom Lightning type. To ensure backward compatibility, new fields default to optional with the Required checkbox disabled.
- **Make required fields optional.** You can deselect **Required** to make a field less restrictive.
- **Update descriptions.** You can modify descriptions to provide better clarity.