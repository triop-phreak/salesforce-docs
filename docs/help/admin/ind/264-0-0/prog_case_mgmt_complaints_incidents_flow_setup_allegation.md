---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a2aaed7c3ae1183f32f4e5b926bdefa47926bffdfd289514257f4e6b671c891
title: Set Up the Add Allegation Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_complaints_incidents_flow_setup_allegation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_complaints_incidents_flow_setup_allegation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a28cdff8f51909f14eb38049f6502f544c525f7ff319098fe356a5dc1f2e9e1a
description: Customize the Omniscript flow that adds allegations to a public complaint, and configure the button that users click to start the flow.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Set Up the Add Allegation Flow

Customize the Omniscript flow that adds allegations to a public complaint, and configure the button that users click to start the flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_complaints_incidents_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Complaint Management. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17496e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17496e61 ">To create, edit, and activate Omniscripts: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17496e61 ">Omnistudio Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17496e61 ">To access the Assessment object:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17496e61 ">
              <p>Industries Assessment permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17496e61 ">To access the Public Complaint object:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17496e61 ">
              <p>Complaints Management Access permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17496e61 ">To create custom buttons or links and to edit page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17496e61 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

## Customize the Add Allegation Omniscript Template

Customize the add allegation Omniscript to work with your assessment questions and categories.

1. From the App Launcher, find and select **Omniscripts**.
2. Expand **SPCM/Add Allegation**, and then select **AddAllegation (Version 1)**.
3. Click **New Version**.
4. Edit the template to accommodate your complaint intake assessment question categories and Omniscript forms. See [Customize the Complaint Intake Guided Flow Template](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_complaints_incidents_flow_setup_intake.htm&release=264.0.0&type=5 "Add your assessment question category Omniscripts to the Complaint Intake Omniscript template.").
5. Preview your work, and then activate the Omniscript.

## Configure the Add Allegation Button

Enable users to open the add allegation guided flow from the Assessments related list on public complaint records.

1. To create the button, from Setup, in Object Manager, select **Assessment**.
2. Click **Button, Links, and Actions**, and then click **New Button or Link**.
3. Specify these details.
    1. Enter Add Allegation as the label, and then press Tab to populate the API name.
    2. Select **List Button** as the display type.
    3. Select **Display in existing window with sidebar** as the behavior.
    4. Select **URL** as the content source.
    5. In the field formula box, enter the URL for the active AddAllegation Omniscript followed by an ampersand and the contextId for the target object, Assessment.
        
        To get the URL, in Omnistudio, go to the active AddAllegation Omniscript, and in the highlights panel, click ![Downward-pointing triangle](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/program_case_management/images/prog_case_mgmt_show_more_icon.png), and then select **How To Launch**. Look for the Lightning URL. The formula looks like this: `[Lightning-URL]&c__ContextId={!Assessment.Id}`
4. Save your work.
5. Add the button to the Assessments related list for public complaints.
    1. In Object Manager, select **Public Complaint**.
    2. Click **Page Layouts**, and then click **Public Complaint Layout**.
    3. Select **Related Lists**.
    4. If necessary, add **Assessments** to the related lists.
    5. In Assessments, click ![Single wrench icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/program_case_management/images/prog_case_mgmt_related_list_properties_icon.png).
    6. Expand **Buttons**, and then add **Add Allegation** to the Selected Buttons list.
    7. Save your work.