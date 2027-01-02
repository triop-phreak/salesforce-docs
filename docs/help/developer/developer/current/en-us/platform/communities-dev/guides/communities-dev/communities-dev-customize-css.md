---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5bff1f3f6bb5e0f1e33d1951d2dc6d990ee14e9ba82930f74a297c6b3d00f799
title: Use the CSS Editor for Custom CSS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/communities-dev-customize-css.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-customize-css.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02b881bcfde2cf59eff43d7a239d320ec0484f29526bb87f1530ee85a415ba09
products:
  - Experiences
---

# Use the CSS Editor for Custom CSS

Use the CSS Editor in Experience Builder to create custom CSS to style elements across your Aura site. This option is suitable if you’re familiar with CSS and want to make only minor modifications to some template components.

**note:** Use custom CSS sparingly and avoid targeting DOM elements in components that you don’t own. Doing so is brittle because changes to the component’s internal DOM structure is likely to break hard-coded CSS selectors. Salesforce can change the internal implementation of Salesforce components at any point . Additionally, Salesforce Customer Support can’t help resolve any issues with custom CSS.

![CSS Editor](https://developer.salesforce.com/media/communities-dev/custom_css5.png)

To make minor CSS modifications to a component, use Chrome DevTools to inspect the page and discover the item’s fully qualified name and CSS class.

**tip:** For substantial template customizations, instead of using custom CSS, use the CSS resource in custom Lightning web components or Aura components and in custom theme layout components. If you use global overrides, always test your site in sandbox when it’s updated each release.

You can link to a CSS style sheet as either a static or external resource in the head markup in **Settings** | **Advanced**. However, because global value providers aren’t supported in the head markup or in CSS overrides, you can’t use `$resource` to reference static resources. Instead, use a relative URL using the syntax /sfsites/c/resource/_resource_name_.

For example, if you upload an image as a static resource called Headline, reference it in the CSS Editor as follows:


```nolang
.forceCommunityHeadline
{
    background-image: url('/sfsites/c/resource/headline')
}
```

Head markup is also useful for adding favicon icons, SEO meta tags, and other items. However, be aware that using the default [strict CSP security level](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-security-locker-csp.md#develop-secure-sites-csp-lws-and-lightning-locker) can affect your code.

-   **[Migrate CSS Overrides](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-migrate-css.md)**  


    Between Spring ’17 and Winter ’19, the CSS selectors of several Experience Builder components were updated. If you haven’t updated your template since then, and your site uses custom CSS to override the default template and Theme panel styles, you must migrate to the new selectors.


**See Also**  


-   [*Salesforce Help*: Static Resources](https://help.salesforce.com/articleView?id=pages_static_resources.htm)
-   [*Salesforce Help*: Add Markup to the Page `<head>` to Customize Your Experience Builder Site](https://help.salesforce.com/articleView?id=community_builder_page_head.htm)

