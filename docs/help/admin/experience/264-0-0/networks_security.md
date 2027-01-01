---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44d7f254d88278e8b8e334f6be5b8522c9908b02f321d6201ff96174371aa3a5
title: Secure Your Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3197cd0d1bb7df28ed6413d79e29911199608b20e0d78eed07249489f541dc55
description: You can help keep your Experience Cloud site more secure by enabling clickjack protection, authenticating users, encrypting data, and protecting against malicious resources and vulnerabilities in components using CSP and Lightning Locker. These options allow you to maintain the security of your site while still using the external sources you need. In addition, you can use various settings and permissions to protect your data and your customers’ data, and publicly share the site with guest users.
products:
  - Experiences
release: "264"
---
# Secure Your Experience Cloud Site

You can help keep your Experience Cloud site more secure by enabling clickjack protection, authenticating users, encrypting data, and protecting against malicious resources and vulnerabilities in components using CSP and Lightning Locker. These options allow you to maintain the security of your site while still using the external sources you need. In addition, you can use various settings and permissions to protect your data and your customers’ data, and publicly share the site with guest users.

- **[Sharing CRM Data in an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_sharing_CRM_data_cheatsheet.htm&release=264.0.0&type=5)**  
    Sharing CRM data in an Experience Cloud site can seem like a daunting task. You need to consider the various layers of sharing data in an internal Salesforce org, and then add the extra security layers included in a portal or community implementation. Here’s a cheat sheet of all the resources you need when setting up data sharing for your Experience Cloud site.
- **[Enable Clickjack Protection in Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=experience.networks_clickjack_protection.htm&release=264.0.0&type=5)**  
    Clickjacking is a type of attack that tricks users into clicking something, such as a button or link, because they perceive it to be safe. By creating hidden iframes pointing to your Experience Cloud site pages, hackers can entice users to click an element that appears to be on a different web page. But instead of the visible element handling the click, the click is hijacked and some element of the invisible site iframe on top receives it. Clickjacking can potentially lead to data intrusion, unauthorized emails, changed credentials, or other malicious site-specific results. With clickjack protection, however, you can secure your site by controlling whether browsers allow frames pointing to your pages.
- **[Authenticate Experience Cloud Site Users](https://help.salesforce.com/s/articleView?id=experience.networks_authentication_options.htm&release=264.0.0&type=5)**  
    You have several options for authenticating customers and employees in your Experience Cloud site. Customers are users with Community, Customer Portal, External Identity, or partner portal licenses. By default, they can log in with the username and password that Salesforce assigns them for the Experience Cloud site. Your Salesforce org’s employees are users with full Salesforce licensing capabilities. These users follow the employee login flow using their Salesforce username and password. Beyond these default settings, you can configure SAML, third-party authentication providers, or OAuth to authenticate and authorize all users accessing your site. You can also configure self-registration to use Login Discovery, which makes it easier for users to authenticate.
- **[Encrypt Experience Cloud Site Data](https://help.salesforce.com/s/articleView?id=experience.networks_encryption.htm&release=264.0.0&type=5)**  
    You can add a measure of security to your Experience Cloud sites by encrypting files, attachments, and supported fields.
- **[CSP and Lightning Locker in Experience Builder Sites](https://help.salesforce.com/s/articleView?id=experience.networks_security_csp_overview.htm&release=264.0.0&type=5)**  
    Experience Builder sites use Content Security Policy (CSP) and Lightning Locker to secure your site from malicious attacks and custom code vulnerabilities. CSP is a W3C standard that controls the source of content that can be loaded on your site’s pages and helps protect against cross-site scripting (XSS) attacks. Lightning Locker is a Salesforce architectural layer that allows third-party Lightning components and custom code to run safely on the same page in the browser. With different levels of security, you can optimize your site security choices and tolerance for risk.
- **[Experience Cloud Cookies](https://help.salesforce.com/s/articleView?id=experience.networks_cookies.htm&release=264.0.0&type=5)**  
    Experience Cloud uses cookies to improve functionality and accelerate processing times. By saving a user’s settings, cookies can enhance the user’s experience and the performance of the Experience Cloud site.