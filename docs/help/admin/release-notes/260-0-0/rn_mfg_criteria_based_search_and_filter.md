---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24e1541409e0b1136b017ca612184fb58aeec5611edbf6b0a8c626c60fa34536
title: Enhance Search Experience with Criteria-Based Search and Filter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_mfg_criteria_based_search_and_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mfg_criteria_based_search_and_filter.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 799e58394c68fd69812b43f09eb258b4fc7412b1bbc3825b8cba48f48d0f87f1
description: Criteria-Based Search and Filter (CBSF) now provides a more intuitive and reliable search experience with consistent data display and clear visibility into when data was last updated. Date-time fields appear in the user’s timezone using standard Salesforce formatting, and currency fields display symbols instead of codes. Any Word Search is enabled by default in all orgs, and users can view the Last Refreshed Date for search results, enhancing clarity and efficiency.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Enhance Search Experience with Criteria-Based Search and Filter

Criteria-Based Search and Filter (CBSF) now provides a more intuitive and reliable search experience with consistent data display and clear visibility into when data was last updated. Date-time fields appear in the user’s timezone using standard Salesforce formatting, and currency fields display symbols instead of codes. Any Word Search is enabled by default in all orgs, and users can view the Last Refreshed Date for search results, enhancing clarity and efficiency.

**Where**: This change applies to Lightning Experience in all editions with Criteria-Based Search and Filter.

**Who**: This feature is available to users with the Criteria-Based Search and Filter system permission.

**How**: These changes are automatically applied to the CBSF user interface, including the use of local timezone formatting for date-time fields (e.g., 10/25/2024, 2:36 PM) and currency symbols (e.g., $) instead of currency codes.

For administrators, to enable the Last Refreshed Date display, link the searchable object configuration to the Data Processing Engine (DPE) that populates the flat entity data. The date will then appear at the top of the search results.