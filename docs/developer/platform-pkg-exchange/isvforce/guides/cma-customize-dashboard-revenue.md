---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 565d1945f68c1fbb3055cf8afbcd844755f82fdcc470af8d6bd0a1e4e5eb8c56
title: Customize a Report to Show Annual Revenue for an Offering
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/cma-customize-dashboard-revenue.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/cma-customize-dashboard-revenue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b45617bfcc41757a60ba94501619869de834546266649c148a5739c1ea27d2da
products:
  - AppExchange
---

# Customize a Report to Show Annual Revenue for an Offering

If the Checkout Management App (CMA) dashboard doesn’t show what you need out of the box, try modifying a report. This example steps you through how to display annual revenue for an offering instead of monthly revenue across all offerings.

**Audience:** ISV Partners Using the Checkout Management App

## Before You Begin

|User Permissions Needed| |
|-----------------------|--|
|To customize CMA reports:|CMA Admin User|
|To create, edit, and delete reports:|Create and Customize ReportsANDReport Builder|

## Steps

1.  Log in to the org where the CMA is installed.

2.  Open the App Launcher, and then click **Checkout Management App**.

3.  Click **Dashboards**, and then click **CMA Dashboard**.

4.  For the Revenue Per Month chart, click **View Report**.

5.  From the Edit dropdown list, select **Clone**.

6.  Specify field values as follows, and then click **Create**.

    |Field Name|Value|
    |----------|-----|
    |Name|`Revenue Per Year`To keep your dashboard organized, include the name of your offering. For example, Revenue Per Year (Sample App).|
    |Folder|CMA Reports|

7.  Click **Edit**.

8.  Add a filter to display revenue for a specific offering.

    1.  From the Add dropdown list, select **Field Filter**.

    2.  Enter filter criteria. To display revenue only for listings named Sample App, create the filter Listing Name equals Sample App.

    3.  Click **OK**.

9.  In the Preview section, from the Activation Date dropdown list, select **Group Dates By** | **Calendar Year**.

    Now the report is set up to show annual revenue instead of revenue by month.

10. Click **Save**, and then click **Run Report**.


