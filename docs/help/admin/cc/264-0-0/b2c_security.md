---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6460bbd4ed7a586497bb9e0fb3499310fd989c297dc8f6eb1be4f2cacc55b8ee
title: Security Settings for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1bb0849b27249619dbbc1f26975d4bab676bd422fc09dab6bcf20a1a1e030a5b
description: Configure Business Manager security settings. Unified Authentication links the login of all Business Manager instances to the Account Manager login.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Security Settings for B2C Commerce

Configure Business Manager security settings. Unified Authentication links the login of all Business Manager instances to the Account Manager login.

## How B2C Commerce Security Settings Work

Security settings in B2C Commerce are global preferences that protect Business Manager and the sites in your organization. They cover how users log in, which IP addresses can reach Business Manager, how browsers connect, and how Business Manager guards against attacks such as cross-site request forgery (CSRF). If your organization uses unified authentication, users log in to Business Manager with their Account Manager credentials. You can also create access keys for external apps that log in on a user's behalf.

## Where to Find B2C Commerce Security Settings

In Business Manager, open the App Launcher, and then select Administration > Global Preferences > Security. From there, you configure login and password policies, IP address access lists, HTTPS and HSTS, cookie attributes, and the system use notification message that shows when users log in. Business Manager logs users out after 15 minutes of inactivity, and you can't change that timeout.

- **[Cross-Site Request Forgery (CSRF) Protection for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_csrf_protection_in_business_manager.htm&release=264.0.0&type=5)**  
    A CSRF attack forces a victim to make a protected request to Business Manager. This request can severely disrupt your business. To protect pages from CSRF attacks, Business Manager injects tokens into requests and logs failed validations. Use the log entries to troubleshoot failed requests.
- **[Create a Cross-Site Request Forgery (CSRF) Allowlist for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_csfr_allowlist_settings.htm&release=264.0.0&type=5)**  
    To configure CSRF, allowlist user agents and pipeline and start nodes.
- **[Support Cookie SameSite Attribute Changes for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_cookie_attribute.htm&release=264.0.0&type=5)**  
    Many browser vendors, for example Google Chrome, set their default cookie attribute SameSite=Lax. Previously, the SameSite cookie attribute defaulted to SameSite=None. When SameSite equals none, cookies require the Secure attribute indicating that they require an encrypted HTTPS connection.
- **[HTTPS for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_enforce_https.htm&release=264.0.0&type=5)**  
    Enforce HTTPS globally or per site to redirect incoming page requests that use HTTP to HTTPS. If you enforce HTTPS globally, you can't configure it at the site level. If you turn off the global preference, the site-specific settings return to their previous values.
- **[Enforce HTTPS Globally for B2C](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_enforce_https_global_preference.htm&release=264.0.0&type=5)**  
    Enforce the use of HTTPS for all sites in a B2C Commerce instance. When you turn on this setting, B2C Commerce generates URLs by using the HTTPS protocol, and incoming page requests that use HTTP redirect to HTTPS. The session bridge in the Open Commerce API (OCAPI) doesn't accept HTTP requests.
- **[JavaScript and Objects in HTML Attributes for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_javascript_in_html_attributes.htm&release=264.0.0&type=5)**  
    For security reasons, only Business Manager users with strong authentication, such as multi-factor authentication through Account Manager, can include JavaScript and embedded objects in the HTML attributes of a database object. Embedded objects use `iframe`, `object`, `applet`, or `embed` tags.
- **[Create an Access Key for Logins for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_access_keys_for_business_manager.htm&release=264.0.0&type=5)**  
    If your organization uses unified authentication, you can log in to Business Manager by using an external app access key instead of a unified authentication password. External apps include WebDAV File Access and UX Studio, Agent User Login and OCAPI, and Protected Storefront Access. Access keys expire after a year. If you enter an access key incorrectly six times, you can't use that access key or your password to log in to that authentication scope.
- **[Configure Login Settings for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_login_settings.htm&release=264.0.0&type=5)**  
    Configure user password restrictions and login lockout policies. All possible values comply with the Payment Card Industry Data Security Standard (PCI DSS). To comply with PCI DSS, Business Manager logs users out after 15 minutes of inactivity. You can't change this timeout value.
- **[Configure Access Settings for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ip_address_settings.htm&release=264.0.0&type=5)**  
    Limit access based on IP addresses. If you don't provide an allowlist or blocklist, these settings have no effect.
- **[Set HSTS for Business Manager in Global Preferences](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_hsts_for_business_manager.htm&release=264.0.0&type=5)**  
    HTTP Strict Transport Security (HSTS) improves B2C Commerce security. To secure Business Manager, HSTS instructs web browsers to access the domain by using only HTTPS.
- **[Clear Secure File Transfer Protocol (SFTP) Known Good Hosts for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_clear_sftp_known_good_hosts.htm&release=264.0.0&type=5)**  
    Business Manager remembers hosts previously used for SFTP. Clear the list of known hosts.
- **[Add a System Use Notification Message in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_system_use_notification_message_settings.htm&release=264.0.0&type=5)**  
    Create a system use notification message that shows when your users log in. Require users to acknowledge this message before they continue to log in.