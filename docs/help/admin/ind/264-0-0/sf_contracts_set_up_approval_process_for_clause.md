---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20cc7c1798f21a1be831522db66e2c3825345fdb31e7f07755964512209e7500
title: Set Up Approval Process Detail Page For Clause
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_set_up_approval_process_for_clause.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_approval_process_for_clause.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a4e08c25045e1fd5eaffc9c7a5b7bade86ffca5ef7dd683999518d1b96b34d4
description: Define at least one approval step and configure the field update settings for approval, rejection, and recall actions to activate the clause approval process.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Set Up Approval Process Detail Page For Clause

Define at least one approval step and configure the field update settings for approval, rejection, and recall actions to activate the clause approval process.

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
            <td class="slds-cell-wrap" style="vertical-align:top;">To configure the approval process for clauses:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Clause Designer User</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Approval Process, and then select **Approval Processes**.
2. In Manage Approval Processes For, select **Document Clause**.
3. Click the approval process that you defined earlier.
4. In the Approval Steps section, verify that the Assigned Approver is set to **Manager**.
    
    You assigned Manager as the approver in earlier steps.
5. In the **Final Approval Actions** section, add a field update.
    1. Click **Add New**, and select **Field Update**.
    2. Enter these details on the New Field Update window:
        
        - Name: DraftToActive
        - Unique Name: DraftToActive
        - Description: Add a description.
        - Default object: Document Clause.
        - Field to Update: Status
        - A specific value: Active
    3. Save your changes.
6. In the **Final Rejection Actions** section, add a field update.
    1. Click **Add New**, and select **Field Update**.
    2. Enter these details on the New Field Update window:
        
        - Name: RejectClause
        - Unique Name: Rejected
        - Description: Add a description.
        - Default object: Document Clause.
        - Field to Update: Status
        - A specific value: Rejected
    3. Save your changes.
7. In the **Recall Actions** section, add a field update.
    1. Click **Add New**, and select **Field Update**.
    2. Enter these details on the New Field Update window:
        
        - Name: RecallClause
        - Unique Name: RecallClause
        - Description: Add a description.
        - Default object: Document Clause
        - Field to Update: Status
        - A specific value: Draft
    3. Save your changes.
8. Add an email alert for clause approval, rejection, and recall actions.
    1. Go to the **Final Approval Actions** section.
    2. Click **Add New**, and select **Email Alert**.
    3. In Description, enter Approve Email.
        
        The system automatically fills the Unique name field.
    4. Select the email template that you want to use when you send a clause approval email.
        
        The mail template was created as part of the prerequisites.
    5. In Recipient Type, select **User**.
    6. From **Available Recipients**, move the users that you want to receive the approval email to **Selected Recipients**.
    7. Save your changes.
    8. In the **Final Rejection Actions** section, repeat steps from b to g.
    9. In the **Recall Actions** section, repeat steps from b to g.
9. Activate the clause approval process.
10. Click **OK**.

**See Also**

[Define a Clause Approval Process Name](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_define_a_clause_approval_process_name.htm&release=264.0.0&type=5 "Create a clause approval process and define the final approval, final rejection, and recall actions. The clause approval process setup ensures that the clause status reflects the defined action when a clause is approved, rejected, or recalled.")