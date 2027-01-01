---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 650982732dc71f8b289c37aadb4245afbfa9089cb96622bdc5020bee5a17f0bd
title: Platform Settings for FedRAMP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/platform_o_fedramp_platform_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.platform_o_fedramp_platform_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25ba191fc0dfcc9e38941f1b84352290f01c2d17c6ea7350a25a1ed9aed0a62e
description: Set a session timeout to log out users after an interval of inactivity. Establish IP address restrictions to help ensure that only trusted sources can access the platform. See what URLs to allowlist so that the Own Government Platform can securely communicate with the Salesforce environment.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Platform Settings for FedRAMP

Set a session timeout to log out users after an interval of inactivity. Establish IP address restrictions to help ensure that only trusted sources can access the platform. See what URLs to allowlist so that the Own Government Platform can securely communicate with the Salesforce environment.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note Within the Own Government Cloud platform, single sign-on is the only authentication method available for login. Individual password settings, such as expiration and re-use, can't be configured by Master Admins.

- **[Set the Session Timeout for FedRAMP](https://help.salesforce.com/s/articleView?id=platform.platform_o_fedramp_session_timeout.htm&release=264.0.0&type=5)**  
    The session timeout setting sets the interval of inactivity before a user is automatically signed out of the Own Data Platform.
- **[Configure IP Address Restrictions for FedRAMP](https://help.salesforce.com/s/articleView?id=platform.platform_o_fedramp_config_ip_address_restrict.htm&release=264.0.0&type=5)**  
    We recommend establishing trusted IP addresses or ranges to help ensure that only trusted sources are allowed to access the Own Government Cloud platform.
- **[Own Regions and Allowlisting for FedRAMP](https://help.salesforce.com/s/articleView?id=platform.platform_o_fedramp_regions_for_allowlist.htm&release=264.0.0&type=5)**  
    Allowlisting IP addresses and URLs is a critical configuration step. It helps ensure that the Own Government Cloud platform can securely communicate with the Salesforce org to perform automated backups, data seeding, and archiving.