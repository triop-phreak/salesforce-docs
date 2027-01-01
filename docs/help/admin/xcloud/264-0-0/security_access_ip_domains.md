---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03c6a1b61a7703d437f029349fbcf3c5a8f2b76c30559b719a2356667da4685b
title: IP and Domain Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_access_ip_domains.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_access_ip_domains.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d6731a28d36b9a676d6ab4ef19a2d5f3370557d903b608b53f354c9e69a4b78
description: Add the required domains to your network allowlist, and configure IP allowlists in Salesforce.
products:
  - Security
release: "264"
---
# IP and Domain Access

Add the required domains to your network allowlist, and configure IP allowlists in Salesforce.

- **[Allow the Required Domains](https://help.salesforce.com/s/articleView?id=xcloud.setup_domains.htm&release=264.0.0&type=5)**  
    To enable your users to access Salesforce, you must add the standard Salesforce domains to your list of allowed domains.
- **[Update Email Filters for System-Generated Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_notification_domains.htm&release=264.0.0&type=5)**  
    To help protect your users from domain spoofing and phishing attempts that impersonate legitimate Salesforce notifications, Salesforce sends system-generated email from a dedicated email domain. System-generated email includes password resets, welcome emails, and other notifications from the Salesforce Platform. If you filter inbound email, update your filters to make sure that your users receive these important messages.
- **[Set Trusted IP Ranges for Your Org](https://help.salesforce.com/s/articleView?id=xcloud.security_networkaccess.htm&release=264.0.0&type=5)**  
    To help protect your Salesforce data from unauthorized access, specify a list of IP addresses from which users can log in without receiving an identity verification challenge.
- **[Restrict Login IP Addresses in Profiles](https://help.salesforce.com/s/articleView?id=xcloud.login_ip_ranges.htm&release=264.0.0&type=5)**  
    To control login access at the user level, specify the ranges of allowed IP addresses on a user’s profile. When you define IP address restrictions for a profile, a login from any other IP address is denied.