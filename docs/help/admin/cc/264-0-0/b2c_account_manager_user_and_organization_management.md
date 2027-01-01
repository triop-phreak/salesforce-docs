---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e9500167d8d15cb2a0d099d098569d620ca73cc17d07f859d74c29a3398e906
title: Manage Users and Organizations in Account Manager for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_user_and_organization_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_user_and_organization_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec1b5588a3c37cf230ea638f918c03085532bd672eb081caf5d771d5775f5d8f
description: Account administrators use Account Manager to create and maintain user accounts, assign roles, and configure organization settings. You can manage only accounts that have one of your organizations as their primary organization.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Manage Users and Organizations in Account Manager for B2C Commerce

Account administrators use Account Manager to create and maintain user accounts, assign roles, and configure organization settings. You can manage only accounts that have one of your organizations as their primary organization.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

You must be an account administrator to manage users and organizations. At least one account administrator is assigned to each organization.

Each account belongs to one or more organizations, and one of them is the account's primary organization. Only account administrators for a user's primary organization can manage that user's account.

- **[Create a User Account in Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_create_user.htm&release=264.0.0&type=5)**  
    Account administrators create user accounts for the organizations that they belong to. Each account belongs to one or more organizations.
- **[Edit a User Account in Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_edit_user.htm&release=264.0.0&type=5)**  
    Account administrators can edit the details, access permissions, and status of user accounts in their organization.
- **[Add an Existing Account to Your Organization in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_invite_user_to_organization.htm&release=264.0.0&type=5)**  
    Account administrators add existing user accounts, such as partner accounts, to their organization.
- **[Manage Partner Account Access in Account Manager](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_manage_partner_access.htm&release=264.0.0&type=5)**  
    Account administrators can use Account Manager to manage access of user accounts invited to the administrator's organization (for example, a partner account). You can control which B2C Commerce applications the invited account can access.
- **[Unlock an Account in Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_unlock_account.htm&release=264.0.0&type=5)**  
    End the 30-minute lock that Account Manager applies after six unsuccessful login attempts. An account administrator can unlock locked accounts within the administrator's organizations.
- **[Reset a User Account in Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_reset_user.htm&release=264.0.0&type=5)**  
    Return a user's account to the state it was in when it was created, and unlink it from Salesforce Identity. The user must reactivate the account. Only account administrators can reset a user's account.
- **[Delete an Account in Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_delete_account.htm&release=264.0.0&type=5)**  
    Prevent the user from logging in to services that require Account Manager credentials. Account Manager keeps the user record for security-related reasons, so you can undelete the account until it's purged.
- **[Undelete an Account in Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_undelete_account.htm&release=264.0.0&type=5)**  
    Restore an account that was deleted by mistake or as a security precaution. Only account administrators can undelete an account.
- **[Purge an Account in Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_purge_account.htm&release=264.0.0&type=5)**  
    Remove the user record from the Account Manager database. You can purge an account only if you're an account administrator and the account is within one of your organizations.
- **[Account Manager Roles for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_roles.htm&release=264.0.0&type=5)**  
    Account Manager roles control which B2C Commerce services an account can use and what it can do in each service. Some roles are scoped to an organization, and others to specific Business Manager instances.
- **[Edit an Organization in Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_edit_organization.htm&release=264.0.0&type=5)**  
    As an account administrator, edit an organization to set its password policy, identity federation with Salesforce, and the multifactor authentication (MFA) verification methods available to its users.
- **[Select Security Notification Contacts in Account Manager](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_maintain_security_contact_email.htm&release=264.0.0&type=5)**  
    Select up to five contact users to receive security email alerts about changes in B2C Commerce Account Manager.
- **[Audit Logs for Account Manager in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_audit_logs.htm&release=264.0.0&type=5)**  
    Account Manager B2C Commerce audit log events are available in Log Center and provide visibility into changes to users, API clients, and organizations.
- **[Account Manager Knowledge Articles](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_knowledge_articles.htm&release=264.0.0&type=5)**  
    Review knowledge articles about upcoming security changes to Account Manager for B2C Commerce, and find other articles about administration, users, and security.