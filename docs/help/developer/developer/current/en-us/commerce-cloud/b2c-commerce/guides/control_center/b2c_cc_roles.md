---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b6c3ff2dc014f03c2ca31f9273a49a8c9481e3bdd5d5cea768d600f1adcabc9
title: Control Center Roles for B2C Commerce
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/control_center/b2c_cc_roles.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c_cc_roles.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ad1b4c72c1f25cda78e167a014d4f0add8b2df75a874aee11d040995a2c5b3f
products:
  - B2C Commerce
---
# Control Center Roles for B2C Commerce

To use Control Center, you need an account in Account Manager. An account administrator for your org then assigns the appropriate Control Center roles.

**note:** If you don't have an account in Account Manager, ask your account administrator to create one for you.

There are two predefined Control Center roles.

- **Control Center Administrator**—gives the account full administrative control over your organization's instances in Control Center. This Administrator role also gives the account the ability to configure permissions for other users in Control Center. Assign at least one person in the organization the Control Center Administrator role. This person can then log into Control Center, configure permissions for other users, and define fine-grained roles.
- **Control Center User**—enables the account to perform any Control Center actions permitted by a Control Center Administrator.

In addition to the predefined roles, a Control Center Administrators can create fine-grained roles for a subset of Control Center users. For a large organization, roles can save you time. For a small organization, it can be easier to configure instance-level permissions for each user. Roles are also beneficial when you assign the same set of permissions to a group of users.

A fine-grained role binds one or more users to a set of instance-level permissions. For example, an administrator wants to give 10 users permission to three sandboxes. One approach is to repeat the instance-level permissions for each user, which requires the administrator to specify instance-level permissions 30 times. If the administrator defines a role, the admin specifies instance-level permissions only three times, once per instance. The administrator can then assign all 10 users to that single role.

An administrator can also use a combination of instance-level permissions and roles).
