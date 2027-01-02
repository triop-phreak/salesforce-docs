---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ebd7dfc5c5f45c05b690035ce2a500fc5afb9bc37269e91fdf4b610c57866366
title: Create a Monthly Unique Users Recipe
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/second-generation/appexchange/app-analytics/app-analytics-cookbook/app-analytics-cookbook-recipe-csm-monthlyuu.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/app-analytics-cookbook-recipe-csm-monthlyuu.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df39fa576ceb2b77fc1bbeb3abf2325291bf235a4ca555ac18577787a9fc1c29
products:
  - AppExchange
---

# Create a Monthly Unique Users Recipe

This recipe produces a unique count of users by month.

In your org in Analytics Studio in CRM Analytics:

1.  In All items on the Datasets tab, select your DailyAggregation dataset.

2.  Under Bar Length, click **Count of Rows**.

3.  Click **Unique**.

4.  Select **user_id_token**.

5.  Select **Charts**.

6.  Click **Column**.

7.  Under Bars, click **+** and search for **timestamp_DMY**.

8.  Select **Year-Month**.

9.  Click **Save**.

10. Name your lens `Monthly Unique Users`.

11. Select your PartnerIntelligence app.

12. Click Save.

## Example

![A sample Monthly Unique Users CRM Analytics lens](https://developer.salesforce.com/media/pkg2_dev/app_analytics_cookbook_recipe_csm_monthlyuu.png)

SAQL:

```nolang
q = load "DailyAggregation";
q = group q by ('timestamp_derived_DAY_formula_Year', 'timestamp_derived_DAY_formula_Month');
q = foreach q generate 'timestamp_derived_DAY_formula_Year' + "~~~" + 'timestamp_derived_DAY_formula_Month' as 'timestamp_derived_DAY_formula_Year~~~timestamp_derived_DAY_formula_Month', unique('user_id_token') as 'unique_user_id_token';
q = order q by 'timestamp_derived_DAY_formula_Year~~~timestamp_derived_DAY_formula_Month' asc;
q = limit q 2000;
```
