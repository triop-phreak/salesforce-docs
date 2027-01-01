---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 113d8ba0cf68dc1b8182393382100bfcdbcb4dd36318a8eec0a74115f256dbdb
title: Set up Interest Tags
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/setting_up_interest_tags.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.setting_up_interest_tags.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb8c5c7e7038c8596988ce82de4621c129ea1ffbf09ba923bcec1ac7b15ea197
description: With Interest Tags, your service agents can capture the needs and interests of your customers and then offer services that appeal them the most.
products:
  - Energy and Utilities
release: "264"
---
# Set up Interest Tags

With Interest Tags, your service agents can capture the needs and interests of your customers and then offer services that appeal them the most.

Group similar interest tags into tag categories, which can then be used to create reports showing common themes and interests across your customers.

To learn more about Interest tags, visit [Interest Tags](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_interest_tags.htm&type=5&language=en_US).

Enable the Topic object on the Account, Contact, and Premise objects:

1. From Setup, in the Quick Find box, enter Topics, and then select **Topics for Objects**.
2. To enable each object one by one, select an object, and then select **Enable Topics**.

## Create Interest Tag Categories

Create Interest Tag Categories to organize Interest Tags and generate reports.

1. Select **Tag Categories** from the navigation bar.
2. In the Tag Categories list view, click **New**.
3. Enter a category name, such as Sports.
4. Enter a description.
5. If you are creating a second-level or third-level tag category, select a parent category.
6. For Level, enter 1, 2, or 3.
7. To visually represent the tag category, select an icon.
8. To activate the new category, select **Is Active** and then save your changes.

## Create Interest Tags

Create Interest Tags and organize them into Interest Tag Categories.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note If your org uses Topics, ensure that your interest tag names and topic tag names aren't identical. To check for existing topic tags, create a report.

1. Select **Interest Tags** from the navigation bar.
2. In the Interest Tags list view, click **New**.
3. Enter a tag name and description.
4. Select a tag category, and then save your changes.