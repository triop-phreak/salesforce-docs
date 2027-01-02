---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f475c00e553c7a950e29c00d1b2747d50f20f461f0eaf82e5c754157cee5214
title: Authorization and Access Control
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/secure-coding/guides/secure-coding/secure-coding-authorization-access-control.md
canonical_url: https://developer.salesforce.com/docs/platform/secure-coding/guide/secure-coding-authorization-access-control.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1b649128c01eedf6106a087f76acaa997160c0b0ffac2eecafb98cac3e10ead
products:
  - Security
---

# Authorization and Access Control

Authorization and access control ensures that your users can only access resources they’re permitted to use in a web application. Common vulnerabilities include directory traversal, insecure direct object reference, bypassing authorization mechanisms, and privilege escalation.

## Understand User Roles and Access Control

User roles help in managing access rights and other privileges for your web applications.

-   Unauthenticated users can access only the login page.
-   Regular users can use most parts of the application but can’t access areas such as maintenance or setup pages.
-   Administrators have full access, including to the restricted areas of the application.

Sometimes users can gain unauthorized access, called an authorization bypass. A specific type of authorization bypass, called privilege escalation, happens when a user with limited access gains permissions for a higher-level role, like an administrator. This authorization bypass can result in access to sensitive or restricted features.

The way these vulnerabilities appear in a web application can be application-specific, but common authorization vulnerabilities exist and can be tested for [Authorization and access control](http://cwe.mitre.org/data/definitions/285.html) and are cited in the [CWE/SANS Top 25 Most Dangerous Programming Errors](http://cwe.mitre.org/top25/) report.

-   **[Test Your Application for Vulnerabilities](https://developer.salesforce.com/docs/platform/secure-coding/guide/secure-coding-access-control-test-for-vulnerabilities.md)**  


    Test your applications for authorization and access control vulnerabilities to ensure web application security.

-   **[Protect Your Application from CRUD/FLS Vulnerabilities](https://developer.salesforce.com/docs/platform/secure-coding/guide/secure-coding-access-control-protect-from-crud-fls-vulnerabilities.md)**  


    Implement secure coding practices in Apex and Visualforce by enforcing object-level, field-level, and record-level access controls to prevent unauthorized data exposure or manipulation. Follow your organization's security policy on both standard and custom objects while ensuring that your app adapts to users with limited access.

-   **[Protect Your Application from Sharing Violations](https://developer.salesforce.com/docs/platform/secure-coding/guide/secure-coding-access-control-protect-from-sharing-violations.md)**  


    Enforce sharing rules to prevent inadvertent exposure of sensitive data.


