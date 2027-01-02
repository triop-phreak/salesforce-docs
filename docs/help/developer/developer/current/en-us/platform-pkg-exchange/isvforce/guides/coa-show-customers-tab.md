---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f54ad0edc68e0a4a6ae3557085de3091193e77a5e4b1a6b1d03bea3e599b4f90
title: Display Customers in the Channel Order App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/coa-show-customers-tab.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/coa-show-customers-tab.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 837b326951610d9ae46b0b8de915bc45e2caeab9bbb047f6e1fffcc4b7390eef
products:
  - AppExchange
---

# Display Customers in the Channel Order App

After you set up the Channel Order App (COA), create a custom tab to display customer information.

## Before You Begin

|User Permissions Needed| |
|-----------------------|--|
|To create and edit custom tabs:|Customize Application|

## Steps

1.  Log in to the org where the COA is installed.

2.  From Setup, enter `Tabs` in the Quick Find box, then click **Tabs**.

3.  In the Custom Object Tabs related list, click **New**.

4.  Specify values for the following fields. Leave the other fields as is.

    |Field|Value|
    |-----|-----|
    |Object|**Customer**|
    |Tab Style|Select your preferred tab style|

5.  Click **Next**.

6.  Select the user profiles for which the tab is available, and click **Next**.

7.  Add the tab to the Partner Order custom app.

8.  Click **Save**.


