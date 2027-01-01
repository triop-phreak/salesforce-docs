---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc89438256179e0c193920c90f651d201b27a725d7b4686b175c61a1c0a1e2b0
title: Submit a Manage Beneficiaries Request for Wealth Banking Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_manage_beneficiaries_submit_service_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_manage_beneficiaries_submit_service_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3339462bca4640211eb144c11e23ea7c46cbced5d759203bd222a1342eb61b1
description: ​​Your service reps can create and submit a Manage Beneficiaries request by using the Manage Beneficiaries Omniscript.
products:
  - Financial Services
release: "264"
---
# Submit a Manage Beneficiaries Request for Wealth Banking Service Process

​​Your service reps can create and submit a Manage Beneficiaries request by using the Manage Beneficiaries Omniscript.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d240255e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d240255e57 ">To submit a Manage Beneficiaries request:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d240255e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. On the Wealth Management app, select **Accounts** from the dropdown.
2. On the Accounts tab, search for and select the account.
3. Click the **Manage Beneficiaries** quick action.
4. To select beneficiaries, do one of these:
    
    - To select exisitng beneficiaries, select **Yes**. Select the beneficiaries and proceed to the next step.
    
    - To add a beneficiary, select **No, add a beneficiary**. Enter the required details.
5. To add contingent beneficiaries, provide the required details and proceed to the next step.
6. On the Add Share Detail step, allocate share percentages for the primary and contingent beneficiaries.
7. To replicate the share allocation for any of the other financial accounts, in Selected Account, select the relevant financial account.
8. Review the beneficiary details, and click **Submit**.
    
    A case is created in Salesforce for the Manage Beneficaries request.