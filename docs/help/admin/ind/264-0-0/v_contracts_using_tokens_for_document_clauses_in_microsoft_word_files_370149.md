---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c841126799bf7be57087f4317ad3619dc1f04ffba356696b4397a6035960ced
title: Using Tokens for Document Clauses in Microsoft Word Files
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_using_tokens_for_document_clauses_in_microsoft_word_files_370149.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_using_tokens_for_document_clauses_in_microsoft_word_files_370149.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e946b69123a52a805f7aeb501dceb0f3e0468dc7e2e814a017f444d1b4dc70c9
description: To use tokens for document clauses in Microsoft Word files, first define short names for the clauses, then insert the tokens in the files.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Using Tokens for Document Clauses in Microsoft Word Files

To use tokens for document clauses in Microsoft Word files, first define short names for the clauses, then insert the tokens in the files.

## Tokens in Formatted Clauses

If you add formatted clauses with their token, CLM maintains the formatting. For details about formatted clauses, see [Creating a Clause](https://help.salesforce.com/s/articleView?id=ind.v_contracts_creating_a_clause_370058.htm&release=264.0.0&type=5 "Typically, contract administrators, legal analysts, business analysts, or product managers create templates and clauses."). However, note the following about tokens in formatted clauses:

- You can use tokens in tables.

- You must add tokens on their own separate line, not included in the same line as anything else, such as a paragraph.
- You cannot add any spaces after the token.
- When you add tokens in a bulleted list with other non-token items, CLM will not keep it in the bulleted list when replacing it in the template with content.
- You cannot format a token to format the token content. For example, if you create the token with bold text, that will not format the token content as bold.
- CLM uses the formatting in the clause. If you use different bulleted list styles, those different styles will not be retained when tokens are replaced in the template with token content.

- **[Define Short Names for Clauses](https://help.salesforce.com/s/articleView?id=ind.v_contracts_define_short_names_for_clauses_370152.htm&release=264.0.0&type=5)**  
    To use tokens for document clauses in Microsoft Word files, the first task is to define short names for the clauses.
- **[Insert Tokens for Clauses in Microsoft Word Files](https://help.salesforce.com/s/articleView?id=ind.v_contracts_insert_tokens_for_clauses_in_microsoft_word_files_370173.htm&release=264.0.0&type=5)**  
    After you have defined short names for clauses, the next task is to insert the tokens in the Microsoft Word files.