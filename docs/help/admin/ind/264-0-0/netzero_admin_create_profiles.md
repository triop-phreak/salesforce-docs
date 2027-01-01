---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b376e074bba7ab83e92085696d1bc07997c7ecc36c0e1af10c2eaea739aaf704
title: Create Net Zero Cloud Profiles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_create_profiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_create_profiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd6285a6dec5e6970caad08ac312964350e1e8e5c23e56ad262658c619845e75
description: A profile defines how users access objects and data and what they can do in the app. Typically Net Zero Cloud profile names reflect the role of the user. Assign users a profile based on their role. To assign permissions specific to Net Zero Cloud, clone an existing Salesforce Standard User profile and assign the corresponding permission sets to users.
products:
  - Net Zero
release: "264"
---
# Create Net Zero Cloud Profiles

A profile defines how users access objects and data and what they can do in the app. Typically Net Zero Cloud profile names reflect the role of the user. Assign users a profile based on their role. To assign permissions specific to Net Zero Cloud, clone an existing Salesforce Standard User profile and assign the corresponding permission sets to users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15639e81">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15639e81 ">To create profiles and permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15639e81 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

Net Zero Cloud uses these roles.

- Net Zero Cloud Manager, who creates and updates records, and modifies CRM Analytics dashboards
- Net Zero Cloud Admin, who has the same permissions as the Cloud Manager but also manages reference data, configures fuel types, and uploads business metrics data to run What-if analyses
- Net Zero Cloud Auditor, who reviews the data in the objects and reports, views CRM Analytics dashboards, and collaborates with Net Zero Cloud teams using Chatter during the verification process

See [Key Roles in Net Zero Cloud](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_key_roles_in_net_zero_cloud.htm&type=5&language=en_US).

To create a profile:

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Click **New Profile**.
3. For the existing profile, select **Standard User**.
4. For the profile name, enter Net Zero Cloud Manager.
5. Save your changes.
6. Depending on the user interface you’re using, do one of these.
    - Enhanced profile user interface—Click **Assigned Apps**, and then click **Edit**.
    - Original profile user interface—Click **Edit**, and then go to the Custom App Settings section.
7. Select **Net Zero** as the default app.
8. Save your changes.
9. Repeat these steps for the Net Zero Cloud Admin and Net Zero Cloud Auditor profiles.