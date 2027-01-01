---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f20cf29e02672512d1ac2f569215b609f51fcf939aed5b4afb4719711d305d8c
title: Select Security Notification Contacts in Account Manager
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_maintain_security_contact_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_maintain_security_contact_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9e24ef5720689fdfde34fe8f48a4cfd649ea039e235ded9b48e20e9cb61e57b
description: Select up to five contact users to receive security email alerts about changes in B2C Commerce Account Manager.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Select Security Notification Contacts in Account Manager

Select up to five contact users to receive security email alerts about changes in B2C Commerce Account Manager.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. In Account Manager, click **Organization** and select your organization.
2. In the **Contact Users** field, add up to five users.
    
    Users must have your organization set as their primary organization. If you remove a user from your organization, they're also removed from the contact list.
3. **Save** your changes.

After you configure a contact user, they receive an email notification when any of these events occur:

- User Invitation and Removal
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note These roles have administrative rights and trigger notification emails based on user events:
    
    - Account Administrator
    - API Administrator
    - User Administrator
    - Global Access Administrator
    - Read Only Account Administrator (starting with Account Manager 3.6)
    
    - A user with administrative rights is invited to the organization.
    - A user with administrative rights is uninvited (removed) from the organization.
    - An invited user is assigned administrative rights and is automatically uninvited (typically due to shared partner account conflicts).
    - An invited user is assigned administrative rights and isn't automatically uninvited (exception cases).
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
        
        Note Because partner accounts with shared admin privileges retain admin rights in your organization, they are automatically removed from your organization. The only exception to this removal is if a partner account is also an administrator in your organization. Security contacts receive an email, whether or not the user is removed. Salesforce recommends creating a new account for any removed user.
- API and System Access
    - An API client with administrative rights is assigned to the organization.
- Settings and Configuration
    - Critical organization settings are changed. For example, just-in-time user provisioning or inactive user settings.

#### See Also

- [Edit an Organization in Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_edit_organization.htm&release=264.0.0&type=5 "As an account administrator, edit an organization to set its password policy, identity federation with Salesforce, and the multifactor authentication (MFA) verification methods available to its users.")