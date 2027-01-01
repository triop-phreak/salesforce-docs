---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 484743e7bfb4afc5bd4c7e321b5c864b69bae36301a769d7eccab2f94ce6604a
title: Token Naming Conventions for Context Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_con_service_docgen_tokennaming.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_con_service_docgen_tokennaming.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe610a8c3fb2d85768faa57d77c3803283bc66b43a6ed606a3a9377a49927369
description: Use naming conventions to correctly insert image, hyperlink, rich text, and data true-up tokens in your document templates. Each token follows a specific format so that Context Service can identify the type of content and process it correctly during document generation.
products:
  - Salesforce Document Generation
release: "264"
---
# Token Naming Conventions for Context Service

Use naming conventions to correctly insert image, hyperlink, rich text, and data true-up tokens in your document templates. Each token follows a specific format so that Context Service can identify the type of content and process it correctly during document generation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Token Formats and Examples

In the document templates, the tokens reference the attributes that are defined in your context structure.

     
| Token Type | Required Token Format | Required Fields | Optional Fields | Example Token Names | Notes |
| --- | --- | --- | --- | --- | --- |
| Image | IMG\_<token>\_src | src | height, width | IMG\_ProductImage\_src, IMG\_ProductImage\_height | The source field must contain a valid Salesforce Content Document ID or a file name. If multiple files match the name, the first one is used. |
| Hyperlink | HYP\_<token>\_url | url | text | HYP\_ProductLink\_url, HYP\_ProductLink\_text | The URL field is required. The text field is optional and defines the label shown in the link. |
| Rich Text | RTB\_<token> | — | — | RTB\_ProductDescription | The rich text content should be in HTML format. No additional fields are required. |
| Data True-Up (Live updates) | DT\_<token> | — | — | DT\_OpportunityAmount | Used to update record field values with updated values from the document. Context Service automatically identifies the object, field, and value during processing. DT tokens are supported only for parent objects and work with DOCX templates. They don’t support child objects or PPTX templates. |

How Token Parts Are Grouped

When multiple fields use the same base token name such as IMG\_logo\_src, IMG\_logo\_height, IMG\_logo\_width, Context Service groups them automatically under a single token key in the JSON. For example:

```
"IMG_logo": {
  "src": "0697x00000XYZ123",
  "height": "100",
  "width": "250"
}
```

Avoid Using Reserved Words

Don’t use reserved names such as Id and BusinessObjectType as tokens or attribute names in context definitions. Context Service replaces any reserved name with a system-generated value.

Key Terms

- Token is a placeholder in your template that gets replaced with data during document generation.
- Attribute is a defined data field in your context structure.
- Field is the actual Salesforce data field being mapped.

#### See Also

- [Tokens in Microsoft Word or Microsoft PowerPoint Documents](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_doc_gen_tokens_microsoft.htm&type=5&language=en_US)
- [Key Terms in Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service_key_terms_context_service.htm&type=5&language=en_US)