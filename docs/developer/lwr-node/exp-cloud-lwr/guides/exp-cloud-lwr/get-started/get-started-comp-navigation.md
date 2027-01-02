---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8570605b8f5513ab4d17baa53e2c31f96f47b4e4219b8d161d436435e3dc8ac1
title: Lightning Navigation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/get-started/get-started-comp-navigation.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/get-started-comp-navigation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2abf766c93190b3e05fc61e6883908b5c4b56cd2e06ed92fa24956f83b5b7486
products:
  - Experiences
---

# Lightning Navigation

Use the `lightning/navigation` API to navigate to different pages within your site, generate URLs to different routes, and get the current `pageReference` object.

See [PageReference Types](https://developer.salesforce.com/docs/component-library/documentation/lwc/lwc.reference_page_reference_type) in the Lightning Web Components Developer Guide.

Aura templates support `comm__namedPage` schemas that use the name attribute (added in Spring ’20) and the `pageName` attribute (deprecated in Spring ’20). In LWR templates, only the name attribute is supported. The name of a page is its API name, which is configurable during page creation and visible on the page properties.

URLs for record detail pages behave a little differently in LWR sites than in Aura sites.

-   For pages of type `standard__recordPage`, the URLs that are generated using the `lightning/navigation` API include `detail` as the recordName in the URL path. The proper record name is used when the user actually visits the page through a canonical URL redirect.
-   If the current user visits a record detail page but doesn’t have access to the current record, there’s no canonical URL redirect and the record name can’t be resolved.
-   There’s no support for `pageReference` type `standard__namedPage`. Use `comm__namedPage` instead.
-   When URL slugs are enabled for LWR Commerce stores, in pages of type `standard__recordPage`, `urlPath` is supported for Category object pages, and `urlName` is supported for Product object pages. Include the `urlName` attribute for Product and `urlPath` attribute for Category in the `standard__recordPage` pageReference attributes along with the `recordId`.

**tip:** When you develop custom Lightning web components that contain links, use the `lightning/navigation` API to generate URLs for the href values as an SEO best practice. See [Basic Navigation](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.use_navigate_basic) in the Lightning Web Components Developer Guide.

## Limitations

-   The `comm__loginPage` `pageReference` type isn’t supported. Instead, navigate to the login page as a regular `comm__namedPage`.
-   The `objectApiName` attribute is required when navigating to pages of type `standard__recordPage` or `standard__recordRelationshipPage`.
-   The `actionName` attribute isn’t enforced as required when navigating to pages of type `standard__recordPage` or `standard__recordRelationshipPage`. However, including `actionName` remains a recommended best practice.

