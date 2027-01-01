---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8591346cd1b9bed4eeb23c79cefae6fbae6d7b2cc184367f10a37d58f53cb8c2
title: Modify the Clauses in Document Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_update_document_template_with_clauses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_update_document_template_with_clauses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4030aa6bc0e46e07c2da1b2249016c5813a4b316a25e469314b4678d40e9fe5e
description: Modify document templates by adding, removing, and updating clauses.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Modify the Clauses in Document Templates

Modify document templates by adding, removing, and updating clauses.

- Select [Create New Version](https://help.salesforce.com/s/articleview?id=ind.doc_gen_create_a_new_foundation_document_template_version_392654.htm&type=5) to create another version of the active template.
    
    Select **Open in Microsoft 365** to open the new template document version in Microsoft 365 editor.
- When the document is open, you can update, delete, or replace clauses. Select the **Salesforce Contracts for Word** add-in from the Home tab. The Edit, Replace, and Delete options are available in the add-in pane for a clause.
    
    ![Various options to update the clauses in a document.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_update_options.png)
    
    - Replace: Select **Replace** from the dropdown menu next to the clause that you want to replace. Search for and select the desired clause or clause set in the clause library, and click **Replace Clause**. The add-in pane replaces the existing clause with the selected clause and updates the clause details accordingly.
    - Delete: Select **Delete** from the dropdown menu next to the clause that you want to remove from the document.
    - Edit: Select **Edit** from the dropdown menu next to the clause that you want to update and make the changes. A modified clause is no longer regarded as a document clause and is converted to plain text, unless you made only formatting changes. The clause reference is also removed from the add-in pane. Select **Refresh** to view the updated data in the panel.
    - Add: To add a clause, select **Clause** from the Insert New dropdown.
- Alternatively, use clause tokens to modify referencing clauses in your template. For example, when designing, edit a clause token directly in the document template by copying it from the respective document clause. Salesforce resolves the change the next time the document is generated.
- After updating the clauses and content, save your changes. This uploads the updated document to the template designer.