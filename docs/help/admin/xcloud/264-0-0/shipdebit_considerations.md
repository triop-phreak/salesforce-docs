---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21df1a77aa96dc1640a961e7d5104f246277175ed5943e3161f4f3d9bf8ed731
title: Considerations for Ship and Debit Process Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shipdebit_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shipdebit_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01939337adba2e6c6d9504fd7fb0aac74aae546992d1c85a0be8ebc074dab4e7
description: Review these considerations before you start working with Ship and Debit Process Management.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Considerations for Ship and Debit Process Management

Review these considerations before you start working with Ship and Debit Process Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Ship and Debit Process Management enabled.</td></tr></tbody></table>

- Ship and Debit Process Management is supported only on desktop devices.
- Review these considerations about the preconfigured Calculate Payouts for Ship and Debit Rebate Claim and Claim Aggregate flow template.
    - If your organization uses advanced currency management, you must edit the preconfigured flow to support multiple currencies.
    - To build a claims validation process using the preconfigured flow and the Validate and Calculate Rebate Claim and Claim Aggregate expression set template, you must edit the preconfigured flow.
    - If you extend the Ship and Debit Process Management data model, like by adding custom picklist values to the Processing Status field on the Rebate Claim object, you must edit the preconfigured flow to work with your data model.