---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a476a85267447381b8a4e408d1db42dc50b9506c2ce8e6dd699058439484f259
title: "Develop Secure Sites: Authenticated and Guest Users"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/communities-dev-security-authenticated-and-guest-users.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-security-authenticated-and-guest-users.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d580b0f5c426350a321a3a0333d1a999ed3c6ae655b12513c36e3aeb4aa1316
products:
  - Experiences
---

# Develop Secure Sites: Authenticated and Guest Users

When implementing an Experience Cloud site accessible by external and unauthenticated guest users, keep these security considerations in mind. External users have login privileges to your Experience Cloud site, but they can’t access your internal Salesforce org. A guest user is anyone on the internet who can visit the publicly accessible pages and components of your Experience Cloud site.

-   **[Limit Declarative Access](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-security-guest-users-declarative-access.md)**  


    Granting permission to view an object allows external users to view that object using standard controllers. Standard controllers are available in Experience Builder sites and Salesforce Tabs + Visualforce sites that have Lightning features enabled. These controllers grant access based solely on the platform declarative permissions.

-   **[Determine a Security Model](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-security-guest-users-choosing-model.md)**  


    For every use case, determine whether to implement a custom access control model or to rely on the declarative platform access control model. We recommend using the platform declarative access control model when possible. However, sometimes your requirements call for a custom access control model.

-   **[Limit Access to Apex Classes](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-security-guest-users-apex-access.md)**  


    Allow guest and external users access to only those classes that they must call.

-   **[Flow Security](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-security-guest-users-flows.md)**  


    If guest or external users must run flows, override the flow permission to grant access only to specific external user profiles, permission sets, or site guest user profiles, rather than allowing users to run all flows. Avoid running flows in system context when possible, and restrict access to subflows. Otherwise, ensure that you implement procedural access controls for those flows and subflows.

-   **[SOQL Injection](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-security-guest-users-soql-injection.md)**  


    Sanitize user-controlled data passed into dynamic SOQL queries.


