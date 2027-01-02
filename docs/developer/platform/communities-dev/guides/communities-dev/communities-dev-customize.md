---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4253532daa9065d40138ef6b918ad989cdc1e45dab99cf05731ba55472ceac6a
title: Brand Your Aura Site
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/communities-dev-customize.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-customize.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f525ed2623bba482eecb6edd5e87d5907300c8a757892169fa5e8b20ee413691
products:
  - Experiences
---

# Brand Your Aura Site

Customize the look and feel of your Aura site using the Theme panel in Experience Builder or develop your own custom components to achieve a pixel-perfect design.

Within Experience Builder, you can modify styles that are specific to the template and therefore can’t be shared between sites. The options in Experience Builder are the simplest to use and don’t require component development.

-   [The Theme panel](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-customize-brand.md#update-a-template-with-the-theme-panel) updates the template with simple, point-and-click properties. This approach is ideal for admins to use.

    Individual component property panels, such as for headers or search, provide additional more specific adjustments in look and feel.

-   [The CSS Editor](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-customize-css.md#use-the-css-editor-for-custom-css) lets you create custom CSS to style elements across your site. This option is suitable if you’re familiar with CSS and want to make only minor modifications to some template components. With theme swapping in Aura sites, custom CSS is tied directly to your active theme.

To customize the appearance of your site completely, however, you need to develop your own custom components. Aura sites support both Lightning web components and Aura components. Where possible, we recommend developing Lightning web components we because they perform better and are easier to develop.

-   Custom Lightning web components and Aura components encapsulate a CSS resource as part of the component bundle, making the components reusable across sites.
-   Content layout components define the content regions of your page and contain components.
-   [Theme layout components](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-customize-theme.md#customize-the-theme-layout-of-your-template) let you customize the structural layout of the template, such as the header and footer, and override its default styles.

-   **[Update a Template with the Theme Panel](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-customize-brand.md)**  


    Within Experience Builder, the simplest way to change the look of a template is with the Theme panel. Administrators can quickly style an entire sites using the theme panels to apply colors, specify fonts, add a logo, or adjust general page structure and defaults.

-   **[Use the CSS Editor for Custom CSS](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-customize-css.md)**  


    Use the CSS Editor in Experience Builder to create custom CSS to style elements across your Aura site. This option is suitable if you’re familiar with CSS and want to make only minor modifications to some template components.

-   **[Use Custom Fonts in Your Experience Builder Site](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-customize-font.md)**  


    Upload custom fonts as static resources and use them for primary and header fonts throughout your site. If you’ve more than one font file to upload, use a .zip file.

-   **[Customize the Theme Layout of Your Template](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-customize-theme.md)**  


    To put your own stamp on a template theme and transform its appearance, build a custom theme layout component. You can customize the template’s structural layout, such as the header and footer, and override its default styles.

-   **[Use Expressions to Add Dynamic Data to Aura Sites](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-expressions-aura.md)**  


    With expressions, you can access property values and other information to pass into a component's attributes.

-   **[Configure Swappable Search and Profile Menu Components](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-customize-swappable.md)**  


    Create custom components to replace the template’s standard Profile Header and Search & Post Publisher components in Experience Builder.

-   **[Ensure Custom Components in Orgs with Experience Cloud Sites Are Secure](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-custom-comp-security.md)**  


    Developers can customize functionality and business logic in Experience Cloud sites by using custom components. As with any custom solution, developers must be aware of potential security-related pitfalls. Bypassing built-in defenses can expose sites and orgs to security risks.


