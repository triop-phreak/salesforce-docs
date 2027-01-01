---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 112920ffa5540304f6b7c7b5d0db52d4ecdef7c5ace44e1a48c610f84ed48dd8
title: View Sharing Overrides
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/security_sharing_overrides.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.security_sharing_overrides.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8eae1c49b0dc2b1ecbe3c7515abb13d050399733c3f4b9428e154fb9d440f430
description: When you select an object in the Sharing Settings page, the page includes a Sharing Overrides related list, which shows any profiles that ignore sharing settings for that object.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# View Sharing Overrides

When you select an object in the Sharing Settings page, the page includes a Sharing Overrides related list, which shows any profiles that ignore sharing settings for that object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7551e79">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7551e79 ">To view sharing overrides:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7551e79 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note The Sharing Overrides list doesn't show permissions granted through permission sets, which may also override sharing settings for an object.

1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
2. Select an object from the Manage Sharing Settings For list.
    
    For each profile, the list specifies the permissions that allow it to override sharing settings. The View All Data and Modify All Data permissions override sharing settings for all objects in the organization, while the object permissions View All Records and Modify All Records override sharing settings for the named object.

To override sharing settings for specific objects, you can create or edit permission sets or profiles and enable the View All Records and Modify All Records object permissions. These permissions provide access to all records associated with an object across the organization, regardless of the sharing settings. Before setting these permissions, compare the different ways to control data access.

For example, you have the organization-wide default for opportunities set to Private. However, the whole Sales Operations team, which has members in multiple different roles, must see all opportunities. You create a permission set with the View All Records permission on opportunities and assign it to these users.

#### See Also

- [“View All” and “Modify All” Permissions Overview](https://help.salesforce.com/s/articleView?id=platform.users_profiles_view_all_mod_all.htm&release=264.0.0&type=5 "The “View All” and “Modify All” permissions ignore sharing rules and settings, allowing administrators to grant access to records associated with a given object across the organization. “View All Records” and “Modify All Records” can be better alternatives to the “View All Data” and “Modify All Data” permissions.")
- [Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&release=264.0.0&type=5 "A permission set is a collection of settings and permissions that give users access to various tools and functions. Permission sets extend users’ functional access without changing their profiles and are the recommended way to manage your users’ permissions.")
- [Profiles](https://help.salesforce.com/s/articleView?id=platform.admin_userprofiles.htm&release=264.0.0&type=5 "Profiles define default settings for users. When you create users, you assign a profile to each one.")