---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 630355bba451cce029edadcfe0a476370b90d072bb2f80cb3a18c4bb1daabb3a
title: Configure User Financial Authority Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_configure_user_financial_authority.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_configure_user_financial_authority.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c81bc59bac3d5a3916613516aa0096faad93922803f60a45be241d12b949d999
description: Assign claim payment approval limits to adjusters and approvers for each coverage product and financial type. Effective dates decide whether a limit applies when an adjuster attempts a payment.
products:
  - Insurance
release: "264"
---
# Configure User Financial Authority Records

Assign claim payment approval limits to adjusters and approvers for each coverage product and financial type. Effective dates decide whether a limit applies when an adjuster attempts a payment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d410253e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d410253e62 "><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View user permissions.</a></td>

          </tr>
        </tbody>
      </table>

Make sure that each user has a manager assigned on their user record. The approval process uses the manager hierarchy to route and escalate requests.

Create a record for each user who pays claims and for each user who approves payments. A record applies to a payment only when it matches all of these values.

- The user who makes the payment, or who reviews it as an approver
- The product on the claim coverage
- The financial type, which is Claim Loss for loss payments or Claim Expense for expense payments
- The CCPD Evaluation method
- A start date and an end date range that includes the payment date

If no record matches a payer, the payment proceeds for a payment detail in Draft status. If no record matches an approver, the financial authority check notifies the approver and the request escalates to the approver's manager. If more than one record matches, the system uses the record with the highest maximum approval amount. A maximum approval amount of zero means that the user has no authority.

Example: An adjuster has a Claim Loss authority of 5,000 for the Auto product from January 1 through December 31. The adjuster pays a 4,000 loss payment on an Auto coverage without approval. A 7,000 loss payment goes to the adjuster's manager for approval. To approve the 7,000 payment, the manager needs a record with a maximum approval amount of at least 7,000.

1. From the App Launcher, find and select **User Financial Authorities**.
2. Click **New**.
3. Select the **User** and the **Product**.
4. For **Financial Type**, select **Claim Loss** or **Claim Expense**.
5. For **Evaluation Method**, select **CCPD Evaluation**.
6. Enter the **Maximum Approval Amount**.
7. Enter a **Start Date** and an **End Date**.
    
    These dates indicate whether the user financial authority record applies on a particular claim payment date.
8. Save your changes.