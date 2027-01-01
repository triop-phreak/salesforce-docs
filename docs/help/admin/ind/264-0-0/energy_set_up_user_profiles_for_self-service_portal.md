---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7385d33738a480b1f0cf78efc42866b2f1601bd93a6c12affc454adf7e839c3b
title: Set Up User Profiles for Self-Service Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_set_up_user_profiles_for_self-service_portal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_set_up_user_profiles_for_self-service_portal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd4cc0bdccc1a90914d10e220131bdd5495c1d0fc5cf6d9e4fe2f744e9edfe08
description: Set up the System Administrator and Customer profiles for the Self-Service Portal to define the data, objects, and features they can access.
products:
  - Energy and Utilities
release: "264"
---
# Set Up User Profiles for Self-Service Portal

Set up the System Administrator and Customer profiles for the Self-Service Portal to define the data, objects, and features they can access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Energy and Utilities Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41628e76">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e76 ">To create user profiles and users:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e76 ">Energy &amp; Utilities Objects for Experience Cloud Users</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e76 ">To assign permission sets:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e76 ">
                <p>Assign Permission Sets</p>
                <p>AND</p>
                <p style="margin-bottom:0;">View Setup and Configuration</p>
              </td>

            </tr>
          </tbody>
        </table>

## Create the Administrator Role

Assign the administrator role to yourself to set up and customize the Self-Service Portal.

1. From Setup, in the Quick Find box, enter Roles, and then select **Roles**.
2. Click **Set Up Roles**.
3. Under Your Organization's Role Hierarchy, click **Add Role**.
4. Enter a name and label for the role.
    
    For example, enter Admin.
5. Save your changes.
6. In the Quick Find box, enter Users, and then select **Users**.
7. Select your user name.
8. Click **Edit**.
9. In Role, select the role that you created.
    
    For example, select **Admin**.
10. Save your changes.

## Assign Permission Sets

Assign these permission sets to the admin users to use the Self-Service Portal.

- Program and Benefit Management Access
- Outcome Management
- EAndU Cloud Program Access
- EAndU Cloud Usage Impact Access
- Omnistudio Admin
- Product Catalog Management Designer
- Energy & Utilities Cloud Billing Account
- Industry Service Excellence

To assign permission sets, see [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US&type=5).

## Create an Experience Cloud User

Create an Experience Cloud profile that a sample customer user can use to log in to the Self-Service Portal.

