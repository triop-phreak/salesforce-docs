---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c686d9e822648997be55636cb15afe803213a68568603fb4d1a351509d777df
title: Create and Publish Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_manage_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_manage_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a62a8eba2061b7e95b61f0a232c3882f154f45c18584f1d9f8cdba50cd8d199f
description: Learn how to create and publish layouts using the Point of Sale Layout Editor, including starting from a blank layout or a template, and managing live versions, drafts, and scheduling. Discover how to edit, save, publish, and restore layouts, ensuring your content is always up-to-date and tailored to your needs.
products:
  - Commerce
release: "264"
---
# Create and Publish Layouts

Learn how to create and publish layouts using the Point of Sale Layout Editor, including starting from a blank layout or a template, and managing live versions, drafts, and scheduling. Discover how to edit, save, publish, and restore layouts, ensuring your content is always up-to-date and tailored to your needs.

See [Layout Editor](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_manage_editor.htm&release=264.0.0&type=5 "Easily manage and customize your layout in Point of Sale with powerful editing tools. Add, insert, resize, and delete rows and cells, and adjust cell padding for precise control. Enhance user experience with features like Paginate for full-screen views, override app config settings for tailored UI options, and Snap to Grid for accurate overlay alignment.") to learn about the core building blocks within a layout (i.e., rows and cells).

## Creating a Layout

You can create a blank layout or base it on a template.

## Blank Layout

To create a layout from scratch:

1. In the CMS, go to **Layouts** \> **All Layouts**.
2. Click **Add Blank Template**.

## From a Template

To create a layout from a template:

1. In the CMS, go to **Layout Pages** > **All Layouts**.
2. Click **Add From Template**.
3. Select a template.
4. Enter a font name and click **CREATE.**

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_tip.png)

Tip In addition to the fonts in the dropdown, iOS supports [many fonts](http://iosfonts.com/) out of the box. You can click on the font name and type in the font name even if it does not appear in the dropdown list.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Information about some of the existing templates: clienteling profile iPad, iPhone, and iPod can be found in this link.

## Viewing or Editing a Layout

In the CMS, go to **Layout Pages** > **All Layouts**.

Hover over a layout and click **EDIT**.

## Search & Pagination Controls:

In the Layout Editor, to view the next page of layouts, click the right arrow icon in the top right of the screen. You can also search for layouts by typing into the search field.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_tip.png)

Tip On the All Layouts screen, layouts appear in the order in which they were published. The most recently published layout appears first, the second most recently published layout appears second, etc.

## Live Version and Drafts

The Layout Editor supports versioning and scheduled publishing. There is always one "Live" version of the layout, which is what you will see when you load the app. The different versions of the layout can be viewed and accessed from the versions panel.

Once the versions panel is open, you can view drafts or history. The current layout that is being displayed is highlighted in blue. The "Live" layout has a green icon and draft layouts have a gray icon.

![The Layout Editor showing the expanded version panel.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_manage_process_version_panel.png)

When the drawer is closed, you can tell if you are working on a draft layout or the live one by looking for the "Live" icon in the header.

## Saving, Publishing, and Scheduling

## Publishing a Layout

You can save and publish a layout with one click by clicking **PUBLISH NOW** in the top right of the screen (you will still see a confirm dialogue). If you relaunch the app, you will see the changes in the app.

## Saving a Layout

The **SAVE** button always saves the layout as a draft. The changes are not visible in the app. If you are on a draft then the current draft is saved. If you are on a "live" or "history" layout and click **SAVE** then a new draft is created.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Relaunch the app to view changes after publishing changes to a layout. In the app, it's sometimes possible to drag down to force the app to get the latest version of the current layout.

## Scheduling a Draft to Be Published

To schedule a draft to be published at a specific time and date, edit the layout and go to the draft's tab:

1. Click the dropdown next to Publish Now.
2. Click **SCHEDULE.**
3. Enter a time and date in the future.
4. Click **SCHEDULE**.

Drafts that are scheduled to be published display the publish time in the toolbar. The changes can still be made to the draft without affecting the publishing schedule.

## Restoring a Previous Version of a Layout

1. Edit the layout.
2. Open the versions panel.
3. Select the previous version of the layout under History.
4. Click **PUBLISH NOW**.

## Copying a Layout

To create a copy of an existing layout (drafts and published), refer to [Copy Tools](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_configs_copy_tools.htm&release=264.0.0&type=5 "Migrate App Configs, Layouts, and Field Mappings across environments and locales with the Point of Sale Copy Tools. Export from your current merchant/locale and import seamlessly to any other, but avoid using between single-language and multilanguage accounts to prevent bugs and unintended side effects.").

## Deleting a Layout

To delete a new layout:

1. Click **LAYOUT PAGES** from the CMS homepage or go to **Layout Pages** > **All Layouts**.
2. Hover over the preview and click the Delete icon.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Sometimes it isn't possible to delete a layout (e.g., when the layout is being used by an app config).

## Troubleshooting

If you encounter any issues while configuring or publishing your layout, reach out to Salesforce Customer Support. Copy LayoutJson is a debugging tool used by Salesforce team members to extract layout JSON data for debugging purposes. This tool simplifies the process of identifying and addressing layout-related issues, such as incorrect app configurations in the POS app.