---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3973669b38ba1e39b1661123bc0fd34d06bf8bc6ba9371a7617933c1d26dd5f9
title: Lock and Unlock a Contract Document Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_lock_and_unlock_a_contract_document_version.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_lock_and_unlock_a_contract_document_version.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31a11c080597518ec27e927be14030835bb7e76077aee81a1f7147d3297d57c8
description: To lock and unlock a contract document version, it must be active.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Lock and Unlock a Contract Document Version

To lock and unlock a contract document version, it must be active.

You can lock the active contract document version. Typically, you use this feature to ensure that no one changes the contract document. Only an admin or the user who locked the document can unlock it.

If an active contract document version is locked, you can unlock it to allow changes.

A contract document version that is not checked in, will be in a lock state, and unlocking it will delete the document.