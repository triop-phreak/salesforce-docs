---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e1ab4c706c628bc568d7a09d31cb35fa55061d452cc717dba79faa4fc7cc855
title: Set Up the Edit Referral Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_case_referral_intake_flows_setup_edit_referral.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_case_referral_intake_flows_setup_edit_referral.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c106e839fc412d739edd656fa8e424fd3e8edb69ca950700703c1ed7633cea53
description: Activate the Omniscript for editing a referral by using a guided flow, and configure the button that users click to start the flow.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Set Up the Edit Referral Flow

Activate the Omniscript for editing a referral by using a guided flow, and configure the button that users click to start the flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_case_referral_intake_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Case Referral Intake. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17219e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17219e61 ">To access the Referral object:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17219e61 ">
              <p>Case Referral permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17219e61 ">To create custom buttons or links and to edit page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17219e61 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Use the edit referral Omniscript guided flow to edit the details of an unsubmitted referral, including the client name and contact information, referrer name and contact information, comments, and type. You can also use it to add notes and supporting documentation. The Omniscript doesn’t require customization, but you must activate it. Then, configure the button that starts the flow.

## Activate the Edit Referral Omniscript

Activate the Omniscript that enables users to edit a referral by using a guided flow.

1. From the App Launcher, find and select **Omniscripts**.
2. Expand **SPCM/EditReferral**, and then select **Edit a Referral (Version 1)**.
3. Click **New Version**, and then click **Activate Version**.

## Configure the Edit Referral Button

Enable users to open the edit referral guided flow from referral record pages.

1. To create the button, from Setup, in Object Manager, select **Referral**.
2. Click **Button, Links, and Actions**, and then click **New Button or Link**.
3. Specify these details.
    1. Enter Edit Referral as the label, and then press Tab to populate the API name.
    2. Select **Detail Page Button** as the display type.
    3. Select **Display in existing window with sidebar** as the behavior.
    4. Select **URL** as the content source.
    5. In the field formula box, enter the URL for the active Edit a Referral Omniscript followed by an ampersand and the contextId for the target object, Referral.
        
        To get the URL, in Omnistudio, go to the active Edit a Referral Omniscript and, in the highlights panel, click ![Downward-pointing triangle](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/program_case_management/images/prog_case_mgmt_show_more_icon.png), and then select **How To Launch**. Look for the Lightning URL. The formula looks like this: `[Lightning-URL]&c__ContextId={!Referral.Id}`
4. Save your work.
5. Add the button to referral record pages.
    1. Click **Page Layouts**, and then click **Referral Layout**.
    2. Select **Buttons**, and then drag **Edit Referral** to the Salesforce Mobile and Lightning Experience Actions section of the page.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/images/icon_note.png)
        
        Note If necessary, click ![Wrench icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/program_case_management/images/prog_case_mgmt_icon_global_publisher_override.png) to override the global publisher layout.
    3. Save your work.