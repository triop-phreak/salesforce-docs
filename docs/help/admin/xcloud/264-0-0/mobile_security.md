---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 348a60d6dfbc1472644d4bb2e1001b6b12de3c27764bce4db8f33fe1dfeb78e1
title: Mobile Application Security
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mobile_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mobile_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b6410fa7ff3ceccba35bac6e77f1cb3562e4ddae603d83a9f11be78f73241d6
description: Mobile application security addresses any concerns you may have when evaluating Salesforce mobile apps for your organization.
products:
  - Security
  - Mobile App
  - Cross Cloud
release: "264"
---
# Mobile Application Security

Mobile application security addresses any concerns you may have when evaluating Salesforce mobile apps for your organization.

Salesforce uses the Lightning Platform, with app logic and database storage provided by Salesforce’s hosted app servers and client apps. The Salesforce solution consists of the Salesforce app server, and the client app on the handheld mobile device. Supported operating systems are Apple iOS and Google Android.

The Salesforce client apps communicate across the wireless network to display a subset of the user’s Salesforce data on the mobile device. The client app on the mobile device pulls feed data on demand to the device. This architecture provides a high quality of service and a productive working experience for the end user.

Salesforce provides a sandboxed environment for a user to access Salesforce data from a mobile device. Org admins can manage user access, even if the mobile device belongs to the user.

- **[Permissions](https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_auth_perm.htm&release=264.0.0&type=5)**  
    Learn more about user and device permissions for the Salesforce mobile app.
- **[Communication Security](https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_communications.htm&release=264.0.0&type=5)**  
    The Salesforce mobile app always uses highest level of secure communications and encryption to safeguard your data.
- **[Mobile Application Authentication](https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_authentication.htm&release=264.0.0&type=5)**  
    All components of Salesforce mobile applications require user authentication at the point and time of access.
- **[Application Data Storage](https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_storage.htm&release=264.0.0&type=5)**  
    A mobile device may be lost or stolen at any time. Since mobile devices are small and designed to be highly portable, they may not remain under the physical control of a trusted person. Therefore, Salesforce provides methods to secure the device data if it passes out of control of the user or the user’s organization.
- **[Mobile Device Management (MDM)](https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_mdm.htm&release=264.0.0&type=5)**  
    The Salesforce mobile app provides an extra level of security compliance through interoperation with the most popular MDM (mobile device management) suites.
- **[Mobile Application Management (MAM) with Enhanced Mobile App Security](https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_mam_overview.htm&release=264.0.0&type=5)**  
    Salesforce offers Enhanced Mobile App Security, a paid mobile application management (MAM) add-on designed to meet high security and compliance needs for the Salesforce mobile app.
- **[Best Practices and Troubleshooting](https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_notes.htm&release=264.0.0&type=5)**  
    This information helps you implement best practices and troubleshoot when configuring mobile app security.