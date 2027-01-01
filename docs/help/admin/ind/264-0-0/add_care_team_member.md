---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06501261ca29a947def646e83082339743fdf7eddaac8fac761366e4171bac4d
title: Add a Member to the Care Team
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/add_care_team_member.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.add_care_team_member.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 665c17ca5997273903cdd0af87a833c3c0eba675d9653f35a5ac8298b98e6cd0
description: The care team is the group of personal and professional caregivers who help a patient complete their care plans. People who work for your organization are considered internal members and have access to more information about the patient. External members, like family and outside providers, have restricted access to the patient’s information based on the sharing rules set up by your admin.
products:
  - Health
release: "264"
---
# Add a Member to the Care Team

The care team is the group of personal and professional caregivers who help a patient complete their care plans. People who work for your organization are considered internal members and have access to more information about the patient. External members, like family and outside providers, have restricted access to the patient’s information based on the sharing rules set up by your admin.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d141203e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d141203e69 ">To add a care team member:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d141203e69 ">
              <p>Health Standard</p>
              <p style="margin-bottom:0;">View Roles and Role Hierarchy</p>
            </td>

          </tr>
        </tbody>
      </table>

When you search for the person you want to add, check both the internal and the external tabs in the middle of the page. The name you want can be on a tab that you’re not currently viewing. If the person doesn’t appear in the results, then you can add a person by creating an external member. If you get an error when you try to create an external user, ask your Salesforce admin to configure Experience settings. They must enable the use of standard external profiles for self-registration and user creation before you can create external users here. Members without access to the Experience site can’t use Chatter to collaborate around the patient’s care team.

1. Go to the All Care Plans subtab.
2. Expand your care plan and go to the Care Team tab.
3. Click the **Actions** button and select **Add Care Team Member**.
4. In the popup window, you can either search for an existing user, or create a user to add to your care team. Don’t forget to assign the care team role for this user.
5. Click **Add**.
6. Repeat steps three to five to add your entire care team.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note Every care team must have a care coordinator.