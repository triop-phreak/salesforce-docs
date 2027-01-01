---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ee457f4490f0c4f34750f95428081fc8d20a3c239fed2e9a646fe803c435183
title: Insert Tokens for Clauses in Microsoft Word Files
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_insert_tokens_for_clauses_in_microsoft_word_files_370173.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_insert_tokens_for_clauses_in_microsoft_word_files_370173.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a1c9a34dee9abe864318cee415ce136e4e1401314adcc450a1976ebbf669e60
description: After you have defined short names for clauses, the next task is to insert the tokens in the Microsoft Word files.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Insert Tokens for Clauses in Microsoft Word Files

After you have defined short names for clauses, the next task is to insert the tokens in the Microsoft Word files.

1. In the Vlocity Document Clauses tab, open the document clause for which you want to use a token.
2. Click **View Clause Token**.
    
    ![The Short Name window, which displays the clause token and has a Copy to Clipboard button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/documentclauseviewclausetoken.png)
3. Click **Copy to Clipboard**.
4. Open the Microsoft Word file that you will upload as a template file.
5. Insert the token by pasting it into the document.
    
    {{CL:<clause token>}}
    
    Example: {{CL:PMT\_TERM\_60}}
6. In CLM, upload your Microsoft Word file to Template Settings.
7. Click Next.
    
    CLM creates a new file that replaced the tokens with content. You can download the file, edit the format if necessary, and reattach the file in the Attach File section.