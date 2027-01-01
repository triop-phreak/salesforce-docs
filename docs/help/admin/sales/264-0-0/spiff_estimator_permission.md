---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54104c98f4c7e3eef11852876dd4d1560e736d208b573690f4c9b038c0d834e1
title: Give Users Access to Salesforce Spiff Commission Estimator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_estimator_permission.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_permission.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 985cfdd15dd66c993ab48705504b3e4d101ee9b74cc9434516f0f7ee1f08d80c
description: Assign the appropriate permission set license and permission sets to admins and reps who use the Salesforce Spiff Commission Estimator managed package.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Give Users Access to Salesforce Spiff Commission Estimator

Assign the appropriate permission set license and permission sets to admins and reps who use the Salesforce Spiff Commission Estimator managed package.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78196e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78196e76 ">To manage licenses for a Salesforce managed packages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78196e76 ">(Salesforce) Manage Package Licenses</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78196e76 ">To assign Salesforce permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78196e76 ">
              <p>(Salesforce) Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">(Salesforce) View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78196e76 ">To edit Salesforce profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78196e76 ">(Salesforce) Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

## Add Licenses for Spiff Commission Estimator Users

![Manage licenses for the Spiff Commission Estimator managed package](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_estimator_license.png)

1. From Setup, in the Quick Find box, enter Installed Packages, and then select **Spiff Commission Estimator**.
2. In the Allowed Licenses column, verify that you have enough licenses for all Spiff Commission Estimator users. To add licenses, contact Salesforce Customer Support.
3. Click **Manage Licenses**, click **Add Users**, and then add users.

## Assign CPQ Permissions (Quotes Only)

If you plan to use the Spiff Commission Estimator for quotes, first assign Salesforce CPQ permissions. If you plan to use the Spiff Commission Estimator for opportunities only, skip these steps.

1. Assign the Salesforce CPQ License permission set license to each user.
    
    See [Assign a Permission Set License to a User](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_assign.htm&type=5&language=en_US).
2. Assign the Salesforce CPQ User or Salesforce CPQ Admin permission set to each user.
    
    See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US).

## Assign Spiff Commission Estimator Permissions

1. Assign the Spiff Commission User or Spiff Commission Admin permission set each user.
    
    See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US).
2. Turn on Enhanced Profile User Interface.
    
    See [Enable the Enhanced Profile User Interface](https://help.salesforce.com/s/articleView?id=platform.users_profiles_about_enhanced_ui.htm&type=5&language=en_US).
3. Give admin users access to the Spiff Connect tab.
    
    Admins use the Spiff Connect tab for configuring access to third-party connections to Spiff. Ensure that only admins can access the tab.
    
    1. From Setup, in the Quick Find box, enter Profiles, and then select Profiles.
    2. Select **System Administrator** or the custom admin profile you selected when you installed the Spiff Commission Estimator managed package.
    3. Select **Object Settings**.
    4. Select **Spiff Connect**.
    5. Click **Edit**.
    6. For Tab Settings, and select **Tab Hidden**.
    7. Save your changes.