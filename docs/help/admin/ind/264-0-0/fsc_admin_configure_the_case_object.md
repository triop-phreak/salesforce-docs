---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: baf33e2257ec3aa30bdadb0099c721d8ecf8a4d66e445fa2e2315688c0ba4bad
title: Add the Financial Account Field to the Case Object for Fee Reversals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_configure_the_case_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_configure_the_case_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 261b03b703dd4d2cd7d370b5ba92962d5cf2e8fc3a8c6ab4b0034bb033d1148f
description: To associate the financial account of a customer with the case for a fee reversal service process request, add a field to the Case object.
products:
  - Financial Services
release: "264"
---
# Add the Financial Account Field to the Case Object for Fee Reversals

To associate the financial account of a customer with the case for a fee reversal service process request, add a field to the Case object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d343667e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d343667e38 ">To create or change custom fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d343667e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Setup, go to **Object Manager**.
2. In the Quick Find box, enter Case, and then select **Case**.
3. In Fields & Relationships, click **New**.
4. For the field type, select **Lookup Relationship** and click **Next**.
5. Select a related object.
    - If you want to use financial account information from the Financial Account Management Standard Objects data model, select the standard Financial Account object.
    - If you want to use financial account information from the Financial Services Cloud managed package, select the Financial Account object that’s associated with the managed package.
6. Enter a field label.
    - If you’re using the financial account information from the Financial Account Management Standard Objects data model, for Field Label, enter FinancialAccount.
    - If you’re using the financial account information from the Financial Services Cloud managed package, for Field Label, enter Financial Account.
7. Click **Next**.
8. Save your changes.