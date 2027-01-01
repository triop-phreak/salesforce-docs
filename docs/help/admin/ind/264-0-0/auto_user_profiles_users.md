---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ad8371fd666406dd99d4906683bba1846ed074fe167cb956dbc5d513cea26e7
title: Create User Profiles and Users for Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_user_profiles_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_user_profiles_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0eaf51b23e8eaffc82f1a934057f85dfd57f490d3b89429a7dd1505446918871
description: Profiles define how users access objects and data, and what they can do within the application. Each person who uses the application is a User record. Automotive Cloud doesn't provide default profiles but you can clone any standard profile and customize it as required. You could create role-specific profiles, such as Dealer Sales Executives for all sales executives in a dealership. Keep in mind that each user can only be assigned one profile.
products:
  - Automotive
release: "264"
---
# Create User Profiles and Users for Automotive Cloud

Profiles define how users access objects and data, and what they can do within the application. Each person who uses the application is a User record. Automotive Cloud doesn't provide default profiles but you can clone any standard profile and customize it as required. You could create role-specific profiles, such as Dealer Sales Executives for all sales executives in a dealership. Keep in mind that each user can only be assigned one profile.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57921e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57921e66 ">To create user profiles and users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57921e66 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

1. To create or clone a profile, see [Profiles](https://help.salesforce.com/s/articleView?id=platform.admin_userprofiles.htm&type=5&language=en_US).
    
    We recommend you clone the Standard User profile and customize the permissions as required.
2. Click **Edit**, then scroll to the Standard Object Permissions section.
3. Specify the object permissions.
    
    We recommend you provide your users at least Read access on all Automotive Cloud objects. For a list of objects, see the [Automotive Cloud Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/dev_guide.htm).
4. Save your changes.
5. In the Custom App Settings section, select **Visible** for at least the following apps:
    - Automotive
    - Service Console for Automotive
    - Partner Visits
    - Warranty Lifecycle Management
6. Save your changes.
7. To add a user, from Setup, in the Quick Find box, enter Users, and then select **Users**.
8. Click **New User**.
9. Select a Profile, which specifies the user’s minimum permissions and access settings.
10. Select a Role.
11. Select a User License, such as Salesforce, Chatter External, or Salesforce Platform.
    
    The user license determines which profiles are available for the user.
12. To enable users get access to Salesforce Knowledge articles in the service console, enable **Knowledge User** for every user needing access to articles.
13. Fill out other details as required, and save your changes.