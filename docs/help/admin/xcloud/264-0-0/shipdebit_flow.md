---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63ae3cb59d2b602f711809fe1f276bc7e47b82d8a48389dafca7c10d474fa283
title: Flow Templates for Ship and Debit Claim Processing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shipdebit_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shipdebit_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66891fd99ef9b7716fbfa9c71dd7a61defe9806d400380bc60c1db7b29f55a3e
description: Use Flow Builder to develop an automated process that validates ship and debit claims and calculates payouts. Flow Builder is a declarative tool that helps you build automated business processes. Use the preconfigured flow template as is to process claims, or extend and customize it to suit your business needs.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Flow Templates for Ship and Debit Claim Processing

Use Flow Builder to develop an automated process that validates ship and debit claims and calculates payouts. Flow Builder is a declarative tool that helps you build automated business processes. Use the preconfigured flow template as is to process claims, or extend and customize it to suit your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions with the Channel Revenue Management add on</td></tr></tbody></table>

Clone the preconfigured flow template and customize the flow as per your needs. See [Build a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build.htm&type=5&language=en_US).

If you’ve implemented Channel Partner Inventory Tracking to track your partners’ unsold inventory, use the **Process Ship and Debit Claims with Partner Inventory** flow to validate ship and debit claims and calculate their amounts based on the partner unsold inventory. In all other cases, use the **Calculate Rebate Claim and Claim Aggregate for Ship and Debit** flow.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note To ensure the system correctly processes claims using the new logic, you must prevent the legacy **Calculate Rebate Claim and Claim Aggregate for Ship and Debit** flow from executing. If both flows remain active without specific trigger logic, the system may alternate between them, leading to incorrect calculations.

- **[Calculate Payouts for Ship and Debit Rebate Claim and Claim Aggregate](https://help.salesforce.com/s/articleView?id=xcloud.shipdebit_claims_payouts.htm&release=264.0.0&type=5)**  
    The Calculate Rebate Claim and Claim Aggregate for Ship and Debit flow validates a ship and debit claim based on business rules and calculates its claim amount based on the applicable special pricing term or benefit. It updates the claim and its related rebate member claim aggregate.
- **[Process Ship and Debit Claims with Partner Inventory](https://help.salesforce.com/s/articleView?id=xcloud.shipdebit_claims_flow.htm&release=264.0.0&type=5)**  
    The Process Ship and Debit Claim with Partner Inventory flow validates ship and debit claims and calculates claim amounts based on partner inventory. To calculate the claim amount, the flow draws from the ledgers of eligible partner unsold inventories for ship and debit. It determines the special prices applied to the claim amounts based on eligible partner unsold inventory (PUI), applicable special pricing terms, and benefits. The flow then updates the claim, the consumed partner unsold inventory ledgers, and the related rebate member claim aggregate.

#### See Also

- [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)