---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 692a86b142f2f4ad760ae189008925dcbe669ad8fb872ddaa148a98d44d39c5b
title: Default and Active Theme Selection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_themeselection.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_themeselection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0082a8e6d68d37d259a516fac51f8d918711204e4013cecae786fde137e4ee57
description: Understand how to select and use default and active themes in the Sync Management and mobile apps.
products:
  - Consumer Goods
release: "264"
---
# Default and Active Theme Selection

Understand how to select and use default and active themes in the Sync Management and mobile apps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

Visual Studio Code Based Modeler for Consumer Goods Cloud includes two themes: the Salesforce Theme and the Salesforce High Contrast Theme. Select one of these themes as your default in the Sync Management app. You can’t customize the default theme.

Use the languages in the Language binding target of the ThemeSelection UI component to show the theme names in different languages.

Keep these considerations in mind when you select a theme.

- Only the themes marked as active in the Mobile App Themes in the Sync Management app show on the Theme Selection page. If there are no active themes, the list is empty.
- The default theme appears at the top of the list of available themes on the Theme Selection page in the Consumer Goods Offline mobile app.
- When you change the theme, reopen the mobile app to see it.
- The mobile app uses the most recently selected theme. If an admin selects a default theme after a user selects a theme in the mobile app, then the user sees the admin’s selected default theme.
- The default mobile theme is applied when the user hasn’t explicitly selected a theme and when the selected theme is no longer active or available.
- When a theme that's being used in the mobile app is deleted in the Sync Management app, the default theme settings are applied when the app restarts.
- When a theme attachment validation fails for a selected theme, the default theme is applied automatically.

#### See Also

- [Edit Mobile App Themes](https://help.salesforce.com/s/articleView?id=ind.se_task_edit_mob_app_theme.htm&type=5&language=en_US)
- [Images and Icons in Themes](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_imagesandicons.htm&release=264.0.0&type=5 "Learn about the images and icons that are available for the UI components in the Consumer Goods Cloud Offline mobile app, and how to customize them.")