---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6cddc695d6eb2ef44d821f67a9d329a0945b695b74b84f35f8c464f82d65ea41
title: Making API Calls from Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/js/js-api-calls-platform.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/js-api-calls-platform.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c89c85b193054a5953566c511b238c5aa1ba682743c931af9b300f9e094108f5
products:
  - Salesforce Platform
---

# Making API Calls from Components

By default, you can’t make calls to third-party APIs from client-side code. Add a remote site as a Trusted URL with Content Security Policy (CSP) directives to allow client-side component code to load assets from and make API requests to that site’s domain.

The Lightning Component framework uses Content Security Policy ([CSP](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP)) to impose restrictions on content. The main objective is to help prevent cross-site scripting ([XSS](https://www.owasp.org/index.php/Cross-site_Scripting_(XSS))) and other code injection attacks. Lightning apps are served from a different domain than Salesforce APIs, and the default CSP policy doesn’t allow API calls from JavaScript code. You change the policy, and the content of the CSP header, by adding Trusted URLs.

**important:** Otherwise, you can’t load JavaScript resources from a third party, even if it’s a trusted URL. To use a JavaScript library from a third-party site, add that third-party site to a static resource, and then add the static resource to your component. After the library is loaded from the static resource, you can use it as normal.

Sometimes, you have to make API calls from server-side controllers rather than client-side code. In particular, you can’t make calls to Salesforce APIs from client-side Aura component code. For information about making API calls from server-side controllers, see [Making API Calls from Apex](https://developer.salesforce.com/docs/platform/aura-platform/apex/apex-api-calls.md#making-api-calls-from-apex).

**See Also**  


-   [*Security for Lightning Components:* Content Security Policy Overview](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/content-security-policy-intro.html)

