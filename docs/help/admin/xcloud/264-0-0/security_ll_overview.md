---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0513df88b3946df78b037456cabcbe359070d4997a85a30ed71b2c18ed22a3a1
title: Lightning Login for Password-Free Logins
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_ll_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_ll_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df82d43513a4c1300c799f00fe9c95c9239480883b6a97bb291abc527241c717
description: Say goodbye to the hassle of weak passwords, forgotten passwords, and locked-out accounts. With Lightning Login, you can give your users the enhanced speed, convenience, and security of password-free logins.
products:
  - Security
release: "264"
---
# Lightning Login for Password-Free Logins

Say goodbye to the hassle of weak passwords, forgotten passwords, and locked-out accounts. With Lightning Login, you can give your users the enhanced speed, convenience, and security of password-free logins.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Contact Manager</strong>, <strong>Database.com</strong>, <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Group</strong>, <strong>Performance</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Lightning Login relies on Salesforce Authenticator (version 2 or later), the multi-factor authentication mobile app that’s available as a free download for iOS and Android devices. By requiring two factors of authentication for login, Lightning Login adds an extra layer of security.

- The first factor is something that the user has—for example, a mobile device that has Salesforce Authenticator installed and connected with the user’s Salesforce account.
- The second factor is something that the user is, such as a fingerprint, or something that the user knows, such as a PIN. The second level of authentication enhances security by requiring access to the mobile device and the user’s fingerprint or PIN.

Lightning Login isn’t limited to orgs using Lightning Experience. It works in Salesforce Classic, too.

All org employees (not Experience Cloud users) are eligible for Lightning Login by default, but you can decide whether to make it available to all users. You can also determine user eligibility by using the Lightning Login User permission.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note The Lightning Login method satisfies the [contractual requirement to use multi-factor authentication (MFA)](https://help.salesforce.com/s/articleView?id=000396727&type=1&language=en_US) for an additional factor beyond a user’s username and passwords.

- **[Enable Lightning Login](https://help.salesforce.com/s/articleView?id=xcloud.security_ll_enable.htm&release=264.0.0&type=5)**  
    Enable Lightning Login to give your users the enhanced speed, convenience, and security of password-free logins. After enabling Lightning Login and assigning the required permission to your users, encourage them to individually enroll in this password-free login feature.
- **[Enroll in Lightning Login](https://help.salesforce.com/s/articleView?id=xcloud.security_ll_enroll.htm&release=264.0.0&type=5)**  
    Enroll in Lightning Login so that you can enjoy the enhanced speed, convenience, and security of password-free logins.
- **[Cancel a User’s Lightning Login Enrollment](https://help.salesforce.com/s/articleView?id=xcloud.security_ll_cancel_users_enrollment.htm&release=264.0.0&type=5)**  
    Cancel a user’s Lightning Login enrollment if the user is no longer eligible to use Lightning Login.