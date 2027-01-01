---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cbbd858c5e46285d1d7c2303a947ed3ca2877edcfc8268c7317cd89cee72038
title: PermissionSetEventStore Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/et_security_policy_types_permissionseteventstore.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.et_security_policy_types_permissionseteventstore.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9eac5af0f1e044550e9237bf738813eba938484f6574d93deff1ab17509c9916
description: Permission set event policies monitor when users are assigned critical permissions in a permission set or a profile.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# PermissionSetEventStore Policies

Permission set event policies monitor when users are assigned critical permissions in a permission set or a profile.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning
            Experience.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
              Editions</p>
            <p style="margin-bottom:0;">Requires Salesforce Shield or Salesforce Event Monitoring add-on
              subscriptions.</p>
          </td>

        </tr>
      </tbody>
    </table>

## Policy at a Glance

  
| Object | Conditions Available in Condition Builder | Actions |
| --- | --- | --- |
| PermissionSetEventStore | Event Source, Operation, Permissions, Permission Type, User Count, User ID, Username | Block, Notifications |

## What You Can Do with It

Create a transaction security policy that can prevent users from being assigned these permissions in a permission set or a profile:

- AssignPermissionSets (Assign Permission Sets)
- AuthorApex (Author Apex)
- CustomizeApplication (Customize Application)
- ForceTwoFactor (Multi-Factor Authentication for User Interface Logins)
- FreezeUsers (Freeze Users)
- ManageAccessPolicies (Grants users access to view, create, edit, and delete Enforcement Policies)
- ManageDataspaceScope (Grants users access to view, create, edit, and delete a Dataspace Scope)
- ManageEncryptionKeys (Manage Encryption Keys)
- ManageInternalUsers (Manage Internal Users)
- ManagePasswordPolicies (Manage Password Policies)
- ManageProfilesPermissionsets (Manage Profiles and Permission Sets)
- ManageRoles (Manage Roles)
- ManageSharing (Manage Sharing)
- ManageUsers (Manage Users)
- ModifyAccessAllowPolicies (Create, edit, and delete Allow policies in the Data Governance tab)
- ModifyAccessDenyPolicies (Create, edit, and delete Deny policies in the Data Governance tab)
- ModifyAllData (Modify All Data)
- ModifyAllDataGovPolicies (Create, edit, and delete policies in the Data Governance tab)
- ModifyAllDataGovTagAssign (Create, edit, and delete tag assignments in the Data Governance tab)
- MonitorLoginHistory (Monitor Login History)
- PasswordNeverExpires (Password Never Expires)
- ResetPasswords (Reset User Passwords and Unlock Users)
- TransactionSecurityExempt (Exempt from Transaction Security)
- ViewAllData (View All Data)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note When using this event in a transaction security policy, use the permission's API name, not its label, and use the `Contains` operator, rather than `Equals`.

#### See Also

- [Build a Transaction Security Policy with Condition Builder](https://help.salesforce.com/s/articleView?id=xcloud.enhanced_transaction_security_condition_builder.htm&release=264.0.0&type=5 "Create a transaction security policy without writing a line of code. Condition Builder, available in Real-Time Event Monitoring, gives you a declarative way to create customized security policies to protect your data.")
- [Create a Transaction Security Policy That Uses Apex](https://help.salesforce.com/s/articleView?id=xcloud.enhanced_transaction_security_apex.htm&release=264.0.0&type=5 "Use Setup to create an transaction security policy that uses Apex. You can specify an existing Apex class or create an empty class that you then code. The Apex class must implement the TxnSecurity.EventCondition interface.")