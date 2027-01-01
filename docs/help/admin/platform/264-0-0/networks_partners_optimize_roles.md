---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6d976aec660fa127f91fabb8e19bcccf64f0fa3386316115f32144a6738a167
title: Optimize Account Roles to Improve Performance and Scale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_partners_optimize_roles.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_partners_optimize_roles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92dfd7e1720582191315f27f2af73dba2730d3069bed08d5ac61d2341401256a
description: If you expect a large volume of business accounts with a single Experience Cloud user, we recommend enabling Account Role Optimization (ARO) to ensure the best performance possible. ARO minimizes the number of roles created for users with licenses that require external user records to be associated with roles. The fewer the roles, the better the performance of your Experience Cloud site.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Optimize Account Roles to Improve Performance and Scale

If you expect a large volume of business accounts with a single Experience Cloud user, we recommend enabling Account Role Optimization (ARO) to ensure the best performance possible. ARO minimizes the number of roles created for users with [licenses that require external user records to be associated with roles](https://help.salesforce.com/s/articleView?id=platform.users_license_types_communities.htm&type=5&language=en_US). The fewer the roles, the better the performance of your Experience Cloud site.

Without ARO, the default number of site roles (1 to 3) is created for every user created, even if they aren’t required to share data. A high volume of roles impact performance and can potentially reduce the scale of your site.

With ARO enabled for an external role-based user who is the only external role-based user for an account, a shared person role is created and assigned to them. It rolls up to the account owner. When a second user with a role-based license is added to the account, more roles are necessary to support sharing data. The number of account roles are created based on the default number of roles, and the lowest level (Worker) role is assigned to all external role-based account users. In a three-role hierarchy, the Executive, Manager, and User roles are created. The top-most role rolls up to the account owner.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_important.png)

Important ARO counts only active external role-based users when creating and assigning account roles. Role assignment is evaluated when a user is activated, not when the user record is created.

Account Role Optimization interacts with experience cloud licenses independently. For example, if an account has a single user with a Customer Community Plus license and two users with Partner Community licenses, ARO applies only to the Customer Community Plus license user. The user with the Customer Community Plus license is assigned to the shared customer site person role. Each user with the Partner Community license is individually assigned to one of the account’s partner site roles. This feature doesn’t affect role usage for person accounts.

  
| Role or Community User Allocations | Allocation | Details |
| --- | --- | --- |
| Total roles for users with licenses that require external users to be associated with roles. | 50,000 | This allocation includes all roles associated with users who hold licenses that require external users to be associated with roles, such as Customer Community Plus and Partner Community licenses. If you need more roles, contact Salesforce Customer Support and ask for a Large User Volumes assessment. |
| Maximum person account site users that a Salesforce user can own | 50,000 | Contact Salesforce Customer Support to increase this allocation. |

From **Setup** | **Sharing Settings** | **Other Settings**, enable **Minimize the number of roles created, which improves performance by cutting down processing loads**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note We recommend that you also [run the Salesforce Optimizer app](https://help.salesforce.com/s/articleView?id=xcloud.optimizer_kick_off.htm&type=5&language=en_US) to eliminate any unused roles.

Review how account role optimization responds to account changes.

 
| Change to Account | Account Role Optimization Response |
| --- | --- |
| Account merges | A shared person role is used when an account merge results in a single Experience Cloud site user, a single portal user, or one of each type. |
| Change in account ownership | The single Experience Cloud site user assigned to the original account owner is reassigned to the new owner’s shared person role. |
| Community user license upgraded to a role-based community user license | If the account owner doesn’t already have another role-based Experience Cloud site user, a shared person role is assigned to the site user. |
| Contact moved to a different account | Regular Experience Cloud site roles are used regardless of whether a role-based site user exists in the new parent account. |

If you require additional roles after enabling account role optimization [configure person account owner power users](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_personaccountownerpoweruser.htm). Person account owner power users can own as many customer or partner portal accounts as are needed. They can’t change their role, look up to a parent role, or reparent their role. Person account owner power user objects can't be created if deferred sharing is turned on for your org.

Create a PersonAccountOwnerPowerUser object via API. Enter the user ID of the power user and the type of users that they can own, `Customer` or `Partner`.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note Only users at the highest level of a hierarchy can be added to the PersonAccountOwnerPowerUser object.

- **[Sharing Considerations for Using Account Role Optimization in Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=platform.networks_partners_optimize_roles_considerations.htm&release=264.0.0&type=5)**  
    The combination of role-based sharing and account role optimization (ARO) provides access to records and reports across accounts in Experience Cloud sites. Consider using targeted sharing access when you activate account role optimization. By using ARO and role-based sharing, an account’s records are exposed to other accounts that roll up to the same shared person role.
- **[Use a Shared Person Account Role for Site Users](https://help.salesforce.com/s/articleView?id=platform.networks_partners_shared_person_role.htm&release=264.0.0&type=5)**  
    Convert single-user accounts associated with sites to use a shared person account role. A shared person account role is one role that the platform creates and assigns to all external role-based users that are in a single-user account.

#### See Also

- [Sharing Considerations for Using Account Role Optimization in Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=platform.networks_partners_optimize_roles_considerations.htm&release=264.0.0&type=5 "The combination of role-based sharing and account role optimization (ARO) provides access to records and reports across accounts in Experience Cloud sites. Consider using targeted sharing access when you activate account role optimization. By using ARO and role-based sharing, an account’s records are exposed to other accounts that roll up to the same shared person role.")
- [Partner User Roles](https://help.salesforce.com/s/articleView?id=platform.networks_partner_roles_overview.htm&release=264.0.0&type=5 "When you enable the first external user on a partner account, a user role hierarchy is created for that account. This role hierarchy rolls up to the account owner (typically, the channel manager). The three roles in this hierarchy are Partner User, Partner Manager, or Partner Executive. When you create contacts on the partner account and convert them to external users, assign one of these roles to them.")
- [Create Experience Cloud Site Users](https://help.salesforce.com/s/articleView?id=platform.networks_create_external_users.htm&release=264.0.0&type=5 "Create site users to access Experience Cloud sites.")