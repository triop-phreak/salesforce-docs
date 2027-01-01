---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab69831ee215d3881d40ca107fb5883ae19ba2adcaa77fc1aded29e0ed3c3e5a
title: Update Contracts from Opportunity, Order, or Quote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_update_contracts_from_opportunity_order_or_quote.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_update_contracts_from_opportunity_order_or_quote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7636ca81591e722f251591ce2e1c934793e1f4e6cb67bba75de335bbb7c27172
description: Sync field changes from an opportunity, order, or quote to associated contracts by using the Update Contracts action. Only contracts in Draft status that were created with the Create Contract action are eligible for updates.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Update Contracts from Opportunity, Order, or Quote

Sync field changes from an opportunity, order, or quote to associated contracts by using the Update Contracts action. Only contracts in Draft status that were created with the Create Contract action are eligible for updates.

If you want to generate a contract document version along with the contract update you must configure a few contract type config settings. For more information, see [Auto Generate Document On Update Creation](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_auto_generate_document_on_contract_update.htm&release=264.0.0&type=5 "To automatically generate a new contract document version and add it to the object when using the Contract Update action button, you must configure the contract type config settings. You need to set up a few contract type configurations for updating contracts to be successful. The configurations include the default template name, document file name format, and auto-generate doc file type."). To update a contract from an opportunity, order, or quote:

Attention Note: Any contract associated with an object which wasn’t created using the Create Contract action button won’t be updated using the Update Contracts action button.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15973e38">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15973e40">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d15973e38 ">To create and update contracts from standard or custom objects:</td>
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d15973e40 ">
              <p>CLM Runtime User</p>
              <p>OR</p>
              <p style="margin-bottom:0;">CLM Digital Experience Partner User</p>
            </td>
          </tr>
        </tbody>
      </table>

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

1. On the opportunity, order, or quote record page, click **Update Contracts**.
    
    ![Update Contract button on opportunity page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_update_contracts.png)
2. The update contracts API fetches all the changes made to the object and updates the associated contracts that are in the draft status and were created using Create Contract action button.