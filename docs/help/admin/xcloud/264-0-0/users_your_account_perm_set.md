---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ad6322bbaa6895da19bed28b52177e142f2f351ceb821b128c7776213233995
title: Give Your Billing Users Free Access to the Your Account App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/users_your_account_perm_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.users_your_account_perm_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d71a4430a13a6788ad7d771ab8961bd9c1bac21ec37c1f583258415fc0f2759
description: Use Identity licenses to give your users access to the Your Account app if they don't need full access to Salesforce. The editions that support the Your Account app include 100 free Identity licenses that can be assigned as needed by the admin. Save your Salesforce licenses for the members of your team who need them.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Give Your Billing Users Free Access to the Your Account App

Use Identity licenses to give your users access to the Your Account app if they don't need full access to Salesforce. The editions that support the Your Account app include 100 free Identity licenses that can be assigned as needed by the admin. Save your Salesforce licenses for the members of your team who need them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance,</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50043e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50043e56 ">To use the Your Account app:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50043e56 ">Manage Billing or the Manage Subscriptions in Your Account: Identity User permission set</td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Admins and other Salesforce users with Manage Billing permission have access to the Your Account app and don’t need the Manage Subscriptions in Your Account: Identity User permission set or the Your Account App: Identity User permission set license.

1. To provide free access to the Your Account app, create users with Identity licenses.
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. Click **New User**, and then enter user information.
    3. For **User License**, select **Identity**.
        
        ![User License field set to Identity](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/users_your_account_identity_user.png)
    4. Save the new user.
2. Assign the Manage Subscriptions in Your Account: Identity User permission set to the Identity license users who need access to the Your Account app.
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. Select the user, and then navigate to the **Permission Set Assignments** section and click **Edit Assignments**.
    3. Select the **Manage Subscriptions in Your Account: Identity User** permission set and move it to Enabled Permission Sets. Then save the change.
        
        ![Manage Subscriptions in Your Account: Identity User permission set enabled](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/manage_subscriptions_identity_perm.png)
3. Assign the Your Account App: Identity User permission set license to the Identity license users who need access to the Your Account app.
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. Select the user, and then navigate to the **Permission Set License Assignments** section and click **Edit Assignments**.
    3. Navigate to the **Your Account App: Identity User** permission set license and check the box under **Enabled**. Then save the change.
        
        ![Your Account App: Identity User permission set license enabled](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/youraccount_identity_license.png)

#### See Also

- [_Salesforce Help_: Add a Single User](https://help.salesforce.com/s/articleView?id=platform.adding_new_users.htm&type=5&language=en_US)
- [_Salesforce Help_: Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)
- [_Salesforce Help_: Salesforce Identity Licenses](https://help.salesforce.com/s/articleView?id=xcloud.identity_licenses.htm&type=5&language=en_US)