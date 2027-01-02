---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30398286e15050964ec4e83ae1e51aa3d3894019ad6408cf17d5f97e3cc6a5c4
title: Create a Weekly Unique Users Recipe
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/second-generation/appexchange/app-analytics/app-analytics-cookbook/app-analytics-cookbook-recipe-csm-weeklyuu.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/app-analytics-cookbook-recipe-csm-weeklyuu.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca8d71df6c08a672c2c03b1e07b4b6eff7783353c9d64704c990d3d58686cd43
products:
  - AppExchange
---

# Create a Weekly Unique Users Recipe

This recipe produces a unique count of users by week.

In your org in Analytics Studio in CRM Analytics:

1.  In All items on the Datasets tab, select your DailyAggregation dataset.

2.  Under Bar Length, click **Count of Rows**.

3.  Click **Unique**.

4.  Select **user_id_token**.

5.  Select **Charts**.

6.  Click **Column**.

7.  Under Bars, click **+** and search for `timestamp_DMY`.

8.  Select **Year-Week**.

9.  Click **Save**.

10. Name your lens `Weekly Unique Users`.

11. Select your PartnerIntelligence app.

12. Click **Save**.

## Example

![A sample Weekly Unique Users CRM Analytics lens](https://developer.salesforce.com/media/pkg2_dev/app_analytics_cookbook_recipe_csm_weeklyuu.png)

SAQL:

```nolang
q = load "DailyAggregation";
q = group q by ('timestamp_derived_DAY_formula_Year', 'timestamp_derived_DAY_formula_Week');
q = foreach q generate 'timestamp_derived_DAY_formula_Year' + "~~~" + 'timestamp_derived_DAY_formula_Week' as 'timestamp_derived_DAY_formula_Year~~~timestamp_derived_DAY_formula_Week', unique('user_id_token') as 'unique_user_id_token';
q = order q by 'timestamp_derived_DAY_formula_Year~~~timestamp_derived_DAY_formula_Week' asc;
q = limit q 2000;

```
