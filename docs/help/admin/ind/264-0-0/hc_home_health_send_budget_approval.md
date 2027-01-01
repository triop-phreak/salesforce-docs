---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5195fefd651bc001d4d1f62b9895f86d3fa8d6448f3308819b3f462282c7b4dc
title: Send Home Visit Budget Document for Patient Approval
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_send_budget_approval.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_send_budget_approval.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 249436193d785609fde9eaea7a0c088735fb420e80f4ef609b1bdb6bf9e1db1e
description: As a care coordinator, send the budget document for approval to your patient after you review your patient's benefits, quotes, and final budget amount.
products:
  - Health
release: "264"
---
# Send Home Visit Budget Document for Patient Approval

As a care coordinator, send the budget document for approval to your patient after you review your patient's benefits, quotes, and final budget amount.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on
                license
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d146990e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d146990e62 ">To send budget document for approval:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d146990e62 ">
              <p>Home Health Quote</p>
              <p>DocGen User</p>
              <p style="margin-bottom:0;">DocGen Runtime User</p>
            </td>

          </tr>
        </tbody>
      </table>

Make sure an email address is available on the patient's person account record.

The location of the user interface where you can manage budgets and quotes depends on how your Salesforce admin configures your org. If you can’t find the user interface, ask your Salesforce admin for help.

1. From the App Launcher, find and select **Home Health**.
2. From the Accounts tab, open the patient’s record page.
3. On the Budget tab, review the budget details.
    1. Get the benefits and quotes for the patient.
    2. Add benefits from the product catalog or create a custom benefit.
    3. Review the benefits and quotes for budget calculation.
4. In the Summary section, review the total quote price, total benefit price, and the net balance.
5. Click **Send for Approval**.
    
    A confirmation message appears.
6. Click **Send**.

Home Health generates the budget document and sends the document to the patient for approval. You can also see the generated document in the Notes & Attachments section on the Related tab of the patient record page.

Patients receive two separate emails, one with a link to the budget document, and another with the password to open the document. Patients review the final budget and net balance, and make an informed decision to either approve or reject the budget. Patients reach out to the home health agency to convey their decision.

If the patient approves the budget, care coordinators approve the quote items and schedulers begin to schedule the home visits.

#### See Also

- [_Salesforce Help_: Set Up Quoting and Budgeting for Home Visits](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_quoting_budgeting.htm&type=5&language=en_US)