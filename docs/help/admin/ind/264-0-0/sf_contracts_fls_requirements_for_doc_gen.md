---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a6b7a5616a3538b04e33c9a98184027607dd5ba1b25f69fcb296556b4af6ad3
title: FLS Requirements for Contract Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_fls_requirements_for_doc_gen.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_fls_requirements_for_doc_gen.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 113696a3ad95cdd71535003fc6f4983d7cc147c7ecca0fe32941e029145c5fb9
description: Contract document generation reads and writes fields on several objects during hydration, persistence, and locking. Without Field-Level Security (FLS) on the required fields, generation silently fails or produces incomplete documents. After you set up the community user, grant FLS on the user's profile or on a permission set assigned to them.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# FLS Requirements for Contract Document Generation

Contract document generation reads and writes fields on several objects during hydration, persistence, and locking. Without Field-Level Security (FLS) on the required fields, generation silently fails or produces incomplete documents. After you set up the community user, grant FLS on the user's profile or on a permission set assigned to them.

## Where to Enable FLS

Open the community user's profile (Customer Community Plus User or Partner Community User) or a permission set assigned to that user, and grant FLS through Object Settings. Before you set FLS on individual fields, make sure the community user already has object-level access. See [Set Field-Level Security for a Field on All Profiles](https://help.salesforce.com/s/articleView?id=platform.users_fields_fls.htm&type=5&language=en_US), [Set Field-Level Security for a Field on All Permission Sets](https://help.salesforce.com/s/articleView?id=platform.users_fields_fls_permsets.htm&type=5&language=en_US), and [Enable Object Permissions in Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_objects_and_fields.htm&type=5&language=en_US).

## Objects that Require FLS for Document Generation

Enable FLS on the required fields for each of these objects. Which fields are required depends on how document generation is configured. The admin identifies them based on the templates and processes in use.

- Contract Document Version Content Document
- Document Envelope
- Document Generation Process
- Document Recipient
- Document Template
- Document Template Content Document
- Object State Definition
- Object State Transition
- Object State Value
- Object State Action Definition
- Object State Transition Action
- Context Use Case Mapping

## Specific Object Fields that Require FLS

Enable FLS on the Contract Type field for the Contract object.

Enable FLS on these fields for the Contract Document Version (CDV) object.

- Created By Full Name
- Creation Process Type
- Document Template
- Document Version Locked
- Lock Type
- Locked By User Name