---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d22b801cd7c70e346d4c4f482501ee8a7a57e77561854f924721dbdc218c217e
title: Considerations for Working with Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flows_admin_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flows_admin_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13cc9590a8a086383858789647f19f8825441eec61ce288061bb49dd0c00b41f
description: Review these points to understand how the provided flows work.
products:
  - Financial Services
release: "264"
---
# Considerations for Working with Flows

Review these points to understand how the provided flows work.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- Most of the provided flows don’t add or update any records in your org. However, some flows add or update the corresponding record during execution because the subsequent steps in the flow need the new or updated record to proceed. For example, the Add Beneficiary to Policy flow adds the new beneficiary so that the beneficiary’s share percentage can be specified in the subsequent step. These flows add or update records.
- - Add Beneficiary to Policy
    - Add Driver to Auto Policy
    - Dispute Transactions
    - Initiate FNOL
    - Update Billing Date and Frequency
    - Update Communication Preferences
    - Update Lienholder
    - Update Policy Beneficiary Details
    - Update Premium Payment Method
    - Waive Fees
- The Dispute Transactions flow creates a case and a case gateway request for each transaction selected during the flow. Having a separate case for each disputed transaction makes it easier to track each case against its own service-level agreement (SLA).
- To use a flow, a user must have access to the underlying object and its fields. For example, for the Update Communication Preferences flow, the user must have access to the Do Not Call, Email Opt Out, Fax Opt Out, and Marketing Opt-Out fields on the Contact object.