---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aaedf6bcf72e4650bc1cab60e2b9a5650b2ded09ef5d8f41e09ff62746743f3a
title: Reviewer Type and Access Mode in Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_reviewer_type_and_access_mode.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_reviewer_type_and_access_mode.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36bd241a9a6645e5dc1cc66ee4ff75ac18a711df8d5aaf514481cecd520032a2
description: Salesforce Contracts enables different types of reviewers to collaborate on the documents with varying access permissions.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Reviewer Type and Access Mode in Salesforce Contracts

Salesforce Contracts enables different types of reviewers to collaborate on the documents with varying access permissions.

The reviewer types are:

- Linked reviewer - Reviewers with corresponding Salesforce credentials. They can work with the clauses and sections within the documents, perform actions such as insert, delete, and update clauses and sections, and also modify the content of the document.
- Non-linked reviewer - Reviewers without corresponding Salesforce credentials. They can update the content of the document, and delete and update clauses. They can add, delete and update the sections. However, they can’t add clauses.

Depending on their access type, a reviewer can perform various actions on the document.

  
| Permissions | Read-only(Can View) | Full Access(Can Edit) |
| --- | --- | --- |
| View document | Yes | Yes |
| Modify document content | No | Yes |
| Edit/Delete/Resolve comments | No | Yes |
| Add new comments | No | Yes |
| Reply to comments | No | Yes |
| Add/Update document content | No | Yes |
| Add/Update clauses | No | Yes |
| Add/Edit/Delete Sections | No | Yes |