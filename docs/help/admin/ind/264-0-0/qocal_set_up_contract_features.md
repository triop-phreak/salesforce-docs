---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 602c2adcacbbc9a61da9ff9a13b6ec28c72b3b0fc99a1cd3150892b830352282
title: Set Up Contract Features in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_set_up_contract_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_contract_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25991f51a607efc4c81ab7e4e405b81df8f0d8c7a412e481bb99ec1e11843be7
description: Revenue Cloud offers capabilities for sales reps and partners to manage contracts. These features ensure data consistency by automatically pulling account and date details from source quotes or orders.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Contract Features in Revenue Cloud

Revenue Cloud offers capabilities for sales reps and partners to manage contracts. These features ensure data consistency by automatically pulling account and date details from source quotes or orders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

Users can manually generate contracts via a dedicated button or automate the process by using flows triggered by quote status. The system supports contract-based pricing by capturing quote line prices or discounts as contract item prices. Also, the Contract Pricing Schedule component provides a visual interface for managing pricing tiers, while custom sequencing controls how volume discounts apply to transactions.

- **[Add a New Contract Button](https://help.salesforce.com/s/articleView?id=ind.qocal_create_contracts_from_a_quote_or_order.htm&release=264.0.0&type=5)**  
    Help your sales reps create contracts directly from finalized records by using the New Contract button on the Quote or Order pages. This configuration streamlines the sales process by automatically copying essential details, such as the account name and start date, from the source record to the New Contract.
- **[Add the Contract Pricing Schedule Component to Lightning Record Pages](https://help.salesforce.com/s/articleView?id=ind.qocal_add_the_contract_pricing_schedule_component_in_revenue_cloud.htm&release=264.0.0&type=5)**  
    Provide sales reps and contract managers with a simple, comprehensive interface for managing contract pricing by adding the Contract Pricing Schedule component to Contract pages. Customize the component to show only the information that your users need.
- **[Map a Flow to Capture Quote Line Pricing on Contracts](https://help.salesforce.com/s/articleView?id=ind.qocal_quote_to_contract_flow.htm&release=264.0.0&type=5)**  
    Configure a flow to generate contracts from quotes automatically, helping sales reps to capture negotiated prices and discounts as contract item prices. This automation simplifies the contract lifecycle by giving users the choice to include quote line details or create a contract without specific pricing records.
- **[Automate Contract Creation from Quotes and Orders](https://help.salesforce.com/s/articleView?id=ind.qocal_create_contracts_using_a_flow.htm&release=264.0.0&type=5)**  
    Use flows to automatically create contracts from a quote or an order. Create a flow that invokes the Create Contracts from Quote flow action when Revenue Cloud quotes are changed to Accepted status. You can also add more conditions or customize the flow to perform other actions. Create contracts from orders by using a similar flow.
- **[Configure Line Item Sequencing for Tiered Volume Discounts](https://help.salesforce.com/s/articleView?id=ind.qocal_manage_sequencing_for_tiered_volume_discounts.htm&release=264.0.0&type=5)**  
    Define a sequencing field to control the order in which the system applies tiered or volume contractual discounts to sales transactions.