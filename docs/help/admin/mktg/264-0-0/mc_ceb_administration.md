---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dad7d9a46a3223d15b6c96b88e8afcf4c34d377444255860bfea5b3879d328aa
title: Content Builder Administration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ceb_administration.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_administration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15e7aefdf746920570fb91ca16be230601241173a02fa5d63230afd67c108e28
description: Access Content Builder setup from the Marketing Cloud Engagement toolbar by hovering over your username and selecting Setup, then searching for Content Builder Settings.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Content Builder Administration

Access Content Builder setup from the Marketing Cloud Engagement toolbar by hovering over your username and selecting **Setup**, then searching for Content Builder Settings.

## Email Autosave

Users who want to be more intentional about when edits are saved can disable Email Autosave. Disabling Email Autosave prevents Content Builder from saving accidental edits. We also disabled the timestamp and modified by fields from being updated when you made no changes, whether you have Email Autosave enabled or disabled.

When enabled, Content Builder automatically saves all changes in the editor. When disabled, Content Builder does not autosave when you edit and exit an email before clicking **Save**, or when you open and close an email without editing. Content Builder still autosaves when you navigate to a different step of the wizard.

Email Autosave is enabled by default to minimize disruption. Autosave is only available for editing emails.

Click **Edit**, check or uncheck **EnableEmail Autosave**, then click **Save**.

## Across Enterprise Sharing

This setting allows all users to share content with existing and future business units. Click **Edit** to enable or disable, then click **Save**.

## Predictable File URLs

Enable this setting to generate a friendlier and more informative name as part of the URL path for published content by using the file name. By default, Content Builder generates a random number at the end of the URL. After uploading, you can edit the file name on the properties page, but you can’t edit the URL. You can disable this setting after enabling. The URL uses the structure of the setting at the time of upload.

If Predictive URL is enabled and you want to update an image but use the same name, use **Replace** rather than **Delete**. Deleting a file removes it from the Content Builder library but the file remains published by our third party.

## Editor Configuration

Administrators can select the editor options they want available for their business unit. You can configure these editor and block tabs:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Tab</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Where</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Blocks</td><td class="slds-cell-wrap" style="vertical-align:top;">Editor</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Content</td><td class="slds-cell-wrap" style="vertical-align:top;">Editor</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Layout</td><td class="slds-cell-wrap" style="vertical-align:top;">Editor</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Design</td><td class="slds-cell-wrap" style="vertical-align:top;">Editor</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Code View (for Templates)</td><td class="slds-cell-wrap" style="vertical-align:top;">Editor</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Code View (for Template Based Emails)</td><td class="slds-cell-wrap" style="vertical-align:top;">Editor</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Block Settings</td><td class="slds-cell-wrap" style="vertical-align:top;">Block</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">HTML Editor</td><td class="slds-cell-wrap" style="vertical-align:top;">Block</td></tr></tbody></table>

- Editor Tabs - Click **Edit** to configure the tabs that are available in the editor, then click **Save**.
- Block Tabs - Click **Edit** to configure the tabs that are available in the editor, then click **Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_content_creation-264-0-0-production-enus/c72df6c9-19b1-4beb-9186-b42e61e7738b/images/icon_note.png)
    
    Note Before the January 2020 release, you could create layouts from the **Create** menu and edit them in emails even when the permission was disabled. After the release, ensure that the permission is enabled to continue creating and editing layouts.

## Block Group Configuration

Admins can select the blocks they want available for their business unit. Click **Edit** in any section to configure block visibility in the editor, then click **Save**.

You can configure these blocks:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:33.33333333333333%"> <col style="width:33.33333333333333%"> <col style="width:33.33333333333333%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Block Name</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Block Group</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Editor Availability</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Button</td><td class="slds-cell-wrap" style="vertical-align:top;">Basic</td><td class="slds-cell-wrap" style="vertical-align:top;">Email and CloudPages</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Free Form</td><td class="slds-cell-wrap" style="vertical-align:top;">Basic</td><td class="slds-cell-wrap" style="vertical-align:top;">Email and CloudPages</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">HTML</td><td class="slds-cell-wrap" style="vertical-align:top;">Basic</td><td class="slds-cell-wrap" style="vertical-align:top;">Email and CloudPages</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Image</td><td class="slds-cell-wrap" style="vertical-align:top;">Basic</td><td class="slds-cell-wrap" style="vertical-align:top;">Email and CloudPages</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Text</td><td class="slds-cell-wrap" style="vertical-align:top;">Basic</td><td class="slds-cell-wrap" style="vertical-align:top;">Email and CloudPages</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Code Snippet</td><td class="slds-cell-wrap" style="vertical-align:top;">Basic</td><td class="slds-cell-wrap" style="vertical-align:top;">Email and CloudPages</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Smart Capture</td><td class="slds-cell-wrap" style="vertical-align:top;">Basic</td><td class="slds-cell-wrap" style="vertical-align:top;">CloudPages</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">A/B Test</td><td class="slds-cell-wrap" style="vertical-align:top;">Advanced</td><td class="slds-cell-wrap" style="vertical-align:top;">Email</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Dynamic Content</td><td class="slds-cell-wrap" style="vertical-align:top;">Advanced</td><td class="slds-cell-wrap" style="vertical-align:top;">Email</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enhanced Dynamic Content</td><td class="slds-cell-wrap" style="vertical-align:top;">Advanced</td><td class="slds-cell-wrap" style="vertical-align:top;">Email</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">External Content</td><td class="slds-cell-wrap" style="vertical-align:top;">Advanced</td><td class="slds-cell-wrap" style="vertical-align:top;">Email</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Einstein Content</td><td class="slds-cell-wrap" style="vertical-align:top;">Advanced</td><td class="slds-cell-wrap" style="vertical-align:top;">Email</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Live Image</td><td class="slds-cell-wrap" style="vertical-align:top;">Advanced</td><td class="slds-cell-wrap" style="vertical-align:top;">Email</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Content</td><td class="slds-cell-wrap" style="vertical-align:top;">Advanced</td><td class="slds-cell-wrap" style="vertical-align:top;">Email and CloudPages</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Image Carousel</td><td class="slds-cell-wrap" style="vertical-align:top;">Interactive Content</td><td class="slds-cell-wrap" style="vertical-align:top;">Email</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Email Form</td><td class="slds-cell-wrap" style="vertical-align:top;">Interactive Content</td><td class="slds-cell-wrap" style="vertical-align:top;">Email</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Social Follow</td><td class="slds-cell-wrap" style="vertical-align:top;">Social Media</td><td class="slds-cell-wrap" style="vertical-align:top;">Email and CloudPages</td></tr></tbody></table>

- **[Content Builder Permissions](https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_content_builder_permissions.htm&release=264.0.0&type=5)**  
    As you get started with Marketing Cloud Engagement Content Builder, it is important to review permissions for the users in your account.