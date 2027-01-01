---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e5afb1271f1803b6da5112572f46cc768d78140e6b86fc87099057730fcde89
title: Optimize Search Experience with Consistent Data Display
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_optimize_search_experience_with_consistent_data_display.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_optimize_search_experience_with_consistent_data_display.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 074afa8126ad17a3b6a7501d1412103e8583b36f823a11706d6f1020b70c41e4
description: Criteria-Based Search and Filter (CBSF) now provides a more intuitive and reliable search experience with consistent data display and clear visibility into when data was last updated. Date-time fields appear in the user’s timezone using standard Salesforce formatting, and currency fields display symbols instead of codes. Any Word Search is enabled by default in all orgs, and users can view the Last Refreshed Date for search results, enhancing clarity and efficiency.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Optimize Search Experience with Consistent Data Display

Criteria-Based Search and Filter (CBSF) now provides a more intuitive and reliable search experience with consistent data display and clear visibility into when data was last updated. Date-time fields appear in the user’s timezone using standard Salesforce formatting, and currency fields display symbols instead of codes. Any Word Search is enabled by default in all orgs, and users can view the Last Refreshed Date for search results, enhancing clarity and efficiency.

**Where:** This change applies to Lightning Experience editions of Automotive Cloud, Health Cloud, Manufacturing Cloud, Nonprofit Cloud, and Public Sector Solutions where Criteria-Based Search and Filter is enabled.

**Who:** This feature is available to users with the Criteria-Based Search and Filter system permission.

**How:** These changes are automatically applied to the CBSF user interface, including the use of local timezone formatting for date-time fields (e.g., 10/25/2024, 2:36 PM) and currency symbols (e.g., $) instead of currency codes.

For administrators, to enable the Last Refreshed Date display, link the searchable object configuration to the Data Processing Engine (DPE) that populates the flat entity data. The date will then appear at the top of the search results.