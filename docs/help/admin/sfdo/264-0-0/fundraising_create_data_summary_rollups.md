---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2fff2e4270c677c2e457a67431388dff95c3bebc002a47733f6eaabd1a9f2a59
title: Configure a Data Summary Rollup in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_create_data_summary_rollups.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_create_data_summary_rollups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c096f3281e6ded08e2e24cd6acb2dd1ee29e1d0a30c86d9675d2458f4a185549
description: The Related Records Detail Display is a Lightning App that provides a summarizing component for your data.
products:
  - Nonprofit
release: "264"
---
# Configure a Data Summary Rollup in Nonprofit

The Related Records Detail Display is a Lightning App that provides a summarizing component for your data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10360e40">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d10360e40 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d10360e40 ">
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and
                <strong>Developer</strong> Editions with Nonprofit Cloud
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10360e85">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10360e88">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10360e85 ">To configure a data summary rollup:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d10360e88 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p>Modify All Data</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Fundraising_Admin permission set group</p>
            </td>

          </tr>
        </tbody>
      </table>

The Related Records Detail Display gives you aggregated or summarized data at a glance. An example of this component is the Outreach Summary on an Outreach Source Code or Campaign page in the Fundraising apps. The Outreach Summary shows aggregated data on a campaign. To configure the Related Records Detail Display, choose a home or record page on which to place the component. Then you select an object from which to pull summary data. Lastly, you select and group the specific data you want to show in the rollups.

1. Edit the page you want to add a Related Records Detail Display to.
2. In the Lightning App Builder, drag the Related Records Detail Display component to where you want it to be on the page.
3. For the **Detail Panel Name**, enter a name for the summary.
    
    For example, if you're creating a donation history rollup, name it Donor Giving History.
4. For Related Entity, select the object that you want to build the summary from.
    
    Donor Gift Summary is commonly used.
5. To let users create and edit this summary, select **Allow create and edit**.
6. Click **Add Group** to open the New Group pane.
7. Enter a name for the group that describes the relationship between the fields you're including in the group.
    
    For example, Campaign Summary describes a group of fields that includes Start Date, Gift Count, Response Rate, Actual Cost in Campaign, and Average Gift Amount.
8. Select the fields to include in the group.
    
    Fields can be standard or custom fields. Custom objects aren't supported.
9. To ensure that specific fields appear in the component's preview, drag them to the top of the list.
    
    Fields at the top of the list are prioritized for preview. The width of the component on the page determines the number of fields shown in the preview.
10. Repeat these steps for each group you make.
11. To add a filter to your summary component, open the Set Component Visibility pane and click **Add Filter** to set the filter parameters.
12. Save your work.
13. Activate the page if it's ready. You can also activate the page anytime by editing it.
    
    To make the page visible to users immediately, activate it as an **Org Default** or **App Default**.
    
    If you chose Campaign or Account as the object for this component, activate it as App Default and select the Fundraising apps where you want the component to appear. Campaign and Account home page customizations don't appear if the page is activated as an Org Default.