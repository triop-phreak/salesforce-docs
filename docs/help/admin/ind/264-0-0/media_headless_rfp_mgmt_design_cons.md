---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 846fe458437cb2a70d93a33931e65b1881362be006652544698e41787dc8e78c
title: Design Considerations for Request for Proposal Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_headless_rfp_mgmt_design_cons.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_headless_rfp_mgmt_design_cons.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16d65db1b4308a64cab1cd900ac7d5a01df40164aed6fc9672a3868fdc2d39ac
description: Keep these design considerations in mind when you set up Request for Proposal (RFP) management with AI tools.
products:
  - Media
release: "264"
---
# Design Considerations for Request for Proposal Management

Keep these design considerations in mind when you set up Request for Proposal (RFP) management with AI tools.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

The tool reads and modifies a connected set of RFP management artifacts. When you add an attribute to the RFP Summary, keep these artifacts in mind. Make sure that they stay consistent with each other:

- RFP Summary metadata (the object's fields)
- The Extraction Prompt Template (both the scratchpad section and the <string\_format\_definition> section)
- The extraction-to-RFP summary data-mapping code (Apex)
- The RFP Summary Record page layout
- The RFP Summary Extraction Confirmation Lightning Web Component and Flexipage layout (add new fields for both the current and the new version)