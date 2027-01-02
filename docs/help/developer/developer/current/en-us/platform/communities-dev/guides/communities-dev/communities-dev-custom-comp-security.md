---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8a25a05365ce7710c9272a634f6b96ce8720d81996451d0e3025a4fedcd0836
title: Ensure Custom Components in Orgs with Experience Cloud Sites Are Secure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/communities-dev-custom-comp-security.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-custom-comp-security.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1a8ad6fc8fbeaf449aaea7719641a6441eb1a0cd11c7e198bb2849e83e85196
products:
  - Experiences
---

# Ensure Custom Components in Orgs with Experience Cloud Sites Are Secure

Developers can customize functionality and business logic in Experience Cloud sites by using custom components. As with any custom solution, developers must be aware of potential security-related pitfalls. Bypassing built-in defenses can expose sites and orgs to security risks.

For example, if a developer stores sensitive data as text in a custom component’s definition, the data can potentially be exposed. Such an exposure can happen when Digital Experiences are enabled in the org, the org has custom components, and the custom component’s developer name is known. Exposure can occur whether the site is public or private.

Data exposed can include:

-   Sensitive information stored as text in the component definition
-   The complete component definition of the component including HTML, JavaScript, and CSS files
-   Names of any other components included in the component definition
-   Any Apex controller and method names used in the component definition

Such data can be exposed for any custom component in the org, whether they’re used in the Salesforce org, on an Experience Cloud site, or when unused.

Take the following steps to decrease risk of data exposure in custom components.

-   Review the component definitions in all your custom components in the org
-   Avoid storing any sensitive data in component definitions. Sensitive data can include personally identifiable information, company confidential information, or any information deemed sensitive to your business and customers
-   Review all your custom controllers and ensure that only required user profiles have access to them
-   Ensure that only required methods are exposed using `@AuraEnabled`
-   Use a naming convention for custom components that is complex and unique to your org

