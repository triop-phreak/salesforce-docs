---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c88a1eb2f1784779fe2e2066f84776b8717ff67bd6feb5203c266cb2d1754e5d
title: Learn About Encrypting Files and Attachments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_overview_files.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_overview_files.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54c54dfbd1d6582e499971cba6e2785387ccb4cba1f68e3a9229ab12e66e1d58
description: Shield Platform Encryption adds extra protection to sensitive data contained in files and attachments. As a result, documents, images, and other files uploaded to Salesforce remain encrypted. When you turn on encryption, the body of each new file or attachment is encrypted as it's uploaded to the platform.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Learn About Encrypting Files and Attachments

Shield Platform Encryption adds extra protection to sensitive data contained in files and attachments. As a result, documents, images, and other files uploaded to Salesforce remain encrypted. When you turn on encryption, the body of each new file or attachment is encrypted as it's uploaded to the platform.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Lightning Experience and Salesforce Classic (not available in all orgs).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong> and <strong>Developer</strong> Editions. Requires purchasing Salesforce Shield or Shield Platform Encryption.</td></tr></tbody></table>

Encryption is valuable for organizations that handle sensitive documents, contracts, or confidential media. It prevents unauthorized access to the raw file data even if the underlying database storage is compromised.

Users with appropriate access permissions can continue to view, download, and work with encrypted files normally.

These kinds of files are encrypted when you enable file encryption:

- Files attached to email
- Files attached to feeds
- Files attached to records
- Images included in Rich Text Area fields
- Files on the Content, Libraries, and Files tabs (Salesforce Files, including file previews, and Salesforce CRM Content files)
- Files managed with Salesforce Files Sync and stored in Salesforce
- Files attached to Chatter posts, comments, and the sidebar
- Notes body text using the new Notes tool
- Files attached to Knowledge articles
- Quote PDFs

These file types and attachments aren’t encrypted:

- Chatter group photos
- Chatter profile photos
- Documents
- Notes previews in the new Notes tool
- Notes and Notes previews in the old Notes tool

Some small files that are less than 32K in size are sometimes stored in the transactional database. If you have turned on Database Encryption, these small files are encrypted. However, larger files and attachments are not stored inside the transactional database. Use the Files and Attachments encryption feature to encrypt them.

When you turn on encryption for files and attachments, Salesforce encrypts new files and attachments. Existing files and attachments remain unencrypted until you sync them with your active tenant secret.

#### See Also

- [Encrypt New Files and Attachments](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_enable_files_attachments.htm&release=264.0.0&type=5 "For another layer of data protection, encrypt files and attachments. If Shield Platform Encryption is on, the body of each file or attachment is encrypted when it’s uploaded.")