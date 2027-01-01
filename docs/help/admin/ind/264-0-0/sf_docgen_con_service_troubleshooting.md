---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d384897ae3aff050715a6d2cf87dad59dd0fddabfc062eeaba19393d0944749
title: Troubleshooting for Token Replacement Issues When Using Context Service for Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_con_service_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_con_service_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ff98e005a830945bec917bf69175dfcce0a7dc1a606c3776a628918a5e5421d
description: In some cases, documents are generated with missing or partially populated token values. Use the checklist below to identify and resolve common issues related to Context Service token mapping.
products:
  - Salesforce Document Generation
release: "264"
---
# Troubleshooting for Token Replacement Issues When Using Context Service for Document Generation

In some cases, documents are generated with missing or partially populated token values. Use the checklist below to identify and resolve common issues related to Context Service token mapping.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Common Token Replacement Issues

Use this table to identify common issues with Context Service token mapping, what they mean, and how to fix them.

  
| Issue | What It Means | How to Fix It |
| --- | --- | --- |
| Invalid or mismatched entity ID | The input record ID is either missing, doesn’t exist, or belongs to a different object than the one defined in the context mapping. For example, the context is mapped to the Quote object but a Contract ID is passed. | Provide a valid record ID that matches the object defined in the context mapping. Verify the entity type aligns with the mapping configuration in the context definition. |
| Wrong data mapping method or invalid Data Mapper | The template is linked to Omni Data Transform and not to Context Service. | Make sure the document template uses Context Service for the token mapping method. |
| Incorrect attribute type in context definition | Tokens linked to attributes that are set to OUTPUT type don’t hydrate data during document generation. | Set attribute types to INPUT or INPUT OUTPUT in the context definition to ensure token values are populated. |
| No data for certain fields when using a standard context definition | Standard context definitions include attributes such as Status, IsAssociatedWithClm, SourceOpportunityId, SourceOrderId, and SourceQuoteId set as OUTPUT type. These are intended for APIs and don’t hydrate data for document generation. | Clone the standard context definition and change these attributes to INPUT OUTPUT if you plan to use them for token replacement in document templates. |
| Missing access to entity or related records | If the user generating the document doesn’t have access to the main record or related objects in the mapping, token values aren't populated. | Ensure the user has read access to the entity and all related fields and objects referenced in the context definition. |
| Attribute name changed but mappings aren't updated | If a context attribute name is changed but the SObject Mapping and Input Mapping still use the old name, that token isn't populated. | Manually update both the SObject Mapping and Input Mapping to use the updated attribute name. Make sure the Input Mapping name exactly matches the context attribute name. |
| Same token names in parent and child nodes | If a child node uses the same token names as its parent and the child fields are empty, values from the parent maybe used instead. | Use distinct token names for parent and child nodes, or ensure child fields are populated. |