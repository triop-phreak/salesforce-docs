---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c60d79268aa366be02c9ab8d2076c60ec5c518cc543163e16324b783cbbefd4
title: Contract History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/contract_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.contract_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6b9799da8c9f3e2a90f7d309e90d3d3a309f35e1934526f5bd3ff8e20be6af7
description: Curious about the changes made to a contract during its lifecycle? View the Contract History related list on a contract’s detail page.
products:
  - Sales Cloud
release: "264"
---
# Contract History

Curious about the changes made to a contract during its lifecycle? View the Contract History related list on a contract’s detail page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

Here’s how it works. When someone modifies a standard or custom field whose history is tracked on a contract, an entry is added to the Contract History related list. Entries show the date, time, nature of the change, and who made the change. (Changes to the contract’s related lists aren’t tracked here.)

The default is to track changes for contracts with a status of In Approval Process or Activated. To track changes for contracts with any status, ask your Salesforce admin to set up contracts.

To report on activated contracts whose fields are tracked, choose **Contract History** under Contracts and Orders in the Reports area.

If you’re using Lightning Experience, switch to Salesforce Classic to see Contract History.