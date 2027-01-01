---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cef3b2a4ed6d80149a3e423940f8ac9bd92654fdb3d648cb090cfeb5645f3ca5
title: Automatically Create Recurring Disbursements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_create_automatic_recurring_disbursements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_create_automatic_recurring_disbursements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2616054c55fc080b274e7ac1458c9e9479f172d7732be1f81b4f90946779481d
description: Save time and increase accuracy and efficiency by automatically creating recurring funding award disbursements.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Automatically Create Recurring Disbursements

Save time and increase accuracy and efficiency by automatically creating recurring funding award disbursements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3525e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3525e69 ">To create and edit funding awards and related records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3525e69 ">Grantmaking Manager permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3525e69 ">To use funding awards in Experience Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3525e69 ">Grantmaking for Experience Cloud permission set</td>

          </tr>
        </tbody>
      </table>

## Set Up Recurring Funding Award Disbursements Automation

Create recurring funding award disbursements from the funding award page. Set up a quick action to run the Create Recurring Funding Disbursements flow.

1. From Setup, in the Quick Find box, enter Process Automation, and then select **Flows**.
2. Click **New Flow**, search for Recurring, and select the **Create Recurring Funding Disbursements** flow template.
    
    Use the template and not an existing copy of the flow.
3. Customize the Preview Funding Disbursements flow screen element to customize the disbursements creation to your business needs.
    1. In the **Preview Funding Disbursements Data Table** screen element, keep the default record collection of NewDisbursementRecords or select a different records collection.
    2. Set the table edit mode and the row selection method.
        
        Despite setting the table edit mode to edit, if users don't have edit access on the record, they can't save the records at the end of the flow.
        
        If you don’t set the minimum and maximum rows, the number of records that you can create is unlimited.
    3. Under Table Columns, set or reorder the column headers that you want to include in the funding disbursement creation.
        
        For example, to create disbursement records that include the funding award ID and scheduled date, add those columns to the Table Columns list.
    4. Under Advanced, you can keep or change the default output values that are stored as the Record Collection and the Selected Rows Collection.
4. Save as a new flow and activate it.
5. From Setup, in the Object Manager, go to the Funding Award object and select **Buttons, Links, and Actions**.
6. Click **New Action**.
7. Create the action to run the customized Create Recurring Funding Disbursements flow.
    1. Select **Flow** as the action type.
    2. Select your customized flow.
    3. Make sure that **None** is the standard label type.
    4. Enter Create Recurring Disbursements as the label.
        
        The name field populates based on your label entry.
    5. Save your work.
8. In Setup, search for and select Lightning App Builder, or go to a Funding Award page, and edit the page in the Lightning App Builder.
9. Select the **Highlights Panel** component at the top of the page. If you see Upgrade to Dynamic Actions, click **Upgrade Now**, select **Migrate**, and select the page layout whose actions you want to keep.
    
    For example, select **Funding Award Layout**.
10. Add the Create Recurring Disbursements action to the Highlights Panel component.
11. Save your changes.

## Create Recurring Funding Award Disbursements

Provide timely and accurate funding award disbursements by quickly and easily creating recurring funding award disbursements from the Funding Award page.

1. On any funding award page, under Funding Disbursements, click **New**.
    
    Previously created funding awardsdisbursements are listed under the Funding Disbursements section of the Create Recurring Disbursements window.
2. Enter the disbursement schedule details, and click **Save**.
    
    The amount is the total to distribute. Salesforce splits that amount evenly across the number of disbursements.
3. To schedule disbursements and add budget allocations for each disbursement, click **Schedule Disbursements**.
    1. After you set a disbursement schedule, click **Next**.
    2. Preview the disbursements and to add budget allocations, select **Add new budget allocations for these disbursements**.
    3. Click **Create Disbursements**.
4. Click **Finish**.