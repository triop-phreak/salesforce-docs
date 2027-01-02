---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e408c0375d08ef75f48b82bd12b4bd9b2ca2271540d0555d7a19f48ac4994cb
title: Security Tips for Apex and Visualforce Development
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/security/pages-security-tips-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-security-tips-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 418ccf0189a1507c041d850d99a704397af00ef3b3a2d53c3b94884126fecfec
products:
  - Salesforce Platform
---

# Security Tips for Apex and Visualforce Development

## Understanding Security

The powerful combination of Apex and Visualforce pages allows Lightning Platform developers to provide custom functionality and business logic to Salesforce or to create a new standalone product running inside the Lightning Platform. But as with any programming language, developers must be cognizant of potential security-related pitfalls.

Salesforce has incorporated several security defenses in the Lightning Platform. But careless developers can still bypass the built-in defenses and then expose their applications and customers to security risks. Many of the coding mistakes a developer can make on the Lightning Platform are similar to general web application security vulnerabilities, while others are unique to Apex.

To certify an application for AppExchange, it’s important for developers to learn and understand the security flaws described. For more information, see the Lightning Platform Security Resources page on Salesforce Developers. [https://developer.salesforce.com/page/Security](https://developer.salesforce.com/page/Security).

## Open Redirects Through Static Resources

URL redirects automatically send a user to a different web page. Redirects are often used to guide navigation to a website, or refer multiple domain names belonging to the same owner to refer to a single website. Unfortunately for developers, attackers can exploit URL redirects when not implemented properly. Open redirect (also known as “arbitrary redirect”) is a common web application vulnerability where values controlled by the user determine where the app redirects.

**note:** Open redirects through static resources can expose users to the risk of unintended, and possibly malicious, redirects.

Only admins with “Customize Application” permissions can upload static resources within an organization. Admins with this permission must use caution to ensure that static resources don’t contain malicious content. To learn how to help guard against static resources that were obtained from third parties, see [Referencing Untrusted Third-Party Content with iframes ](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_resources_iframe.htm) .

-   **[Cross Site Scripting (XSS)](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-security-tips-xss.md)**  

-   **[Unescaped Output and Formulas in Visualforce Pages](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-security-tips-scontrols.md)**  


    When using components that have set the `escape` attribute to false, or when including formulas outside of a Visualforce component, output is unfiltered and must be validated for security. This is especially important when using formula expressions.

-   **[Cross-Site Request Forgery (CSRF)](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-security-tips-csrf.md)**  

-   **[SOQL Injection](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-security-tips-soql-injection.md)**  

-   **[Data Access Control](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-security-tips-data-access-control.md)**  


    The Salesforce Platform makes extensive use of data sharing rules. Each object has permissions and can have sharing settings that users can read, create, edit, and delete. These settings are enforced when using all standard controllers.


