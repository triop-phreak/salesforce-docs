---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68c6fc15dc74d3c0ec0ec86298c0cd9e336d81a9aa7010cbc24597682e7138d7
title: Limitations of Context Service for Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_con_service_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_con_service_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1ae1572cdcb8523ec455f950628ea28b36ed736571888f2a4d5aa0fb36aadd1
description: Context Service has some functional limitations compared with Omnistudio data mappers. Consider these limitations when using Context Service for document generation.
products:
  - Salesforce Document Generation
release: "264"
---
# Limitations of Context Service for Document Generation

Context Service has some functional limitations compared with Omnistudio data mappers. Consider these limitations when using Context Service for document generation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- Formula fields, filtering, ordering and default values such as image height and width, aren't currently supported in Context Definitions.
- Mappings must be updated manually if new attributes or nodes are added.
- JSON preview isn't available before document generation.
- Context Service token mapping isn’t supported for document generation in the Omnistudio managed package. See [Omnistudio Document Generation Document Templates](https://help.salesforce.com/s/articleView?id=ind.doc_gen_foundation_document_templates_392430.htm&type=5&language=en_US).
- Mapping multiple tokens to a single field isn’t supported in context definitions.

#### See Also

- [Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service.htm&type=5&language=en_US)