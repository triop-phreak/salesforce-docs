---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47b5772e498d631eb2c94cb57945e3a42b3f0a08ecfaf087d31d41249e3ada86
title: Give Guest Users Access to Omnistudio Objects for Self-Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_appointment_management_self_scheduling_guest_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_self_scheduling_guest_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c139da4965758cc1e7f956929e323c39dba1132cabf5e6e7b2b12600dd856de
description: Create a custom permission set that gives guest users read-only access to Omnistudio objects. Assign the permission set to guest users and create sharing rules for guest users.
products:
  - Health
release: "264"
---
# Give Guest Users Access to Omnistudio Objects for Self-Scheduling

Create a custom permission set that gives guest users read-only access to Omnistudio objects. Assign the permission set to guest users and create sharing rules for guest users.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d135061e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d135061e66 ">To assign permission sets and object access to users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d135061e66 ">Manage Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d135061e66 ">To create sharing rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d135061e66 ">Manage Sharing</td>

          </tr>
        </tbody>
      </table>

1. Give guest users access to the Omnistudio standard objects.
    
    1. Create an Omnistudio permission set for guest users on an Experience Cloud site.
    2. Assign the Omnistudio permission set to guest users.
    3. Create sharing rules for guest users.
    
    For detailed steps, see [Grant Digital Experience Guest Users Omnistudio Access](https://help.salesforce.com/s/articleView?id=xcloud.os_grant_digital_experience_guest_users_omnistudio_access_7519.htm&type=5&language=en_US). When you create the permission set and sharing rules, add extra permissions as described in the next steps. When you assign the Omnistudio permission set to guest users, no extra steps are needed.
2. In the custom Omnistudio permission set, add the permissions required for Intelligent Appointment Management.
    1. Select the **Enables admin/developer to create new OS/DR/VIP instances** and the **Enables business users to execute OmniScripts, DRs, Cards, etc, in employee facing apps** system permissions.
    2. For the OmniScript Saved Sessions object, select Read and Create permissions.
3. In Setup, go to Sharing Settings to create sharing rules for the Omnistudio objects. Use the **Guest user access, based on criteria** rule type.
    
    | Object | Criteria | Shared With | Access |
    | --- | --- | --- | --- |
    | Omni Data Transformation | API Name not equal to <blank> | Community Site Guest User | Read Only |
    | Omni Process | Name not equal to <blank> AND Active equals True | Community Site Guest User | Read Only |
    | Omni UI Card | Active equals True AND API Name not equal to <blank> | Community Site Guest User | Read Only |

#### See Also

- [Create Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.security_sharing_rules_create.htm&type=5&language=en_US)