To know more about managing external users for Experience Cloud sites, see [Manage External Users](https://help.salesforce.com/s/articleView?id=platform.networks_external_users.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. For the Customer Community User, click **Clone**.
3. Set a profile name.
    
    For example, set the profile name to Energy Utilities Customer User.
4. Save your changes.

## Allow the Experience Cloud User to Run Flows

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Click the profile that you created.
    
    For example, click **Energy Utilities Customer User**.
3. Click **Edit**.
4. Under General User Permissions, select **Run Flows**.

## Create an Account and a Contact

1. From the App Launcher, find and select **Accounts**.
2. Click **New**.
3. Enter the details of a sample account, and save your changes.
4. In the account that you created, click **New Contact**.
5. Enter the details of a sample contact, select the account that you created, and save your changes.

## Sharing Settings for Self-Service Portal Objects

Review the organization-wide default sharing settings to understand the minimum level of access for each object in Energy and Utilities Cloud. You can extend the default level of access to your users, both internal and external. You can also use permission sets, sharing rules, role hierarchies to fine-tune access beyond the default options.

Review the recommended level of access for both internal and external users for the Self-Service Portal. These are suggestions only—your organization may have different security model requirements. Check with your system administrator or implementation partner for help and advice about sharing settings.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41628e514">Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41628e517">Recommended Minimum Level of Access</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e514 ">Account and Contract</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e517 ">
                  <p>Internal: Public Read/Write</p>
                  <p style="margin-bottom:0;">External: Private</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e514 "> Contact </td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e517 ">
                  <p>Internal: Public Read/Write</p>
                  <p style="margin-bottom:0;">External: Private</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e514 ">Product</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e517 ">
                  <p>Internal: Public Read Only</p>
                  <p style="margin-bottom:0;">External: Public Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e514 ">Case</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e517 ">
                  <p>Internal: Public Read/Write</p>
                  <p style="margin-bottom:0;">External: Private</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e514 ">Omni Process</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e517 ">
                  <p>Internal: Public Read Only</p>
                  <p style="margin-bottom:0;">External: Public Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e514 ">Omni UI Card</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e517 ">
                  <p>Internal: Public Read Only</p>
                  <p style="margin-bottom:0;">External: Public Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e514 ">Omni Data Transformation</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e517 ">
                  <p>Internal: Public Read Only</p>
                  <p style="margin-bottom:0;">External: Public Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e514 ">Program</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e517 ">
                  <p>Internal: Public Read Only</p>
                  <p style="margin-bottom:0;">External: Public Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e514 ">Program Product</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e517 ">
                  <p>Internal: Public Read Only</p>
                  <p style="margin-bottom:0;">External: Public Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e514 ">Benefit Type</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e517 ">
                  <p>Internal: Public Read Only</p>
                  <p style="margin-bottom:0;">External: Public Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e514 ">Application Form Template</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e517 ">
                  <p>Internal: Public Read Only</p>
                  <p style="margin-bottom:0;">External: Public Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e514 ">Program Application Form Template</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e517 ">
                  <p>Internal: Public Read Only</p>
                  <p style="margin-bottom:0;">External: Public Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e514 ">Authorization Application Place</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e517 ">
                  <p>Internal: Public Read/Write</p>
                  <p style="margin-bottom:0;">External: Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e514 ">Individual Application</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e517 ">
                  <p>Internal: Public Read/Write</p>
                  <p style="margin-bottom:0;">External: Private</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e514 ">Program Enrollment</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e517 ">
                  <p>Internal: Public Read Only</p>
                  <p style="margin-bottom:0;">External: Private</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e514 ">Action Plan</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e517 ">
                  <p>Internal: Public Read Only</p>
                  <p style="margin-bottom:0;">External: Private</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e514 ">Action Plan Template</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e517 ">
                  <p>Internal: Public Read Only</p>
                  <p style="margin-bottom:0;">External: Private</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e514 ">Usage Impact Factor</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e517 ">
                  <p>Internal: Public Read Only</p>
                  <p style="margin-bottom:0;">External: Private</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e514 ">Usage Impact Group</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e517 ">
                  <p>Internal: Public Read Only</p>
                  <p style="margin-bottom:0;">External: Private</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e514 ">Usage Impact Group Version</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e517 ">
                  <p>Internal: Public Read Only</p>
                  <p style="margin-bottom:0;">External: Private</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e514 ">Attribute Definition</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e517 ">
                  <p>Internal: Public Read Only</p>
                  <p style="margin-bottom:0;">External: Public Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e514 ">Attribute Picklist</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e517 ">
                  <p>Internal: Public Read Only</p>
                  <p style="margin-bottom:0;">External: Public Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e514 ">Attribute Category</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e517 ">
                  <p>Internal: Public Read Only</p>
                  <p style="margin-bottom:0;">External: Public Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e514 ">Attribute Category Attribute</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e517 ">
                  <p>Internal: Public Read Only</p>
                  <p style="margin-bottom:0;">External: Public Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e514 ">Product Classification</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e517 ">
                  <p>Internal: Public Read Only</p>
                  <p style="margin-bottom:0;">External: Public Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e514 ">Product Classification Attribute</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e517 ">
                  <p>Internal: Public Read Only</p>
                  <p style="margin-bottom:0;">External: Public Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e514 ">Billing Account</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e517 ">
                  <p>Internal: Public Read/Write</p>
                  <p style="margin-bottom:0;">External: Public Read/Write</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e514 ">Energy Service Agreement</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e517 ">
                  <p>Internal: Public Read/Write</p>
                  <p style="margin-bottom:0;">External: Private</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e514 ">Service Point</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e517 ">
                  <p>Internal: Public Read Only</p>
                  <p style="margin-bottom:0;">External: Public Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e514 ">Location</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e517 ">
                  <p>Internal: Public Read Only</p>
                  <p style="margin-bottom:0;">External: Public Read Only</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e514 ">Unit of Measure</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e517 ">
                  <p>Internal: Public Read Only</p>
                  <p style="margin-bottom:0;">External: Private</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e514 ">Benefit Assignment</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e517 ">
                  <p>Internal: Public Read Only</p>
                  <p style="margin-bottom:0;">External: Private</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e514 ">Expression Set</td>

                <td data-label="Recommended Minimum Level of Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d41628e517 ">
                  <p>Internal: Public Read Only</p>
                  <p style="margin-bottom:0;">External: Private</p>
                </td>

              </tr>
            </tbody>
          </table>