---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ea767431c35ce1a2cc97f675bad1e41640aba43180e4e19bbe8393098845525
title: Define a Clause Approval Process Name
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_define_a_clause_approval_process_name.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_define_a_clause_approval_process_name.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abaf8dbd0a5e43263b6349d712c3ec27311ef05b6cec768e04690b5974675a45
description: Create a clause approval process and define the final approval, final rejection, and recall actions. The clause approval process setup ensures that the clause status reflects the defined action when a clause is approved, rejected, or recalled.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Define a Clause Approval Process Name

Create a clause approval process and define the final approval, final rejection, and recall actions. The clause approval process setup ensures that the clause status reflects the defined action when a clause is approved, rejected, or recalled.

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
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">USER
              PERMISSIONS NEEDED</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To configure the approval process for
              clauses:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;">Clause Designer User</td>
          </tr>
        </tbody>
      </table>

To enable a clause approval process, here are the minimum configuration requirement steps.

1. From Setup, in the Quick Find box, enter Approval Process, and then select **Approval Processes**.
2. In Manage Approval Processes For, select **Document Clause**.
3. Click **Create New Approval Process** | **Use Jump Start Wizard**.
4. In the Approval Process Information section, add the approval details.
    1. Enter a process name.
        
        For example, Clause Approval.
    2. Select the email template that you configured as part of the prerequisite steps.
    3. Select **Add the Submit for Approval button and Approval History related list to all Document Clause page layouts**.
5. In the **Specify Entry Criteria** section enter these details:
    1. In Use this approval process if the following, select **formula evaluates to true**.
    2. Paste this code in the blank space.
        
        ```
        AND(ISPICKVAL(DocumentClauseSet.Category, '0zMxxxxxxxxxxxx'), ISPICKVAL(Status, 'Draft'))
        ```
    3. Replace 0zMxxxxxxxxxxxx' with the clause category ID that you extracted earlier.
    4. To ensure that there are no errors, click **Check Syntax**.
6. In the **Select Approver** section, select an approver:
    1. Select **Automatically assign an approver using a standard or custom hierarchy field:**.
    2. Select **Manager** .
7. Save your changes.
8. Click **OK**.

**See Also**

[Extract the Clause Category ID for Clause Approval](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_extract_the_clause_category_id.htm&release=264.0.0&type=5 "Use the clause category ID to define the clause approval process for a clause category.")