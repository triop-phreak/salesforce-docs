---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55fe6f813238ca2179bded3ab8576b7f22af70176741bdf80b2b16b1f227e809
title: Create a New User with SalesforceA
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforcea_create_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforcea_create_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78d30393393077f002a2b73c3d8191c5764d6595c91f3a56892c752f8bdf92bf
description: SalesforceA is scheduled for retirement in all Salesforce orgs as of June 2022. Use SalesforceA on your mobile device to create a new user. Creating a new user is available in SalesforceA for iOS version 3.3 or later.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Create a New User with SalesforceA

SalesforceA is scheduled for retirement in all Salesforce orgs as of June 2022.  Use SalesforceA on your mobile device to create a new user. Creating a new user is available in SalesforceA for iOS version 3.3 or later.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d953e83">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d953e83 ">To use SalesforceA:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d953e83 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

1. From the **Users** page, tap **+**.
2. Enter the user’s name and email address and a unique username in the form of an email address. By default, the username is the same as the email address.
3. Select a User License. The user license determines which profiles are available for the user.
4. Select a profile, which specifies the user’s minimum permissions and access settings.
5. In Professional, Enterprise, Unlimited, Performance, and Developer Editions, select a Role.
6. Select Generate new password and notify user immediately to have the user’s login name and a temporary password emailed to the new user.
7. Tap **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforcea-264-0-0-production-enus/4ec57e0d-fa94-45ee-9b55-73adb15bb3ed/images/icon_note.png)

Note Your _username_ must be unique across all Salesforce orgs. The username must be in the format of an email address, for example, jane@salesforce.com. This email username doesn’t have to work. You _can_ have the same functioning email address associated with your account across orgs—only the _username in the form of an email address_ must remain unique.

![Create User](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforcea-264-0-0-production-enus/4ec57e0d-fa94-45ee-9b55-73adb15bb3ed/salesforcea/images/sfa_create_user.png)

You can create a new user even if you don't have enough user licenses to accommodate one. SalesforceA saves all the fields of your new user, but the user is in an inactive state. To change the state of an inactive user to active, you need to reassign a license from an existing user to your newly created user. For guidelines about creating a new user, see [Guidelines for Adding Users](https://help.salesforce.com/apex/HTViewHelpDoc?id=users_adding_guidelines.htm&language=en_US) in the Salesforce Help for more information.

#### See Also

- [\- SalesforceA for Admins Retirement (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=000364217&type=1&language=en_US)