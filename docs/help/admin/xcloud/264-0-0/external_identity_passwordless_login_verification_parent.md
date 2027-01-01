---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24d6efce0700afa4a64400435202e9cc8610e558aa9b7670c29186c33576d912
title: Identity Verification with Passwordless Login
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/external_identity_passwordless_login_verification_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.external_identity_passwordless_login_verification_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c8a07aaa29945e613b08a85b1e2b1ac1a82801299886c761ff2599c5fc68b8e
description: Implement passwordless login to let your users register and deregister a variety of identity verification methods. After they register a verification method, they can use it to log in. Create a custom Visualforce page, and customize the identity verification process with Apex.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Identity Verification with Passwordless Login

Implement passwordless login to let your users register and deregister a variety of identity verification methods. After they register a verification method, they can use it to log in. Create a custom Visualforce page, and customize the identity verification process with Apex.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Implementation Steps

- **[Create a Custom Identity Verification Page](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_passwordless_login_customize_verification_apex.htm&release=264.0.0&type=5)**  
    You can use passwordless login to let users register and deregister a variety of verification methods, such as via email, SMS, time-based one-time password (TOTP), physical U2F security key, or Salesforce Authenticator. Users can then log in with a verification method. Create your own verification page, and customize the verification process with Apex.
- **[Enable Access to Your Custom Identity Verification Page](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_passwordless_custom_verification.htm&release=264.0.0&type=5)**  
    After you create an identity verification page, make sure that your users can access it.
- **[View Your Users’ Identity Verification Methods](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_passwordless_login_check_verified_users.htm&release=264.0.0&type=5)**  
    Salesforce maintains information about each user’s identity verification history. You can get this information from the user interface or API.