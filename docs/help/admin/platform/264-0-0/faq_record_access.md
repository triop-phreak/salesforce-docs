---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4ef5820aa9fe10783f01bec1d213ba38c5898eb1631909e368a0ceae29030dd
title: Who Has Access to Account Records?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/faq_record_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.faq_record_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0dcb36bbd0a9a06de529c97f787b6d2191151f49288970d63aeb0612b1e919ba
description: Different sharing mechanisms can grant a user access to an account.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Who Has Access to Account Records?

Different sharing mechanisms can grant a user access to an account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions</td></tr></tbody></table>

A user can have access to an account from:

- Record ownership
- Implicit access from an associated child record such as a case, contact, or opportunity
- Organization-wide sharing defaults
- Role hierarchy
- Sharing rules
- Manual sharing
- Account team or territory

To find out why a user has access to the record, in Lightning Experience, click **Sharing Hierarchy** from the Action Menu on the account record. Click **View** next to the user’s name. In Salesforce Classic, click **Sharing** on the account detail page, then click **Expand List** to see all users who have access. Click **Why?** next to the user’s name.

These users don't show up in the list even if they have access.

- All users, if the organization-wide defaults are set to Public Read Only or Public Read/Write
- High-volume Experience Cloud site users

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note

If the **Sharing Hierarchy** or **Sharing** buttons don’t appear, the organization-wide sharing defaults are likely set to Controlled by Parent or Public Read. Otherwise, only the record owner, an administrator, or a user above the owner in the role hierarchy can see the Sharing Detail page.

Troubleshooting guideline for user access to a record  
| Access Type | Description |
| --- | --- |
| Record owner | Record owners always get access to their own records. |
| Implicit access | Corresponds to the “Associated record owner or sharing” entry in the Reason column of the Sharing Detail page. The user has access to a child record of an account (opportunity, case, or contact), which grants them Read access on that account. You can’t overwrite this access. For example, if the user has access to a case record, he or she has implicit Read access to the parent account record. |
| Organization-wide sharing default | Check if the defaults for the account object are set to Private. If it is, the user has gained access via other methods listed here. It must be set to Private if at least one of your users must not see a record. |
| Role hierarchy | The user inherited Read access from a subordinate in the role hierarchy. You can't override this behavior for non-custom objects. If the user who has access is on a different branch of the hierarchy from the account owner, check the sharing rules, account teams, and account territory. |
| Sharing rules | The user received access because he or she has been included in a relevant sharing rule. If the sharing rule uses public groups (or other categories such as roles) to grant access, check your public groups to see if the user has been included in the group. |
| Manual shares | The user received access through the **Sharing** button of the record. Only the record owner, an administrator, or a user above the owner in the role hierarchy can create or remove a manual share on the record. |
| Account Teams and Territory | The user has been added to an Account Team by the account owner, an administrator, a user above the owner in the role hierarchy, or an account team member. If your organization uses territory management, check if the user who has access is higher in the territory hierarchy than the account owner. Managers gain the same access as their subordinates. Additionally, if the user is a member of Group A, which is a member of Group B, he or she gets access to all accounts shared to Group B, at the same level of access as members of Group B. |

- **[See Account Access from Manual Shares or Account Teams with Reports](https://help.salesforce.com/s/articleView?id=platform.security_sharing_account_shares.htm&release=264.0.0&type=5)**  
    See the account records that are shared manually or through account teams in your Salesforce org and which users or groups have access to them. Before building reports, create a custom report type on the Account Share object, which represents sharing entries on an account.

#### See Also

- [Troubleshooting User Access Issues and Insufficient Privileges Errors](https://help.salesforce.com/s/articleView?id=platform.admin_insufficient_privileges_flowchart.htm&release=264.0.0&type=5 "Review this guidance if you or one of your users is experiencing insufficient or unexpected access for an object, record, field, or feature in Salesforce.")
- [Control Who Sees What](https://help.salesforce.com/s/articleView?id=platform.security_data_access.htm&release=264.0.0&type=5 "Salesforce data sharing lets you expose specific data sets to individuals and groups of users. Permission sets, permission set groups, and profiles provide object-level and field-level security by controlling access. Record-level sharing settings, user roles, and sharing rules control the individual records that users can view and edit.")
- [Control Who Sees What with Compliant Data Sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_cds_admin_overview.htm&type=5&language=en_US)