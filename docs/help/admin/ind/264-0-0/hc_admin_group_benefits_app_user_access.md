---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 677f8c6bfda5958ea4cec08f2e3784387f636d70ff8ec666c6ab6afb5534cb71
title: Give Users Access to the Group Benefits App Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_group_benefits_app_user_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_group_benefits_app_user_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ff3d049791baa041a164fa8a1759e83d5314b68674b5ac8799cf9e86a450bc7
description: Give admins the required permissions to set up the app, and internal insurance sales agents the permissions required to use the app and its components.
products:
  - Health
release: "264"
---
# Give Users Access to the Group Benefits App Components

Give admins the required permissions to set up the app, and internal insurance sales agents the permissions required to use the app and its components.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, the Insurance managed package, and the Insurance Industries Extension managed package</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d101867e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101867e66 ">To assign permission set licenses or permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101867e66 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

1. Assign required permission sets to admin users and standard users.
    
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. Select a user.
    3. Edit permission set assignments.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:50%">
                  <col style="width:50%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101867e132">Type of User</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101867e135">Permission Set Assignments</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Type of User" class="slds-cell-wrap" style="vertical-align:top;" headers="d101867e132 ">Admin user</td>

                    <td data-label="Permission Set Assignments" class="slds-cell-wrap" style="vertical-align:top;" headers="d101867e135 ">
                      <ul>
                        <li>DocGen Designer</li>

                        <li>Health Cloud Foundation</li>

                        <li>Health Group Sales and Administration Package</li>

                        <li>Industries Group Benefits User</li>

                        <li>Insurance Group Benefits Package</li>

                        <li>OmniStudio Admin</li>

                        <li>Rule Engine Designer</li>

                        <li>Rule Engine Runtime</li>

                      </ul>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Type of User" class="slds-cell-wrap" style="vertical-align:top;" headers="d101867e132 ">Standard user</td>

                    <td data-label="Permission Set Assignments" class="slds-cell-wrap" style="vertical-align:top;" headers="d101867e135 ">
                      <ul>
                        <li>DocGen User</li>

                        <li>FSC Insurance</li>

                        <li>Health Cloud Foundation</li>

                        <li>Industries Group Benefits User</li>

                        <li>Insurance Create/Update Census Data</li>

                        <li>Insurance Create/Update Contract</li>

                        <li>Insurance Create/Update Enrollment</li>

                        <li>Insurance Create/Update Group Census Data</li>

                        <li>Insurance Create/Update Group Census Quote</li>

                        <li>Insurance Create/Update Policy</li>

                        <li>Insurance Create/Update Quote</li>

                        <li>Insurance Policy and Claims</li>

                        <li>OmniStudio User</li>

                        <li>Rule Engine Runtime</li>

                      </ul>
                    </td>

                  </tr>
                </tbody>
              </table>
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_tip.png)
    
    Tip For details about managing permissions required for Insurance, see Insurance documentation. You can create permission sets automatically when you install Insurance, or you can create permission sets manually. See [Create Insurance Permission Sets](https://help.salesforce.com/s/articleView?id=ind.insurance_create_insurance_permission_sets.htm&language=en_US) and [Create Insurance Industries Extension Permission Sets](https://help.salesforce.com/s/articleView?language=en_US&id=ind.insurance_create_insurance_industries_extension_permission_sets.htm).
2. Update the Standard User profile with the permissions required for Group Benefits workflows.
    
    To change permissions only for Group Benefits app users, clone the Standard User profile, update permissions in the cloned profile, and then assign the cloned profile to Group Benefits app users.
    
    1. In the Administrative Permissions section, select **View All Profiles**. Without this permission, the enroll members step of the Enrollment OmniScript generates an error when attempting to access the Customer Community user profile.
    2. Assign the Business Rules Engine Runtime permission set to the profile.
3. Assign the required field permissions to users.
    
    1. All users need Read and Edit access for the Contract Name, Source Quote, and Price Book fields in the Contract object.
    2. Partner users need Read and Edit access for the Primary Producer field in the Quote object.
    
    You can assign access through permission sets or profiles. See [Set Field Permissions in Permission Sets and Profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_fls.htm&type=5&language=en_US).