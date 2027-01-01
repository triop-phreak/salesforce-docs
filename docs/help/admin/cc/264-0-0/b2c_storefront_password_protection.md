---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d562310c67942abc9ff7d42f8a4aa29a8ebbeb79845ec200da9be73b1ce0b869
title: Storefront Password Protection and Login
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_storefront_password_protection.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_storefront_password_protection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c756b79ba1245992b7e01425d088157e831f594d1f7bd88d38466a81aa4f07b
description: To prevent shoppers from finding your B2C Commerce storefront during development and testing, restrict access. Limit storefront access to merchants and other people involved in the project. This limit prevents crawlers and search engine robots from indexing your storefront and making it available to search engines. Password protection applies to dynamic pages only, not to static content such as images.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Storefront Password Protection and Login

To prevent shoppers from finding your B2C Commerce storefront during development and testing, restrict access. Limit storefront access to merchants and other people involved in the project. This limit prevents crawlers and search engine robots from indexing your storefront and making it available to search engines. Password protection applies to dynamic pages only, not to static content such as images.

Configure a storefront password in Business Manager that requires users to authenticate before they access the storefront. If a site is storefront-protected and the storefront user doesn't provide the appropriate credentials, B2C Commerce returns these HTTP errors:

- 401–Access using a shared password
- 401–Access using a user's password or access key
- 403–Access using the Storefront Toolkit
- 403–Access using the Storefront Toolkit without functional permission

When a shopper or user tries to access a storefront that is in the development stage and has password protection turned on, an Authentication Required window opens. See [Protect Your Storefront with a Password](https://help.salesforce.com/s/articleView?id=cc.b2c_setting_protection_flags_and_assigning_passwords.htm&release=264.0.0&type=5 "By default, a new B2C Commerce site has no password protection. To protect the site, set the protection flag and assign a password.") to learn how to turn on or turn off storefront password protection.

Business Manager users with the functional permission Access\_Protected\_Storefront can log in to the storefront when the user password or access key method is turned on. To give other users access to the storefront, create a shared login. The default username is `storefront`, though you assign your own password, which users enter for an authentication request. The storefront administrator sets the flag and password through Business Manager.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Storefront password protection applies to dynamic pages only. It doesn't protect static content, such as images. To keep crawlers from indexing static content, deploy a robots.txt file.

When a shopper forgets their password and asks for a reset, the password reset token expires after 30 minutes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Password reset tokens for Business Manager users expire after 120 minutes.

## Storefront Default Password Requirements

The default requirements for storefront passwords (managed via _customerlists_) are as follows:

- Minimum password length: 8
- Minimum number of special characters: 1
- Must contain letters: true
- Multiple letters must be of mixed case: true
- Must contain numbers: from false to true: true

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note

Sites with _customerlists_ created before Release 17.5 retain the previous defaults if the settings weren't configured, as follows:

- Minimum password length: 1
- Minimum number of special characters: 0
- Must contain letters: false
- Multiple letters must be of mixed case: false
- Must contain numbers: false

If you configured these settings before Release 17.5, B2C Commerce retains the existing settings.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_important.png)

Important

Use the API to check passwords and get the constraints to show to the customer:

```
boolean : dw.customer.CustomerMgr.isAcceptablePassword(String password)
 dw.customer.CustomerPasswordConstraints :
 dw.customer.CustomerMgr.getPasswordConstraints()
```

- **[Protect Your Storefront with a Password](https://help.salesforce.com/s/articleView?id=cc.b2c_setting_protection_flags_and_assigning_passwords.htm&release=264.0.0&type=5)**  
    By default, a new B2C Commerce site has no password protection. To protect the site, set the protection flag and assign a password.