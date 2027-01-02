---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4a5f3154f1a8c9e04e7517a5e5f30564a7064f49c42d1fdbc309c7791d1708cf
title: Create and Edit Private Content in Personal Space
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/personal_space.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/personal_space.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6c72b3eef4194e715ca12afe8bd0040c347d02719c5e461bdf648a93fcb8a3ec
description: Save content to a Personal Space on Tableau Cloud or Tableau Server to keep the content private.
---
[Skip to main content](#main-content)

# Create and Edit Private Content in Personal Space

Personal Space is a private location for all Explorers and Creators to save content to when working in a Tableau Site. Content saved in Personal Space can’t be shared with other users but can be moved to a project when you’re ready for others to see it. Within Personal Space, you can create a new workbook or save a workbook to Personal Space as a separate copy. You can also move existing content you own into Personal Space for editing, then move it back to a project later. Explorers can download workbooks in Personal Space, including all data included in the workbook. Data sources and flows can’t be saved to your Personal Space.

## Privacy in Personal Space

Content saved to your Personal Space is only visible to you and site administrators. Site administrators can’t directly access any user’s Personal Space or edit content in someone else’s Personal Space, but they can view and manage Personal Space workbooks. Personal Space workbooks appear in administrator search results and as a workbook location on the Explore page. In addition, the permissions menu is unavailable when a workbook is in Personal Space because the workbook is private.

### Tableau Catalogue and Personal Space

Starting in 2019.3, Tableau Catalog is available with Data Management in Tableau Server and Tableau Cloud. For more information, see "About Tableau Catalog" in the Tableau Server or Tableau Cloud Help.

When Tableau Catalog is enabled in your work environment, the information about workbooks you save in your Personal Space is indexed by Catalog. These workbooks are included in lineage counts. However, only you can see the workbooks. Furthermore, users who browse through the lineage tool see Permissions required instead of information about workbooks in your Personal Space.

### Collaboration tools

When a workbook is in Personal Space, some functionality is disabled, including share, metrics, comments, alerts and subscriptions. Existing alerts and subscriptions to you will continue running, but alerts and subscriptions to others will fail, since the content is now private. Metrics can’t be created in Personal Space but will continue to work if a connected workbook is moved there. (The legacy Metrics feature was retired in February 2024 for Tableau Cloud and in Tableau Server version 2024.2. For more information, see [Create and Troubleshoot Metrics (Retired)](https://help.tableau.com/current/online/en-gb/metrics_create.htm).)

These limitations are removed when the workbook is moved or saved to another location. For example, if a workbook contains comments and moves to Personal Space, existing comments are hidden. Comments are restored when the workbook is moved to another location.

### Extract refreshes in Personal Space

To limit resource consumption, existing extract refreshes continue to run if they’ve been scheduled, but new extract refreshes can't be scheduled while a workbook is in Personal Space.

## Find content in Personal Space

You can access Personal Space from the left navigation menu to see all your Personal Space content or create a new workbook, and you can save to Personal Space when creating or editing a workbook anywhere on the site.

![Personal Space tab in Tableau Cloud.](/tableau/current/en-gb/server-linux/en-gb/Img/ps-navigation.png)

![Path to publish a workbook to your personal space.](/tableau/current/en-gb/server-linux/en-gb/Img/ps-save.png)

You can also see workbooks in Personal Space from the Explore page when All Workbooks is selected, and you can filter down to Personal Space content.

![Tableau cloud Explore tab dropdown with a list of workbooks and projects.](/tableau/current/en-gb/server-linux/en-gb/Img/ps-explore.png)

## Publish a workbook to Personal Space

Personal Space works much like a private project for you to publish a new or existing workbook to from Tableau Cloud, Tableau Server or Tableau Desktop.  

If Personal Space is enabled, drafts are automatically saved in Personal Space regardless of which project the new workbook is created in.

If Personal Space is _not_ enabled, drafts of new workbooks are saved within the project. However, if a new workbook is created at the top-level project, the draft isn’t saved anywhere.

### Publish a workbook to Personal Space on Tableau Server or Tableau Cloud

1. With the workbook open, select File > Publish As.
2. Under Location, select Personal Space.
    
    ![Path to publish a workbook to your personal space.](/tableau/current/en-gb/server-linux/en-gb/Img/ps-save.png)

**Note:** Explorers can only save workbooks to Personal Space and may not see a location selection dialog.

### Publish a workbook to Personal Space from Tableau Desktop

Starting in 2023.1, you can publish a workbook to Personal Space from Tableau Desktop.

1. With the workbook you want to publish open in Tableau Desktop, select Server > Publish Workbook.
2. Under Project, select Personal Space.
3. Under Data Sources, select Edit.
4. In the Manage Data Sources popup under Publish type, select Embedded in workbook for all data sources. You must embed data sources when publishing from Tableau Desktop, because you can’t publish data sources separately to Personal Space.
5. Fill out the remainder of the publishing options as usual. For more information, see [Comprehensive Steps to Publish a Workbook](https://help.tableau.com/current/pro/desktop/en-gb/publish_workbooks_howto.htm).

## Move workbooks to Personal Space

You can move an existing workbook to Personal Space if you are the owner of the workbook and there is room in your Personal Space. Personal Space storage limits are set by administrators.

To move a workbook to Personal Space:

- Select a workbook, then click the Actions drop-down menu.
- Select Move.
- Under Location, Select Personal Space.

**Note:** Explorers can only save workbooks to Personal Space and may not see the move action or location selection dialog.

For more information, see [Perform actions](https://help.tableau.com/current/pro/desktop/en-gb/qs_content_page.htm#perform-actions) in the Manage Web Content help topic.

When you move an existing workbook or data source to Personal Space, tools like share, alerts and subscriptions become hidden. Existing extract refreshes continue to run if they’ve been scheduled, but users can’t schedule new extract refreshes within their Personal Space.

Existing subscriptions and alerts also continue but can’t be edited from Personal Space and will fail if other users are recipients. Existing connected metrics will continue to refresh, but the connected view will not be visible to other users.

## Move workbooks from Personal Space

When you move a workbook out of Personal Space, collaboration tools like share, alerts and subscriptions become visible, and any existing comments reappear.