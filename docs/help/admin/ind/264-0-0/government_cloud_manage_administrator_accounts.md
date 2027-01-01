---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f1e6101021c59ffc6cdbb6a32e2687e1540bd7124153493d841755ac44ed954
title: Manage Administrator Accounts in Government Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/government_cloud_manage_administrator_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.government_cloud_manage_administrator_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57ab47e9d667fa769c197258b0350016df292329920fa971ffc1ef872758493c
description: Configure, operate, delegate, and decommission administrator accounts in your Salesforce Government Cloud Plus org following FedRAMP-aligned best practices. These procedures cover the full account lifecycle—from adjusting privileges and setting up delegate admins to deactivating departed users and freezing accounts when immediate deactivation is not possible.
products:
  - Government
  - Cross Cloud
release: "264"
---
# Manage Administrator Accounts in Government Cloud

Configure, operate, delegate, and decommission administrator accounts in your Salesforce Government Cloud Plus org following FedRAMP-aligned best practices. These procedures cover the full account lifecycle—from adjusting privileges and setting up delegate admins to deactivating departed users and freezing accounts when immediate deactivation is not possible.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small version"><colgroup><col style="width:25%"> <col style="width:75%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Version</td><td class="slds-cell-wrap" style="vertical-align:top;">1.0</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Last Updated</td><td class="slds-cell-wrap" style="vertical-align:top;">May 2026</td></tr></tbody></table>

**Configure Administrator Account Permissions**

To view and modify the permissions assigned to an admin account:

1. From Setup, in the **Quick Find** box, type Users, then select **Users**.
2. Locate the admin you want to modify.
3. Click the admin's name to open their user detail page.
4. Click **Edit**, then change their **Profile** or **Permission Sets** to adjust privileges.
5. Save your work.

**Define Delegate Administrators**

To grant limited administrative permissions to users who are not full admins:

1. From Setup, in the **Quick Find** box, type Delegated Administration, then select **Delegated Administration** and click **New**.
2. Select or create a delegated group.
3. To allow group users to log in as users in the role hierarchy they administer, select **Enable Group for Login Access**.
4. Save your work.
5. For each related list, click **Add** to define the delegated group details.

**Deactivate Administrator Accounts**

You can deactivate users, but not delete them. Users can own records, belong to groups, and serve on teams. Deactivating a user affects all associated records and processes. After an admin leaves the organization, deactivate their account immediately to remove access.

1. From Setup, in the **Quick Find** box, type Users, then select **Users**.
2. Locate the admin you want to deactivate.
3. Click **Edit** next to their name.
4. Uncheck the **Active** checkbox.
5. Save your work.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-government_cloud-264-0-0-production-enus/62ea8467-202f-463c-91f4-fd2de2bf9602/images/icon_note.png)

Note Deactivated users remain in the system as inactive records. This preserves records, groups, and teams associated with the user.

**Freeze Accounts**

Use this procedure when you cannot immediately deactivate an account—for example, when the user is referenced in a custom hierarchy field. Freezing blocks login access without fully deactivating the account.

1. From Setup, in the **Quick Find** box, type Users, then select **Users**.
2. Click the username of the account you want to freeze.
3. Click **Freeze** to block login access, or **Unfreeze** to restore access.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-government_cloud-264-0-0-production-enus/62ea8467-202f-463c-91f4-fd2de2bf9602/images/icon_note.png)

Note Freezing is a temporary measure. Complete the deactivation process as soon as the blocking dependency is resolved.