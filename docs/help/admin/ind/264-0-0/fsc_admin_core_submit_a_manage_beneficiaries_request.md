---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5856849099ae695121edb5aa411314751f887df35c2756389a8c1403c2c47f47
title: Submit a Manage Beneficiaries Request for Retail Banking Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_submit_a_manage_beneficiaries_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_submit_a_manage_beneficiaries_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc4b9ca2a1613d2a4d0ed13442a64ce8023e5da3b42578e0be266c457815c2f4
description: ​​Your service reps can capture and submit a Manage Beneficiaries request through the Manage Beneficiaries Omniscript.
products:
  - Financial Services
release: "264"
---
# Submit a Manage Beneficiaries Request for Retail Banking Service Process

​​Your service reps can capture and submit a Manage Beneficiaries request through the Manage Beneficiaries Omniscript.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d136632e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136632e57 ">To submit a Manage Beneficiaries request:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136632e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. On the customer’s Account record page, in Action Launcher, select the action for managing beneficiaries.
2. Select the financial account that you want to add a beneficiary to or remove a beneficiary from.
3. To add a beneficiary, select the add option. Enter the details of the beneficiary, such as beneficiary name, email, birth date, relationship with the beneficiary, and address.
    
    If the beneficiary is a minor, enter the guardian’s details.
4. To remove beneficiaries, select the delete option. Select the beneficiaries that you want to remove.
5. Review the beneficiary's details, and submit the request.

A case is created in Salesforce for adding or removing a beneficiary request.