---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77e255a6f5996a1cd4ca251146e0d1bd413fcc3b35d8a30285f1d79a7761b905
title: Update Page Layouts in the Channel Order App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/coa-assign-page-layouts.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/coa-assign-page-layouts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd91d7aaaed418e31c5431848e91f7ef575e1f6e0d58ae814f7bded1a1cbc74e
products:
  - AppExchange
---

# Update Page Layouts in the Channel Order App

If you’re upgrading to Channel Order App (COA) v2 and later, assign updated page layouts to the customer, service order, partner contract terms, and partner product catalog objects.

## Before You Begin

|Required Editions|
|-----------------|
|Available in: both Salesforce Classic and Lightning Experience|
|Available in: **Enterprise**, **Performance**, and **Unlimited** Editions|

|User Permissions Needed| |
|-----------------------|--|
|To create and edit custom objects:|Customize Application|

## Steps

1.  Log in to the org where the COA is installed.

2.  From Setup, enter `Object Manager` in the Quick Find box, then click **Object Manager**.

3.  Assign the updated page layout to the customer object.

    1.  Click **Customer**.

    2.  Click **Page Layouts**.

    3.  Click **Page Layout Assignment**.

    4.  Click **Edit Assignment**.

    5.  Select at least one profile.

    6.  From the list of available layouts, choose **COA Customer Layout**.

    7.  Click **Save**.

4.  Repeat these steps for service order, partner contract terms, and partner product catalog. These objects use the following page layout names.

    |Object|Page Layout Name|
    |------|----------------|
    |Service Order|Service Order Layout|
    |Partner Contract Terms|Partner Contract Terms Layout|
    |Partner Product Catalog|Partner Product Catalog Layout|


