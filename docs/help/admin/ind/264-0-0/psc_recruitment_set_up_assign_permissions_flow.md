---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2003bd2efabdadc957c33454bdd2b6f9eaa5ec8ab168b9809c63fff3f14d5f84
title: Set Up a Flow to Assign Permissions to Applicants
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_set_up_assign_permissions_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_set_up_assign_permissions_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47016060cc63d36f51360029b006bdb5c0f30a854d8f106de0cfffc52886e936
description: Before job seekers can apply for a job, they must register as applicant users of your career site. Create a flow to assign the required permissions to applicant users following their registration. Start with the Assign Permission Sets to Applicants flow template and customize the flow as required.
products:
  - Public Sector
release: "264"
---
# Set Up a Flow to Assign Permissions to Applicants

Before job seekers can apply for a job, they must register as applicant users of your career site. Create a flow to assign the required permissions to applicant users following their registration. Start with the Assign Permission Sets to Applicants flow template and customize the flow as required.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24443e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24443e60 ">To create a business automation flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24443e60 ">Manage Flows</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **Assign Permission Sets to Applicants**.
3. Update the flow to use the applicant user profile that you created.
    1. To view the Toolbox, click ![The Toggle Toolbox icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/flow_builder_toggle_left_panel_icon.png).
    2. Under Resources, for the constant ApplicantUserProfileName, click ![The Details icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/flow_builder_chevron_right.png), and then click **Edit**.
    3. In Value, enter the name of the profile that you created.
        
        For example, Applicant User.
    4. Save your changes.
4. Click **Save As New Flow**.
5. Enter a label for the flow, such as Assign Applicant Permissions. Press Tab to populate the API name.
6. Save and activate the flow.