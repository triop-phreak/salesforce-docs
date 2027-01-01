---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81d94bc8a92429d3c64072a0ac927f2a94a3c3828a0628f7b9b7351b52a6dcdf
title: Secure Coding Cross Site Request Forgery
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/secure-coding/guides/secure-coding/secure-coding-cross-site-req-forgery.md
canonical_url: https://developer.salesforce.com/docs/platform/secure-coding/guide/secure-coding-cross-site-req-forgery.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98afe6dd7347b3733b419bb2c7f192f92e2ee9e6693fe670eb5ca2ead258f858
products:
  - Security
---

# Secure Coding Cross Site Request Forgery

Learn how to protect your AppExchange solutions from Cross-Site Request Forgery (CSRF), a security threat where a malicious website manipulates a user's browser to perform unauthorized actions without their knowledge. You can implement Salesforce-specific defense strategies across Aura, Lightning Web Components (LWC), Visualforce, and Flows.

## Understand Cross Site Request Forgery (CSRF)

Cross-Site Request Forgery (CSRF) is a security vulnerability where an attacker tricks a logged-in user into performing unintended actions in a web application. In Salesforce, an attacker can abuse an authenticated user's session to modify records, change settings, or trigger business logic without the user's consent.

Here are a few threats that CSRF poses.

-   Any exposed Visualforce pages, Lightning components, or custom Apex endpoints in your package can be misused if unprotected.
-   CSRF attacks can cause unauthorized changes in Salesforce, harming data integrity and user trust.

For additional guidance and best practices, refer:

-   [Cross Site Request Forgery (CSRF)](http://www.owasp.org/index.php/Cross-Site_Request_Forgery)
-   [The Cross-Site Request Forgery (CSRF/XSRF) FAQ](http://www.cgisecurity.com/csrf-faq.html)
-   [Cross-Site Request Forgeries](http://shiflett.org/articles/cross-site-request-forgeries)

-   **[Protect Your Application from CSRF Vulnerabilities](https://developer.salesforce.com/docs/platform/secure-coding/guide/security-protect-application-from-csrf-vulnerabilities.md)**  


    Secure your applications against CSRF vulnerabilities. While Salesforce automatically protects components built with Apex and Visualforce, verify that protections are enabled when using other development frameworks.


