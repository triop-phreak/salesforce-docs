---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b22e652591c9761c9e04657f7228cb1f6f2b752626fe84f7e51b068590889af
title: Configure the Case Object for Fee Reversal Service Process in Unified Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_sp_config_case_object__fee_reversal_uc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_config_case_object__fee_reversal_uc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5704b45b62bc468ec0c907f5579016667fae92189f8613279ca06caaa610d52b
description: To associate the financial account of a customer with the case for a fee reversal service process request, add a field to the Case object.
products:
  - Financial Services
release: "264"
---
# Configure the Case Object for Fee Reversal Service Process in Unified Catalog

To associate the financial account of a customer with the case for a fee reversal service process request, add a field to the Case object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Unified Catalog.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d349819e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d349819e75 ">To create or change custom fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d349819e75 ">Customize Application</td>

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