---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2334a7e539848745addd68715c72889c8093709464eed99e54d10ed31232da08
title: Set Up the Create Case from Complaint Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_complaints_incidents_flow_setup_case.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_complaints_incidents_flow_setup_case.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3fd72010200673e4984df30c18ed7a66de8651ae00f827dffe403ce6ba531ec
description: Configure the button that users click to start the Omniscript flow to create a case from a public complaint.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Set Up the Create Case from Complaint Flow

Configure the button that users click to start the Omniscript flow to create a case from a public complaint.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_complaints_incidents_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Complaint Management. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11061e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11061e61 ">To access the Public Complaint object:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11061e61 ">
              <p>Complaints Management Access permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11061e61 ">To create custom buttons or links and to edit page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11061e61 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Cases track the response to a reported incident or concern. Case managers create cases, prioritize them, and assign caseworkers to investigate the issue. If appropriate, caseworkers or other staff members create care plans to support the individual through their situation.

So that case managers can quickly create cases based on complaints, add a custom button to public complaint record pages that uses an Omniscript to create a case related to the complaint. The Omniscript is preconfigured. Activate it, create a custom button for it, and add the button to the Public Complaint page layout.

## Activate the Create New Case Omniscript

Activate the Omniscript that enables users to create a case from a complaint by using a guided flow.

1. From the App Launcher, find and select **Omniscripts**.
2. Expand **SPCM/CreateNewCase**, and then select **Create New Case (Version 1)**.
3. Click **New Version**, and then click **Activate Version**.

## Configure the Create Case Button

Enable users to open the create new case guided flow from public complaint records.

1. To create the button, from Setup, in Object Manager, select **Complaint Participant**.
2. Click **Button, Links, and Actions**, and then click **New Button or Link**.
3. Specify these details.
    1. Enter Create Case as the label, and then press Tab to populate the API name.
    2. Select **Detail Page Button** as the display type.
    3. Select **Display in new window** as the behavior.
    4. Select **URL** as the content source.
    5. In the field formula box, enter the URL for the active Create New Case Omniscript followed by an ampersand and the contextId for the target object, Public Complaint.
        
        To get the URL, in Omnistudio, go to the active Create New Case Omniscript and, in the highlights panel, click ![Downward-pointing triangle](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/program_case_management/images/prog_case_mgmt_show_more_icon.png), and then select **How To Launch**. Look for the Lightning URL. The formula looks like this: `[Lightning-URL]&c__ContextId={!PublicComplaint.Id}`
4. Save your work.
5. Add the button to public complaint record pages.
    1. Click **Page Layouts**, and then click **Public Complaint Layout**.
    2. Select **Buttons**, and then drag **Create Case** to the Salesforce Mobile and Lightning Experience Actions section of the page.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/images/icon_note.png)
        
        Note If necessary, click ![Wrench icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/program_case_management/images/prog_case_mgmt_icon_global_publisher_override.png) to override the global publisher layout.
    3. Save your work.