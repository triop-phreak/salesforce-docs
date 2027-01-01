---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b4dc20bab37596f37fc66a0248d76de1ad8290b8a97f333a0a397c16e530d25
title: Review Session Security Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_session_security_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_session_security_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61eb05443229949a53ac293713a24b96f4cbb69df673140e9672503c5185e305
description: Learn about session security settings.
products:
  - Security
release: "264"
---
# Review Session Security Settings

Learn about session security settings.

- **[Session Timeout Settings Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_session_timeout_settings.htm&release=264.0.0&type=5)**  
    The Salesforce session timeout control is a security measure designed to protect against unauthorized access by automatically terminating user sessions after a specified period of inactivity.
- **[Session Settings Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_session_settings.htm&release=264.0.0&type=5)**  
    Lock Sessions to Originating IP Address to prevent session hijacking by making sure that a user's session ID remains valid only when accessed from the specific IP address where it was first established.
- **[Secure Connections (HTTPS) Settings Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_secure_connections_https_settings.htm&release=264.0.0&type=5)**  
    This multi-layered control framework strengthens session integrity by enforcing continuous IP validation for every request and shielding session tokens from unauthorized script access via the HTTPOnly attribute.
- **[Caching Settings Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_caching_settings.htm&release=264.0.0&type=5)**  
    This configuration optimizes platform performance and user convenience by using a global Content Delivery Network (CDN) and secure browser caching to accelerate the delivery of static Lightning resources.
- **[Content Security Policy Protection Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_content_security_policy_protection.htm&release=264.0.0&type=5)**  
    Prevent users from bypassing security checks when viewing templates in Salesforce Classic using Internet Explorer, and enforce a rigorous framework that blocks unauthorized scripts and resources from executing within the platform.
- **[Content Security Policy (CSP) Directive Rendering Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_content_security_policy_csp_directive_rendering.htm&release=264.0.0&type=5)**  
    Enabling CSP (Content Security Policy) Directive Rendering allows your Salesforce org to adopt the latest, most restrictive security standards for how resources are loaded on Lightning pages.
- **[Cross-Site Request Forgery (CSRF) Protection Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_cross_site_request_forgery_csrf_protection.htm&release=264.0.0&type=5)**  
    Enable CSRF Protection in Salesforce session settings to secure your environment.
- **[Clickjack Protection Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_clickjack_protection.htm&release=264.0.0&type=5)**  
    Salesforce provides Clickjack Protection settings to protect your organization from UI redress attacks.
- **[Lightning Loader API Version Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_lightning_loader_api_version.htm&release=264.0.0&type=5)**  
    Enabling the latest Lightning Locker API version is a security control that ensures all Lightning components in your organization are governed by the most recent security patches.
- **[Lightning Web Security Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_lightning_web_security.htm&release=264.0.0&type=5)**  
    Enabling Lightning Web Security (LWS) is a security control that replaces the legacy Lightning Locker architecture with a modern, virtualization-based sandbox for Lightning components.
- **[Referer URL Protection Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_referer_url_protection.htm&release=264.0.0&type=5)**  
    The Referrer URL Protection control in Salesforce enables the Referrer-Policy HTTP header to regulate the amount of internal URL information shared with external websites.
- **[Cross-Origin Security Headers Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_cross_origin_security_headers.htm&release=264.0.0&type=5)**  
    Enabling Cross-Origin Opener Policy (COOP) and Cross-Origin Embedder Policy (COEP) in Salesforce session settings.
- **[Content Sniffing Protection Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_content_sniffing_protection.htm&release=264.0.0&type=5)**  
    To prevent browsers from incorrectly interpreting files as executable scripts, Salesforce admins should enable "Enable Content Sniffing Protection" within the Session Settings menu.
- **[Secure Logout Page Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_secure_logout_page.htm&release=264.0.0&type=5)**  
    This control ensures that when a Salesforce session expires in a browser tab, the user is automatically redirected to a predefined, secure URL.
- **[New User Welcome Email Settings Control](https://help.salesforce.com/s/articleView?id=xcloud.shr_new_user_welcome_email_settings.htm&release=264.0.0&type=5)**  
    The Salesforce "Link Expiration" setting for welcome emails is a security control that defines the timeframe for which a new user's activation link remains active.