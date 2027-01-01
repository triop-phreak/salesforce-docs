---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b45f2576781c7c393e8ce6399818e3ae6fbbab808eece9643386f5b86827ed86
title: Add Portal Users for Video Visit Self-Service Experience Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_virtual_care_add_users_for_video_visit_self_service_experience_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_virtual_care_add_users_for_video_visit_self_service_experience_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 852ab3c74df25ca705d68adf7e58633daf4ea7dc83feb0c3470d5f5072e04cd7
description: To allow a member to schedule and attend video visits, assign them a license, profile, and permissions.
products:
  - Health
release: "264"
---
# Add Portal Users for Video Visit Self-Service Experience Site

To allow a member to schedule and attend video visits, assign them a license, profile, and permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the
                Customer Community or Customer Community Plus user license</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d190566e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d190566e66 ">To access Health Cloud objects on an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d190566e66 ">Health Cloud for Experience Cloud Sites permission set license</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d190566e66 "> To administer a Health Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d190566e66 ">HealthCloud For Community permission set license </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d190566e66 "> To administer Video Calls:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d190566e66 ">Health Cloud Video Calls permission set</td>

          </tr>
        </tbody>
      </table>

1. From the member's person account record, click the actions dropdown and select **Enable Customer User**.
    
    This creates a Salesforce user record with prefilled details based on the person account record details.
2. Ensure required fields such as First Name, Last Name, Email, and Username contain the correct data.
3. For Role, select **Customer Person Account**.
4. For User License, select **Customer Community Plus** or **Customer Community**.
5. ForProfile, select the custom profile you cloned from the Customer Community Plus User profile.
    
    Use Customer Community Profile for a Customer Community user.
6. Select **Generate new password and notify user immediately** to send the user an email with their login information.
    
    If you opt to notify the user immediately, but the user isn’t a member of any active site, Salesforce doesn’t send the email. Alternatively, you can send a welcome email with the login information by selecting the Send welcome email option when you activate a site.
7. Save your changes.
8. On the User screen, scroll to **Permission Set Assignments**.
9. Click **Edit Assignments**.
10. Assign these permission sets:
    1. Health Cloud Foundation
    2. Health Cloud Appointment Self-Service
    3. Customer Community Plus User or Customer Community User
    4. Benefit Verification for Experience Cloud Sites
    5. Salesforce Scheduler Resource
    6. OmniStudio User
11. Save your changes.