---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7e9f0be57310434bf7dab6a6aa302a79847e503561c4d77ed616f7ed3d54cd9
title: Export Data from AgentExchange Marketplace Analytics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/partner-dashboard-export.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/partner-dashboard-export.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab3beccf31c538f66c26c0dfc27594febe8817d39cbf5c9efd9de3b6b27b5423
products:
  - AppExchange
---

# Export Data from AgentExchange Marketplace Analytics

To explore your AgentExchange Marketplace Analytics data using Salesforce or another tool, export it. Data is exported in comma-separated value (.csv) format with your global filters applied. You can export all data across all traffic sources, activity types, and lead types. Custom time periods are supported for data from the previous two years. This is relative to the current date.

## Before You Begin

**note:** Export isn’t available for Co-Marketing Insights visualizations.

|User Permissions Needed| |
|-----------------------|--|
|To view Marketplace Analytics:|Manage Listings|

## Steps

1.  Log in to the [Salesforce Partner Community](https://partners.salesforce.com/pdx/s/).

2.  Click **Publishing** to navigate to the Partner Console.

3.  Click **Home** | **Analytics**.

4.  Select a listing and a time period.

5.  Click **Download Files**.


## Next Steps

When you export the data, Marketplace Analytics creates 6 CSV files. Data filtering by activity metrics, view by time scale, lead types, and traffic sources isn’t available.

|FILE|CONTENTS|
|----|--------|
|Activity Sources|A count of all activities grouped by source and activity for all sources for the selected global time period.|
|Activity Source Timeline|Activities for all sources grouped by day for the selected global time period filter.|
|Chat Engagement|All activities of all types, grouped by day and type for the selected global time period.|
|Customer Engagement|All activities grouped by day for the selected global time period.|
|Lead Events|A count of all lead types for the selected global time period.|
|Lead Events Timeline|All lead types grouped by day and lead type for the selected global time period.|

