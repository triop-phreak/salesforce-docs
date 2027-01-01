---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dce5f490549319a990a943ef94e5188272b43af67c7c7c33f3f96efffaf70637
title: "App Quick Start: Next Steps for Configuring Apps in Salesforce Classic"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/apps_classic_next_steps.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.apps_classic_next_steps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f87cdf2f53c6bbc93852cd731f5f8ea7d5ca5e555d39404fc69f2b11d4baf79
description: After you've created a basic working app with app quick start in Salesforce Classic, build out the app with more objects and fields, define its access settings, and add users to share your app with them.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# App Quick Start: Next Steps for Configuring Apps in Salesforce Classic

After you've created a basic working app with app quick start in Salesforce Classic, build out the app with more objects and fields, define its access settings, and add users to share your app with them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d224661e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d224661e82 ">To create objects, tabs, fields, and validation rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d224661e82 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d224661e82 ">To create users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d224661e82 ">Manage Internal Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d224661e82 ">To create profiles and permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d224661e82 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. Build out your app with the basic components used in apps.
    
    - Create objects, which are custom database tables that allow you to store information specific to your app.
    - Create tabs that are associated with the objects you've created.
    - For each object, create fields to store the information that's important to your org.
    - Create validation rules, which verify that the data users enter meets the standards you specify before they save a record.
    
    For quick shortcuts to these tools, use the [Lightning Platform quick access menu](https://help.salesforce.com/s/articleView?id=platform.setup_quick_access_menu.htm&release=264.0.0&type=5 "The quick access menu offers handy shortcuts to customization features."), which is available from object list view pages and record detail pages.
2. Create user profiles or permission sets. These are collections of settings and permissions that determine what users can do in an app.
3. Specify the types of access that users will have to the app.
    1. Make your app visible using profiles or permission sets.
    2. Make your object tabs visible.
    3. Set the object permissions for the objects you created.
4. Add users to your org. When adding users, be sure to assign them the appropriate profiles or permission sets you created so they can access your app.

#### See Also

- [Create Apps in Salesforce Classic with App Quick Start](https://help.salesforce.com/s/articleView?id=platform.apps_classic_quick_create.htm&release=264.0.0&type=5 "App quick start is a fast way to create a basic Classic app in just one step.")
- [Salesforce App Considerations](https://help.salesforce.com/s/articleView?id=platform.apps_considerations.htm&release=264.0.0&type=5 "Keep these considerations in mind when working with apps in either Lightning Experience or Salesforce Classic.")