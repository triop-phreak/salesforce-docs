---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d478b6033acb7b8b5f3d89081efd4cf20f66cb6cc78b677a6827823c729c8337
title: Set Up Layout Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_layouts_settings_layout_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_settings_layout_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81cd1696054d0c12725a9792fa23d40223858d7f2dd1dd4270926da9ace38651
description: Layout groups (aka Personalized Layouts) in Point of Sale enable you to tailor app experiences for different user segments, such as gender and loyalty tier, ensuring a more relevant and engaging experience for each customer. By customizing layouts, you can enhance user satisfaction and drive higher engagement and loyalty.
products:
  - Commerce
release: "264"
---
# Set Up Layout Groups

Layout groups (aka Personalized Layouts) in Point of Sale enable you to tailor app experiences for different user segments, such as gender and loyalty tier, ensuring a more relevant and engaging experience for each customer. By customizing layouts, you can enhance user satisfaction and drive higher engagement and loyalty.

![Examples of gender based layout groups.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_settings_layout_group_examples.png)

The Layout Groups functionality depends on several different areas in the CMS.

## Enable Layout Groups Setting

The Layout Groups setting must be enabled for this feature to work.

1. In CMS, go to **Store Management** | **Store Settings** | **Personalization** | **Advanced**.
2. Under Advanced, toggle on **Enable Layout Groups**.

## Create a Segment

Segments are groups of users that share certain characteristics like gender or loyalty tier.

1. In CMS, go to **Layouts** | **Personalization** | **Segments**.
2. Click **Create** in the upper right.
3. Complete the required fields and save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Backend configuration and integration are required to configure the segments. The exact segment value (from the external system) must be entered when creating segments in the CMS.

Segment Types

- Loyalty Tier (requires loyalty integration)
- Demographic
- Gender (requires gender be part of account creation)
- Is Profile Complete
- Is Gift Eligible
- Logged In Status
- App Version
- Segment Group (combination of multiple segment types (e.g., gender and loyalty tier))

## Create a Layout Group

A layout group defines the mapping between user segments and layouts. For example, a layout group can map gender segments with gender-specific layouts.

1. In CMS, go to **Layouts** | **Personalization** | **Layout Groups**.
2. Click the plus icon.
3. Create mappings of the layouts and segments.
4. Select **Set as Default** for one layout (see note below)
5. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note The layout that is set as the default layout is used if a customer doesn't fall into any of the segments defined in the layout groups.

## Assign a Layout Group to an App Tab

A layout group can be assigned to a tab in the app config (for example, the home tab). This is done by editing the app config:

1. In CMS, go to **Apps** | **All**.
2. Edit a selected app config.
3. For the tab's **Deeplink type** select **Layout**.
4. Select a Layout Group from the dropdown.
5. Save your changes.

The checkbox icon indicates the default layout that is shown when a user doesn't match any of the segments. The blue vertical bar to the left of the layout indicates which layout preview is currently being shown.

![The Layout Editor toolbar with a blue vertical bar indicating the homepage female layout group is displayed preview.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_layouts_settings_layout_group_preview_bar.png)

## Deep Link to a Layout Group

To deep link to a layout group in the Layout Editor:

1. In your app config, select a cell.
2. Click **Deep link** from the toolbar.
3. Go to **Layout** | **Layout**.
4. Under Layout Type, select **Layout Group**.
5. Under Layout Group, select a group.
6. Click **Set** and save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note You can only deep link to a layout group that is being used as one of the tabs in the app config.