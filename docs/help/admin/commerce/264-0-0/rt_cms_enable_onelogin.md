---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48b168bf78ed4ac706e85d8820b7b6298483a73f58801d1f2e41c958fadf3eac
title: Enable OneLogin with Point of Sale CMS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_enable_onelogin.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_enable_onelogin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33d21eaa8d9d1baacfd6f9be91ef58582acb908d108eed43139b4ec5bfbd2c22
description: Integrate OneLogin with Point of Sale CMS to validate user credentials during login. After the login information is validated, establish communication with Point of Sale.
products:
  - Commerce
release: "264"
---
# Enable OneLogin with Point of Sale CMS

Integrate OneLogin with Point of Sale CMS to validate user credentials during login. After the login information is validated, establish communication with Point of Sale.

Point of Sale offers the ability to integrate identity and access management tools such as OneLogin into a Content Management System (CMS). OneLogin can be used to validate the credentials of a user during login. After the login information is validated, communication with the Point of Sale is established. This article explains the requirements and configuration needed to integrate OneLogin with CMS.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important This article applies to the legacy platform. If you're on Hyperforce, configure CMS SSO through Salesforce Core instead. See [Point of Sale Single Sign-On](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_single_signon.htm&release=264.0.0&type=5 "Point of Sale Single Sign-On (SSO) lets users sign in with a single set of credentials and access components such as the Content Management System (CMS) and the POS app. Point of Sale supports common identity providers (IdPs), including OneLogin and Azure Active Directory (Azure AD)."). Also, the steps in this article aren't for integrating OneLogin with the Point of Sale (POS) app. For more information, read [Enabling OneLogin with POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_settings_one_login.htm&release=264.0.0&type=5 "Integrate your Point of Sale (POS) app with OneLogin to validate store associate credentials. Verify secure communication with Salsesforce and streamline user management using your existing identity and access management tools. Configure your OneLogin portal and CMS settings to enable seamless authentication for both online and offline access.").

1. Create your OneLogin account by referring to "Step 1: Configure OneLogin" in OneLogin Authentication.
2. After your account has been set up, provide your Point of Sale Customer Success Manager (CSM) with the following information:
    
    1. Base URI
    2. Client ID
    3. Client Secret
    
    After this information is received, it'll be custom-coded by Point of Sale.
3. Your Point of Sale CSM provides a Callback URL which you use to enter into your OneLogin account under Redirect URIs.
4. Save and test your changes.