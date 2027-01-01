---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdf14fd545ebd3c87f1597c86579b38268a8cd73e39860a67301ff84b73d01d2
title: Create a Contract from an Opportunity, Order, or Quote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_create_a_contract_from_an_opportunity_order_or_quote.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_contract_from_an_opportunity_order_or_quote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0970c834da89c635ffc1d19f0220b11a1ee14fffab5cee67f5603b5a9900b4a5
description: Using the Create Contract action button, you can create a contract directly from any object. The data from the object is copied to the contract object based on the defined field mappings. The field mappings can include both parent-to-parent mappings and child-to-child mappings.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create a Contract from an Opportunity, Order, or Quote

Using the Create Contract action button, you can create a contract directly from any object. The data from the object is copied to the contract object based on the defined field mappings. The field mappings can include both parent-to-parent mappings and child-to-child mappings.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8843e53">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8843e55">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d8843e53 ">To create and update contracts from standard or custom objects:</td>
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d8843e55 ">
              <p>CLM Runtime User</p>
              <p>OR</p>
              <p style="margin-bottom:0;">CLM Digital Experience Partner User</p>
            </td>
          </tr>
        </tbody>
      </table>

To create a contract from an opportunity, order, or quote:

1. Click **Create Contract** action button on the opportunity, order, or quote record page.
    
    ![Example of opportunity with Create Contract button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_create_contract.png)
2. Contract creation:
    
    - If the default record type Contract Lifecycle Management is the only record type configured in your org. The application automatically selects the default record type to create the contract and opens the new contract page.
    - If you have more than one record type, select a record type and then select Next to create a contract.
        
        ![Different record types to create a contract.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_recordtype.png)
    
    The new contract page opens.
    
    ![Contract page with Create Contract Document button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_create_contract_doc.png)
3. On the contract page, click **Create Contract Document**.
    
    ![Contract document page with different options to generate a contract document.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_generate_contract_document_options.png)
    
    The contract document page opens.