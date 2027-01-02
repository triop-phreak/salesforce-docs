---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec914cfe2db63b3900a7acd1ccad2bf9d6f8a61c989dc2a7b9ce10c251acb212
title: Supported HTML Tags
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref/ref-supported-html-tags.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-supported-html-tags.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23fdf515306f8a90aae7f9e67960cc7bd61c23c584da7a71b9dd59a42645d35f
products:
  - Salesforce Platform
---

# Supported HTML Tags

The framework supports most HTML tags, including the majority of HTML5 tags.

We recommend that you use components in preference to HTML tags. For example, use `lightning:button` instead of  `<button>`.

Components are designed with accessibility in mind so users with disabilities or those who use assistive technologies can also use your app. When you start building more complex components, the reusable out-of-the-box components can simplify your job by handling some of the plumbing that you would otherwise have to create yourself. Also, these components are secure and optimized for performance.

Note that you must use strict [XHTML](http://www.w3.org/TR/xhtml1/). For example, use `<br/>` instead of `<br>`.

Some HTML tags are unsafe or unnecessary. The framework doesn’t support these tags.

The `HtmlTag` enum in [this Aura file](https://github.com/forcedotcom/aura/blob/master/aura/src/main/java/org/auraframework/def/HtmlTag.java) lists the supported HTML tags. Any tag followed by `(false)` is not supported. For example, `applet(false)` means the `applet` tag isn't supported.

-   **[Anchor Tag: \<a\>](https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-supported-html-tags-a.md)**  


    Don’t hard code or dynamically generate Salesforce URLs in the `href` attribute of an `<a>` tag. Use events, such as `force:navigateToSObject` or `force:navigateToURL`, instead.


**See Also**  


-   [Supporting Accessibility](https://developer.salesforce.com/docs/platform/aura-platform/accessibility/accessibility.md)

