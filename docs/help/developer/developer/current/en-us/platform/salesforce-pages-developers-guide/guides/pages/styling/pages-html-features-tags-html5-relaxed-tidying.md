---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f0444668dbd3ed5c0c9774fd1ad9ca24cd9c6e723701d50780436f193077e7af
title: Relaxed Tidying for the HTML5 Doctype
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/styling/pages-html-features-tags-html5-relaxed-tidying.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-html-features-tags-html5-relaxed-tidying.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e21625ef2be4b1ecdb4b5308231b8d4d46f72fc0f4237cacf7880b6ce7c52f14
products:
  - Salesforce Platform
---

# Relaxed Tidying for the HTML5 Doctype

To relax the default HTML tidying for HTML5 applications where it causes problems, set the `docType` to “html-5.0” and the API version to 28.0 or greater.

Beginning in API version 28.0, the tidying behavior for Visualforce pages with `docType="html–5.0"` changed for the `POSTBACK` context, so that HTML5 tags and attributes aren’t stripped away. Visualforce always validates the XML correctness of every page when it’s saved, and requires that the page be well-formed XML, but post-process tidying no longer removes unknown tags or attributes for `POSTBACK` requests. This should make it much easier to work with HTML5 and JavaScript frameworks that use HTML attributes extensively.

It’s worth remembering that while modern browsers are very good at doing their own tidying, that behavior is less consistent than rendering valid markup. Reduced HTML tidying in `html–5.0` mode represents a smaller safety net, in return for significantly increased flexibility. We recommend you use this relaxed tidying mode only on HTML5 pages that need it, and with HTML validation and debugging tools in hand.

**note:** In API version 28.0 or greater, the scope of how the `docType` is determined for a page is different. When child pages are added to a root page using `<apex:include>`, if *any* page in the hierarchy is set to `docType="html–5.0"` and the *root* page is set to API version 28.0 or later, the *entire* page hierarchy is rendered in `html–5.0` mode.

**See Also**  


-   [Using a Custom Doctype](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-styling-doctype.md)

