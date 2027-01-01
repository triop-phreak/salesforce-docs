---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: faf6a5993530131f013ab5dc4c3e4e01dd784730164795cf2b711e29f17e9ec9
title: Evidence Management for Investigative Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_evidence_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_evidence_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f7cd7814c6ba4ffdf1d8052c050ab69c4e2130c87c657783822f7c9e0641bbe
description: Simplify the evidence collection process by using a guided flow in the Custody Items tab in Casework Overview, a predefined case record page. Specify custody item details, custodian details, and select the related regulatory code violations for the custody item, all in a single workflow.
products:
  - Public Sector
release: "264"
---
# Evidence Management for Investigative Cases

Simplify the evidence collection process by using a guided flow in the Custody Items tab in Casework Overview, a predefined case record page. Specify custody item details, custodian details, and select the related regulatory code violations for the custody item, all in a single workflow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

For every custody item that you add to a case from Casework Overview, a custody item relation is created. Based on your inputs, related custody chain entry and custody item regulatory code violation records are also created.

If you independently create a custody item record, you must manually create a custody item relation record to link the custody item to a case or a case proceeding. Create individual records for each regulatory code violation and each custody chain entry related to the custody item.

- **[Create a Custody Item](https://help.salesforce.com/s/articleView?id=ind.psc_create_custody_item.htm&release=264.0.0&type=5)**  
    Create a custody item to track physical or digital evidence in a case or case proceeding.
- **[Create a Custody Item Regulatory Code Violation](https://help.salesforce.com/s/articleView?id=ind.psc_create_custody_item_regulatory_code_violation.htm&release=264.0.0&type=5)**  
    Use the Custody Item Regulatory Code Violation object to connect a custody item to a regulatory code violation.
- **[Create a Custody Chain Entry](https://help.salesforce.com/s/articleView?id=ind.psc_create_custody_chain_entry.htm&release=264.0.0&type=5)**  
    Create a custody chain entry to track the possession of a custody item.