---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4303d9711ede4dfe50d03cb7a5bdf7250ff538bb2ee709129d6df7d05aae5c50
title: Viewing Which Users Have Access to Your Records in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/viewing_which_users_have_access_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.viewing_which_users_have_access_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ff8474407bca4372811cc1d3a677d8cdf739c24b8ba329e814dd86e6894fb5e
description: When viewing a record, you can view a list of users who have been granted access to the record through sharing. The list includes their access level and an explanation and shows every user who has access that’s greater than the org-wide default settings.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Viewing Which Users Have Access to Your Records in Lightning Experience

When viewing a record, you can view a list of users who have been granted access to the record through sharing. The list includes their access level and an explanation and shows every user who has access that’s greater than the org-wide default settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Some sharing rules specify access to an object and its associated objects. For sharing rules that specify access for associated object records, the given access level applies to that sharing rule only. For example, if an account sharing rule specifies Private as the access level for associated contacts, a user can access associated contacts via other means. These means include org-wide defaults, the Modify All Data or View All Data permission, or the Modify All Records or View All Records permission for contacts.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_tip.png)

Tip Instead of completing this task manually, get help from Setup with Agentforce. For example, tell the Setup agent, “Tell me who has access to the Acme Account record and how they have this access.” Or, ask, “Why can Linda Rosenberg edit contact Jane Doe but Erica Douglass can’t?” For more information, see [User Access Management in Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_user_access.htm&language=en_US).

1. To display a list of users who have access, click **Sharing Hierarchy** from the Action Menu on the desired record.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)
    
    Note In editions that support restriction rules, this list can include users who don’t have access due to a restriction rule.
    
    ![An account record with the Sharing Hierarchy button highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/sharing_hierarchy_lightning.png)
    
    If you don’t see the Sharing Hierarchy option, and you have the right permissions, make sure it’s added to the page layout.
2. To see the reason the user has or doesn’t have access to the record, click **View** next to a user’s name. When you click **View**, all applicable sharing reasons appear. If a restriction rule blocks access to the record, a message is shown to confirm that access is blocked. The possible reasons are.

 
| Reason | Description |
| --- | --- |
| Account Guest Sharing Rule | The guest user has access via an account guest user sharing rule created by the administrator. |
| Account Sharing Rule | The user has access via an account sharing rule created by the administrator. |
| Account Sharing | The user was granted access via the **Sharing** button on the associated account. |
| Account Team | The user is a member of the account team. |
| Account Territory | The account has been assigned to a territory to which the user has access. |
| Administrator | The user has the “Modify All Data” or “View All Data” administrative permission, or the “Modify All Records” or “View All Records” object permission. |
| Asset Guest Sharing Rule | The guest user has access via an asset guest user sharing rule created by the administrator. |
| Asset Sharing Rule | The user has access via an asset sharing rule created by the administrator. |
| Associated Guest User Sharing | The guest user has sharing access to a record associated with the account. To view which associated records the user owns or has been given sharing access to, click the link. |
| Associated Portal User or Role | The portal or site user, or any role above the portal or site user's role, has access to the account for which the portal or site user is a contact. |
| Associated Record Owner or Sharing | The user owns or has sharing access to a contact or contract associated with the account. To view which associated records the user owns or has been given sharing access to, click the link. |
| Associated Record Sharing | The user is a member of a share group that has access to a contact or contract that's associated with the account owned by high-volume Experience Cloud site users. |
| Campaign Guest Sharing Rule | The guest user has access via a campaign guest user sharing rule created by the administrator. |
| Campaign Sharing Rule | The user has access via a campaign sharing rule created by the administrator. |
| Case Guest Sharing Rule | The guest user has access via a case guest user sharing rule created by the administrator. |
| Case Sharing Rule | The user has access via a case sharing rule created by the administrator. |
| Contact Guest Sharing Rule | The guest user has access via a contact guest user sharing rule created by the administrator. |
| Contact Sharing Rule | The user has access via a contact sharing rule created by the administrator. |
| Group Member | The user has access via a group, such as a Managers Group or Manager Subordinates Group. |
| Individual Guest Sharing Rule | The guest user has access via an individual guest user sharing rule created by the administrator. |
| Individual Sharing Rule | The user has access via an individual sharing rule created by the administrator. |
| Lead Guest Sharing Rule | The guest user has access via a lead guest user sharing rule created by the administrator. |
| Lead Sharing Rule | The user has access via a lead sharing rule created by the administrator. |
| Manager of Territory Member | The user has a subordinate in the role hierarchy who is assigned to the territory with which the account is associated. |
| Manual Sharing | The user has access that was granted via the **Sharing** button on the record. |
| Manual Territory Sharing | The account has been manually assigned to a territory to which the user has access. |
| Opportunity Guest Sharing Rule | The guest user has access via an opportunity guest user sharing rule created by the administrator. |
| Opportunity Sharing Rule | The user has access via an opportunity sharing rule created by the administrator. |
| Order Guest Sharing Rule | The guest user has access via an order guest user sharing rule created by the administrator. |
| Order Sharing Rule | The user has access via an order sharing rule created by the administrator. |
| Owner | The user owns the record, or the user is a member of the queue that owns the record or above the queue member in the role hierarchy. |
| Portal Share Group | The user is a member of a share group that has access to records owned by high-volume Experience Cloud site users. |
| Related Portal User | The portal or site user is a contact on the case. |
| Role Above Owner or Shared User (Portal Only) | The user's role is above the role of a portal or site user who has access to the record via ownership or sharing. |
| Sales Team | The user is a member of the opportunity sales team. |
| User Sharing Rule | The user has access via a user sharing rule created by the administrator. |
| User Guest Sharing Rule | The guest user has access via a user guest user sharing rule created by the administrator. |
| View All Forecasts Permission | The forecasts user has the View All Forecasts permission. |

If multiple sharing reasons give a user access to a record, some sharing reasons can be compressed into a single reason, which shows the most permissive access level, on the Sharing Hierarchy page. These sharing reasons can be compressed.

- Associated Portal User or Role
- Associated Record Owner or Sharing
- Manual Sharing
- Owner

#### See Also

- [Troubleshooting User Access Issues and Insufficient Privileges Errors](https://help.salesforce.com/s/articleView?id=platform.admin_insufficient_privileges_flowchart.htm&release=264.0.0&type=5 "Review this guidance if you or one of your users is experiencing insufficient or unexpected access for an object, record, field, or feature in Salesforce.")
- [View a User’s Access Summary](https://help.salesforce.com/s/articleView?id=platform.users_access_summary.htm&release=264.0.0&type=5 "To make managing permissions and troubleshooting access easier, in the User Access Summary, you can see a consolidated view of a user’s key details and assigned permissions and tabs. You can also manage the user’s assigned permission sets, permission set groups, public groups, and queues.")