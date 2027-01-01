---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb7ae9b16ad5348e1efe9c1cd15e5e1b700a18dff461c05183e0e5127253f934
title: Enroll Individual Participants in Programs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_prog_mgmt_enroll_individuals.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_enroll_individuals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6b7f04c3c10cc4a59c95830d56ab33fcab04b2ae2cf90c23d463775a174366b
description: Use a quick action to add participants to a program. To create a multi-program application or to collect more information from an applicant during the intake process, use the Intake Lightning app instead.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Enroll Individual Participants in Programs

Use a quick action to add participants to a program. To create a multi-program application or to collect more information from an applicant during the intake process, use the Intake Lightning app instead.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Nonprofit Cloud, Public Sector Solutions, and Net Zero Cloud. <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Program Management. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10211e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10211e61 ">To add individuals to programs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10211e61 ">
              <p>Advanced Program Management permission set</p>
              <p>OR</p>
              <p>Education Cloud
                Full Access permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin OR Net Zero Cloud
                Manager permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In the Program Management app navigation menu, select **Programs**.
2. Select a program, and then click **Add Participants**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/images/icon_note.png)
    
    Note A participant can have only one active program enrollment at a time.
3. In Choose Participants from, select **Accounts** or **Contacts**.
4. Select the participants from the list.
    
    To find names in long lists, either search for a specific name, or filter using list views.
5. Save your changes.
    
    For each participant that you add to the program, Salesforce creates a program enrollment record with the default status. If you don't have a default status, the status is set to Applied.