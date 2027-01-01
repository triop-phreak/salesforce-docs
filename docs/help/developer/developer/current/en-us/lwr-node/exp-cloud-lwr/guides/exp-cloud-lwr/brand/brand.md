---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43912bcc4e6a5dd6d3e22f53e5f4876b99e9952d8568c82f87ed1c036d40c17f
title: Brand Your LWR Site
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/brand/brand.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/brand.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8dc4fba3efa96e3f01c8733131c4b8548db4665e8fb16d975b86d37b2c2f90ed
products:
  - Experiences
---

# Brand Your LWR Site

Build LWR sites that consistently match your brand with the new Lightning Web Runtime (LWR) design system. The system includes base components that follow design best practices, and uses `--dxp` styling hooks to make it easier to get the look you want.

- **[How Branding Works in LWR Sites](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/brand-overview.md)**


    With the Lightning Web Runtime (LWR) design system, you can modify base and custom Lightning web components to achieve a consistent look and feel across your LWR site. The system uses `--dxp` styling hooks, which map to properties in the Theme panel, to help you more easily apply branding to your entire site.

- **[Enable `--dxp` Styling Hooks](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/brand-start-using.md)**


    If you created your LWR site before Summer ’21, enable `--dxp` styling hooks by adding the DXP branding style sheets to your site.

- **[`--dxp` Styling Hooks in LWR Sites](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/brand-hooks.md)**


    With `--dxp` styling hooks, you can set a single hook that affects both base and custom Lightning web components throughout your LWR site in Experience Cloud.

- **[How `--dxp` Styling Hooks Map to Theme Panel Properties](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/brand-hooks-map.md)**


    Each declarative property in the Theme panel maps to one or more programmatic `--dxp` styling hooks. When a user updates a property in the Theme panel, the system automatically updates any Lightning web component that uses the hooks associated with that branding property.

- **[Use `--dxp` Styling Hooks in Custom Components](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/brand-apply-hooks.md)**


    To build a custom Lightning web component for your site that uses the design system, use the appropriate `--dxp` styling hooks.

- **[Override Component Branding in LWR Sites with Custom CSS](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/brand-target-css.md)**


    Occasionally, styling hooks are insufficient to style a component exactly the way you want. In this situation, you can use CSS selectors to target and style preapproved “parts” within a component.

- **[Create a Color Palette for Page Sections and Columns](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/brand-section.md)**


    On many websites, it’s common to have sections of a page, such as the header, footer, or columns and banners, that use different colors from the overall site. For example, perhaps you want to create a header with a dark background and a light foreground, whereas the rest of your site does the opposite. To achieve this, you can create separate color palettes and apply them to these page areas.

- **[Create a Configurable Site Logo Component](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/brand-logo.md)**


    Use the `--dxp-s-site-logo-path` and `--dxp-s-site-logo-url` global styling hooks to create an easily configurable site logo component that you can add to your site pages. When you update the Site Logo property in the Images tab of the Theme panel, the system automatically updates any component that references the hooks.

- **[Add Custom Fonts](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/brand-custom-fonts.md)**


    You can add custom fonts by uploading the font file as a static resource. Alternatively, you can reference a file that’s hosted externally.

- **[Remove SLDS](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/brand-remove.md)**


    If necessary, you can remove Salesforce Lightning Design System (SLDS) from your site.
