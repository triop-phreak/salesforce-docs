---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5637a92546e31d35da3248f9c205e776dbe8868a3866908d07faa3b1b49408d
title: Log Users Views of Personal Identification Information
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_pii_security_log.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_pii_security_log.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa336b6bcc2b53034dcf60b8fa0d784a8b313567475d60a683faf6548a549dd6
description: Configure Business Manager to make security log entries when a user views a shopper’s personal identification information (PII) in the Order module, Customer module, or Coupon module. When a user clicks a button, tab or field that displays a shopper’s PII, the security log updates with details about when, who, and what is viewed. For example, when the user views an order, the security log is updated with a timestamp, the user, and the order number viewed.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Log Users Views of Personal Identification Information

Configure Business Manager to make security log entries when a user views a shopper’s personal identification information (PII) in the Order module, Customer module, or Coupon module. When a user clicks a button, tab or field that displays a shopper’s PII, the security log updates with details about when, who, and what is viewed. For example, when the user views an order, the security log is updated with a timestamp, the user, and the order number viewed.

**How:** In Business Manager, click App Launcher, and then select **Administration** | **Global Preferences** | **Feature Switches**. Check the box for the Enables Security Log on User Access to Customer PII Business Manager Screens feature switch. Click **Apply**.