---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbd56fab543e47dca8adfeed6b4736ee382e638b4713660e0fd61643afcf1c76
title: Automatically Create Recurring Funding Award Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/gmrk_create_recurring_funding_award_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.gmrk_create_recurring_funding_award_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 782e9cb1edfa403f29596ae3fd1485555188bbcc5066efd83e74606512eb4b42
description: Reduce manual effort and errors by automatically creating recurring funding award requirements.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Automatically Create Recurring Funding Award Requirements

Reduce manual effort and errors by automatically creating recurring funding award requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d930e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d930e69 ">To create and edit funding awards and related records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d930e69 ">Grantmaking Manager permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d930e69 ">To use funding awards in Experience Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d930e69 ">Grantmaking for Experience Cloud permission set</td>

          </tr>
        </tbody>
      </table>

## Set Up Recurring Funding Award Requirements Automation

Create recurring funding award requirements from the funding award page. Set up a quick action to run the Create Recurring Funding Award Requirements flow.

1. From Setup, in the Quick Find box, enter Process Automation, and select **Flows**.
2. Click **New Flow**, search for Recurring, and select the **Create Recurring Funding Award Requirements** flow template.
    
    Use the template and not an existing copy.
3. Customize the Preview Funding Award Requirements flow screen element to customize the requirements creation to your business needs.
    1. In the Preview Funding Award Requirements Data Table screen element, keep the default record collection of FundingAwardRequirementsRecords or select a different records collection.
    2. Set the table edit mode and the row selection method.
        
        Despite setting the table edit mode to edit, if users don't have edit access on the record, they can't save the records at the end of the flow.
        
        If you don’t set the minimum and maximum rows, the number of records that you can create is unlimited.
    3. Under Table Columns, set or reorder the column headers that you want to include in the funding requirement creation.
        
        For example, to create requirement records that include the funding award ID and due date, add those columns to the Table Columns list.
    4. Under Advanced, you can keep or change the default output values that are stored as the Record Collection and the Selected Rows Collection.
4. Save as a new flow and activate it.
5. In Setup, from the Object Manager, go to the Funding Award object and select **Buttons, Links, and Actions**.
6. Click **New Action**.
7. Create the action to run the customized Create Recurring Funding Award Requirements flow.
    1. Select **Flow** as the action type.
    2. Select your customized flow.
    3. Make sure that **None** is selected as the standard label type.
    4. Enter Create Recurring Requirements as the label.
        
        The name field populates based on your label entry.
    5. Save your work.
8. In Setup, search for and select **Lightning App Builder**, or go to a funding award page, and edit the page in the Lightning App Builder.
9. Select the **Highlights Panel** component. If you see Upgrade to Dynamic Actions, click **Upgrade Now**, select **Migrate**, and then select the page layout whose actions you want to keep.
    
    For example, select **Funding Award Layout**.
10. Add the Create Recurring Requirements action to the Highlights Panel component.
11. Save your changes.

## Create Recurring Funding Award Requirements

Provide timely and accurate funding award requirements by quickly and easily creating recurring funding award requirements from the Funding Award page.

1. On the funding award page, in the Funding Award Requirements section, click **Create Requirements**.
    
    Previously created requirements are listed in the Funding Award Requirements section.
2. Enter the requirement schedule details and click **Save**.
    
    The requirements are shown in the preview table.
3. To create a requirement schedule, click **Create Requirements**.
    
    The funding award requirements are previewed and shown in a table.
4. Click **Next**.
5. Click **Create Requirements**, and then **Finish**.