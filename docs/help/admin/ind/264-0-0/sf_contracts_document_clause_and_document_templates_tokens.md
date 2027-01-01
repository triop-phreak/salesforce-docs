---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1864ec6ce5a60fd97d18ea1d04e2f5eb2e3fe9dfbd49c1405730bca0e1e8ae2
title: Tokens for Document Clauses and Document Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_document_clause_and_document_templates_tokens.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_document_clause_and_document_templates_tokens.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 422af8a85a053aea273d02f114b9c6718462e4dfa2a2c5979faee6acb65083a6
description: Placeholder and merge tokens mark values that change in clause content. Clause tokens link document templates to specific clause versions in the library.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Tokens for Document Clauses and Document Templates

Placeholder and merge tokens mark values that change in clause content. Clause tokens link document templates to specific clause versions in the library.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

Organizations reuse legal and commercial language from the Document Clause Library in contracts and other sales documents, such as quotes. To learn more, see [Add a Special Term to a Quote](https://help.salesforce.com/s/articleView?id=ind.qocal_add_a_special_term_to_a_quote.htm&type=5&language=en_US). Tokens embedded in clause content help you manage dynamic content. On the other hand, clause tokens help you retain the latest version or specified version of the clause in the document template.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_tip.png)

Tip You can reuse the same token name in more than one place, but every instance shares one value. To use different values, create unique token names, both at the document template level and within document clauses.

## Tokens Inside Clause Content

Placeholder and merge tokens are content tokens. Clause designers add them to document clause content so part of the clause can change without rewriting the entire clause.

Merge tokens mark values that Salesforce fills from mapped Salesforce data when you generate a document, for example, through your template's token-mapping method. See [Context Service for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_con_service_docgen_one.htm&type=5&language=en_US). Use merge tokens when the clause includes data from Salesforce fields. Merge tokens use curly brackets, for example, `{{CustomerName}}`.

With placeholder tokens, users provide a value at run time. Designers can set a default value during clause creation. At generation, Salesforce inserts the default when one exists. Users who have edit rights to the document can change placeholder values in supported experiences, such as quote special terms or Microsoft 365 contract authoring. Placeholder tokens use double angle brackets, for example, `<<EffectiveDate>>`.

## Reference Clauses in Document Templates

If document templates contain clause tokens, Salesforce Document Generation can reference them from the clause library to fetch the latest version or a configured version. Salesforce supports two types of clause tokens.

- Latest Clause Template Identifier: Copied into a document template in the format `{{CL_<ClauseSetName>_<ClauseName>_<language>}}`, this token resolves to a document clause's latest active version at document generation. For example, CL\_Sample Test Clause\_Test\_en\_US.
- Clause Template Version Identifier: Copied into a document template in the format `{{CL_<ClauseSetName>_<ClauseName>_<language>_<ClauseVersion>}}`, this token resolves to one specific version of a document clause. For example, CL\_Sample Test Clause\_Test\_en\_US\_v1.
- Once you create your document clause, Salesforce populates these two read-only fields: Latest Clause Template Identifier and Clause Template Version Identifier. Copy the value that you need into the document template during template creation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note For successful document generation, preserve the clause token format exactly as it's derived from the document clause. Altering the clause token causes resolution failure, resulting in blank clause content that requires manual correction.

## How Tokens Flow from the Clause Library to the Generated Document

Tokens follow the clause lifecycle: Design the clauses in your clause library, assemble the template, generate the document, then complete any remaining placeholder values during authoring.

- Clause designers build library content and add content tokens, such as merge or placeholder tokens, where values can change.
- Template designers assemble Microsoft 365 templates by manually inserting clause content, clause tokens, or both.
- During document generation, Salesforce resolves merge tokens and clause tokens. If you set placeholder defaults, the system applies them, and users fill in any remaining placeholder values during supported authoring flows.
- Data true-up tokens are supported within clauses. See [Data True-Up Tokens in Document Templates](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_datatrueup_tokens.htm&release=264.0.0&type=5 "Use Data True-Up tokens in DOCX templates to enable two-way syncing between document content and Salesforce record field values.").