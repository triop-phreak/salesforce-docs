---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87ac046407a21f2a6ec7924ec466d30abb28da82bb781aeba8e173b9214e8736
title: Add Care Team Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_integrated_care_management_add_care_team.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_integrated_care_management_add_care_team.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25f0c9585e581148c82838143ccbda635a5d7b0163ecb8c16f487cd7a313d8a3
description: A patient or member’s care team is responsible for executing the interventions assigned in their care plan. You can assign a care team to a care plan by going to its Case record and adding case team members there.
products:
  - Health
release: "264"
---
# Add Care Team Members

A patient or member’s care team is responsible for executing the interventions assigned in their care plan. You can assign a care team to a care plan by going to its Case record and adding case team members there.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d106502e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d106502e66 ">To add a care team member</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106502e66 ">Create permission on Case Team and Case Team Member</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106502e66 ">Read and View All Records permissions on Case Team Role</td>

          </tr>
        </tbody>
      </table>

Before you start, make sure that your Salesforce org has the necessary Case Team Roles defined for your care plans. If those roles aren’t defined, talk to your Salesforce admin for help.

1. Navigate to the patient account, case, or clinical service request record page and go to the care plan interface.
    
    If you can’t find the Integrated Care Management UI, talk to your Salesforce admin for help.
2. From the component, click the case number corresponding to a care plan to go to its Case record.
3. Go to the Related tab and click **Add Member** on the Case Team related list.
4. Select a member for the care team and specify their role.
5. Save your selection.
6. Repeat these steps till you’ve added all the members of the care team.

Now, let’s delegate interventions to members of the care team.