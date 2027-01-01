---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 134b4188c8ab107f151e2b06b40670fb9e9b1113ba546591f59eace2ed61206d
title: Export and Packaging Considerations for Lightning Bolt Solutions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/community_builder_export_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.community_builder_export_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6dfaf96ab7015fd2b866b559942035ee8e941ba3c163ff9a6d3db68d36b44e4
description: Before you export and package a Lightning Bolt Solution, keep the following considerations and limitations in mind.
products:
  - Experiences
release: "264"
---
# Export and Packaging Considerations for Lightning Bolt Solutions

Before you export and package a Lightning Bolt Solution, keep the following considerations and limitations in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_tip.png)

Tip We recommend using managed packages to avoid naming conflicts with other packages in your customer’s org or your own.

## Add Custom Apps

- When you include apps in a Lightning Bolt Solution, follow general guidelines in the [Components in Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/packaging_packageable_components.htm#mdc_lightning_bolt) for developing and distributing Lightning apps.
- When you package the solution, app components are automatically added to the package. For example, the package includes customized fields, page layouts, and relationships with standard objects.

## Add Flows

- To reuse a single flow or a group of flows, add them to a flow category. Then include the flow category in your Lightning Bolt Solution.
- You can add only active flows to a flow category.

## Export and Package an Experience Builder Template

- An exported template name must be unique.
- You can export a customized template from Experience Builder and include it in a Lightning Bolt Solution, but including a template isn’t required.
- When you export a template from Experience Builder, the system removes non-alphanumeric characters from template and page names. For example, My Template #2 becomes My\_Template\_2.
- For navigation menu items that link to objects, list views are reset to the default list view. Also, custom list views for standard objects aren’t included as dependencies, although custom list views for custom objects are included.
- Only the following Administration settings in Experience Workspaces are included.
    - Change password page
    - Forgot password page
    - Home page
    - Login page
    - **Allow employees to log in directly to an Experience Cloud site** option
- The following items aren’t included when you export an Experience Builder template. After you import the template and use it to create an Experience Builder site in the destination org, you must manually reconfigure these items.
    - Most Administration settings (except for the settings already listed).
    - Experience Builder settings, including head markup and the Google Tracking ID.
    - Custom theme layout components that aren’t listed in **Settings** | **Theme** | **Configure** aren’t included. For theme layout components to be included, you don’t have to assign them to a page.
    - Custom styles in the CSS editor.
    - Localized content for multilingual sites.
    - Non-default page variations; only default page variations are included. If a page doesn’t have a default variation, the page is excluded. For example, if a page has two variations that are both set to audience-based visibility, then the page is excluded entirely.
- If you upgrade a managed template package, existing sites that are based on the upgraded template aren’t updated.
- Some pages in a template are available only when a feature is enabled in your org—for example, the Article Detail page requires Salesforce Knowledge. An exported template includes just the pages that exist in your site at the time of export. Any site that’s built using the exported template includes only those same pages. For further assistance, contact Salesforce Customer Support.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Some components show errors when you deploy or export a site as a template and require you to manually configure the component’s properties in Builder. For example, to set filters for the Object Home and Record List components in your exported site, navigate to the component properties. Then reconfigure the filter that you want to use from the dropdown menu.

## Export and Package a Theme

- You can export a custom Experience Builder theme from Experience Builder but a standalone theme can’t be included in a Lightning Bolt Solution.
- An exported theme name must be unique.
- Custom theme layout components that aren’t listed in **Settings** | **Theme** | **Configure** aren’t included. For theme layout components to be included, you don’t have to assign them to a page.
- If you upgrade a managed theme package, existing sites that are based on the upgraded theme aren’t updated.
- When you export a theme from Experience Builder, the system removes non-alphanumeric characters from your theme name. For example, My Theme #2 becomes My\_Theme\_2.

## Export and Package a Single Experience Builder Page

- The exported Experience Builder page name must be unique.
- When you export a page, the system generates a developer name (`devName`) by prepending the site name and removing non-alphanumeric characters. For example, My #awesome page in the Acme site becomes Acme\_My\_awesome\_page. Developer names longer than 80 characters are truncated.
- When you export an Experience Builder page, its page variations aren’t included in the package. Export the page variations separately.
- Exported page variations use the naming convention `[Site Name]_[Page Name]_[Variation Name]`.
    
      
    | Original Page Name | Exported Page Name | Exported Page Developer Name |
    | --- | --- | --- |
    | Coffee Fans | Coffee Fans | Acme\_Coffee\_Fans |
    | West Coast (page variation) | Coffee Fans - West Coast | Acme\_Coffee\_Fans\_West\_Coast |
    | East Coast (page variation) | Coffee Fans - East Coast | Acme\_Coffee\_Fans\_East\_Coast |
- For images in the Rich Content Editor, we export the version used in the editor, which isn’t necessarily the latest version of the asset file.
- Audience-based visibility criteria aren’t included in the export process. Manually reenter this information after importing the page to the site in the destination org.
- You can’t export individual login pages.
- Export assigns a developer name from the site, object, and page type (detail, list, or related list). You can’t rename object pages during export the way you can some standard pages, and trying to export the same object page again can fail if that exported page already exists.
- If a site already has object pages for an object, the New Page dialog doesn’t include that object to choose from again. This prevents an exported object sub-page from showing up as a separate selectable page. Standard pages can list multiple exported layouts in the wizard; object pages don’t behave the same way. If several exported object pages exist for one object in Setup, remove unneeded pages to avoid ambiguity.

#### See Also

- [Salesforce App Considerations](https://help.salesforce.com/s/articleView?id=platform.apps_considerations.htm&type=5&language=en_US)
- [Export a Customized Experience Builder Template for a Lightning Bolt Solution](https://help.salesforce.com/s/articleView?id=experience.community_builder_export_template.htm&release=264.0.0&type=5 "You can customize and export an Experience Builder template to use as a base for creating Experience Builder sites. Create custom pages, layouts, and components. Export and package the template on its own or distribute it for others to use as a part of a Lightning Bolt Solution.")
- [Export a Customized Experience Builder Page for a Lightning Bolt Solution](https://help.salesforce.com/s/articleView?id=experience.community_builder_export_page.htm&release=264.0.0&type=5 "Export pages that you’ve customized in an Experience Builder site. Use them as a base for new pages, or package and distribute them for others to use in their sites.")
- [_First-Generation Managed Packaging Developer Guide_: Create and Upload a Managed Package](https://developer.salesforce.com/docs/atlas.en-us.pkg1_dev.meta/pkg1_dev/uploading_packages.htm)