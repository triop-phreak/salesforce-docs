---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d77d09586e003b8d7c4009df3ca4187be9bdfd7a63caced29458b8b24d80caab
title: Configure Access Settings for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_ip_address_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_ip_address_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3bffb23b47eeecefcabf16d651fff6fecb0f4e1d52ec8627c8c18c07e31702b6
description: Limit access based on IP addresses. If you don't provide an allowlist or blocklist, these settings have no effect.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure Access Settings for B2C Commerce

Limit access based on IP addresses. If you don't provide an allowlist or blocklist, these settings have no effect.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

Business Manager IP allowlists and blocklists lock out attackers who obtained valid credentials through illegitimate means. For example, the lists can lock out a former employee who obtained credentials during employment or a non-employee who obtained them through social engineering. These lists aren't intended to prevent brute force attacks.

If you don’t use Unified Authentication, these lists apply _before_ Business Manager verifies your credentials.

If you log in via WebDAV or the agent user login, without Unified Authentication, the lists apply _after_ Business Manager verifies your credentials.

If you log in through Unified Authentication, regardless of how you log in, these lists apply _after_ Business Manager verifies your credentials.

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration**.
2. Go to **Global Preferences** | **Security**.
3. On the **Access Restriction** tab, enter a range of allowlisted and blocklisted IP addresses to control Business Manager access.
    
    If you allow and block an IP address, it's denied access.
4. Select whether to record incorrect login attempts in the error log.
5. To receive an email when an incorrect login attempt occurs, enter one or more email addresses, separated by a semicolon.
    
    If you don't provide an email address, Business Manager sends no email.
6. Select whether to block login access to IP addresses that aren't on the allowlist.
7. Select whether to count incorrect login attempts toward the failed login count.
    
    This option can lock out a user.
8. Click **Apply**.

#### See Also

- [Configure Login Settings for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_login_settings.htm&release=264.0.0&type=5 "Configure user password restrictions and login lockout policies. All possible values comply with the Payment Card Industry Data Security Standard (PCI DSS). To comply with PCI DSS, Business Manager logs users out after 15 minutes of inactivity. You can't change this timeout value.")