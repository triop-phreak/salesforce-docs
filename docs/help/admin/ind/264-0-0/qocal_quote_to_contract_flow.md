---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70857903c5fe7fab9cff0ce0253ce764c79621810da669fee1f6164d2ca138c3
title: Map a Flow to Capture Quote Line Pricing on Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_quote_to_contract_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_quote_to_contract_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccc0fcab9bbc72e6d9b06d15476bc9ba739369334f651bf75a728c6db1a9e54a
description: Configure a flow to generate contracts from quotes automatically, helping sales reps to capture negotiated prices and discounts as contract item prices. This automation simplifies the contract lifecycle by giving users the choice to include quote line details or create a contract without specific pricing records.
products:
  - Revenue Cloud
release: "264"
---
# Map a Flow to Capture Quote Line Pricing on Contracts

Configure a flow to generate contracts from quotes automatically, helping sales reps to capture negotiated prices and discounts as contract item prices. This automation simplifies the contract lifecycle by giving users the choice to include quote line details or create a contract without specific pricing records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73641e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73641e69 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73641e69 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73641e69 ">To use Contract Pricing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73641e69 ">Salesforce Pricing Design Time User</td>

          </tr>
        </tbody>
      </table>

Contracts created from quotes include contract item price records generated from quote line items. Conversely, the system doesn’t create contract item price records from order products when you generate a contract from an order.

1. From Setup, search for and select **Revenue Settings**.
2. In Set Up Flow for Creating Contracts from Quotes section, enter rev\_contracts\_\_CreateCntrFromQuote and save your changes.
    
    Admins can customize this automation by entering a different flow API name and saving.
3. When users click the **New Contract** button, select one of the options.
    - Capture net unit prices or discounts of quote line items as contract item prices.
    - Create a contract without capturing any contract-based prices or discounts.