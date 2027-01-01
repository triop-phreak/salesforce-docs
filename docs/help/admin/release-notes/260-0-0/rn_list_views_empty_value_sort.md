---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1073eecf92b5aadd135b3f2773cbc4c58bf0a1c0d273c325a809a19999757ee8
title: Use Updated Empty Value Placement in List View Sorting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_list_views_empty_value_sort.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_list_views_empty_value_sort.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c15f9b0b78e486d93ef0bd0ebf0ef2cbbde603764ab571628bd9ad6179ae78f
description: When you sort a list view, blank fields, or null values, now are treated as the highest value in the dataset. For example, let’s say you have a column with the data 5, 9, null, and 2. If you sort this column in ascending order, you see 2, 5, 9, null. Previously, Salesforce treated blank fields as the lowest value, so that in the example given, you saw the data as null, 2, 5, 9.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Use Updated Empty Value Placement in List View Sorting

When you sort a list view, blank fields, or null values, now are treated as the highest value in the dataset. For example, let’s say you have a column with the data 5, 9, null, and 2. If you sort this column in ascending order, you see 2, 5, 9, null. Previously, Salesforce treated blank fields as the lowest value, so that in the example given, you saw the data as null, 2, 5, 9.

**Where:** This change applies to Lightning Experience in all editions.