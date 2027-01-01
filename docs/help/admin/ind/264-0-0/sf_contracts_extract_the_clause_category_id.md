---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3dda972ef4885c4dd3cfeebc6d2e3ce293ea05ed7f9906dd26871f7a694bcf54
title: Extract the Clause Category ID for Clause Approval
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_extract_the_clause_category_id.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_extract_the_clause_category_id.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e06ac8fe2adfd37a72d5277698416f4447d5ea9b6252060bacb3709e10c3818
description: Use the clause category ID to define the clause approval process for a clause category.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Extract the Clause Category ID for Clause Approval

Use the clause category ID to define the clause approval process for a clause category.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">USER PERMISSIONS NEEDED</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To extract the clause category ID:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Clause Designer User</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Clause Category.
2. Click **Clause Category Configuration**.
    
    A list of clause categories appears.
3. Click the clause category that you want to define the clause approval process for.
4. Extract the clause category ID from the URL. Copy the text starting from 0z.
    
    For example, 0zMxxxxxxxxxxxx.
5. Note the clause category ID.
    
    Use the ID for defining the clause approval in step [Define a Clause Approval Process Name](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_define_a_clause_approval_process_name.htm&release=264.0.0&type=5 "Create a clause approval process and define the final approval, final rejection, and recall actions. The clause approval process setup ensures that the clause status reflects the defined action when a clause is approved, rejected, or recalled.").