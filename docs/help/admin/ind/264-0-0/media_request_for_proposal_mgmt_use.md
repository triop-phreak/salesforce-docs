---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 311d74028aa78bc3b97b925b5a3ca6a63f7a49e564a85f36dc9adb56e7d994c7
title: Create and Manage a Request for Proposal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_request_for_proposal_mgmt_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_request_for_proposal_mgmt_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d356a5cd80984ad5926b11a2245ccce4dd3849315c61445c689d596e5d09e4f8
description: Manage Request for proposals (RFP) by creating or opening an RFP record, uploading source documents, and by using generative AI to extract key details. Review and correct the AI-generated summary and create versions as the RFP evolves.
products:
  - Media
release: "264"
---
# Create and Manage a Request for Proposal

Manage Request for proposals (RFP) by creating or opening an RFP record, uploading source documents, and by using generative AI to extract key details. Review and correct the AI-generated summary and create versions as the RFP evolves.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Enterprise, Performance, and Unlimited Editions with Media Cloud — Growth and Media Cloud — Advanced. This feature requires an Agentforce license.</td></tr></tbody></table>

- **[Create or Open a Request for Proposal Record](https://help.salesforce.com/s/articleView?id=ind.media_request_for_proposal_mgmt_create_rfp_record.htm&release=264.0.0&type=5)**  
    Create a Request for Proposal (RFP) record from the account or another supported parent record associated with the deal. If an RFP record exists, open it instead.
- **[Upload the Request for Proposal Documents](https://help.salesforce.com/s/articleView?id=ind.media_request_for_proposal_mgmt_document_upload.htm&release=264.0.0&type=5)**  
    Add the documents that contain the information you want AI to extract. You can upload up to five files to a Request for Proposal (RFP), and each file can be up to 10 MB.
- **[Extract Request for Proposal Details with AI](https://help.salesforce.com/s/articleView?id=ind.media_request_for_proposal_mgmt_extract_with_ai.htm&release=264.0.0&type=5)**  
    Specify whether to extract all supported Request for Proposal (RFP) details or only the fields you need. If the RFP has multiple documents or document versions, you can also limit extraction to specific files.
- **[Update Request for Proposal Summary and Compare Versions](https://help.salesforce.com/s/articleView?id=ind.media_request_for_proposal_mgmt_update_compare_versions.htm&release=264.0.0&type=5)**  
    When you receive revised requirements or more source material, extract the Request for Proposal (RFP) again. Compare the newly extracted values with the current summary, select the values to retain, and save them as a new version.
- **[Export a Request for Proposal Summary](https://help.salesforce.com/s/articleView?id=ind.media_request_for_proposal_mgmt_rfp_summary_download_pdf.htm&release=264.0.0&type=5)**  
    Export the active Request for Proposal (RFP) summary for offline review or to share with stakeholders who don’t have Salesforce access. Proposal-writing teams can also use it as a starting point.
- **[Submit a Request for Proposal by Email](https://help.salesforce.com/s/articleView?id=ind.media_request_for_proposal_mgmt_rfp_submit_by_email.htm&release=264.0.0&type=5)**  
    Send an RFP and its source documents to your organization’s designated Request for Proposal (RFP) email address. Salesforce creates the underlying records and sends you a confirmation with a link to the RFP. This integration uses Salesforce Email-to-Case. Salesforce associates the entire email thread with the RFP and adds it as a PDF document under Files. AI can then include message-body details, such as budget requirements, in the summary.