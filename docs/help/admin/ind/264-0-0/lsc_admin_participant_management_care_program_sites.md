---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52b662428c172d73ac246957582566142c853e4cca752ae1c22cc808aae1c737
title: Create Care Program Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_participant_management_care_program_sites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_care_program_sites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84b88ede251db0058b7b53434aef1ae8394bef6120d72fed684571debde4d123
description: Stores the name, related care program, and healthcare facility of the care program site. Use this information to manage and track specific details of the care program site within clinical trials.
products:
  - Life Sciences
release: "264"
---
# Create Care Program Sites

Stores the name, related care program, and healthcare facility of the care program site. Use this information to manage and track specific details of the care program site within clinical trials.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud and the Participant Enrollment Add-On license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d165826e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d165826e64 ">To add and manage data for clinical trials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d165826e64 ">
              <p style="margin-bottom:0;">Clinical Trial Manager</p>
            </td>

          </tr>
        </tbody>
      </table>

To learn more about fields and values, refer to [CareProgramSite](https://developer.salesforce.com/docs/atlas.en-us.life_sciences_dev_guide.meta/life_sciences_dev_guide/sforce_api_objects_careprogramsite.htm).

1. From the App Launcher, find and select **Care Program Sites**.
2. Click **New**, and enter the name of the care program site.
3. Select the related care program for this care program site.
4. Select the healthcare facility associated with the care program site, if necessary.
5. Select the location associated with the care program site.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Make sure that the latitude and longitude fields on the location object associated with the care program site object are populated. If these fields aren't populated, searches for care program sites don't return any results.
6. Select the status of the care program site, if necessary.
7. Save your changes.

#### See Also

- [Set Up Experience Cloud Site for Participant Management](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_setup_experience_cloud.htm&release=264.0.0&type=5 "Provide a seamless experience for candidates who wish to participate in clinical trials using Experience Cloud. You can help your users build an engaging site that features the Criteria-Based Search and Filter widget, which enables candidates to easily find trials that match their criteria and start the prescreening and registration process. You can create multiple sites within your organization for different purposes and transition between them effortlessly.")
- [Create Guest Users Sharing Rules in Participant Management](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_guest_user_sharing_rules.htm&release=264.0.0&type=5 "A guest user sharing rule is a special type of criteria-based sharing rule that you use to grant record access to unauthenticated guest users. Guest user sharing rules can grant only Read-Only access.")