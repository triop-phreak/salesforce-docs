---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6575aa9f11c6424aff1e900bba63a4e2d58df5cba82b75d1cc0bb3d5b82597bf
title: Mobile Device Management (MDM)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mobile_security_mdm.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_mdm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fbc840bdd1c43a70001c5396c7392e91c76ca9cc2013a505ced53fb32ef0b79d
description: The Salesforce mobile app provides an extra level of security compliance through interoperation with the most popular MDM (mobile device management) suites.
products:
  - Security
  - Mobile App
  - Cross Cloud
release: "264"
---
# Mobile Device Management (MDM)

The Salesforce mobile app provides an extra level of security compliance through interoperation with the most popular MDM (mobile device management) suites.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mobile_security-264-0-0-production-enus/e6b1fb53-b546-4e0d-ad44-6b72e3053f83/images/icon_note.png)

Note SAML 2.0 (security assertion markup language) must be enabled and configured for your organization.

The Salesforce mobile app, with an MDM, give you enhanced functionality for distribution and control over your users’ devices. The enhanced security functions when you combine Salesforce with an MDM include certificate-based authentication and automatic custom host provisioning.

- **[Prerequisites for Android](https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_mdm_android.htm&release=264.0.0&type=5)**  
    There are prerequisites to implement enhanced security for the Salesforce mobile app for Android.
- **[Certificate-Based Authentication](https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_mdm_cert.htm&release=264.0.0&type=5)**  
    Using certificates to authenticate simplifies provisioning your mobile users, and your day-to-day mobile administration tasks by eliminating usernames and passwords.
- **[Automatic Custom Host Provisioning](https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_mdm_host.htm&release=264.0.0&type=5)**  
    You can now push custom login host settings to your mobile users. This spares your mobile users from having to manually type long URLs for login hosts—typically a frustrating and error-prone activity.
- **[Additional Security Enhancements](https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_mdm_add.htm&release=264.0.0&type=5)**  
    You can add an extra layer of security for your iOS users by clearing the contents of their clipboard whenever the mobile app is in the background.
- **[Sample Property List and JSON Configurations](https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_mdm_plist.htm&release=264.0.0&type=5)**  
    One method of setting key-value pair assignments is through an XML property list, or plist. The plist contains the key-value pair assignments that an MDM provider sends to a mobile app to enforce security configurations. Another method of setting key-value pair assignments is through JSON.