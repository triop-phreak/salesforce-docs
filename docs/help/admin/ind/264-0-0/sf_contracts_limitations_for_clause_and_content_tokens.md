---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87dbff517e43aa576930f2fc298b933632234d9bd074da8917e3a79c25519c9f
title: Limitations for Clause and Content Tokens
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_limitations_for_clause_and_content_tokens.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_limitations_for_clause_and_content_tokens.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a16e029ef7bb98f3f1275acfe5358fc93cdfbbac6ccb8f6ccd8d60586a557acb
description: Review the limits for clause tokens in document templates and content tokens in document clauses before designing clauses or templates.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Limitations for Clause and Content Tokens

Review the limits for clause tokens in document templates and content tokens in document clauses before designing clauses or templates.

For token behaviors that differ between contract authoring and document generation, see [Considerations for Tokens across Contract Authoring and Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_considerations_tokens_contract_authoring_and_document_generation.htm&release=264.0.0&type=5 "Review these considerations before you add content tokens to document clauses, place clause tokens in templates, or insert clauses during Microsoft 365 contract authoring.").

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

## Clause Token Limitations

- A document template supports up to 100 unique clause tokens. Repeated instances of the same token count as one.
- Salesforce doesn't validate clause tokens at design time. If a clause token doesn't resolve to a valid clause at run time, the token renders blank.
- A document clause can't contain another clause token. For example, don't use a clause token (`{{CL_}}`) in place of a merge token inside clause content. Clause-within-clause isn't supported.

## Content Token Limitations

- A document clause supports up to 10 unique content tokens. Placeholder and merge tokens share that limit. Repeated instances of the same token count as one.
- A placeholder default value can be up to 255 characters. Placeholder tokens support these value types.
    - String: Use any text value.
    - Currency: Use non-negative values. Currency conversion isn't supported.
    - Percentage: Use non-negative values up to 2 decimal places.
    - Date: Displays in ISO format in clause content, not the user's locale date format.
- Separate placeholder tokens with text or other content. Adjacent placeholder tokens aren't supported.
- Token values can't contain `<<`, `>>`, `{{`, or `}}`. Salesforce reserves these characters for token keys.
- Salesforce validates that every token is referenced in the clause content before you save. If a token isn't referenced, reference it in the content or remove it.
- Merge tokens don't support loop tokens or conditional tokens.
- Within a Non-Formatted clause, only plain-text tokens are retained. Rich text, Data True-Up, image, and hyperlink tokens aren't retained.