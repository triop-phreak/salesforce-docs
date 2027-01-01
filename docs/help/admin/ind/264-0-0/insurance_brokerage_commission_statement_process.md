---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23557e0170364f9b4220ce0327922f67c301eb0a59b73124079922c5b833e448
title: Process a Commission Statement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_commission_statement_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_commission_statement_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ee0fc46496b850f00ab8dd987e3f5cc731ec3090ecb5f65e0fc1809a35d6f46
description: To process a commission statement, click the Process button on the respective commission statement record page or call the commission processing API.
products:
  - Insurance
release: "264"
---
# Process a Commission Statement

To process a commission statement, click the Process button on the respective commission statement record page or call the commission processing API.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d367298e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d367298e72 ">To process a commission statement:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d367298e72 ">Insurance Commissions Management, Basic CSV Data Import User, and Insurance Brokerage
              User</td>

          </tr>
        </tbody>
      </table>

For information on how the API processes the commission statement, see [Commission Processing](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_commission_processing.htm).

- **[How the Process Commission Flow Works](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_commission_statement_process_flow.htm&release=264.0.0&type=5)**  
    The Process Commission flow processes producer commissions by identifying the insurance policy, computing and creating producer commission records, and updating the status of the associated commission statement line item.
- **[Reprocess Commission Statement Line Items](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_commission_statement_reprocess_line_items.htm&release=264.0.0&type=5)**  
    Reprocess the commission statement line items that fail processing. To reprocess the line items, fix the issues and click Process.