---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f1a35a7ba5a7d8c02fd323f0f52ca0fc0a8446172457d75f6b16724905051c7
title: Considerations for Granting Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/quip_considerations_for_granting_access_to_documents_and_spreadsheets.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.quip_considerations_for_granting_access_to_documents_and_spreadsheets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc29146fd6355b324da49cb4abb20725d52be4a26d6e2e02e05a83ffacdc3a61
description: Here’s some important information about sharing documents and folders with other users.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Considerations for Granting Access

Here’s some important information about sharing documents and folders with other users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Quip desktop app</strong>, <strong>Quip iOS mobile app</strong>, and <strong>Quip on web</strong></td></tr></tbody></table>

- If a user already has access to a document or spreadsheet through a shared folder, you can increase their access at the document level.
- If a user has access to a document or spreadsheet through multiple sources, the access level granted at the document level takes precedence. For example, if a user has Comment access at the document level, but Edit access from link sharing, the user has Comment access.
- A user with Full Access to a document can revoke another user’s access to the document at the document level. However, users can have access to a document through multiple mechanisms, like document level access and access through a shared link. Revoking access at the document level doesn’t revoke access obtained by other means.
- A user can only decrease their own access level, and they can’t increase it again for themselves.
- If the only user with Full Access permissions on a document leaves your organization, contact Salesforce support for help.
- You can restrict access to a subset of documents in a folder by putting them in a subfolder with different sharing settings than the parent folder.