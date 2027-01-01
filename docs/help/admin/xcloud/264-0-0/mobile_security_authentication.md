---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7b6354f2cd69d08142955c734f9138473172483ade9562065af22c4aeb757c4
title: Mobile Application Authentication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mobile_security_authentication.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_authentication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14967c27555a9607faec6a4f6ebe8a595cddf443a4741379e0d78b945767aaa2
description: All components of Salesforce mobile applications require user authentication at the point and time of access.
products:
  - Security
  - Mobile App
  - Cross Cloud
release: "264"
---
# Mobile Application Authentication

All components of Salesforce mobile applications require user authentication at the point and time of access.

- **[OAuth Pairing for Mobile Applications](https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_oauth.htm&release=264.0.0&type=5)**  
    Salesforce uses OAuth2.0 for mobile application authentication through username and password or SSO (single sign-on) credentials.
- **[Single Sign On (SSO) for Mobile Applications](https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_sso.htm&release=264.0.0&type=5)**  
    Single sign-on is a process that allows network mobile application users to access all authorized network resources without having to log in separately to each resource.
- **[Certificates and Keys](https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_cert_key.htm&release=264.0.0&type=5)**  
    Salesforce certificates and key pairs are used for signatures that verify a request is coming from a customer org. They’re used for authenticated SSL communications with an external website, or when using a customer org as an Identity Provider.
- **[Identity Providers and Service Providers](https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_providers.htm&release=264.0.0&type=5)**  
    An identity provider is a trusted provider that enables a customer to use single sign-on to access other websites. A service provider is a website that hosts apps. Customers can enable Salesforce as an identity provider, then define one or more service providers, so their users can access other apps directly from Salesforce using single sign-on. This can be a great help to users: instead of having to remember many passwords, they only have to remember one.
- **[Inactivity Lock](https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_inactivity.htm&release=264.0.0&type=5)**  
    Upon initial activation, Salesforce prompts the user to create an arbitrary passcode (if required by the org admin). The passcode is used to unlock the app after reboot, or an admin defined period of inactivity (1, 5, 10, or 30 minutes).
- **[Session Cookie](https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_session_token.htm&release=264.0.0&type=5)**  
    Session cookie is only used for Visualforce pages.
- **[Restrict Device Platforms](https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_restrict_device.htm&release=264.0.0&type=5)**  
    Admins can restrict Salesforce app access through the admin console by blocking the Salesforce Connected App for either platform (iOS or Android).