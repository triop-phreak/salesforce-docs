---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 298a9750eb781e8b249afe7cf7c8a66dbf84c42b308cee98d208ef6eb3bda99a
title: Create a Funding Disbursement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_create_single_funding_disbursement.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_create_single_funding_disbursement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8852500cac9f56a5e6348cc3dc6c240235b484274bb1d1fb47357ef45de10c22
description: Create individual funding disbursements to track and manage payments for funding awards.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Create a Funding Disbursement

Create individual funding disbursements to track and manage payments for funding awards.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8960e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8960e69 ">To create and edit funding awards and related records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8960e69 ">Grantmaking Manager permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8960e69 ">To use funding awards in Experience Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8960e69 ">Grantmaking for Experience Cloud permission set</td>

          </tr>
        </tbody>
      </table>

Funding award disbursement records support accountability and financial strategy for your organization. Use these records to track when, where, and how funds are distributed.

1. Use one of these methods to go to funding disbursements.
    
    - From the Funding Disbursements page, click **New**.
    - From the Funding Award page, on the Funding Disbursements related list, click **New**.
    
    The New Funding Disbursement form opens.
2. Enter the disbursement details.
    
    - **Disbursement Name**: Enter a name for the disbursement.
    - **Status**: Select the disbursement status. Options include Scheduled, Pending Approval, Approved, Processing, Paid, Canceled, or Returned.
    - **Funding Award**: This field automatically populates the current funding award.
    - **Amount**: Enter the disbursement amount.
    - **Payment Method Type**: Select the payment method.
    - **Scheduled Date**: Enter the date and time to schedule the disbursement.
3. To save the disbursement, click **Save**, or to save and create another single disbursement, click **Save & New**.

The new funding disbursement appears in the Funding Disbursements related list on the funding award page.